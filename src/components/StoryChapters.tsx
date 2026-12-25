import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { EASE_OUT_IOS, MOTION_FLAGS, TRANSITION_LAYOUT } from '../config/motion';
import { STORY_CHAPTERS } from '../data/content';

export function StoryChapters() {
  const [activeIndex, setActiveIndex] = useState(0);
  const articleRefs = useRef<(HTMLElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!MOTION_FLAGS.enableStickyChapters) return;

    const nodes = articleRefs.current.filter(
      (node): node is HTMLElement => node !== null
    );
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number(
              (entry.target as HTMLElement).dataset.chapterIndex
            );
            if (!Number.isNaN(index)) {
              setActiveIndex(index);
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0,
      }
    );

    for (const node of nodes) {
      observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  if (!MOTION_FLAGS.enableStickyChapters) {
    return (
      <section
        id="story"
        aria-label="A morning at Sora Coffee"
        className="scroll-mt-24 bg-[#FFFFFF] py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-12 px-4 md:space-y-16 md:px-8">
          {STORY_CHAPTERS.map((chapter) => (
            <article
              key={chapter.id}
              className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-16"
            >
              <div className="lg:col-span-5">
                <h2 className="heading-5 text-[#11161C]">{chapter.title}</h2>
                <p className="body-3 mt-2 text-[#55606C]">
                  {chapter.description}
                </p>
              </div>
              <figure className="overflow-hidden rounded-2xl border border-[rgba(17,22,28,0.08)] bg-[#F4F8FC] md:rounded-3xl lg:col-span-7">
                <img
                  src={chapter.image}
                  alt={chapter.alt}
                  width={864}
                  height={1152}
                  loading="lazy"
                  className="block aspect-[4/5] w-full object-cover"
                />
              </figure>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="story"
      aria-label="A morning at Sora Coffee"
      className="scroll-mt-24 bg-[#FFFFFF] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="hidden self-start lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <div className="space-y-8">
              {STORY_CHAPTERS.map((chapter, index) => {
                const isActive = activeIndex === index;
                return (
                  <div
                    key={chapter.id}
                    className="relative pl-6 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[2px] rounded-full bg-[rgba(17,22,28,0.08)]"
                    />
                    {isActive && (
                      <motion.span
                        layoutId="story-active-bar"
                        transition={TRANSITION_LAYOUT}
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[2px] rounded-full bg-[#1E71BA]"
                      />
                    )}
                    <h2
                      className={`heading-5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'text-[#11161C]' : 'text-[#55606C]'
                      }`}
                    >
                      {chapter.title}
                    </h2>
                    <p
                      className={`body-3 mt-2 max-w-[360px] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'text-[#11161C]' : 'text-[#55606C]'
                      }`}
                    >
                      {chapter.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-12 lg:col-span-7 lg:space-y-16">
            {STORY_CHAPTERS.map((chapter, index) => (
              <motion.article
                key={chapter.id}
                ref={(node) => {
                  articleRefs.current[index] = node;
                }}
                data-chapter-index={index}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: EASE_OUT_IOS }}
              >
                <figure className="overflow-hidden rounded-2xl border border-[rgba(17,22,28,0.08)] bg-[#F4F8FC] md:rounded-3xl">
                  <img
                    src={chapter.image}
                    alt={chapter.alt}
                    width={864}
                    height={1152}
                    loading="lazy"
                    className="block aspect-[4/5] w-full object-cover"
                  />
                </figure>

                <div className="mt-4 lg:hidden">
                  <p className="heading-5 text-[#11161C]">{chapter.title}</p>
                  <p className="body-3 mt-2 text-[#55606C]">
                    {chapter.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
