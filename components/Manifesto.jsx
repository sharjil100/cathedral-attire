"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, inView, EASE } from "@/lib/animations";

/* Hand-drawn scribble underline that "draws" itself when scrolled into view. */
function Scribble() {
  const reduce = useReducedMotion();
  return (
    <svg
      className="absolute -bottom-3 left-0 w-full"
      viewBox="0 0 300 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M3 11 C 60 4, 110 16, 160 8 S 250 4, 297 12"
        stroke="#C6F000"
        strokeWidth="5"
        strokeLinecap="round"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={inView}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      />
    </svg>
  );
}

/* ----------------------------------------------------------------------------
   Manifesto / intro block
   Big mixed-weight statement. Half the line is lifted into the acid accent and
   underlined with a marker scribble. No imagery — typography breathes.
---------------------------------------------------------------------------- */
export default function Manifesto() {
  return (
    <section id="about" className="bg-ink px-6 py-28 md:py-40">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mx-auto max-w-5xl text-center"
      >
        <p className="mb-8 font-body text-xs font-bold uppercase tracking-widest2 text-acid">
          ✧ The Manifesto
        </p>
        <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-bone sm:text-6xl md:text-7xl">
          STREETWEAR IS A{" "}
          <span className="relative inline-block text-acid">
            LIFESTYLE
            <Scribble />
          </span>
          .{" "}
          <span className="text-bone/55">
            Our collection covers everything you love — from everyday staples to
            the freshest seasonal drops.
          </span>
        </h2>
      </motion.div>
    </section>
  );
}
