"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import data from "../data/content.json";
import type { ContentData } from "../data/type";

const content = (data as unknown as ContentData).AbegChop.sections.Header.variants.AbegChopHeader1;

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function extractHashId(href: string): string | null {
  const idx = href.indexOf("#");
  return idx !== -1 ? href.slice(idx + 1) : null;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [activeId, setActiveId] = useState<string | null>("how-it-works");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = content.links
      .map((l) => extractHashId(l.href))
      .filter((id): id is string => Boolean(id));

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));

    const onScrollTop = () => {
      if (window.scrollY < 160) {
        setActiveId("how-it-works");
      }
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = extractHashId(href);
    if (!id) {
      setOpen(false);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      setActiveId(id);
      setOpen(false);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    } else {
      setOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease }}
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-[#E7D8BC]/70 bg-[#FDF7EC]/80 backdrop-blur-md"
          : "border-b border-transparent bg-[#FDF7EC]"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-6 py-3 lg:px-8">
        <motion.a
          href={content.logoHref}
          whileHover={{ x: 2 }}
          transition={{ duration: 0.3, ease }}
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#1E2433] md:text-xl"
        >
          {content.logoImage && (
            <Image
              src={content.logoImage}
              alt={content.logoText}
              width={340}
              height={340}
              priority
              className="h-14 w-auto shrink-0 object-contain transition-transform duration-500 ease-out group-hover:rotate-[-6deg] group-hover:scale-105 md:h-16 lg:h-20"
            />
          )}
        </motion.a>

        <nav
          onMouseLeave={() => setHovered(null)}
          className="hidden rounded-[14px] border border-[#E7D8BC] bg-[#F8EEDC] p-1.5 shadow-[0_6px_18px_-10px_rgba(120,90,40,0.35),inset_0_1px_0_rgba(255,255,255,0.7)] md:block"
        >
          <ul className="flex items-center">
            {content.links.map((link, i) => {
              const linkId = extractHashId(link.href);
              const isActive = linkId !== null && activeId === linkId;
              const showPill = hovered === i || (hovered === null && (isActive || (activeId === null && link.active)));

              return (
                <li key={link.name} className="relative">
                  <a
                    href={link.href}
                    onMouseEnter={() => setHovered(i)}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative z-10 block px-3.5 py-2.5 text-[13px] font-medium transition-colors duration-200 lg:px-5 ${
                      isActive ? "font-semibold text-[#F97316]" : "text-[#1E2433]"
                    }`}
                  >
                    {link.name}
                  </a>
                  {showPill && (
                    <motion.span
                      layoutId="abegchop-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-[10px] bg-white/90 shadow-sm"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <motion.a
            href={content.buttonHref}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease }}
            className="hidden rounded-full bg-[#F97316] px-6 py-3 text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(249,115,22,0.8)] transition-colors duration-300 hover:bg-[#EA6A0C] md:inline-flex"
          >
            {content.button}
          </motion.a>

          <button
            type="button"
            aria-label={open ? content.closeMenuLabel : content.openMenuLabel}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#E7D8BC] bg-[#F8EEDC] text-[#1E2433] md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                transition={{ duration: 0.2 }}
                className="absolute"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden border-t border-[#E7D8BC]/70 bg-[#FDF7EC] md:hidden"
          >
            <ul className="mx-auto flex max-w-[1280px] flex-col gap-1 px-6 py-5">
              {content.links.map((link, i) => {
                const linkId = extractHashId(link.href);
                const isActive = linkId !== null && activeId === linkId;
                return (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.08, duration: 0.4, ease }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`block rounded-xl px-4 py-3 text-base transition-colors duration-300 ${
                        isActive
                          ? "bg-[#F8EEDC] font-semibold text-[#F97316]"
                          : "font-medium text-[#1E2433] hover:bg-[#F8EEDC]"
                      }`}
                    >
                      {link.name}
                    </a>
                  </motion.li>
                );
              })}
              <motion.li
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4, ease }}
                className="pt-3"
              >
                <a
                  href={content.buttonHref}
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center rounded-full bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white"
                >
                  {content.button}
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}