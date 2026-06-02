"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = ["HOME", "SHOP", "ABOUT", "FAQS", "CONTACT"];

/* Cart / bag glyph */
function BagIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 7h12l1 13H5L6 7Z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}

/* ----------------------------------------------------------------------------
   Navbar
   Sticky. Transparent over the hero, then fades to a solid blurred bar once the
   user scrolls past 80px. Collapses to a hamburger + full-screen menu on mobile.
---------------------------------------------------------------------------- */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open
          ? "border-b border-white/10 bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        {/* Left — wordmark (transparent white logo-2). object-cover crops the
            logo art's large transparent padding so it reads big in the bar. */}
        <a href="#top" className="block shrink-0" aria-label="Cathedral Attire home">
          <span className="relative block h-12 w-48 overflow-hidden md:h-16 md:w-64">
            <img
              src="/logo-2.png"
              alt="Cathedral Attire"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </span>
        </a>

        {/* Center — primary nav (desktop) */}
        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="nav-link font-body text-xs font-bold uppercase tracking-widest text-bone/90 hover:text-white"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Right — account + cart (desktop) */}
        <div className="hidden items-center gap-6 lg:flex">
          <a
            href="#login"
            className="font-body text-xs font-bold uppercase tracking-widest text-bone underline decoration-acid decoration-2 underline-offset-4 hover:text-acid"
          >
            LOGIN
          </a>
          <button aria-label="Open cart" className="text-bone transition-colors hover:text-acid">
            <BagIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-5 lg:hidden">
          <button aria-label="Open cart" className="text-bone hover:text-acid">
            <BagIcon className="h-6 w-6" />
          </button>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative h-6 w-7 text-bone"
          >
            <span
              className={`absolute left-0 h-0.5 w-7 bg-current transition-all duration-300 ${
                open ? "top-3 rotate-45" : "top-1"
              }`}
            />
            <span
              className={`absolute left-0 top-3 h-0.5 w-7 bg-current transition-all duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-7 bg-current transition-all duration-300 ${
                open ? "top-3 -rotate-45" : "top-5"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden"
          >
            <ul className="flex flex-col gap-1 border-t border-white/10 bg-ink/95 px-6 py-6 backdrop-blur-md">
              {LINKS.concat("LOGIN").map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-3xl tracking-wide text-bone hover:text-acid"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
