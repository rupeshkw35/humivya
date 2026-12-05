"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, MotionConfig, type Variants } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import data from "../data/content.json";
import type { ContentData } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.Contact.variants.AbegChopContact1;

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

export default function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailChannel = content.channels.find((c) => c.icon === "mail");
  const phoneChannel = content.channels.find((c) => c.icon === "phone");
  const addressChannel = content.channels.find((c) => c.icon === "mapPin");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setBusinessName("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className="relative w-full scroll-mt-24 overflow-hidden bg-[#FDF7EC]">
        {/* Top Atmospheric Banner + Floating Form Card */}
        <div className="relative overflow-hidden bg-[#1E2433] py-16 md:py-24">
          {/* Background image with warm theme-matched overlay */}
          <Image
            src="/contact.webp"
            alt="Community sharing a meal"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1E2433]/95 via-[#1E2433]/80 to-[#F97316]/45" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#F97316]/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 top-10 h-64 w-64 rounded-full bg-[#FDE47A]/20 blur-3xl" />

          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              {/* Left Copy */}
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="max-w-lg"
              >
                <motion.p
                  variants={rise}
                  className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FDE47A]"
                >
                  ( {content.eyebrow} )
                </motion.p>

                <motion.h2
                  variants={rise}
                  className="mt-4 text-[clamp(2.25rem,5.5vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-white"
                >
                  <span className="block">Get in Touch</span>
                  <span className="block">With Us</span>
                </motion.h2>

                <motion.p
                  variants={rise}
                  className="mt-5 text-sm leading-relaxed text-white/85 sm:text-base"
                >
                  {content.description}
                </motion.p>
              </motion.div>

              {/* Right Floating Form Card */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease }}
                className="rounded-[24px] bg-white p-6 shadow-[0_24px_60px_-20px_rgba(15,20,30,0.45)] ring-8 ring-white/20 sm:p-8"
              >
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease }}
                      className="flex flex-col items-center py-12 text-center"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#4CAF50]/15 text-[#2E8B3A]">
                        <CheckCircle2 size={32} />
                      </span>
                      <h3 className="mt-5 text-2xl font-semibold text-[#1E2433]">{content.successTitle}</h3>
                      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#4B5563]">
                        {content.successDescription}
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-7 rounded-full border border-[#E7D8BC] bg-[#F8EEDC] px-6 py-3 text-sm font-semibold text-[#1E2433] transition-colors duration-300 hover:border-[#F97316] hover:text-[#F97316]"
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
                      className="space-y-4"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-first-name" className="block text-xs font-semibold text-[#1E2433]">
                            First Name
                          </label>
                          <input
                            id="contact-first-name"
                            type="text"
                            required
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="Your first name"
                            className="mt-1.5 w-full rounded-[12px] border border-[#E7D8BC] bg-[#FDF7EC]/60 px-3.5 py-2.5 text-sm text-[#1E2433] placeholder:text-[#4B5563]/60 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                          />
                        </div>

                        <div>
                          <label htmlFor="contact-last-name" className="block text-xs font-semibold text-[#1E2433]">
                            Last Name
                          </label>
                          <input
                            id="contact-last-name"
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Your last name"
                            className="mt-1.5 w-full rounded-[12px] border border-[#E7D8BC] bg-[#FDF7EC]/60 px-3.5 py-2.5 text-sm text-[#1E2433] placeholder:text-[#4B5563]/60 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#1E2433]">
                            Phone Number
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Your phone number"
                            className="mt-1.5 w-full rounded-[12px] border border-[#E7D8BC] bg-[#FDF7EC]/60 px-3.5 py-2.5 text-sm text-[#1E2433] placeholder:text-[#4B5563]/60 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                          />
                        </div>

                        <div>
                          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1E2433]">
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Your email address"
                            className="mt-1.5 w-full rounded-[12px] border border-[#E7D8BC] bg-[#FDF7EC]/60 px-3.5 py-2.5 text-sm text-[#1E2433] placeholder:text-[#4B5563]/60 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-business" className="block text-xs font-semibold text-[#1E2433]">
                          NGO / Organization Name
                        </label>
                        <input
                          id="contact-business"
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="Your NGO, shelter, or organization name"
                          className="mt-1.5 w-full rounded-[12px] border border-[#E7D8BC] bg-[#FDF7EC]/60 px-3.5 py-2.5 text-sm text-[#1E2433] placeholder:text-[#4B5563]/60 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1E2433]">
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your NGO, food drive, or volunteer inquiry"
                          className="mt-1.5 w-full resize-none rounded-[12px] border border-[#E7D8BC] bg-[#FDF7EC]/60 px-3.5 py-2.5 text-sm text-[#1E2433] placeholder:text-[#4B5563]/60 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                        />
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.2, ease }}
                        className="mt-2 w-full rounded-full bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(249,115,22,0.85)] transition-colors duration-300 hover:bg-[#EA6A0C]"
                      >
                        Submit
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom "Our NGO Hubs" Strip matching reference */}
        <div className="bg-[#FDF7EC] py-12 md:py-16">
          <div className="mx-auto grid w-full max-w-[1280px] items-start gap-8 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-8">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#1E2433] md:text-3xl">
                Our NGO Headquarters
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#4B5563]">
                Partner NGOs, volunteers, and community donors are always welcome to visit our hub.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F97316]">
                  TEXAS • UNITED STATES
                </p>
                <p className="mt-1.5 flex items-start gap-2.5 text-xl font-semibold leading-snug text-[#1E2433] md:text-2xl">
                  <MapPin size={20} className="mt-1 shrink-0 text-[#F97316]" />
                  <span>{addressChannel?.value ?? "742 Evergreen Terrace, Austin, TX 78701, USA"}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                {emailChannel && (
                  <a
                    href={emailChannel.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E7D8BC] bg-[#F8EEDC] px-4 py-2 text-sm font-semibold text-[#1E2433] transition-colors duration-200 hover:border-[#F97316] hover:text-[#F97316]"
                  >
                    <Mail size={15} className="text-[#F97316]" />
                    {emailChannel.value}
                  </a>
                )}
                {phoneChannel && (
                  <a
                    href={phoneChannel.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E7D8BC] bg-[#F8EEDC] px-4 py-2 text-sm font-semibold text-[#1E2433] transition-colors duration-200 hover:border-[#F97316] hover:text-[#F97316]"
                  >
                    <Phone size={15} className="text-[#4CAF50]" />
                    {phoneChannel.value}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
