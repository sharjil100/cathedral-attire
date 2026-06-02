import { MotionConfig } from "framer-motion";

import NoiseOverlay from "@/components/NoiseOverlay";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Manifesto from "@/components/Manifesto";
import FeatureSection from "@/components/FeatureSection";
import ProductGrid from "@/components/ProductGrid";
import BannerBreak from "@/components/BannerBreak";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import TornDivider from "@/components/TornDivider";

/* ----------------------------------------------------------------------------
   CATHEDRAL ATTIRE — single-page landing
   Section order follows the brief, top → bottom. MotionConfig propagates the
   user's reduced-motion preference to every Framer Motion component.
---------------------------------------------------------------------------- */
export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Page-wide film grain */}
      <NoiseOverlay />

      <Navbar />

      <main>
        {/* 1 — Hero */}
        <Hero />

        {/* 2 — Marquee strip (slightly overlapping the hero/manifesto seam) */}
        <div className="-mt-4 mb-4">
          <Marquee />
        </div>

        {/* 3 — Manifesto */}
        <Manifesto />

        {/* 4 — Alternating feature blocks (editorial feature-model campaigns) */}
        <FeatureSection
          index={0}
          imageSide="left"
          eyebrow="Limited Stock"
          title={<>SEEN &amp;<br />UNSEEN</>}
          body="Surreal prints for the faithful. Baggy denim, all-over graphics, zero apologies. When it's gone, it's gone."
          src="/feature-model-2.png"
          alt="Model in eye-graphic baggy denim"
          label="FEATURE MODEL 2"
          cta="SHOP THE LOOK"
        />

        <FeatureSection
          index={1}
          imageSide="right"
          eyebrow="The Campaign"
          title={<>BROADCAST<br />COMPLETE</>}
          body="The winter capsule, beamed straight to the faithful. Heavyweight staples and statement graphics — tune in before the signal cuts."
          src="/feature-model-1.png"
          alt="Cathedral Attire 'Broadcast Complete' campaign"
          label="FEATURE MODEL 1"
          cta="VIEW CAPSULE"
        />

        <FeatureSection
          index={2}
          imageSide="left"
          eyebrow="New Signal"
          title={<>OFF<br />AIR</>}
          body="Static, screens and after-hours energy. The moodier side of the drop for the ones who move when the lights go down."
          src="/feature-model-3.png"
          alt="Model across stacked retro screens"
          label="FEATURE MODEL 3"
          cta="SHOP NOW"
        />

        {/* 5 — Product grid */}
        <TornDivider from="#0a0a0a" to="#161616" />
        <ProductGrid />
        <TornDivider from="#161616" to="#0a0a0a" />

        {/* 6 — Cinematic full-width break */}
        <BannerBreak />

        {/* 7 — Newsletter / CTA */}
        <TornDivider from="#0a0a0a" to="#C6F000" />
        <Newsletter />
        <TornDivider from="#C6F000" to="#0a0a0a" />

        {/* 8 — Footer */}
        <Footer />
      </main>
    </MotionConfig>
  );
}
