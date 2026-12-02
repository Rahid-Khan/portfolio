"use client";

import Image from "next/image";
import { useState } from "react";

export function Portrait({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="portrait">
      {failed ? (
        <span className="portrait-fallback" aria-hidden="true">RK</span>
      ) : (
        <Image
          src={src}
          alt={`Portrait of ${name}`}
          width={460}
          height={460}
          sizes="(max-width: 720px) 220px, 360px"
          preload
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
