import Script from "next/script";
import { normalizeAdSenseClientId } from "@/lib/adsense";

export function GoogleAdSenseScript() {
  const clientId = normalizeAdSenseClientId(
    process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT,
  );

  if (!clientId) {
    return null;
  }

  return (
    <Script
      id="google-adsense"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      data-ad-client={clientId}
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
    />
  );
}
