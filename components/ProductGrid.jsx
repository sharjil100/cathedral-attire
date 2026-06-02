"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, inView } from "@/lib/animations";
import SmartImage from "./SmartImage";

/* The drop — the client's product shoots. */
const PRODUCTS = [
  { name: "Flame Season Set", price: "$148", src: "/product-1.png", label: "PRODUCT 1" },
  { name: "Thorn Crown Tee", price: "$78", src: "/product-2.png", label: "PRODUCT 2" },
  { name: "Chain Reaction Tee", price: "$82", src: "/product-3.png", label: "PRODUCT 3" },
  { name: "Wanted — Mugshot Tee", price: "$84", src: "/product-4.png", label: "PRODUCT 4" },
];

function ProductCard({ product }) {
  return (
    <motion.article
      variants={fadeUp}
      className="group relative flex flex-col bg-panel transition-transform duration-300 will-change-transform hover:-translate-y-2"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <SmartImage
          src={product.src}
          alt={product.name}
          label={product.label}
          className="h-full w-full"
          imgClassName="transition-transform duration-500 group-hover:scale-105"
        />
        {/* Quick "ADD TO BAG" reveal on hover */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-acid py-3 text-center font-body text-xs font-extrabold uppercase tracking-widest2 text-ink transition-transform duration-300 group-hover:translate-y-0">
          + Add to bag
        </div>
      </div>
      <div className="flex items-center justify-between px-4 py-4">
        <h3 className="font-body text-sm font-bold uppercase tracking-wide text-bone">
          {product.name}
        </h3>
        <span className="font-display text-lg text-acid">{product.price}</span>
      </div>
    </motion.article>
  );
}

/* ----------------------------------------------------------------------------
   ProductGrid — "THE DROP"
   Responsive 2→4 column grid of product cards. Cards lift + reveal an ADD TO BAG
   bar on hover. Whole grid staggers into view once.
---------------------------------------------------------------------------- */
export default function ProductGrid() {
  return (
    <section id="shop" className="bg-panel2 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-end justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-6xl leading-none tracking-tight text-bone md:text-8xl">
            THE <span className="text-acid">DROP</span>
          </h2>
          <p className="font-marker text-xl text-bone/70">cop before it's gone →</p>
        </div>

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4"
        >
          {PRODUCTS.map((p) => (
            <ProductCard key={p.name} product={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
