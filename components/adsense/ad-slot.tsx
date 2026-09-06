"use client";

import { useEffect, useRef } from "react";
import { normalizeAdSenseClientId } from "@/lib/adsense";

type AdSlotProps = {
  /** The ad unit slot id created in the AdSense dashboard (data-ad-slot). */
  slot: string;
  /** AdSense format hint. Defaults to "auto" responsive. */
  format?: string;
  /** Whether the unit should expand to full container width. */
  fullWidthResponsive?: boolean;
  /** Minimum reserved height (px) to prevent layout shift before fill. */
  minHeight?: number;
  className?: string;
};

/**
 * A single AdSense display unit.
 *
 * Renders NOTHING until NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT is set to a valid
 * publisher id, so it is safe to place in the tree before AdSense approval —
 * no empty ad containers are shown to reviewers or users. Once the env var is
 * configured (and the account is approved), it renders a real, labeled unit.
 *
 * Requires GoogleAdSenseScript (loaded in the root layout) to have injected
 * the adsbygoogle.js library.
 */
export function AdSlot({
  slot,
  format = "auto",
  fullWidthResponsive = true,
  minHeight = 90,
  className = "",
}: AdSlotProps) {
  const clientId = normalizeAdSenseClientId(
    process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT,
  );
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!clientId || pushedRef.current) {
      return;
    }

    try {
      const w = window as typeof window & {
        adsbygoogle?: unknown[];
      };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // adsbygoogle.js not ready yet; it will retry on the next render/navigation.
    }
  }, [clientId]);

  if (!clientId || !slot) {
    return null;
  }

  return (
    <aside
      className={`my-8 overflow-hidden text-center ${className}`}
      aria-label="Advertisement"
    >
      <span className="mb-1 block text-[11px] font-medium uppercase tracking-wide text-slate-400">
        Advertisement
      </span>
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight: `${minHeight}px` }}
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </aside>
  );
}
