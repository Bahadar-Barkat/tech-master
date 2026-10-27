/** Client-side helper — sends raw bytes (avoids Next.js FormData parse issues). */
export async function uploadAdminImage(
  file: File,
  folder: "products" | "team" | "site" = "products",
): Promise<{ url: string; publicId?: string }> {
  const buffer = await file.arrayBuffer();
  const res = await fetch("/api/admin/upload", {
    method: "POST",
    headers: {
      "content-type": file.type || "application/octet-stream",
      "x-file-name": encodeURIComponent(file.name || "upload.jpg"),
      "x-upload-folder": folder,
    },
    body: buffer,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Upload failed");
  }
  return data;
}
