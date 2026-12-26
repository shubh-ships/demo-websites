import type { ReactNode } from "react";
import type { Photo as PhotoData } from "@/content/photos";
import { Photo } from "./photo";

/** Opening photo for every page. Pulled up under the clear header. */
export function Hero({ photo, alt, title, children, short }: { photo: PhotoData; alt: string; title: string; children?: ReactNode; short?: boolean }) {
  return (
    <section
      className={`relative flex items-end bg-canopy text-ivory ${short ? "min-h-[62svh] lg:min-h-[70svh]" : "min-h-[calc(100svh-28px)]"}`}
    >
      <Photo photo={photo} alt={alt} sizes="100vw" priority className="!absolute inset-0" imgClassName="hero-settle" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(18_22_16/.78),rgb(18_22_16/.18)_52%,rgb(18_22_16/.42))]" />
      <div className="relative w-full px-gutter pt-28 pb-10 lg:pb-14">
        <h1 className="max-w-[9ch] text-hero">{title}</h1>
        {children}
      </div>
    </section>
  );
}
