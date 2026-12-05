"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, MotionConfig, type Variants } from "framer-motion";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send, type LucideIcon } from "lucide-react";
import data from "../data/content.json";
import type { ContactChannelIcon, ContentData } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.Contact.variants.AbegChopContact1;

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const iconMap: Record<ContactChannelIcon, LucideIcon> = {
  mail: Mail,
  phone: Phone,
  mapPin: MapPin,
  clock: Clock,
};

const inputClass =
  "mt-1.5 w-full rounded-[14px] border border-transparent bg-[#FDF7EC] px-4 py-3 text-sm text-[#1E2433] placeholder:text-[#4B5563]/60 transition-colors duration-300 focus:border-[#F97316] focus:outline-none";

export default function Contact() {
  const [selectedTopic, setSelectedTopic] = useState<string>(content.topics[0] ?? "Donate Food");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setLocation("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className="relative w-full scroll-mt-24 overflow-hidden bg-[#FDF7EC] py-14 md:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            {/* Intro + channels */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.div variants={rise} className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316]">
                  <Mail size={15} />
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

              <motion.p variants={rise} className="mt-5 max-w-lg text-sm leading-relaxed text-[#4B5563] sm:text-base">
                {content.description}
              </motion.p>

              <motion.ul variants={rise} className="mt-8 max-w-lg border-t border-[#E7D8BC]">
                {content.channels.map((channel) => {
                  const Icon = iconMap[channel.icon];
                  const inner = (
                    <>
                      <Icon size={18} className="mt-0.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="block text-xs text-[#4B5563]">{channel.label}</span>
                        <span className="mt-0.5 block break-words text-sm font-semibold text-[#1E2433]">
                          {channel.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={channel.label} className="border-b border-[#E7D8BC]">
                      {channel.href ? (
                        <a
                          href={channel.href}
                          className="flex items-start gap-3.5 py-4 transition-colors duration-300 hover:text-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-start gap-3.5 py-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </motion.ul>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease }}
              className="rounded-[24px] bg-[#F8EEDC] p-6 md:p-8"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="flex flex-col items-center py-10 text-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F97316]/10 text-[#F97316]">
                      <CheckCircle2 size={28} />
                    </span>
                    <h3 className="mt-5 text-2xl font-semibold text-[#1E2433]">{content.successTitle}</h3>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#4B5563]">
                      {content.successDescription}
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-7 rounded-full px-6 py-3 text-sm font-semibold text-[#1E2433] transition-colors duration-300 hover:bg-[#FDF7EC] hover:text-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                    >
                      {content.resetButton}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="text-xl font-semibold text-[#1E2433] md:text-2xl">{content.formTitle}</h3>
                      <p className="mt-1.5 text-sm text-[#4B5563]">{content.formSubtitle}</p>
                    </div>

                    {/* Topics */}
                    <div>
                      <span className="block text-xs font-semibold text-[#1E2433]">{content.topicLabel}</span>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {content.topics.map((topic) => {
                          const isActive = selectedTopic === topic;
                          return (
                            <button
                              key={topic}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => setSelectedTopic(topic)}
                              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] sm:text-sm ${
                                isActive
                                  ? "bg-[#F97316] text-white"
                                  : "bg-[#FDF7EC] text-[#4B5563] hover:text-[#1E2433]"
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1E2433]">
                          {content.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={content.namePlaceholder}
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1E2433]">
                          {content.emailLabel}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={content.emailPlaceholder}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-location" className="block text-xs font-semibold text-[#1E2433]">
                        {content.locationLabel}
                      </label>
                      <input
                        id="contact-location"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder={content.locationPlaceholder}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1E2433]">
                        {content.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={content.messagePlaceholder}
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2, ease }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(249,115,22,0.9)] transition-colors duration-300 hover:bg-[#EA6A0C]"
                    >
                      {content.submitButton}
                      <Send size={15} />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}