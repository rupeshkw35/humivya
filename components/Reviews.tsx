"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, MessageSquareQuote, Star } from "lucide-react";
import data from "../data/content.json";
import type { ContentData } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.Reviews.variants.AbegChopReviews1;

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const items = content.items;

// The list is rendered three times (before, middle, after). The scroller always rests
// in the middle copy and is silently moved back after it drifts into a neighbouring copy.
const COPIES = [0, 1, 2];

const PREV_LABEL = "Previous reviews";
const NEXT_LABEL = "Next reviews";

export default function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0 });
  const [dragging, setDragging] = useState(false);

  const measure = useCallback(() => {
    const el = trackRef.current;
    const n = items.length;
    if (!el || n === 0) return null;
    const kids = el.children;
    if (kids.length < n * 2) return null;
    const first = kids[0] as HTMLElement;
    const second = kids[1] as HTMLElement;
    const nextSet = kids[n] as HTMLElement;
    return {
      el,
      step: second.offsetLeft - first.offsetLeft,
      setWidth: nextSet.offsetLeft - first.offsetLeft,
    };
  }, []);

  // Jump back into the middle copy once scrolling has settled. The jump is exactly one
  // copy wide, so the visible cards do not change.
  const recenter = useCallback(() => {
    if (drag.current.active) return;
    const m = measure();
    if (!m) return;
    const { el, setWidth } = m;
    if (el.scrollLeft < setWidth * 0.5) el.scrollLeft += setWidth;
    else if (el.scrollLeft >= setWidth * 1.5) el.scrollLeft -= setWidth;
  }, [measure]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let lastWidth = 0;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (width === lastWidth) return;
      lastWidth = width;
      const m = measure();
      if (m) el.scrollLeft = m.setWidth;
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [measure]);

  const onScroll = () => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(recenter, 140);
  };

  const go = (dir: 1 | -1) => {
    const m = measure();
    if (!m) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    m.el.scrollBy({ left: dir * m.step, behavior: reduce ? "auto" : "smooth" });
  };

  // Touch and trackpad swipes are native. Mouse dragging is added by hand.
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft };
    el.style.scrollSnapType = "none";
    el.setPointerCapture(e.pointerId);
    setDragging(true);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!drag.current.active || !el) return;
    el.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
  };

  const endDrag = () => {
    const el = trackRef.current;
    if (!drag.current.active || !el) return;
    drag.current.active = false;
    setDragging(false);
    el.style.scrollSnapType = "";
    const m = measure();
    if (m && m.step > 0) {
      el.scrollTo({ left: Math.round(el.scrollLeft / m.step) * m.step, behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="reviews" className="relative w-full scroll-mt-24 overflow-hidden bg-[#FDF7EC] py-14 md:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          {/* Header */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mx-auto flex max-w-[640px] flex-col items-center text-center"
          >
            <motion.div variants={rise} className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316]">
                <MessageSquareQuote size={15} />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1E2433]">
                {content.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              variants={rise}
              className="mt-5 text-[clamp(1.875rem,5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-[#1E2433]"
            >
              {`${content.headingPrefix} ${content.headingHighlight} ${content.headingSuffix}`}
            </motion.h2>

            <motion.p variants={rise} className="mt-5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              {content.description}
            </motion.p>
          </motion.div>

          {/* Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease }}
            className="mt-10"
          >
            <div
              ref={trackRef}
              role="region"
              aria-roledescription="carousel"
              aria-label={content.eyebrow}
              onScroll={onScroll}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className={`relative flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                dragging ? "cursor-grabbing select-none" : "md:cursor-grab"
              }`}
            >
              {COPIES.map((copy) =>
                items.map((review) => (
                  <article
                    key={`${copy}-${review.name}-${review.location}`}
                    aria-hidden={copy === 1 ? undefined : true}
                    className="flex shrink-0 basis-[85%] snap-start flex-col justify-between rounded-[22px] bg-[#F8EEDC] p-6 md:basis-[calc((100%_-_1rem)/2)] md:p-7 lg:basis-[calc((100%_-_2rem)/3)]"
                  >
                    <div>
                      <div
                        className="flex items-center gap-0.5"
                        role="img"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            aria-hidden="true"
                            className={
                              i < review.rating
                                ? "fill-[#F97316] text-[#F97316]"
                                : "fill-[#E7D8BC] text-[#E7D8BC]"
                            }
                          />
                        ))}
                      </div>

                      <p className="mt-4 text-[15px] leading-relaxed text-[#1E2433]">
                        {`\u201C${review.quote}\u201D`}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-[#E7D8BC] pt-5">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#E7D8BC]">
                        <Image
                          src={review.avatar}
                          alt=""
                          fill
                          sizes="40px"
                          draggable={false}
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-[#1E2433]">{review.name}</h3>
                        <p className="text-xs text-[#4B5563]">{`${review.role}, ${review.location}`}</p>
                      </div>
                      {review.mealsShared && (
                        <p className="ml-auto shrink-0 text-xs font-semibold text-[#F97316]">
                          {review.mealsShared}
                        </p>
                      )}
                    </div>
                  </article>
                )),
              )}
            </div>

            {/* Arrows */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={PREV_LABEL}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E7D8BC] text-[#1E2433] transition-colors duration-300 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={NEXT_LABEL}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E7D8BC] text-[#1E2433] transition-colors duration-300 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}