import {
  cubicBezier,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useRef } from 'react';
import { MOTION_FLAGS } from '../config/motion';
import { TAGLINE_TEXT } from '../data/content';

const REVEAL_EASE = cubicBezier(0.22, 1, 0.36, 1);
const WORDS = TAGLINE_TEXT.split(' ');

interface RevealWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function RevealWord({ word, index, total, progress }: RevealWordProps) {
  const step = 1 / total;
  const start = index * step;
  const end = Math.min(start + step * 1.4, 1);
  const opacity = useTransform(progress, [start, end], [0.25, 1], {
    ease: REVEAL_EASE,
  });

  return (
    <>
      <motion.span style={{ opacity }} className="inline-block">
        {word}
      </motion.span>
      {index < total - 1 ? ' ' : ''}
    </>
  );
}

export function TaglineReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const framerReduced = useReducedMotion();
  const mediaReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const disableReveal =
    !MOTION_FLAGS.enableWordReveal || Boolean(framerReduced) || mediaReduced;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'center 0.45'],
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Sora Coffee statement"
      className="bg-[#FFFFFF] py-24"
    >
      <div className="mx-auto flex max-w-6xl justify-center px-4 md:px-8">
        <h2
          className="heading-2 max-w-[680px] text-center"
          style={{ color: '#11161C' }}
        >
          {disableReveal
            ? TAGLINE_TEXT
            : WORDS.map((word, index) => (
                <RevealWord
                  key={`${word}-${index}`}
                  word={word}
                  index={index}
                  total={WORDS.length}
                  progress={scrollYProgress}
                />
              ))}
        </h2>
      </div>
    </section>
  );
}
