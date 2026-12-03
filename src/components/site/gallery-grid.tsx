"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string | null;
  category: string;
  categoryLabel: string;
  unoptimized: boolean;
}

interface Props {
  items: GalleryImage[];
  categories: { value: string; label: string }[];
}

const ALL = "all";

export function GalleryGrid({ items, categories }: Props) {
  const [filter, setFilter] = useState<string>(ALL);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const visible = filter === ALL ? items : items.filter((i) => i.category === filter);
  const current = openIndex === null ? null : visible[openIndex];

  const open = (index: number) => {
    setOpenIndex(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) => (i === null ? i : (i + delta + visible.length) % visible.length)),
    [visible.length],
  );

  // Native <dialog> handles Escape, focus trapping and focus return; we only sync state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setOpenIndex(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }

  if (items.length === 0) {
    return (
      <p className=" border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-lg text-slate-600">
        Photos coming soon.
      </p>
    );
  }

  return (
    <>
      {categories.length > 1 && (
        <div className="mb-8">
          <h2 id="gallery-filter-label" className="sr-only">
            Filter by category
          </h2>
          <ul aria-labelledby="gallery-filter-label" className="flex flex-wrap gap-2">
            {[{ value: ALL, label: "All" }, ...categories].map((c) => (
              <li key={c.value}>
                <button
                  type="button"
                  aria-pressed={filter === c.value}
                  onClick={() => setFilter(c.value)}
                  className="rounded-full border border-slate-600/70 px-4 py-2 text-sm font-semibold text-navy-950 hover:bg-slate-100 aria-pressed:border-navy-950 aria-pressed:bg-navy-950 aria-pressed:text-white"
                >
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
          <p role="status" className="mt-3 text-sm text-slate-600">
            Showing {visible.length} {visible.length === 1 ? "photo" : "photos"}
            {filter !== ALL && ` in ${categories.find((c) => c.value === filter)?.label}`}
          </p>
        </div>
      )}

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {visible.map((item, index) => (
          <li key={item.id}>
            <figure>
              <button
                type="button"
                onClick={() => open(index)}
                aria-haspopup="dialog"
                className="group relative block aspect-[4/3] w-full overflow-hidden bg-navy-800"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  unoptimized={item.unoptimized}
                />
                <span className="absolute inset-0 flex items-center justify-center bg-navy-950/0 transition-colors group-hover:bg-navy-950/40">
                  <Expand aria-hidden="true" className="size-8 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
                <span className="sr-only"> (open larger view)</span>
              </button>
              {item.caption && (
                <figcaption className="mt-2 text-sm text-slate-600">{item.caption}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Image viewer"
        onKeyDown={onKeyDown}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
        className="surface-dark m-0 h-dvh max-h-none w-screen max-w-none bg-navy-950/95 p-0 text-white backdrop:bg-black/70"
      >
        {current && openIndex !== null && (
          <div className="pointer-events-none flex h-full flex-col">
            <div className="pointer-events-auto flex items-center justify-between gap-4 px-4 py-3">
              <p aria-live="polite" className="text-sm text-mist">
                Photo {openIndex + 1} of {visible.length}
              </p>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="inline-flex size-11 items-center justify-center rounded-full hover:bg-white/10"
              >
                <X aria-hidden="true" className="size-6" />
                <span className="sr-only">Close image viewer</span>
              </button>
            </div>

            <figure className="relative flex min-h-0 flex-1 flex-col px-4 pb-4 sm:px-20">
              <div className="pointer-events-auto relative min-h-0 flex-1">
                <Image
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  unoptimized={current.unoptimized}
                />
              </div>
              <figcaption className="pointer-events-auto mt-3 text-center">
                {current.caption && <span className="block font-semibold">{current.caption}</span>}
                <span className="text-sm text-mist">{current.categoryLabel}</span>
              </figcaption>
            </figure>

            {visible.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="pointer-events-auto absolute top-1/2 left-2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-navy-800/80 hover:bg-navy-700 sm:left-4"
                >
                  <ChevronLeft aria-hidden="true" className="size-7" />
                  <span className="sr-only">Previous photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="pointer-events-auto absolute top-1/2 right-2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-navy-800/80 hover:bg-navy-700 sm:right-4"
                >
                  <ChevronRight aria-hidden="true" className="size-7" />
                  <span className="sr-only">Next photo</span>
                </button>
              </>
            )}
            <p className="sr-only">Use the left and right arrow keys to move between photos.</p>
          </div>
        )}
      </dialog>
    </>
  );
}
