"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { ArrowIcon, CloseIcon } from "@/components/icons";
import { projectCategories, type Project } from "@/data/site";

/**
 * Filterable gallery of the business's own job photographs, with a lightbox.
 *
 * Titles and captions are reproduced exactly as the existing website publishes
 * them; where a photo carries no caption there, none is invented here.
 */
export function ProjectGallery({
  projects,
  showFilters = true,
}: {
  projects: Project[];
  showFilters?: boolean;
}) {
  const [category, setCategory] = useState<string>("All work");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const visible =
    category === "All work"
      ? projects
      : projects.filter((project) => project.category === category);

  const close = useCallback(() => {
    setActiveIndex(null);
    openerRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + delta + visible.length) % visible.length;
      });
    },
    [visible.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;

    closeRef.current?.focus();
    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = previousOverflow;
    };
  }, [activeIndex, close, step]);

  const active = activeIndex === null ? null : visible[activeIndex];

  return (
    <>
      {showFilters ? (
        <div
          role="group"
          aria-label="Filter work by type"
          className="mb-9 flex flex-wrap gap-2"
        >
          {projectCategories.map((option) => {
            const selected = option === category;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setCategory(option);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selected
                    ? "bg-navy-950 text-white"
                    : "bg-white text-mute ring-1 ring-line hover:text-navy-950 hover:ring-navy-600/40"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      ) : null}

      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <li key={project.id}>
            <button
              type="button"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
              className="group block w-full overflow-hidden rounded-xl border border-line bg-white text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className="relative block aspect-4/3 overflow-hidden bg-warm">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden
                  className="absolute left-4 top-4 rounded-md bg-navy-950/85 px-2.5 py-1 font-display text-xs font-semibold tracking-wider text-white backdrop-blur-sm"
                >
                  {project.index}
                </span>
              </span>

              <span className="flex items-start justify-between gap-4 px-5 py-5">
                <span className="block">
                  <span className="block font-display text-lg font-semibold text-navy-950">
                    {project.title}
                  </span>
                  {project.caption ? (
                    <span className="mt-1 block text-sm text-mute">
                      {project.caption}
                    </span>
                  ) : null}
                  <span className="mt-2.5 inline-block rounded-full bg-warm px-2.5 py-1 text-xs font-medium text-mute ring-1 ring-line">
                    {project.category}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-warm text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"
                >
                  <ExpandIcon />
                </span>
              </span>
              <span className="sr-only">View larger photograph</span>
            </button>
          </li>
        ))}
      </ul>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} — photograph ${activeIndex! + 1} of ${visible.length}`}
          className="fixed inset-0 z-100 flex flex-col bg-navy-950/95 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 text-white md:px-8">
            <p className="font-display text-base font-semibold md:text-lg">
              {active.title}
              <span className="ml-3 font-sans text-sm font-normal text-slate-400">
                {activeIndex! + 1} / {visible.length}
              </span>
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="inline-flex size-11 items-center justify-center rounded-md ring-1 ring-white/25 transition hover:bg-white/10"
            >
              <CloseIcon className="size-5" />
              <span className="sr-only">Close</span>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-20">
            {/*
              A fill image inside a definite-size box. Sizing the <img> itself
              with max-height inside a flex column collapses it in some engines.
            */}
            <div className="relative h-full w-full">
              <Image
                key={active.id}
                src={active.image.src}
                alt={active.image.alt}
                fill
                sizes="(min-width: 768px) 70vw, 92vw"
                className="object-contain"
              />
            </div>

            {visible.length > 1 ? (
              <>
                <LightboxArrow direction="previous" onClick={() => step(-1)} />
                <LightboxArrow direction="next" onClick={() => step(1)} />
              </>
            ) : null}
          </div>

          {active.caption ? (
            <p className="px-4 pb-8 text-center text-sm text-slate-300 md:px-8">
              {active.caption}
            </p>
          ) : (
            <div className="pb-8" />
          )}
        </div>
      ) : null}
    </>
  );
}

function LightboxArrow({
  direction,
  onClick,
}: {
  direction: "previous" | "next";
  onClick: () => void;
}) {
  const next = direction === "next";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`absolute top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/10 p-3 text-white ring-1 ring-white/25 transition hover:bg-white/20 md:inline-flex ${
        next ? "right-4" : "left-4"
      }`}
    >
      <ArrowIcon className={`size-5 ${next ? "" : "rotate-180"}`} />
      <span className="sr-only">{next ? "Next" : "Previous"} photograph</span>
    </button>
  );
}

function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
    </svg>
  );
}
