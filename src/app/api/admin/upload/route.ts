import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadImageBuffer } from "@/lib/cloudinary";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/jpg"]);

function normalizeMime(raw: string | null | undefined, fileName = "") {
  const type = (raw || "").toLowerCase().trim();
  if (type === "image/jpg") return "image/jpeg";
  if (ALLOWED.has(type)) return type;
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  return type;
}

function resolveFolder(folderRaw: string) {
  return folderRaw === "team" || folderRaw === "site" || folderRaw === "products"
    ? `786-laptops/${folderRaw}`
    : "786-laptops/products";
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const contentType = request.headers.get("content-type") || "";
    let buffer: Buffer | null = null;
    let mime = "";
    let fileName = "";
    let folderRaw = "products";

    // Preferred path: raw binary body (used by admin UI)
    if (
      contentType.startsWith("image/") ||
      contentType === "application/octet-stream" ||
      request.headers.has("x-upload-folder")
    ) {
      folderRaw = String(request.headers.get("x-upload-folder") || "products");
      fileName = decodeURIComponent(request.headers.get("x-file-name") || "upload.jpg");
      mime = normalizeMime(contentType, fileName);
      buffer = Buffer.from(await request.arrayBuffer());
    } else if (contentType.includes("multipart/form-data")) {
      // Legacy FormData fallback
      try {
        const form = await request.formData();
        const file = form.get("file");
        folderRaw = String(form.get("folder") || "products");
        if (file instanceof File || (typeof Blob !== "undefined" && file instanceof Blob)) {
          const blob = file as Blob & { name?: string; type?: string };
          fileName = blob.name || "upload.jpg";
          mime = normalizeMime(blob.type, fileName);
          buffer = Buffer.from(await blob.arrayBuffer());
        }
      } catch {
        return NextResponse.json(
          { error: "Could not read the image. Please try again with a JPG or PNG under 8MB." },
          { status: 400 },
        );
      }
    } else {
      return NextResponse.json(
        { error: "Unsupported upload format. Please choose an image file." },
        { status: 400 },
      );
    }

    if (!buffer || buffer.length === 0) {
      return NextResponse.json({ error: "No file selected." }, { status: 400 });
    }

    if (!ALLOWED.has(mime) && mime !== "application/octet-stream") {
      return NextResponse.json(
        { error: "Only JPG, PNG, WEBP or GIF images are allowed." },
        { status: 400 },
      );
    }

    // If browser sent octet-stream, still allow when extension looks like an image
    if (mime === "application/octet-stream") {
      mime = normalizeMime("", fileName);
      if (!ALLOWED.has(mime)) {
        return NextResponse.json(
          { error: "Only JPG, PNG, WEBP or GIF images are allowed." },
          { status: 400 },
        );
      }
    }

    if (buffer.length > 8 * 1024 * 1024) {
      return NextResponse.json({ error: "Image must be under 8MB." }, { status: 400 });
    }

    const uploaded = await uploadImageBuffer(buffer, resolveFolder(folderRaw));
    return NextResponse.json({ url: uploaded.url, publicId: uploaded.publicId });
  } catch (error) {
    console.error("[admin/upload]", error);
    const message =
      error instanceof Error ? error.message : "Could not upload image to Cloudinary.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
