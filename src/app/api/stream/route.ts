import { mediaType, isBinary, downloadName, dispositionName } from "@/lib/media";
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.YTDLP_BACKEND_URL;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url, formatId } = body;

    if (!url || !formatId) {
      return NextResponse.json(
        { success: false, error: "Missing URL or format ID" },
        { status: 400 }
      );
    }

    if (!BACKEND_URL) {
      return NextResponse.json(
        { success: false, error: "Backend not configured" },
        { status: 500 }
      );
    }

    const response = await fetch(`${BACKEND_URL}/download`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, formatId }),
    });

    const contentType = response.headers.get("Content-Type") || "";

    const type = mediaType(contentType);
    if (type === "application/json") {
      const data = await response.json();
      return NextResponse.json(data, { status: response.status });
    }
    if (!response.ok || !response.body || !isBinary(type)) {
      return NextResponse.json(
        { success: false, error: "Invalid download response" },
        { status: response.status >= 400 ? response.status : 502 }
      );
    }

    const filename = downloadName(type, dispositionName(response.headers.get("Content-Disposition")));
    return new NextResponse(response.body, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": "attachment; filename*=UTF-8''" + encodeURIComponent(filename),
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: `Server Crash: ${message}` },
      { status: 500 }
    );
  }
}
