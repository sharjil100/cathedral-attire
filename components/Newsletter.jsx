"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, inView } from "@/lib/animations";

/* ----------------------------------------------------------------------------
   Newsletter / CTA — "the lure"
   Bold headline, email capture, neon submit. Submission is faked client-side
   (demo) — swaps the form for a confirmation message.
---------------------------------------------------------------------------- */
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setSent(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-acid px-6 py-24 text-ink md:py-32">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="mb-4 font-marker text-2xl">don't sleep on it</p>
        <h2 className="font-display text-6xl leading-[0.9] tracking-tight sm:text-7xl md:text-8xl">
          BE FIRST TO<br />THE DROP.
        </h2>

        {sent ? (
          <p className="mt-10 font-body text-lg font-bold uppercase tracking-widest">
            ✦ You're on the list. Check your inbox. ✦
          </p>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="news-email" className="sr-only">
              Email address
            </label>
            <input
              id="news-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full flex-1 border-2 border-ink bg-transparent px-5 py-4 font-body text-sm font-semibold uppercase tracking-widest text-ink placeholder:text-ink/50 focus:bg-ink/5 focus:outline-none"
            />
            <button
              type="submit"
              className="border-2 border-ink bg-ink px-8 py-4 font-body text-sm font-extrabold uppercase tracking-widest text-acid transition-transform duration-200 hover:-translate-y-0.5"
            >
              Sign Up
            </button>
          </form>
        )}

        <p className="mt-5 font-body text-xs font-bold uppercase tracking-widest2 text-ink/70">
          Sign up, get 10% off your first order.
        </p>
      </motion.div>
    </section>
  );
}
