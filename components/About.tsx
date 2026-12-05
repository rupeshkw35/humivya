"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, MotionConfig, useInView, type Variants } from "framer-motion";
import { ChevronRight, HeartHandshake, ShoppingBasket, Truck, type LucideIcon } from "lucide-react";
import data from "../data/content.json";
import type { AboutIcon, ContentData } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.About.variants.AbegChopAbout1;

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const iconMap: Record<AboutIcon, LucideIcon> = {
  basket: ShoppingBasket,
  truck: Truck,
  handshake: HeartHandshake,
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="relative w-full scroll-mt-24 overflow-hidden bg-[#FDF7EC] py-14 md:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            {/* Images + stat */}
            <div className="relative mx-auto w-full max-w-[560px] pb-10 lg:max-w-none">
              <motion.div
                initial={{ clipPath: "inset(0 0 100% 0 round 22px)" }}
                whileInView={{ clipPath: "inset(0 0 0% 0 round 22px)" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.1, ease }}
                className="relative aspect-[5/6] w-[82%] overflow-hidden rounded-[22px]"
              >
                <Image
                  src={content.mainImage}
                  alt={content.mainImageAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 82vw"
                  className="object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.35, duration: 0.9, ease }}
                className="absolute bottom-0 right-0 aspect-square w-[46%] overflow-hidden rounded-[18px] border-[6px] border-[#FDF7EC]"
              >
                <Image
                  src={content.secondaryImage}
                  alt={content.secondaryImageAlt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 46vw"
                  className="object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.7, ease }}
                className="absolute bottom-0 left-0 rounded-[16px] border-[6px] border-[#FDF7EC] bg-[#F8EEDC] px-5 py-4"
              >
                <p className="text-2xl font-bold leading-none tracking-tight text-[#F97316] md:text-3xl">
                  <Counter value={content.badgeValue} suffix={content.badgeSuffix} />
                </p>
                <p className="mt-1.5 text-xs text-[#4B5563]">{content.badgeLabel}</p>
              </motion.div>
            </div>

            {/* Text */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col items-start"
            >
              <motion.div variants={rise} className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316]">
                  <HeartHandshake size={15} />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1E2433]">
                  {content.eyebrow}
                </span>
              </motion.div>

              <motion.h2
                variants={rise}
                className="mt-5 text-balance text-[clamp(1.875rem,5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-[#1E2433]"
              >
                {`${content.headingPrefix} ${content.headingHighlight} ${content.headingSuffix}`}
              </motion.h2>

              <motion.p
                variants={rise}
                className="mt-5 max-w-[520px] text-sm leading-relaxed text-[#4B5563] sm:text-base"
              >
                {content.description}
              </motion.p>

              <motion.ul variants={rise} className="mt-7 w-full border-t border-[#E7D8BC]">
                {content.values.map((item) => {
                  const Icon = iconMap[item.icon];
                  return (
                    <li key={item.title} className="flex items-start gap-4 border-b border-[#E7D8BC] py-4">
                      <Icon size={20} className="mt-0.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                      <div>
                        <h3 className="text-sm font-semibold text-[#1E2433] md:text-base">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5563] md:text-[13px]">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </motion.ul>

              <motion.div
                variants={rise}
                className="mt-7 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
              >
                <motion.a
                  href={content.primaryButtonHref}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.25, ease }}
                  className="rounded-full bg-[#F97316] px-7 py-3 text-center text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(249,115,22,0.9)] transition-colors duration-300 hover:bg-[#EA6A0C]"
                >
                  {content.primaryButton}
                </motion.a>
                <a
                  href={content.secondaryButtonHref}
                  className="group inline-flex items-center justify-center gap-1.5 rounded-full px-6 py-3 text-sm font-semibold text-[#1E2433] transition-colors duration-300 hover:bg-[#F8EEDC] hover:text-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  {content.secondaryButton}
                  <ChevronRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}