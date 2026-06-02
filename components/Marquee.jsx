"use client";

import { motion, useReducedMotion } from "framer-motion";

/* ----------------------------------------------------------------------------
   Marquee
   Full-width neon bar with an infinite horizontal scroll, tilted -2deg for the
   taped-on/zine look. Two identical track copies translate from 0 → -50% so the
   loop is seamless. Pure motion candy (one of the allowed infinite loops).

   Props:
   - text      : the repeated phrase
   - reverse   : scroll the other direction
   - rotate    : tilt in degrees (default -2)
---------------------------------------------------------------------------- */
export default function Marquee({
  text = "NEW WINTER COLLECTION ✦ CATHEDRAL ATTIRE ✦ NEW DROP ✦",
  reverse = false,
  rotate = -2,
}) {
  const reduce = useReducedMotion();
  const items = Array.from({ length: 4 }); // enough repeats to fill a track

  const Track = () => (
    <div className="flex shrink-0 items-center">
      {items.map((_, i) => (
        <span
          key={i}
          className="whitespace-nowrap px-6 font-marker text-2xl text-ink md:text-4xl"
        >
          {text}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="relative z-30 w-[104%] overflow-hidden border-y-2 border-ink bg-acid py-3 md:py-4"
      /* Combine the centering offset + tilt in one transform (inline style would
         otherwise clobber a Tailwind translate utility). */
      style={{ transform: `translateX(-2%) rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <motion.div
        className="flex w-max"
        animate={reduce ? {} : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        {/* Two copies → seamless wrap */}
        <Track />
        <Track />
      </motion.div>
    </div>
  );
}
