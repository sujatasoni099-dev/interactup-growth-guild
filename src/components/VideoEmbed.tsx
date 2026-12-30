import { useEffect, useRef, useState } from "react";

import type { InteractUpVideo } from "@/data/videos";

function InstagramGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PlayGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}

function InstagramCorner({ href, title }: { href: string; title: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${title} on Instagram`}
      title="Open on Instagram"
      onClick={(event) => event.stopPropagation()}
      className="absolute right-3 top-3 z-20 grid size-9 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <InstagramGlyph className="size-5" />
    </a>
  );
}

function NativeReel({ video, permalink }: { video: InteractUpVideo; permalink: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastTap = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const toggle = () => {
    const element = videoRef.current;
    if (!element) return;
    if (element.paused) void element.play().catch(() => undefined);
    else element.pause();
  };

  // One tap plays or pauses. A quick second tap (double tap) opens the reel on Instagram.
  const handleTap = () => {
    const now = Date.now();
    if (now - lastTap.current < 320) {
      window.clearTimeout(timer.current);
      lastTap.current = 0;
      videoRef.current?.pause();
      window.open(permalink, "_blank", "noopener,noreferrer");
      return;
    }
    lastTap.current = now;
    timer.current = window.setTimeout(toggle, 260);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Play or pause ${video.title}. Double tap to open it on Instagram.`}
      onClick={handleTap}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      }}
      className="absolute inset-0 cursor-pointer"
    >
      <video
        ref={videoRef}
        src={video.src}
        poster={video.poster}
        preload="metadata"
        playsInline
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      {!playing && (
        <span className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="grid size-16 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm">
            <PlayGlyph className="ml-1 size-7" />
          </span>
        </span>
      )}
    </div>
  );
}

function LinkCard({ video, permalink }: { video: InteractUpVideo; permalink: string }) {
  return (
    <a
      href={permalink}
      target="_blank"
      rel="noreferrer"
      aria-label={`Watch ${video.title} on Instagram`}
      className="group absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center"
    >
      <span className="grid size-16 place-items-center rounded-full border border-brass text-brass transition group-hover:bg-brass group-hover:text-midnight">
        <PlayGlyph className="ml-1 size-7" />
      </span>
      <span className="font-mono text-[11px] uppercase tracking-widest text-ivory/70">Watch on Instagram</span>
    </a>
  );
}

type VideoEmbedProps = {
  video: InteractUpVideo;
  compact?: boolean;
  className?: string;
};

export function VideoEmbed({ video, compact = false, className = "" }: VideoEmbedProps) {
  const permalink = `https://www.instagram.com/reel/${video.id}/`;

  return (
    <article className={`reel-card border border-midnight bg-midnight text-ivory ${className}`}>
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-midnight">
        {video.src ? <NativeReel video={video} permalink={permalink} /> : <LinkCard video={video} permalink={permalink} />}
        <InstagramCorner href={permalink} title={video.title} />
      </div>
      <div className="flex flex-col gap-1 border-t border-ivory/20 p-4">
        <h3 className={`font-headline font-medium leading-tight ${compact ? "text-lg" : "text-xl"}`}>{video.title}</h3>
        <p className="text-sm leading-6 text-ivory/85">{video.description}</p>
      </div>
    </article>
  );
}