"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig, type Variants } from "framer-motion";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";
import data from "../data/content.json";
import type { ContentData } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.Faq.variants.AbegChopFaq1;

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function Faq() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(content.items[0]?.question ?? null);

  return (
    <MotionConfig reducedMotion="user">
      <section id="faq" className="relative w-full scroll-mt-24 overflow-hidden bg-[#FDF7EC] py-14 md:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.15fr] lg:gap-16">
            {/* Intro + support: static, so opening a question never moves it */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="self-start"
            >
              <motion.div variants={rise} className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316]">
                  <HelpCircle size={15} />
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

              <motion.p variants={rise} className="mt-5 max-w-md text-sm leading-relaxed text-[#4B5563] sm:text-base">
                {content.description}
              </motion.p>

              <motion.div variants={rise} className="mt-8 rounded-[22px] bg-[#F8EEDC] p-6">
                <h3 className="text-base font-semibold text-[#1E2433]">{content.supportTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{content.supportDescription}</p>
                <motion.a
                  href={content.buttonHref}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.25, ease }}
                  className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#F97316] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(249,115,22,0.9)] transition-colors duration-300 hover:bg-[#EA6A0C]"
                >
                  {content.button}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Accordion */}
            <div className="border-t border-[#E7D8BC]">
              {content.items.map((item, idx) => {
                const isOpen = openQuestion === item.question;
                const panelId = `faq-panel-${idx}`;

                return (
                  <div key={item.question} className="border-b border-[#E7D8BC]">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenQuestion(isOpen ? null : item.question)}
                        className="group flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                      >
                        <span
                          className={`text-base font-semibold leading-snug transition-colors duration-300 sm:text-[17px] ${
                            isOpen ? "text-[#F97316]" : "text-[#1E2433] group-hover:text-[#F97316]"
                          }`}
                        >
                          {item.question}
                        </span>
                        <motion.span
                          aria-hidden="true"
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3, ease }}
                          className={`flex h-5 w-5 shrink-0 items-center justify-center ${
                            isOpen ? "text-[#F97316]" : "text-[#4B5563]"
                          }`}
                        >
                          <ChevronDown size={18} />
                        </motion.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[560px] pb-5 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}