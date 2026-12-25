import { HERO_CONTENT } from '../data/content';

export function Hero() {
  return (
    <section id="top" className="bg-[#FFFFFF] pt-24 pb-12 md:pb-16">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-col items-center text-center">
          <h1 className="heading-1 hero-text-gradient max-w-[680px]">
            {HERO_CONTENT.headlineLines[0]}{' '}
            <br />
            {HERO_CONTENT.headlineLines[1]}
          </h1>

          <p className="body-3 mt-4 max-w-[680px] text-[#55606C]">
            {HERO_CONTENT.subheadline}
          </p>

          <a
            href="#visit"
            className="button-md mt-6 inline-flex items-center justify-center rounded-full bg-[#1E71BA] px-6 py-3 text-white transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#185E9C] active:scale-[0.98]"
          >
            {HERO_CONTENT.ctaLabel}
          </a>

          <p className="caption-2 mt-3 text-[#55606C] tabular-nums">
            {HERO_CONTENT.note}
          </p>
        </div>

        <figure className="mt-8 overflow-hidden rounded-2xl border border-[rgba(17,22,28,0.08)] bg-[#F4F8FC] md:mt-12 md:rounded-3xl">
          <img
            src={HERO_CONTENT.image.src}
            alt={HERO_CONTENT.image.alt}
            width={1344}
            height={756}
            loading="eager"
            fetchPriority="high"
            className="block aspect-[4/3] w-full object-cover md:aspect-[16/9] md:max-h-[580px]"
          />
        </figure>
      </div>
    </section>
  );
}
