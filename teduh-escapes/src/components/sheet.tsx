"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Full-screen layer on the native dialog element: focus stays inside, Escape closes, the page behind stays put. */
export function Sheet({
  open,
  onClose,
  label,
  className = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      className={`sheet m-0 h-dvh max-h-none w-full max-w-none ${className}`}
    >
      {open && children}
    </dialog>
  );
}
