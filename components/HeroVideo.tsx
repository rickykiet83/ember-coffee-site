"use client";

import { useEffect, useRef } from "react";

// Background pour-over loop. It plays only when the visitor hasn't asked for
// reduced motion. Otherwise the poster frame stays on screen.
export default function HeroVideo({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (query.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      src="/images/hero.mp4"
      poster="/images/hero-poster.webp"
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}
