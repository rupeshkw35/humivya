"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView, type Variants } from "framer-motion";
import {
  AudioWaveform,
  Hourglass,
  Link2,
  Pill,
  Star,
  Zap,
  type LucideIcon,
} from "lucide-react";
import data from "../data/content.json";
import type { ContentData, ImpactStat } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.Impact.variants.AbegChopImpact1;

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const iconMap: Record<string, LucideIcon> = {
  capsule: Pill,
  hourglass: Hourglass,
  boltshift: Zap,
  alphawave: AudioWaveform,
  interlock: Link2,
};

const wavePath = `M0 70 ${"a80 50 0 0 1 160 0 ".repeat(9)}V120 H0 Z`;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

function Counter({ stat }: { stat: ImpactStat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);
  const decimals = stat.decimals ?? 0;

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, stat.value, {
      duration: 1.8,
      ease,
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, stat.value]);

  return (
    <span ref={ref}>
      {stat.prefix}
      {display.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {stat.suffix}
    </span>
  );
}

function Asterisk() {
  const bars = [0, 45, 90, 135];
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <g transform="translate(4 4)" fill="#fff" stroke="#fff" strokeWidth="5">
        {bars.map((deg) => (
          <rect key={deg} x="43" y="6" width="14" height="88" rx="7" transform={`rotate(${deg} 50 50)`} />
        ))}
      </g>
      <g fill="#E8704A">
        {bars.map((deg) => (
          <rect key={deg} x="43" y="6" width="14" height="88" rx="7" transform={`rotate(${deg} 50 50)`} />
        ))}
      </g>
    </svg>
  );
}

function Sparkle() {
  const d = "M50 8 C56 32 68 44 92 50 C68 56 56 68 50 92 C44 68 32 56 8 50 C32 44 44 32 50 8Z";
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <path
        d={d}
        transform="translate(4 4)"
        fill="#fff"
        stroke="#fff"
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <path d={d} fill="#4DBE5A" stroke="#4DBE5A" strokeWidth="16" strokeLinejoin="round" />
    </svg>
  );
}

export default function Impact() {
  const track = [...content.partners, ...content.partners];

  return (
    <section id="impact" className="relative w-full scroll-mt-24 overflow-hidden bg-white">
      <div className="relative bg-gradient-to-b from-[#FFEFC4] via-[#FFF6E2] to-[#FFFDF8] pb-[70px] pt-18">
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
          className="pointer-events-none absolute left-[6%] top-14 hidden h-24 w-24 md:block lg:left-[11%] lg:h-28 lg:w-28"
        >
          <Asterisk />
        </motion.div>
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
          className="pointer-events-none absolute right-[6%] top-28 hidden h-20 w-20 md:block lg:right-[10%] lg:h-24 lg:w-24"
        >
          <Sparkle />
        </motion.div>

        <div className="pointer-events-none absolute -left-10 bottom-[120px] h-28 w-48 rounded-t-full bg-[#F8C24A]" />
        <div className="pointer-events-none absolute -right-10 bottom-[110px] h-36 w-52 rounded-t-full bg-[#F5B53C]" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mx-auto flex max-w-[640px] flex-col items-center text-center"
          >
            <motion.p
              variants={rise}
              className="text-2xl font-bold leading-snug tracking-tight text-[#2A1F0E] md:text-[30px]"
            >
              {`\u201C${content.quote}\u201D`}
            </motion.p>

            <motion.div variants={rise} className="mt-7 flex items-center gap-2.5">
              <div className="flex -space-x-2">
                {content.avatars.map((src) => (
                  <span
                    key={src}
                    className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-[#FFF6E2] bg-[#E7D8BC]"
                  >
                    <Image src={src} alt="" fill sizes="28px" className="object-cover" />
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={11} className="fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>
              <span className="text-[11px] text-[#5B4A2E]">
                {content.rating} · {content.ratingLabel}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease }}
            className="relative mt-16 overflow-hidden rounded-[22px] bg-[#FDE47A] px-6 pb-16 pt-9 md:px-10 lg:pb-20 lg:pt-10"
          >
            <div className="pointer-events-none absolute -left-14 -top-14 h-48 w-48 rounded-full bg-[#F9D751]/70" />
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="relative grid grid-cols-2 items-center gap-x-6 gap-y-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]"
            >
              <motion.div variants={rise} className="col-span-2 lg:col-span-1">
                <h2 className="text-3xl font-bold tracking-tight text-[#2A1F0E] md:text-4xl">
                  {content.metricsTitle}
                </h2>
                <p className="mt-3 max-w-[300px] text-xs leading-relaxed text-[#5B4A2E]">
                  {content.metricsDescription}
                </p>
              </motion.div>
              {content.stats.map((stat) => (
                <motion.div key={stat.label} variants={rise}>
                  <p className="text-4xl font-bold tracking-tight text-[#2A1F0E] md:text-5xl">
                    <Counter stat={stat} />
                  </p>
                  <p className="mt-2 text-xs text-[#5B4A2E]">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-20 h-[90px] w-full md:h-[110px]"
          aria-hidden="true"
        >
          <path d={wavePath} fill="#fff" />
        </svg>
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-6 pb-18 pt-6 lg:px-8">
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, ease: "linear", repeat: Infinity }}
            className="flex w-max items-center gap-16 pr-16"
          >
            {track.map((partner, i) => {
              const Icon = iconMap[partner.icon] ?? Pill;
              return (
                <div key={`${partner.name}-${i}`} className="flex items-center gap-2 text-[#A3A3A3]">
                  <Icon size={20} />
                  <span className="text-base font-semibold">{partner.name}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}