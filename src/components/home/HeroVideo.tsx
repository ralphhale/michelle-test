"use client";

import { useEffect, useState } from "react";

/**
 * Real hero footage, replacing the AmbientGradient code-built placeholder.
 * WebM served first (smaller, modern browsers), MP4 as fallback for
 * broader compatibility. Poster image shows instantly before the video
 * has buffered, avoiding a flash of empty/black space on load.
 *
 * Data/connection awareness: on a constrained connection (Data Saver
 * enabled, or effectiveType 2g/slow-2g), skip the <video> entirely and
 * show only the static poster image — a ~1.7MB autoplay loop isn't
 * worth the cost on a metered or slow connection, and the poster alone
 * still carries the brand moment reasonably well.
 *
 * This check runs client-side only (Network Information API isn't
 * available during SSR), so the poster always renders first and the
 * video swaps in only if the connection check clears.
 */
export default function HeroVideo() {
  const [allowVideo, setAllowVideo] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: {
        saveData?: boolean;
        effectiveType?: string;
      };
    };

    const connection = nav.connection;

    if (!connection) {
      // Network Information API unsupported (e.g. Safari) — default to
      // allowing video rather than penalizing browsers with no signal.
      setAllowVideo(true);
      return;
    }

    const isConstrained =
      connection.saveData === true ||
      connection.effectiveType === "2g" ||
      connection.effectiveType === "slow-2g";

    setAllowVideo(!isConstrained);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      {allowVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/video/hero-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/video/hero-loop.webm" type="video/webm" />
          <source src="/video/hero-loop.mp4" type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/video/hero-poster.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
