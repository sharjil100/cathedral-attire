/* ----------------------------------------------------------------------------
   TornDivider
   Ripped-paper / zine edge between two sections of different colours. Fully
   self-contained: the container is painted with the `from` (upper) colour and a
   jagged SVG path filled with the `to` (lower) colour tears across the bottom —
   so the transition reads correctly no matter what sits behind it.

   Props:
   - from : colour of the section ABOVE the divider
   - to   : colour of the section BELOW the divider
---------------------------------------------------------------------------- */
export default function TornDivider({ from = "#0a0a0a", to = "#101010" }) {
  return (
    <div
      aria-hidden="true"
      className="relative -my-px w-full leading-[0]"
      style={{ backgroundColor: from }}
    >
      <svg
        viewBox="0 0 1200 36"
        preserveAspectRatio="none"
        className="block h-7 w-full md:h-9"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Jagged fill = lower section; the empty triangles reveal `from`.
            Fixed coords so SSR & client markup match. */}
        <path
          fill={to}
          d="M0,36 L0,16 L34,21 L62,7 L96,18 L131,6 L168,20 L205,9 L243,22 L286,5
             L324,17 L361,4 L402,19 L441,8 L482,21 L523,6 L566,18 L609,3 L651,17
             L694,7 L736,20 L780,5 L823,18 L866,8 L910,21 L953,6 L997,17 L1040,4
             L1083,19 L1126,8 L1166,20 L1200,12 L1200,36 Z"
        />
      </svg>
    </div>
  );
}
