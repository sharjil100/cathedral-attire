"use client";

import { motion } from "framer-motion";
import { imageReveal, slideIn, inView } from "@/lib/animations";
import SmartImage from "./SmartImage";

/* ----------------------------------------------------------------------------
   FeatureSection — alternating two-column block
   One column is an editorial photo that clip-path "wipes" in; the other is copy
   that slides from the opposite side, ending in a ghost-outline CTA.

   Props:
   - eyebrow, title, body, cta : copy
   - src, alt, label           : image (label = placeholder caption)
   - imageSide                 : "left" | "right" — which side the photo sits on
   - index                     : used only to vary the eyebrow numeral
---------------------------------------------------------------------------- */
export default function FeatureSection({
  eyebrow,
  title,
  body,
  cta = "SHOP NOW",
  src,
  alt,
  label,
  imageSide = "left",
  index = 0,
}) {
  const imageLeft = imageSide === "left";

  const Image = (
    <motion.div
      variants={imageReveal}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      className="relative overflow-hidden"
    >
      <SmartImage
        src={src}
        alt={alt}
        label={label}
        priority /* eager-load so the photo is ready when it scrolls into view */
        className="aspect-[4/5] w-full"
      />
      {/* thin acid frame accent */}
      <span className="pointer-events-none absolute inset-0 border border-acid/20" />
    </motion.div>
  );

  const Copy = (
    <motion.div
      variants={slideIn(imageLeft ? "right" : "left")}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      className={`flex flex-col justify-center ${imageLeft ? "lg:pl-6" : "lg:pr-6"}`}
    >
      <span className="mb-5 font-marker text-xl text-acid">
        {String(index + 1).padStart(2, "0")} — {eyebrow}
      </span>
      <h3 className="font-display text-5xl leading-[0.95] tracking-tight text-bone sm:text-6xl md:text-7xl">
        {title}
      </h3>
      <p className="mt-6 max-w-md font-body text-base leading-relaxed text-bone/60">
        {body}
      </p>
      <div className="mt-9">
        <a href="#shop" className="btn-ghost">
          {cta}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </motion.div>
  );

  return (
    <section className="bg-ink px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* On mobile the image always leads; on lg we honour imageSide via order. */}
        <div className={imageLeft ? "lg:order-1" : "lg:order-2"}>{Image}</div>
        <div className={imageLeft ? "lg:order-2" : "lg:order-1"}>{Copy}</div>
      </div>
    </section>
  );
}
