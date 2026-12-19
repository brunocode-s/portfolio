"use client";

import { useEffect, useRef, useState } from "react";

interface LivePreviewProps {
  url: string;
  title: string;
  viewportWidth?: number;
  viewportHeight?: number;
}

/** Renders the real running site in a scaled-down, non-interactive iframe. */
const LivePreview = ({ url, title, viewportWidth = 1280, viewportHeight = 800 }: LivePreviewProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / viewportWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [viewportWidth]);

  return (
    <div ref={ref} className="relative aspect-[8/5] overflow-hidden bg-paper-2">
      {!loaded && (
        <div className="absolute inset-0 flex animate-pulse items-center justify-center font-mono text-xs text-mute">
          Loading preview…
        </div>
      )}
      {scale > 0 && (
        <iframe
          src={url}
          title={`${title} live preview`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setLoaded(true)}
          sandbox="allow-scripts allow-same-origin allow-forms"
          referrerPolicy="no-referrer"
          className={`pointer-events-none absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
          style={{ width: viewportWidth, height: viewportHeight, transform: `scale(${scale})` }}
        />
      )}
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} live site`} className="absolute inset-0 z-10" />
    </div>
  );
};

export default LivePreview;
