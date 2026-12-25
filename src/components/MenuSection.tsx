import { MENU_GROUPS, MENU_IMAGE, MENU_NOTE } from '../data/content';

export function MenuSection() {
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-24 bg-[#FFFFFF] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="menu-heading" className="heading-3 text-[#11161C]">
              Menu
            </h2>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-[rgba(17,22,28,0.08)] bg-[#F4F8FC] md:rounded-3xl lg:col-span-7">
            <img
              src={MENU_IMAGE.src}
              alt={MENU_IMAGE.alt}
              width={1152}
              height={864}
              loading="lazy"
              className="block aspect-[4/3] w-full object-cover"
            />
          </figure>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {MENU_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="title-3 border-b border-[rgba(17,22,28,0.12)] pb-4 text-[#11161C]">
                {group.title}
              </h3>

              <ul className="divide-y divide-[rgba(17,22,28,0.08)]">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 py-4"
                  >
                    <div className="min-w-0">
                      <p className="body-2 text-[#11161C]">{item.name}</p>
                      <p className="body-6 mt-1 text-[#55606C]">
                        {item.description}
                      </p>
                    </div>
                    <span className="body-5 shrink-0 text-[#11161C] tabular-nums">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="caption-2 mt-8 text-[#55606C]">{MENU_NOTE}</p>
      </div>
    </section>
  );
}
