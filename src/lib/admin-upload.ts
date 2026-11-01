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

const MAX_INTRO_VIDEO_BYTES = 100 * 1024 * 1024;
const MAX_INTRO_VIDEO_SECONDS = 5 * 60;

export function getVideoDurationSeconds(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      const duration = video.duration;
      URL.revokeObjectURL(url);
      if (!Number.isFinite(duration)) {
        reject(new Error("Could not read video duration."));
        return;
      }
      resolve(duration);
    };
    video.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read this video file."));
    };
    video.src = url;
  });
}

/** Direct-to-Cloudinary video upload (needed for large files on Vercel). */
export async function uploadAdminVideo(
  file: File,
  folder: "site" | "intro" = "intro",
  onProgress?: (pct: number) => void,
): Promise<{ url: string; publicId?: string }> {
  if (!file.type.startsWith("video/")) {
    throw new Error("Please choose a video file (MP4 / WebM / MOV).");
  }
  if (file.size > MAX_INTRO_VIDEO_BYTES) {
    throw new Error("Video must be 100MB or smaller (Cloudinary free plan limit).");
  }

  const duration = await getVideoDurationSeconds(file);
  if (duration > MAX_INTRO_VIDEO_SECONDS + 1) {
    throw new Error("Video must be 5 minutes or shorter.");
  }

  const signRes = await fetch("/api/admin/cloudinary-sign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ folder, resourceType: "video" }),
  });
  const sign = await signRes.json();
  if (!signRes.ok) {
    throw new Error(sign.error || "Could not start video upload.");
  }

  const form = new FormData();
  form.append("file", file);
  form.append("api_key", sign.apiKey);
  form.append("timestamp", String(sign.timestamp));
  form.append("signature", sign.signature);
  form.append("folder", sign.folder);

  const endpoint = `https://api.cloudinary.com/v1_1/${sign.cloudName}/video/upload`;

  const url = await new Promise<string>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", endpoint);
    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable || !onProgress) return;
      onProgress(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300 && data.secure_url) {
          resolve(data.secure_url as string);
          return;
        }
        reject(new Error(data.error?.message || "Cloudinary video upload failed."));
      } catch {
        reject(new Error("Cloudinary video upload failed."));
      }
    };
    xhr.onerror = () => reject(new Error("Network error while uploading video."));
    xhr.send(form);
  });

  return { url };
}

export { MAX_INTRO_VIDEO_BYTES, MAX_INTRO_VIDEO_SECONDS };
