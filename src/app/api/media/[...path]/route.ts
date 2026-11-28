import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getLocalUploadDir } from "@/lib/storage";

const MIME_BY_EXT: Record<string, string> = {
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".avif": "image/avif",
  ".gif": "image/gif",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path: segments } = await context.params;
    if (!segments || segments.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    // Strict segment sanitization against traversal
    for (const seg of segments) {
      if (!seg || seg.includes("..") || seg.includes("/") || seg.includes("\\")) {
        return NextResponse.json({ error: "Invalid path" }, { status: 400 });
      }
    }

    const baseDir = getLocalUploadDir();
    const resolved = path.resolve(baseDir, ...segments);
    if (!resolved.startsWith(baseDir + path.sep)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const ext = path.extname(resolved).toLowerCase();
    const contentType = MIME_BY_EXT[ext];
    if (!contentType) {
      return NextResponse.json({ error: "Unsupported media type" }, { status: 400 });
    }

    const fileBuffer = await fs.readFile(resolved);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
