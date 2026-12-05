"use client";

import Image from "next/image";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { ChevronRight } from "lucide-react";
import data from "../data/content.json";
import type { ContentData, HeroGalleryItem } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.Hero.variants.AbegChopHero1;

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const wordReveal: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.8, ease } },
};

const headingStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
};

function GalleryCard({ item }: { item: HeroGalleryItem }) {
  return (
    // The gap between image and caption matches the gap between columns (gap-3 / lg:gap-4).
    <motion.figure
      variants={rise}
      className="flex w-[62%] shrink-0 snap-start flex-col gap-3 sm:w-[38%] md:w-[30%] lg:w-auto lg:shrink lg:gap-4"
    >
      <div
        className={`group relative w-full overflow-hidden rounded-[12px] ${
          item.height === "short" ? "aspect-[132/139]" : "aspect-[132/197]"
        }`}
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(min-width: 1280px) 246px, (min-width: 1024px) 18vw, (min-width: 768px) 30vw, (min-width: 640px) 38vw, 62vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
        {item.overlay && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <p className="absolute inset-x-4 bottom-4 text-sm font-medium leading-snug text-white md:text-base">
              {item.overlay}
            </p>
          </>
        )}
      </div>
      {item.caption && (
        <motion.figcaption
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3, ease }}
          className="flex items-center rounded-[12px] bg-[#4CAF50] px-4 py-4 text-sm font-medium leading-snug text-white md:text-base lg:aspect-[132/73] lg:px-5"
        >
          {item.caption}
        </motion.figcaption>
      )}
    </motion.figure>
  );
}

export default function Hero() {
  const headingLines = [content.headingLine1, content.headingLine2];

  return (
    <MotionConfig reducedMotion="user">
      <section id="how-it-works" className="relative w-full scroll-mt-24 overflow-hidden bg-[#FDF7EC] py-10 md:py-12">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="flex flex-col items-center justify-center gap-2.5 sm:flex-row"
            >
              <div className="flex -space-x-2">
                {content.avatars.map((src, i) => (
                  <motion.span
                    key={src}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease }}
                    className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-[#FDF7EC] bg-[#E7D8BC]"
                  >
                    <Image src={src} alt="" fill sizes="28px" className="object-cover" />
                  </motion.span>
                ))}
              </div>
              <p className="max-w-[320px] text-balance text-xs leading-snug text-[#4B5563] sm:max-w-none sm:text-left md:text-[13px]">
                {content.badgeText}
              </p>
            </motion.div>

            <motion.h1
              variants={headingStagger}
              initial="hidden"
              animate="show"
              className="mt-3 text-balance text-[clamp(2rem,7.2vw,3.75rem)] font-semibold leading-[1.1] tracking-tight text-[#1E2433] sm:mt-4"
            >
              {headingLines.map((line, li) => {
                const words = line.split(" ");
                return (
                  <span key={li} className="block">
                    {words.map((word, wi) => (
                      <span key={`${li}-${wi}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                        <motion.span variants={wordReveal} className="inline-block">
                          {word}
                          {wi < words.length - 1 ? "\u00A0" : ""}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                );
              })}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8, ease }}
              className="mt-3 max-w-[560px] text-balance text-sm leading-relaxed text-[#4B5563] sm:text-base md:text-lg"
            >
              {content.descriptionLine1} {content.descriptionLine2}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8, ease }}
              className="mt-5 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-6 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
            >
              <motion.a
                href={content.primaryButtonHref}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease }}
                className="rounded-full bg-[#F97316] px-8 py-3.5 text-center text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(249,115,22,0.9)] transition-colors duration-300 hover:bg-[#EA6A0C]"
              >
                {content.primaryButton}
              </motion.a>
              <motion.a
                href={content.secondaryButtonHref}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease }}
                className="group inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E7D8BC] bg-white/70 px-7 py-3.5 text-sm font-medium text-[#1E2433] transition-colors duration-300 hover:bg-white"
              >
                {content.secondaryButton}
                <ChevronRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="-mx-6 mt-8 flex snap-x snap-mandatory items-end gap-3 overflow-x-auto px-6 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:mt-10 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {content.gallery.map((item) => (
              <GalleryCard key={item.image} item={item} />
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}