"use client";

import { useRef, useState } from "react";

const videoUrl =
  "https://cdn.pixabay.com/video/2024/02/16/200729-913634339_large.mp4";
const fallbackVideoUrl = "https://samplelib.com/lib/preview/mp4/sample-5s.mp4";
const posterUrl =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop";

export function ImmersiveVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPaused(false);
      return;
    }
    video.pause();
    setPaused(true);
  };

  return (
    <section className="relative my-8 flex min-h-[350px] items-center overflow-hidden text-white md:h-[45vh]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full scale-[1.01] object-cover brightness-[0.88] contrast-[0.96] saturate-[0.92]"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={posterUrl}
        onError={(event) => {
          const video = event.currentTarget;
          if (video.dataset.fallbackApplied) return;
          video.dataset.fallbackApplied = "true";
          video.src = fallbackVideoUrl;
          video.load();
          void video.play();
        }}
      >
        <source src={videoUrl} type="video/mp4" />
        <source src={fallbackVideoUrl} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,18,24,0.74)_0%,rgba(14,18,24,0.3)_48%,rgba(14,18,24,0.58)_100%)]" />
      <div className="container-page relative z-10 flex justify-end">
        <button
          type="button"
          className="grid h-16 w-16 place-items-center rounded-full border border-white/55 bg-white/5 backdrop-blur-sm transition hover:scale-105"
          onClick={toggleVideo}
          aria-label={paused ? "Play home furniture video" : "Pause home furniture video"}
          aria-pressed={!paused}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
            {paused ? (
              <path d="M8 5v14l11-7z" />
            ) : (
              <path d="M8 5h3v14H8zm5 0h3v14h-3z" />
            )}
          </svg>
        </button>
      </div>
    </section>
  );
}
