import { NextRequest, NextResponse } from "next/server";
import { links } from "@/app/src/data";

function extractMetaImage(html: string): string | null {
  const metaTags = html.match(/<meta\s+[^>]*>/gi) ?? [];
  const candidates = [
    "og:image:secure_url",
    "og:image:url",
    "og:image",
    "twitter:image:src",
    "twitter:image",
  ];

  for (const target of candidates) {
    for (const tag of metaTags) {
      const propMatch = tag.match(/(?:property|name)=["']([^"']+)["']/i);
      if (propMatch && propMatch[1].toLowerCase() === target) {
        const contentMatch = tag.match(/content=["']([^"']+)["']/i);
        if (contentMatch?.[1]) {
          return contentMatch[1].trim().replace(/&amp;/g, "&");
        }
      }
    }
  }

  return null;
}

const CACHE_HEADERS = {
  "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
};

function respondWithImage(imageUrl: string, asJson: boolean) {
  if (asJson) {
    return NextResponse.json({ imageUrl }, { headers: CACHE_HEADERS });
  }
  return NextResponse.redirect(imageUrl, {
    status: 307,
    headers: CACHE_HEADERS,
  });
}

export async function GET(request: NextRequest) {
  const targetUrl = request.nextUrl.searchParams.get("url");
  const asJson = request.nextUrl.searchParams.get("format") === "json";

  if (!targetUrl || !links.some((link) => link.url === targetUrl)) {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  try {
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; LinkPreviewBot/1.0; +https://link.syahreza-satria.ai.id/)",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 60 },
    });

    if (response.ok) {
      const html = await response.text();
      const rawImage = extractMetaImage(html);

      if (!rawImage) {
        return NextResponse.json(
          { error: "No embed image found" },
          { status: 404, headers: CACHE_HEADERS }
        );
      }

      const resolved = new URL(rawImage, targetUrl);
      if (resolved.protocol === "http:" || resolved.protocol === "https:") {
        return respondWithImage(resolved.toString(), asJson);
      }

      return NextResponse.json(
        { error: "Invalid embed image URL" },
        { status: 404, headers: CACHE_HEADERS }
      );
    }
  } catch {
    // Direct HTML fetch failed or was blocked; try Microlink metadata lookup below
  }

  try {
    const microlinkRes = await fetch(
      `https://api.microlink.io/?url=${encodeURIComponent(targetUrl)}`,
      {
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 60 },
      }
    );

    if (microlinkRes.ok) {
      const payload = (await microlinkRes.json()) as {
        data?: { image?: { url?: string } };
      };
      const embedUrl = payload?.data?.image?.url;
      if (embedUrl) {
        const resolved = new URL(embedUrl);
        if (resolved.protocol === "http:" || resolved.protocol === "https:") {
          return respondWithImage(resolved.toString(), asJson);
        }
      }
    }
  } catch {
    // Fall through to 404 so client displays placeholder
  }

  return NextResponse.json(
    { error: "No embed image found" },
    { status: 404, headers: CACHE_HEADERS }
  );
}
