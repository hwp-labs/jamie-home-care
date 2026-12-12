"use client";

import { useEffect, useRef } from "react";

export const VideoWidget = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});
  }, []);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-black shadow-xl">
      <video
        ref={videoRef}
        src="/videos/hero.mp4"
        poster="/videos/thumbnail.png"
        preload="metadata"
        controls
        // autoPlay
        playsInline
        className="absolute inset-0 h-full w-full object-contain"
      />
    </div>
  );
};
