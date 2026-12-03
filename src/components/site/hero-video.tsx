"use client";

import { useEffect, useRef } from "react";

/**
 * Silent looping hero video. Visitors who prefer reduced motion, or who use data saver,
 * see its first frame as a still instead of playback.
 */
export function HeroVideo({
  src,
  mobileSrc,
  className = "",
}: {
  src: string;
  /** Smaller encode for screens under 768px wide. */
  mobileSrc?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Set as a property too: the `muted` attribute alone is not reliable for autoplay in every browser.
    video.muted = true;
    video.defaultMuted = true;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    const lowData = !!connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "");

    // Chosen on the client so each screen size downloads only one encode.
    video.preload = lowData ? "metadata" : "auto";
    video.src = mobileSrc && window.matchMedia("(width < 48rem)").matches ? mobileSrc : src;

    function sync() {
      if (!video) return;
      if (lowData || reduce.matches) {
        video.pause();
      } else {
        // Autoplay can still be refused (e.g. iOS low-power mode); the first frame then stays as a still.
        video.play().catch(() => {});
      }
    }
    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, [src, mobileSrc]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      className={className}
    />
  );
}
