"use client";
import Image from "next/image";
import { useState } from "react";
import type { Photo as PhotoData } from "@/content/photos";

type Props = {
  photo: PhotoData;
  /** Empty string only when the photo is decorative. */
  alt: string;
  /** How wide the photo is shown, so phones never download desktop-size files. */
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

/** Fills its parent box. The photo's own colour shows while it loads, and stays if it cannot load. */
export function Photo({ photo, alt, sizes, className = "", imgClassName = "", priority }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: photo.tone }}
      {...(failed && alt ? { role: "img", "aria-label": alt } : {})}
    >
      {!failed && (
        <Image
          src={photo.id}
          alt={alt}
          fill
          sizes={sizes}
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
          onError={() => setFailed(true)}
          className={`object-cover ${imgClassName}`}
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
        />
      )}
    </div>
  );
}
