"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type ConsentVideoProps = {
  videoId: string;
  title: string;
};

export default function ConsentVideo({ videoId, title }: ConsentVideoProps) {
  const [enabled, setEnabled] = useState(false);

  if (enabled) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <div className="timi-video-consent">
      <span className="timi-video-consent-icon"><Play size={22} fill="currentColor" /></span>
      <strong>{title}</strong>
      <p>O vídeo é fornecido pelo YouTube. Ao reproduzi-lo, poderão ser transmitidos dados ao Google/YouTube.</p>
      <button type="button" onClick={() => setEnabled(true)}>Reproduzir vídeo</button>
    </div>
  );
}
