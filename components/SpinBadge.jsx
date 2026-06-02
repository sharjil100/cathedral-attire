"use client";

import { motion, useReducedMotion } from "framer-motion";

/* ----------------------------------------------------------------------------
   SpinBadge
   Slowly rotating circular stamp with text on a path ("SCROLL FOR MORE •
   CATHEDRAL ATTIRE •") and a static down-arrow at the centre. Infinite spin is
   one of the two allowed continuous loops; it stops for reduced-motion users.
---------------------------------------------------------------------------- */
export default function SpinBadge({ className = "" }) {
  const reduce = useReducedMotion();

  return (
    <div className={`relative h-28 w-28 md:h-32 md:w-32 ${className}`}>
      <motion.svg
        viewBox="0 0 200 200"
        className="h-full w-full"
        animate={reduce ? {} : { rotate: 360 }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <path
            id="badge-circle"
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
          />
        </defs>
        <text className="fill-acid font-body text-[15px] font-bold uppercase tracking-[0.18em]">
          <textPath href="#badge-circle" startOffset="0%">
            SCROLL FOR MORE • CATHEDRAL ATTIRE •
          </textPath>
        </text>
      </motion.svg>

      {/* Static centre arrow (does not spin) */}
      <svg
        className="absolute inset-0 m-auto h-7 w-7 text-acid"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" y1="4" x2="12" y2="20" />
        <polyline points="6 14 12 20 18 14" />
      </svg>
    </div>
  );
}
