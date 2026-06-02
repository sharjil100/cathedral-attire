"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { stagger, letterUp, EASE, NOANIM } from "@/lib/animations";
import SmartImage from "./SmartImage";
import SpinBadge from "./SpinBadge";

/* Split a word into animated letters for the stagger-up reveal.
   Self-orchestrating: the word is its own motion stagger container so the
   <motion.span> letters are its DIRECT children (required for staggerChildren
   to fire). A centred, nowrap block of inline-block letters — no overflow
   clipping, so the full word always shows. */
function AnimatedWord({ word, className, delayChildren = 0 }) {
  return (
    <motion.span
      className={`block whitespace-nowrap text-center ${className}`}
      variants={stagger(0.045, delayChildren)}
      initial="hidden"
      animate="show"
    >
      {word.split("").map((char, i) => (
        <motion.span key={i} variants={letterUp} className="inline-block">
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}

/* ----------------------------------------------------------------------------
   Hero — full viewport
   The giant brand name dominates, overlapping the editorial model shot behind
   it. Headline letters stagger-fade-up on load; the image gets a slow parallax
   + scale tied to scroll.
---------------------------------------------------------------------------- */
export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  // Parallax: as the hero scrolls away, drift + gently scale the image.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-ink pt-24"
    >
      {/* Giant wordmark — sits BEHIND the model, centre-frame. The model cut-out
          (transparent PNG) rests in front of it, so the letters read around and
          through the figure. */}
      <h1 className="absolute inset-0 z-10 flex select-none flex-col items-center justify-center font-display leading-[0.82] text-acid">
        <AnimatedWord
          word="CATHEDRAL"
          delayChildren={0.15}
          className="text-[14vw] tracking-[-0.01em] drop-shadow-[0_0_50px_rgba(0,0,0,0.65)]"
        />
        <AnimatedWord
          word="ATTIRE"
          delayChildren={0.5}
          className="text-[14vw] tracking-[0.08em] text-bone drop-shadow-[0_0_50px_rgba(0,0,0,0.65)]"
        />
      </h1>

      {/* Hero model — IN FRONT of the wordmark (z-30), resting on the words.
          Full-strength cut-out with a soft drop shadow for depth + parallax. */}
      <motion.div
        style={reduce ? undefined : { y, scale }}
        className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
      >
        <SmartImage
          src="/hero-model.png"
          alt="Model wearing the Cathedral Attire thorn set"
          label="HERO MODEL SHOT"
          priority
          className="h-[88%] w-[min(92vw,540px)] self-center drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
          imgClassName="object-contain object-center"
        />
      </motion.div>

      {/* Ground the figure: a subtle bottom fade into the page. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-1/4 bg-gradient-to-b from-transparent to-ink" />

      {/* Tagline (marker) + value-prop sub-line — above everything, near bottom */}
      <motion.div
        initial={NOANIM ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease: EASE }}
        className="absolute inset-x-0 bottom-24 z-40 flex flex-col items-center gap-3 px-6 text-center md:bottom-12"
      >
        <p className="font-marker text-2xl text-bone md:text-3xl">
          Streetwear that never lies
        </p>
        <p className="max-w-md font-body text-[0.7rem] font-semibold uppercase tracking-widest2 text-bone/60">
          Your one-stop drop for premium streetwear — tees, hoodies &amp; more.
        </p>
      </motion.div>

      {/* Rotating scroll badge, pinned bottom-right (bottom-center on mobile) */}
      <motion.div
        initial={NOANIM ? false : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-8 right-6 z-40 md:right-10"
      >
        <SpinBadge />
      </motion.div>
    </section>
  );
}
