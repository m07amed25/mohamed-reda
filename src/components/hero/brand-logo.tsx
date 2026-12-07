const TREFOIL_PATHS = [
  "M 132.49 149.67 L 147.08 174.94 L 186.18 107.22 A 47.52 47.52 0 0 0 145.03 35.94 L 66.83 35.94 L 81.42 61.21 L 145.03 61.21 A 22.25 22.25 0 0 1 164.29 94.59 Z",
  "M 96.02 120.18 L 66.83 120.18 L 105.93 187.9 A 47.52 47.52 0 0 0 188.24 187.9 L 227.33 120.18 L 198.15 120.18 L 166.35 175.26 A 22.25 22.25 0 0 1 127.82 175.26 Z",
  "M 139.79 103.33 L 154.38 78.06 L 76.19 78.06 A 47.52 47.52 0 0 0 35.03 149.34 L 74.13 217.06 L 88.72 191.79 L 56.92 136.71 A 22.25 22.25 0 0 1 76.19 103.33 Z",
] as const;

export const BrandLogo = () => (
  <div className="fixed top-6 left-6 md:top-8 md:left-10 z-50 mix-blend-difference">
    <h1 className="m-0! font-sans! font-black! text-2xl! md:text-4xl! tracking-tighter! text-white! flex items-center gap-2 md:gap-2.5">
      <svg
        data-brand-logo-mark
        className="brand-logo-mark size-8 md:size-11 shrink-0"
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {TREFOIL_PATHS.map((d, idx) => (
          <path key={idx} d={d} fill="currentColor" />
        ))}
      </svg>
      <span className="flex items-start">
        Mohamed
        <span className="text-xs md:text-lg font-medium ml-1 -mt-1 md:-mt-2">
          &copy;
        </span>
      </span>
    </h1>
  </div>
);
