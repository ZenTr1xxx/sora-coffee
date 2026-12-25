import { MapPin } from '@phosphor-icons/react';
import { LOCATION_CONTENT } from '../data/content';

export function LocationSection() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="scroll-mt-24 bg-[#FFFFFF] pt-8 pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="rounded-3xl border border-[rgba(17,22,28,0.08)] bg-[#F4F8FC] p-4 md:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
            <figure className="overflow-hidden rounded-lg border border-[rgba(17,22,28,0.08)] bg-white md:rounded-2xl lg:col-span-7">
              <img
                src={LOCATION_CONTENT.image.src}
                alt={LOCATION_CONTENT.image.alt}
                width={1152}
                height={864}
                loading="lazy"
                className="block aspect-[4/3] w-full object-cover"
              />
            </figure>

            <div className="flex flex-col justify-center pb-2 md:pb-0 lg:col-span-5">
              <h2 id="visit-heading" className="heading-3 text-[#11161C]">
                {LOCATION_CONTENT.title}
              </h2>

              <dl className="mt-6 space-y-4">
                <div>
                  <dt className="caption-4 text-[#55606C]">Address</dt>
                  <dd className="body-3 mt-1 text-[#11161C]">
                    {LOCATION_CONTENT.address}
                  </dd>
                  <dd className="caption-4 mt-1 text-[#55606C]">
                    {LOCATION_CONTENT.demoBadge}
                  </dd>
                </div>

                <div>
                  <dt className="caption-4 text-[#55606C]">Hours</dt>
                  <dd className="body-3 mt-1 text-[#11161C] tabular-nums">
                    {LOCATION_CONTENT.hours}
                  </dd>
                </div>
              </dl>

              <p className="body-6 mt-4 text-[#55606C] tabular-nums">
                {LOCATION_CONTENT.note}
              </p>

              <div className="mt-8">
                <a
                  href={LOCATION_CONTENT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-md inline-flex items-center justify-center gap-2 rounded-full bg-[#1E71BA] px-6 py-3 text-white transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#185E9C] active:scale-[0.98]"
                >
                  <MapPin size={18} weight="regular" aria-hidden="true" />
                  <span>
                    {LOCATION_CONTENT.mapsLabel}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
