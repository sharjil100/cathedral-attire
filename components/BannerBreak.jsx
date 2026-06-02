"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { inView, EASE, NOANIM } from "@/lib/animations";

/* ----------------------------------------------------------------------------
   BannerBreak — full-width cinematic image break
   The "Romance" group shot spans full width behind a dark overlay, with one
   bold line on top. Background parallax-scrolls behind the static text.
---------------------------------------------------------------------------- */
export default function BannerBreak() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      ref={ref}
      className="relative flex h-[70vh] min-h-[480px] items-center justify-center overflow-hidden bg-ink"
    >
      {/* Parallax background image (oversized so the drift never exposes edges) */}
      <motion.img
        src="/banner-wide.png"
        alt="The Romance collection — full lineup"
        style={reduce ? undefined : { y }}
        className="editorial-img absolute inset-0 h-[124%] w-full -translate-y-[12%] object-cover"
      />

      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-ink/65" />

      {/* Single bold headline */}
      <motion.h2
        initial={NOANIM ? false : { opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={inView}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative z-10 px-6 text-center font-display text-[16vw] leading-none tracking-tight text-bone md:text-[11vw]"
      >
        EARN YOUR <span className="text-acid">CROWN</span>.
      </motion.h2>
    </section>
  );
}
