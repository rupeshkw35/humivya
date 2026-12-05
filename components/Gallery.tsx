"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, MotionConfig, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import data from "../data/content.json";
import type { ContentData } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.Gallery.variants.AbegChopGallery1;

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

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const step = useCallback(
    (dir: 1 | -1) =>
      setLightboxIndex((i) => (i === null ? null : (i + dir + items.length) % items.length)),
    [],
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, step]);

  const current = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <MotionConfig reducedMotion="user">
      <section id="gallery" className="relative w-full scroll-mt-24 overflow-hidden bg-[#FDF7EC] py-14 md:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          {/* Header: heading on the left, description on the right */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid items-end gap-6 border-b border-[#E7D8BC] pb-8 md:grid-cols-2 md:gap-12"
          >
            <div>
              <motion.div variants={rise} className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316]">
                  <Images size={15} />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1E2433]">
                  {content.eyebrow}
                </span>
              </motion.div>

              <motion.h2
                variants={rise}
                className="mt-5 text-[clamp(1.875rem,5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-[#1E2433]"
              >
                <span className="block">{content.headingLine1}</span>
                <span className="block">{content.headingLine2}</span>
              </motion.h2>
            </div>

            <motion.p
              variants={rise}
              className="max-w-md text-sm leading-relaxed text-[#4B5563] sm:text-base md:justify-self-end"
            >
              {content.description}
            </motion.p>
          </motion.div>

          {/* Uniform grid: same tile size, caption under every photo */}
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease }}
            className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-4"
          >
            {items.map((item, index) => (
              <li key={`${item.image}-${index}`}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`${content.openLabel}: ${item.imageAlt}`}
                  className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
                >
                  <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#E7D8BC]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover"
                    />
                  </span>
                  <span className="mt-3 block text-xs font-semibold text-[#F97316]">{item.category}</span>
                  <span className="mt-1 line-clamp-2 block text-sm leading-snug text-[#4B5563] transition-colors duration-300 group-hover:text-[#1E2433]">
                    {item.caption}
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {current && lightboxIndex !== null && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={current.imageAlt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2433]/90 p-4 md:p-10"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={content.closeLabel}
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:right-8 md:top-8"
              >
                <X size={20} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label={content.prevLabel}
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:left-8"
              >
                <ChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label={content.nextLabel}
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:right-8"
              >
                <ChevronRight size={22} />
              </button>

              <motion.figure
                key={current.image}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, ease }}
                onClick={(e) => e.stopPropagation()}
                className="flex w-full max-w-[920px] flex-col items-center gap-4"
              >
                <div className="relative h-[62vh] w-full overflow-hidden rounded-[22px]">
                  <Image
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 920px, 100vw"
                    className="object-contain"
                    priority
                  />
                </div>
                <figcaption className="max-w-[560px] text-center text-sm leading-relaxed text-white">
                  {current.caption}
                  <span className="mt-1 block text-xs text-white/60">
                    {lightboxIndex + 1} / {items.length}
                  </span>
                </figcaption>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}