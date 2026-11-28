import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

export const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

export interface StoredImageResult {
  imageUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  storageKey: string;
  thumbStorageKey: string;
}

function detectImageMagicBytes(buf: Buffer): boolean {
  if (buf.length < 12) return false;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return true;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  )
    return true;
  // GIF: 47 49 46 38
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38)
    return true;
  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  )
    return true;
  // AVIF / HEIF: ....ftyp
  if (buf.subarray(4, 8).toString("ascii") === "ftyp") return true;
  return false;
}

export function getLocalUploadDir(): string {
  const configured = process.env.LOCAL_UPLOAD_DIR || "storage/uploads";
  return path.resolve(/*turbopackIgnore: true*/ process.cwd(), configured);
}

async function uploadToCloudinary(
  buffer: Buffer,
  folder: string,
  publicId: string
): Promise<{ secure_url: string; width: number; height: number; public_id: string }> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary environment variables are incomplete.");
  }
  const timestamp = Math.floor(Date.now() / 1000);
  const fullFolder = `${process.env.CLOUDINARY_FOLDER || "salmannizam"}/${folder}`;
  const signPayload = `folder=${fullFolder}&public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash("sha1").update(signPayload).digest("hex");

  const formData = new FormData();
  formData.append("file", new Blob([new Uint8Array(buffer)], { type: "image/webp" }), `${publicId}.webp`);
  formData.append("api_key", apiKey);
  formData.append("timestamp", String(timestamp));
  formData.append("folder", fullFolder);
  formData.append("public_id", publicId);
  formData.append("signature", signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Cloudinary upload failed: ${errText.slice(0, 200)}`);
  }

  return (await res.json()) as {
    secure_url: string;
    width: number;
    height: number;
    public_id: string;
  };
}

export async function processAndStoreImage(
  file: File,
  folder: "gallery" | "projects" | "blog" | "profile"
): Promise<StoredImageResult> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error("Unsupported file type. Upload JPEG, PNG, WebP, AVIF, or GIF images.");
  }

  if (file.size <= 0 || file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error("Image size must be between 1 byte and 10 MB.");
  }

  const rawBuffer = Buffer.from(await file.arrayBuffer());
  if (!detectImageMagicBytes(rawBuffer)) {
    throw new Error("Invalid image binary signature. Upload a valid image file.");
  }

  // Re-encode with sharp to strip EXIF metadata, rotate correctly, and create optimized WebP variants
  const fullPipeline = sharp(rawBuffer)
    .rotate()
    .resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 84 });

  const { data: fullBuffer, info: fullInfo } = await fullPipeline.toBuffer({
    resolveWithObject: true,
  });

  const thumbBuffer = await sharp(rawBuffer)
    .rotate()
    .resize({ width: 640, height: 640, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78 })
    .toBuffer();

  const safeId = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}`;
  const provider = (process.env.STORAGE_PROVIDER || "local").toLowerCase();

  if (provider === "cloudinary" && process.env.CLOUDINARY_CLOUD_NAME) {
    const [fullUploaded, thumbUploaded] = await Promise.all([
      uploadToCloudinary(fullBuffer, folder, safeId),
      uploadToCloudinary(thumbBuffer, `${folder}/thumbs`, `${safeId}-thumb`),
    ]);

    return {
      imageUrl: fullUploaded.secure_url,
      thumbnailUrl: thumbUploaded.secure_url,
      width: fullInfo.width || 1200,
      height: fullInfo.height || 900,
      storageKey: `cloudinary:${fullUploaded.public_id}`,
      thumbStorageKey: `cloudinary:${thumbUploaded.public_id}`,
    };
  }

  // Local optimized filesystem storage
  const baseDir = getLocalUploadDir();
  const folderDir = path.join(/*turbopackIgnore: true*/ baseDir, folder);
  await fs.mkdir(folderDir, { recursive: true });

  const fullFileName = `${safeId}.webp`;
  const thumbFileName = `${safeId}-thumb.webp`;
  const storageKey = `${folder}/${fullFileName}`;
  const thumbStorageKey = `${folder}/${thumbFileName}`;

  await Promise.all([
    fs.writeFile(path.join(folderDir, fullFileName), fullBuffer),
    fs.writeFile(path.join(folderDir, thumbFileName), thumbBuffer),
  ]);

  return {
    imageUrl: `/api/media/${storageKey}`,
    thumbnailUrl: `/api/media/${thumbStorageKey}`,
    width: fullInfo.width || 1200,
    height: fullInfo.height || 900,
    storageKey,
    thumbStorageKey,
  };
}

export async function deleteStoredImage(storageKey?: string, thumbStorageKey?: string): Promise<void> {
  const keys = [storageKey, thumbStorageKey].filter(
    (k): k is string => Boolean(k && !k.startsWith("cloudinary:"))
  );
  if (!keys.length) return;

  const baseDir = getLocalUploadDir();
  await Promise.all(
    keys.map(async (key) => {
      const resolved = path.resolve(/*turbopackIgnore: true*/ baseDir, key);
      if (!resolved.startsWith(baseDir)) return;
      try {
        await fs.unlink(resolved);
      } catch {
        // file already removed or not local
      }
    })
  );
}
