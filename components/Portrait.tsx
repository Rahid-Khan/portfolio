"use client";

import Image from "next/image";
import { useState } from "react";

export function Portrait({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="hero-art" aria-hidden={failed}>
      <span className="hero-circle" />
      <span className="hero-square" />
      <div className="portrait">
        {failed ? (
          <span className="portrait-fallback">RK</span>
        ) : (
          <Image
            src={src}
            alt={`Portrait of ${name}`}
            width={600}
            height={600}
            sizes="(max-width: 900px) 280px, 420px"
            preload
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
