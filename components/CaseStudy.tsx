"use client";

import Image from "next/image";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import data from "../data/content.json";
import type { ContentData } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.CaseStudy.variants.AbegChopCaseStudy1;

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function CaseStudy() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="case-studies" className="w-full scroll-mt-24 bg-[#FDF7EC] py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1120px] px-6 lg:px-8">
          {/* Header */}
          <motion.header
            variants={rise}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2E7D32]">{content.eyebrow}</p>
            <h2 className="mt-4 text-[clamp(1.875rem,4.5vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-[#1E2433]">
              {content.headingPrefix} <span className="text-[#EA6A0C]">{content.headingHighlight}</span>{" "}
              {content.headingSuffix}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">{content.description}</p>
          </motion.header>

          {/* Stories */}
          <div className="mt-12 md:mt-16">
            {content.items.map((item, index) => (
              <motion.article
                key={item.id}
                variants={rise}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="grid gap-8 border-t border-[#1E2433]/10 py-12 md:grid-cols-2 md:gap-14 md:py-16"
              >
                {/* Photo: switches side on every other story */}
                <div
                  className={`relative aspect-[4/3] w-full self-start overflow-hidden rounded-2xl bg-[#EFE5D0] ${
                    index % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1120px) 500px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#4B5563]">
                    <span className="text-[#2E7D32]">{item.category}</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    {item.location}
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold leading-snug text-[#1E2433] md:text-[1.75rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#4B5563]">{item.summary}</p>

                  <div className="mt-7 space-y-5">
                    <div className="border-l-2 border-[#F97316] pl-4">
                      <h4 className="text-sm font-semibold text-[#1E2433]">{content.challengeLabel}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">{item.challenge}</p>
                    </div>
                    <div className="border-l-2 border-[#4CAF50] pl-4">
                      <h4 className="text-sm font-semibold text-[#1E2433]">{content.solutionLabel}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">{item.solution}</p>
                    </div>
                  </div>

                  {/* Impact numbers */}
                  <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
                    {item.metrics.map((metric) => (
                      <div key={metric.label} className="flex flex-col-reverse">
                        <dt className="mt-1 text-xs text-[#4B5563]">{metric.label}</dt>
                        <dd className="text-3xl font-semibold tracking-tight text-[#1E2433]">{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </motion.article>
            ))}
          </div>

          {/* One call to action for the whole section */}
          <div className="border-t border-[#1E2433]/10 pt-12 text-center">
            <a
              href={content.ctaHref}
              className="group inline-flex items-center gap-2 rounded-full bg-[#1E2433] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
            >
              {content.ctaLabel}
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}