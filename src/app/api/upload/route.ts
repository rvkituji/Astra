import { NextResponse } from "next/server";
import { put } from "@vercel/blob";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image provided." },
        { status: 400 },
      );
    }

    const allowedTypes: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    };

    if (!allowedTypes[file.type] || file.size > 4 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Use JPG, PNG, or WebP images up to 4 MB." },
        { status: 400 },
      );
    }

    const blob = await put(
      `profile-photos/${crypto.randomUUID()}.${allowedTypes[file.type]}`,
      file,
      {
        access: "private",
        token: process.env.BLOB_READ_WRITE_TOKEN,
      },
    );

    return NextResponse.json({
      pathname: blob.pathname,
    });
  } catch (error) {
    console.error("Blob upload failed:", error);

    return NextResponse.json(
      { error: "Image upload failed." },
      { status: 500 },
    );
  }
}
