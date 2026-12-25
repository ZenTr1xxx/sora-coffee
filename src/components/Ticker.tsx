import { useReducedMotion } from 'framer-motion';
import { MOTION_FLAGS } from '../config/motion';
import { TICKER_ITEMS } from '../data/content';

export function Ticker() {
  const framerReduced = useReducedMotion();
  const mediaReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isStatic =
    !MOTION_FLAGS.enableTicker || Boolean(framerReduced) || mediaReduced;

  if (isStatic) {
    return (
      <section
        aria-label="Sora Coffee details"
        className="border-y border-[rgba(17,22,28,0.08)] bg-[#F4F8FC] py-4"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 md:px-8">
          {TICKER_ITEMS.map((item) => (
            <span key={item} className="caption-2 text-[#55606C]">
              {item}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Sora Coffee details"
      className="ticker-wrap overflow-hidden border-y border-[rgba(17,22,28,0.08)] bg-[#F4F8FC] py-4"
    >
      <div className="ticker-track">
        <div className="ticker-primary flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12">
          {TICKER_ITEMS.map((item) => (
            <div key={item} className="flex items-center gap-8 md:gap-12">
              <span className="caption-2 whitespace-nowrap text-[#55606C]">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="ticker-divider h-3 w-px bg-[rgba(17,22,28,0.14)]"
              />
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="ticker-duplicate flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12"
        >
          {TICKER_ITEMS.map((item) => (
            <div key={`dup-${item}`} className="flex items-center gap-8 md:gap-12">
              <span className="caption-2 whitespace-nowrap text-[#55606C]">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="ticker-divider h-3 w-px bg-[rgba(17,22,28,0.14)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
