"use client";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState } from "react";
import type { Photo as PhotoData } from "@/content/photos";
import type { Lang, Text } from "@/lib/i18n";
import { Photo } from "./photo";
import { Sheet } from "./sheet";

export type GalleryItem = { photo: PhotoData; alt: Text };

const ui = {
  open: { en: "Open photo", id: "Buka foto" },
  close: { en: "Close gallery", id: "Tutup galeri" },
  prev: { en: "Previous photo", id: "Foto sebelumnya" },
  next: { en: "Next photo", id: "Foto berikutnya" },
  title: { en: "Photo gallery", id: "Galeri foto" },
};

/** Thumbnails laid out by the page (gridClass and tileClass) that open a full-screen viewer. */
export function Gallery({
  items,
  lang,
  gridClass,
  tileClass,
  sizes,
}: {
  items: GalleryItem[];
  lang: Lang;
  gridClass: string;
  tileClass: string[];
  sizes: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [touchX, setTouchX] = useState(0);
  const move = (by: number) => setIndex((i) => (i === null ? i : (i + by + items.length) % items.length));
  const current = index === null ? null : items[index];

  return (
    <>
      <ul className={gridClass}>
        {items.map((item, i) => (
          <li key={item.photo.id} className={tileClass[i % tileClass.length]}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="block h-full w-full cursor-zoom-in"
              aria-label={`${ui.open[lang]}: ${item.alt[lang]}`}
            >
              <Photo photo={item.photo} alt="" sizes={sizes} className="h-full w-full" />
            </button>
          </li>
        ))}
      </ul>
      <Sheet open={index !== null} onClose={() => setIndex(null)} label={ui.title[lang]} className="bg-black text-white">
        {current && (
          <div
            className="flex h-full flex-col"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") move(-1);
              if (e.key === "ArrowRight") move(1);
            }}
            onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchX;
              if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
            }}
          >
            <div className="flex items-center justify-between p-3 text-sm">
              <span className="pl-2 tabular-nums">
                {index! + 1} / {items.length}
              </span>
              <button type="button" autoFocus onClick={() => setIndex(null)} aria-label={ui.close[lang]} className="grid size-12 place-items-center">
                <X aria-hidden />
              </button>
            </div>
            <div className="min-h-0 flex-1 px-0 sm:px-16">
              <Photo key={current.photo.id} photo={{ ...current.photo, tone: "#000" }} alt={current.alt[lang]} sizes="100vw" className="h-full w-full" imgClassName="!object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 p-3">
              <button type="button" onClick={() => move(-1)} aria-label={ui.prev[lang]} className="grid size-12 place-items-center">
                <ChevronLeft aria-hidden />
              </button>
              <p className="text-center text-sm" aria-live="polite">
                {current.alt[lang]}
              </p>
              <button type="button" onClick={() => move(1)} aria-label={ui.next[lang]} className="grid size-12 place-items-center">
                <ChevronRight aria-hidden />
              </button>
            </div>
          </div>
        )}
      </Sheet>
    </>
  );
}
