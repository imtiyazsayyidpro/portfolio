"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { Chapter } from "@/lib/projects";
import { SampleDataTag } from "@/components/work/SampleDataTag";

/**
 * A project walkthrough as tabs and a slider, so the whole flow fits on one
 * screen instead of a long scroll.
 *
 * Tabs pick the step (Set up, Seat maps…). Each step shows its title, a short
 * intro and a slider of screenshots: swipe on phones, arrows or dots
 * elsewhere. "Next" at the last screen of a step moves on to the next step.
 *
 * Screenshots are captured at 1495px, so the slider is kept to about 700px
 * wide: on a retina screen that's one image pixel per screen pixel, which
 * keeps the text in them sharp. Clicking a screenshot opens it full size.
 */
export function Walkthrough({ chapters }: { chapters: Chapter[] }) {
  const baseId = useId();
  const [step, setStep] = useState(0);
  const [slide, setSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  /** Set while an arrow or dot click is scrolling the track, so the
   *  in-between positions don't move the current slide around. */
  const targetRef = useRef<number | null>(null);

  const chapter = chapters[step];
  const shots = chapter.shots;
  const shot = shots[slide] ?? shots[0];
  const lastStep = step === chapters.length - 1;
  const lastSlide = slide === shots.length - 1;

  // Follow swipes: the slide in view is the current one
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const index = Math.round(track.scrollLeft / track.clientWidth);
        if (targetRef.current !== null) {
          if (Math.abs(track.scrollLeft - targetRef.current * track.clientWidth) > 2) return;
          targetRef.current = null;
        }
        setSlide(Math.max(0, Math.min(shots.length - 1, index)));
      });
    };
    // A swipe or wheel takes over from an arrow click still in progress
    const release = () => {
      targetRef.current = null;
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("touchstart", release, { passive: true });
    track.addEventListener("wheel", release, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("touchstart", release);
      track.removeEventListener("wheel", release);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [step, shots.length]);

  const goToSlide = (index: number) => {
    const track = trackRef.current;
    setSlide(index);
    if (!track) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    targetRef.current = smooth ? index : null;
    track.scrollTo({ left: index * track.clientWidth, behavior: smooth ? "smooth" : "auto" });
  };

  const goToStep = (index: number, focusTab = false) => {
    setStep(index);
    setSlide(0);
    targetRef.current = null;
    const tab = tabRefs.current[index];
    const list = tablistRef.current;
    // Keep the chosen tab in view on phones, without moving the page
    if (tab && list) list.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
    if (focusTab) tab?.focus();
  };

  const next = () => {
    if (!lastSlide) goToSlide(slide + 1);
    else if (!lastStep) goToStep(step + 1);
  };
  const previous = () => {
    if (slide > 0) goToSlide(slide - 1);
    else if (step > 0) goToStep(step - 1);
  };

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = chapters.length - 1;
    const target =
      event.key === "ArrowRight" ? (step === last ? 0 : step + 1)
      : event.key === "ArrowLeft" ? (step === 0 ? last : step - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (target === null) return;
    event.preventDefault();
    goToStep(target, true);
  };

  const panelId = `${baseId}-panel`;
  const nextLabel = !lastSlide ? "Next screen" : lastStep ? "Last screen" : `Next: ${chapters[step + 1].label}`;

  return (
    <div>
      {/* Steps */}
      <div
        ref={tablistRef}
        role="tablist"
        aria-label="Steps"
        className="-mx-5 flex gap-1 overflow-x-auto border-b border-line px-5 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {chapters.map((item, index) => {
          const active = index === step;
          return (
            <button
              key={item.title}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={active}
              aria-controls={panelId}
              tabIndex={active ? 0 : -1}
              onClick={() => goToStep(index)}
              onKeyDown={onTabKey}
              className={`relative flex min-h-12 shrink-0 cursor-pointer items-center gap-2.5 px-3 text-[15px] font-semibold whitespace-nowrap transition-colors after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:transition-colors ${
                active ? "text-ink after:bg-gold" : "text-body after:bg-transparent hover:text-ink"
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex size-6 items-center justify-center rounded-pill text-[12px] ${
                  active ? "bg-navy text-white" : "bg-surface text-body shadow-[inset_0_0_0_1px_var(--color-line-strong)]"
                }`}
              >
                {index + 1}
              </span>
              {item.label}
            </button>
          );
        })}
      </div>

      {/* The step */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${step}`}
        className="mt-10 grid gap-x-16 gap-y-7 md:mt-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr]"
      >
        <div key={`text-${step}`} className="animate-step-in">
          <p className="text-[14px] font-semibold text-gold-text">
            Step {step + 1} of {chapters.length}
          </p>
          <h3 className="mt-2 font-display text-[clamp(28px,3vw,38px)] leading-[1.1] tracking-[-0.02em]">
            {chapter.title}
          </h3>
          <p className="mt-4 text-[16px] text-body md:text-[17px]">{chapter.intro}</p>
        </div>

        {/* Slider */}
        <div className="w-full max-w-[720px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-self-end">
          <div className="overflow-hidden rounded-[14px] border border-line-strong bg-surface shadow-card">
            <div className="flex h-8 items-center gap-2 border-b border-hairline bg-wash px-3.5">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="size-2.5 rounded-pill bg-line-strong" />
                <span className="size-2.5 rounded-pill bg-line-strong" />
                <span className="size-2.5 rounded-pill bg-line-strong" />
              </span>
              <span className="ml-2 truncate text-[12px] text-muted">{shot.bar}</span>
              {shot.sample && <SampleDataTag className="ml-auto" />}
            </div>
            <div
              key={`track-${step}`}
              ref={trackRef}
              className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {shots.map((item, index) => (
                <a
                  key={item.src + item.caption}
                  href={item.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={index === slide ? 0 : -1}
                  aria-hidden={index === slide ? undefined : true}
                  className="relative block aspect-[1495/812] w-full shrink-0 snap-start overflow-hidden bg-wash"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 720px, (min-width: 768px) 680px, 92vw"
                    quality={90}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="object-cover object-top"
                  />
                  <span className="sr-only"> (opens full size in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Caption and controls */}
        <div className="lg:col-start-1 lg:row-start-2 lg:self-end">
          <div aria-live="polite" className="border-t border-line pt-5">
            <p className="text-[13px] font-semibold text-muted">
              Screen {slide + 1} of {shots.length}
            </p>
            <p className="mt-1.5 text-[16px] leading-[1.5] text-ink">{shot.caption}</p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center" aria-label="Screens" role="group">
              {shots.map((item, index) => (
                <button
                  key={item.src + item.caption}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Screen ${index + 1}`}
                  aria-current={index === slide ? "true" : undefined}
                  className="group inline-flex size-6 cursor-pointer items-center justify-center"
                >
                  <span
                    className={`block h-2 rounded-pill transition-all duration-300 ${
                      index === slide ? "w-5 bg-navy" : "w-2 bg-line-strong group-hover:bg-steel"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={previous}
                disabled={step === 0 && slide === 0}
                aria-label="Previous screen"
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--color-ink)] disabled:cursor-default disabled:opacity-40 disabled:hover:shadow-[inset_0_0_0_1px_var(--color-line-strong)]"
              >
                <Arrow className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={next}
                disabled={lastStep && lastSlide}
                aria-label={nextLabel}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-pill bg-navy px-4 text-[14px] font-semibold text-white transition-colors hover:bg-navy-deep disabled:cursor-default disabled:opacity-40 disabled:hover:bg-navy"
              >
                {lastSlide && !lastStep ? <span aria-hidden="true">{chapters[step + 1].label}</span> : null}
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
