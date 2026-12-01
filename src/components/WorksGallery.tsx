import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Images, MapPin, X } from "lucide-react";
import { WORKS, WORK_CATEGORIES, type WorkItem } from "../works";
import Photo from "./Photo";

// The parts of a case study, in the order they are told
const STORY_PARTS = [
  { key: "challenge", title: "The situation" },
  { key: "approach", title: "What we did" },
  { key: "result", title: "The result" },
] as const;

const hasStory = (work: WorkItem) => STORY_PARTS.some((part) => work[part.key]);

// Marks a placeholder entry, so that nobody takes it for a real project
function SampleTag({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 ring-1 ring-black/10 ${className}`}>
      Sample
    </span>
  );
}

// One project in a large view, in the browser's own modal dialog: Escape closes it, and the arrow keys move between photos.
// A case study shows its photos beside the story on a wide screen, and above it on a narrow one.
function WorkDialog({ work, index, onIndex, onClose }: { work: WorkItem; index: number; onIndex: (index: number) => void; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = work.photos.length;
  const photo = work.photos[index];
  const story = STORY_PARTS.filter((part) => work[part.key]);

  const go = (step: number) => onIndex((index + step + count) % count);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-label={work.title}
      className="m-auto max-h-[94vh] w-[min(96vw,72rem)] max-w-none overflow-y-auto overscroll-contain rounded-3xl bg-navy-950 p-0 text-white backdrop:bg-black/80"
    >
      <div className="flex items-start justify-between gap-6 px-6 py-5 text-left md:px-8">
        <div>
          <p className="flex flex-wrap items-center gap-3 text-sm font-semibold text-gold-300">
            {work.category}
            {work.sample && <SampleTag />}
          </p>
          <h2 className="font-heading mt-2 text-xl font-bold tracking-tight md:text-2xl">{work.title}</h2>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-white/60">
            <MapPin className="h-4 w-4 shrink-0" />
            {work.location}
            {work.year ? `, ${work.year}` : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="shrink-0 cursor-pointer rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className={story.length > 0 ? "lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" : ""}>
        <div>
          <div className="relative bg-black/40">
            <div className="mx-auto flex max-h-[60vh] items-center justify-center">
              <Photo
                src={photo.src}
                widths={[640, 1280]}
                sizes={story.length > 0 ? "(min-width: 1024px) 680px, 96vw" : "(min-width: 1088px) 1088px, 96vw"}
                alt={photo.alt}
                loading="eager"
                className="max-h-[60vh] w-full object-contain"
              />
            </div>
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-navy-950/70 p-3 text-white transition hover:bg-navy-950"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-navy-950/70 p-3 text-white transition hover:bg-navy-950"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-6 px-6 py-4 text-left text-sm text-white/70 md:px-8">
            <p>{photo.alt}</p>
            <p className="shrink-0 font-medium text-white/50">
              {index + 1} / {count}
            </p>
          </div>
        </div>

        {story.length > 0 && (
          <div className="space-y-6 px-6 pb-8 pt-2 text-left md:px-8 lg:pb-8 lg:pl-2 lg:pt-6">
            {story.map((part) => (
              <section key={part.key}>
                <h3 className="text-sm font-semibold text-gold-300">{part.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-white/80">{work[part.key]}</p>
              </section>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}

// The projects as cards, with chips to show one kind of work at a time. A card opens the project: its photos and, for a
// case study, the story.
export default function WorksGallery() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<{ workId: string; index: number } | null>(null);

  // Only the kinds of work that have a project get a chip
  const kinds = WORK_CATEGORIES.filter((kind) => WORKS.some((work) => work.category === kind));
  const shown = filter === "All" ? WORKS : WORKS.filter((work) => work.category === filter);
  const openWork = open ? WORKS.find((work) => work.id === open.workId) : undefined;

  return (
    <div>
      {kinds.length > 1 && (
        <div role="group" aria-label="Filter projects by kind of work" className="mb-12 flex flex-wrap justify-center gap-3">
          {["All", ...kinds].map((kind) => (
            <button
              key={kind}
              type="button"
              onClick={() => setFilter(kind)}
              aria-pressed={filter === kind}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold ring-1 transition duration-300 ${
                filter === kind ? "bg-navy-950 text-white ring-navy-950" : "bg-white text-navy-900 ring-slate-200 hover:ring-gold-500"
              }`}
            >
              {kind}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((work) => (
          <article
            key={work.id}
            id={`work-${work.id}`}
            className="card group relative flex flex-col overflow-hidden text-left has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-500"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <Photo
                src={work.photos[0].src}
                widths={[640, 1280]}
                sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
                alt={work.photos[0].alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {work.sample && <SampleTag className="absolute left-3 top-3" />}
              {work.photos.length > 1 && (
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  <Images className="h-3.5 w-3.5" />
                  {work.photos.length} photos
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-6">
              <span className="text-xs font-semibold text-gold-700">{work.category}</span>
              {/* The title is the button, stretched over the whole card, so the card opens the project wherever it is clicked */}
              <h3 className="font-heading mt-2 text-xl font-semibold tracking-tight text-navy-950">
                <button
                  type="button"
                  onClick={() => setOpen({ workId: work.id, index: 0 })}
                  aria-haspopup="dialog"
                  className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:content-['']"
                >
                  {work.title}
                </button>
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="h-4 w-4 shrink-0" />
                {work.location}
                {work.year ? `, ${work.year}` : ""}
              </p>
              <p className="mt-3 line-clamp-3 flex-1 text-base leading-relaxed text-slate-600">{work.summary}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors duration-300 group-hover:text-gold-700">
                {hasStory(work) ? "Read the case study" : "View the photos"}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {openWork && open && (
        <WorkDialog
          work={openWork}
          index={open.index}
          onIndex={(index) => setOpen({ workId: openWork.id, index })}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}
