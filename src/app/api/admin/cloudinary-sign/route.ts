import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { createCloudinaryUploadSignature } from "@/lib/cloudinary";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json().catch(() => ({}));
    const kind = String(body.folder || "site");
    const resourceType = body.resourceType === "video" ? "video" : "image";
    const folder =
      kind === "team" || kind === "site" || kind === "products" || kind === "intro"
        ? `786-laptops/${kind === "intro" ? "site" : kind}`
        : "786-laptops/site";

    const signed = createCloudinaryUploadSignature({ folder, resourceType });
    return NextResponse.json(signed);
  } catch (error) {
    console.error("[cloudinary-sign]", error);
    return NextResponse.json({ error: "Could not create upload signature." }, { status: 500 });
  }
}
