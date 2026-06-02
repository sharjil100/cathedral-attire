"use client";

import { useState } from "react";

/* ----------------------------------------------------------------------------
   SmartImage
   Renders a photo with the cohesive "editorial" filter. If the source file is
   missing (onError) it falls back to a labelled dark placeholder block — so the
   layout is always reviewable even before the client supplies every asset.

   Props:
   - src         : image path under /public (e.g. "/hero-model.png")
   - alt         : accessible alt text
   - label       : placeholder caption (e.g. "HERO MODEL SHOT")
   - className   : applied to the wrapper (sizing/positioning lives here)
   - imgClassName: extra classes for the <img> (object position, etc.)
   - priority    : eager-load above-the-fold imagery
---------------------------------------------------------------------------- */
export default function SmartImage({
  src,
  alt,
  label,
  className = "",
  imgClassName = "",
  priority = false,
}) {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = failed || !src;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {showPlaceholder ? (
        // Labelled placeholder — mirrors the real asset's footprint.
        <div className="flex h-full w-full items-center justify-center border border-dashed border-white/15 bg-panel2">
          <span className="px-4 text-center font-body text-[0.7rem] font-bold uppercase tracking-widest2 text-white/40">
            {label || alt || "IMAGE"}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`editorial-img h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
