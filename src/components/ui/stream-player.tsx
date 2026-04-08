"use client";

interface StreamPlayerProps {
  embedUrl: string;
  className?: string;
}

export function StreamPlayer({ embedUrl, className }: StreamPlayerProps) {
  return (
    <div className={className} style={{ aspectRatio: "16/9" }}>
      <iframe
        src={embedUrl}
        width="100%"
        height="100%"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; fullscreen; picture-in-picture"
        className="rounded-lg"
      />
    </div>
  );
}
