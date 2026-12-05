"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import data from "../data/content.json";
import type { ContentData, FooterSocialIcon } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.Footer.variants.AbegChopFooter1;

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function SocialIcon({ icon }: { icon: FooterSocialIcon }) {
  switch (icon) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
          <path d="M4 4l16 16M20 4L4 20" strokeLinecap="round" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
          <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v5h4v-5h3l1-4h-4V8a1 1 0 0 1 1-1Z" strokeLinejoin="round" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <MotionConfig reducedMotion="user">
      <footer className="w-full bg-[#F8EEDC] text-[#1E2433]">
        <div className="mx-auto w-full max-w-[1280px] px-6 pb-8 pt-14 lg:px-8 lg:pt-16">
          {/* Top grid */}
          <div className="grid gap-10 lg:grid-cols-[1.25fr_1.6fr_1.15fr] lg:gap-12">
            {/* Brand */}
            <div>
              <a href={content.logoHref} className="inline-flex items-center">
                {content.logoImage && (
                  <Image
                    src={content.logoImage}
                    alt={content.logoText}
                    width={340}
                    height={340}
                    className="h-14 w-auto object-contain md:h-16"
                  />
                )}
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4B5563]">{content.tagline}</p>

              <div className="mt-6 flex items-center gap-2.5">
                {content.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF7EC] text-[#1E2433] transition-colors duration-300 hover:bg-[#F97316] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    <SocialIcon icon={social.icon} />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {content.columns.map((column) => (
                <div key={column.title}>
                  <h3 className="text-sm font-semibold text-[#1E2433]">{column.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {column.links.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-sm text-[#4B5563] transition-colors duration-200 hover:text-[#F97316]"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-sm font-semibold text-[#1E2433]">{content.newsletterTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{content.newsletterDescription}</p>

              {subscribed ? (
                <p className="mt-4 flex items-center gap-2.5 text-sm font-medium text-[#F97316]" role="status">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>{content.newsletterSuccess}</span>
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
                  <label htmlFor="footer-email" className="sr-only">
                    {content.newsletterPlaceholder}
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={content.newsletterPlaceholder}
                    className="w-full flex-1 rounded-full border border-transparent bg-[#FDF7EC] px-4 py-2.5 text-sm text-[#1E2433] placeholder:text-[#4B5563]/60 transition-colors duration-300 focus:border-[#F97316] focus:outline-none"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2, ease }}
                    className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(249,115,22,0.85)] transition-colors duration-300 hover:bg-[#EA6A0C]"
                  >
                    {content.newsletterButton}
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E7D8BC] pt-6 text-xs text-[#4B5563] sm:flex-row">
            <p>{content.copyright}</p>

            <p>
              {content.poweredByPrefix}{" "}
              <a
                href={content.poweredByHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1E2433] underline decoration-[#F97316]/60 underline-offset-4 transition-colors duration-200 hover:text-[#F97316]"
              >
                {content.poweredByName}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}