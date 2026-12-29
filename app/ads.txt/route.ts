import { adsTxtRecord } from "@/lib/adsense";

export const dynamic = "force-static";

export function GET() {
  const record = adsTxtRecord(process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT) ?? adsTxtRecord("ca-pub-3272494123116592");
  if (!record) {
    return new Response("AdSense is not configured.\n", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    });
  }

  return new Response(`${record}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
