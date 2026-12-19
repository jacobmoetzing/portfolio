"use client";

import Image from "next/image";
import { useState } from "react";

// Shows a placeholder of the same size until the image has loaded, then
// crossfades to it. Images that arrive almost at once skip the crossfade.
export default function SkeletonImage({ className, src, alt, preload = false }) {
  const [state, setState] = useState("");

  function handleLoad(event) {
    const [entry] = performance.getEntriesByName(event.currentTarget.currentSrc);
    setState(entry && entry.duration < 120 ? "is-ready is-instant" : "is-ready");
  }

  return (
    <div className={`media ${className} ${state}`}>
      <Image src={src} alt={alt} preload={preload} onLoad={handleLoad} onError={() => setState("is-ready")} />
    </div>
  );
}
