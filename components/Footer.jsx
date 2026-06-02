"use client";

import Marquee from "./Marquee";

const NAV = ["HOME", "SHOP", "ABOUT", "FAQS", "CONTACT"];
const SOCIAL = [
  { name: "Instagram", handle: "@cathedral.attire", href: "#" },
  { name: "TikTok", handle: "@cathedralattire", href: "#" },
];

/* ----------------------------------------------------------------------------
   Footer
   Repeats the wordmark + nav, lists socials, fine print. Topped with a subtle
   reversed marquee to bookend the page.
---------------------------------------------------------------------------- */
export default function Footer() {
  return (
    <footer id="login" className="bg-ink">
      {/* Bookend marquee */}
      <div className="py-6">
        <Marquee text="CATHEDRAL ATTIRE ✦ EARN YOUR CROWN ✦ EST. 2026 ✦" reverse rotate={1} />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Wordmark */}
          <div>
            <span className="relative block h-16 w-60 overflow-hidden">
              <img
                src="/logo-2.png"
                alt="Cathedral Attire"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </span>
            <p className="mt-4 max-w-xs font-marker text-lg text-bone/70">
              Streetwear that never lies.
            </p>
          </div>

          {/* Nav */}
          <nav>
            <h4 className="mb-4 font-body text-xs font-bold uppercase tracking-widest2 text-bone/40">
              Explore
            </h4>
            <ul className="space-y-2">
              {NAV.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="nav-link font-body text-sm font-semibold uppercase tracking-widest text-bone/80 hover:text-acid"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div>
            <h4 className="mb-4 font-body text-xs font-bold uppercase tracking-widest2 text-bone/40">
              Follow
            </h4>
            <ul className="space-y-2">
              {SOCIAL.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    className="nav-link font-body text-sm font-semibold uppercase tracking-widest text-bone/80 hover:text-acid"
                  >
                    {s.name} <span className="text-bone/40">{s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Fine print */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="font-body text-[0.7rem] uppercase tracking-widest text-bone/40">
            © 2026 Cathedral Attire. All rights reserved.
          </p>
          <p className="font-body text-[0.7rem] uppercase tracking-widest text-bone/40">
            Privacy · Terms · Shipping
          </p>
        </div>
      </div>
    </footer>
  );
}
