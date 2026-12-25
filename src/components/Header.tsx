import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  EASE_OUT_IOS,
  MOTION_FLAGS,
  TRANSITION_HOVER,
  TRANSITION_LAYOUT,
} from '../config/motion';
import { HERO_CONTENT, NAV_ITEMS } from '../data/content';

interface HeaderProps {
  activeSection: string;
  inert?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
}

const DESKTOP_LINKS = NAV_ITEMS.filter((item) => item.id !== 'next');
const PRIMARY_NAV_ITEM = NAV_ITEMS.find((item) => item.id === 'next')!;

export function Header({
  activeSection,
  inert = false,
  onMobileOpenChange,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onMobileOpenChange?.(mobileOpen);
    return () => {
      if (mobileOpen) {
        onMobileOpenChange?.(false);
      }
    };
  }, [mobileOpen, onMobileOpenChange]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key === 'Tab') {
        const panelFocusables = mobilePanelRef.current
          ? Array.from(
              mobilePanelRef.current.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
              )
            )
          : [];
        const focusables = [
          ...(toggleRef.current ? [toggleRef.current] : []),
          ...panelFocusables,
        ];
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !focusables.includes(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !focusables.includes(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const desktopMedia =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(min-width: 768px)')
        : null;

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    desktopMedia?.addEventListener('change', handleMediaChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      desktopMedia?.removeEventListener('change', handleMediaChange);
    };
  }, [mobileOpen]);

  const pillSurface = MOTION_FLAGS.enableLiquidGlass
    ? 'bg-white/85 backdrop-blur-xl backdrop-saturate-[180%] border border-[rgba(17,22,28,0.08)] shadow-[0_8px_32px_rgba(17,22,28,0.08),inset_0_1px_0_rgba(255,255,255,0.85)]'
    : 'bg-white border border-[rgba(17,22,28,0.08)] shadow-[0_4px_16px_rgba(17,22,28,0.06)]';

  const mobilePanelSurface = MOTION_FLAGS.enableLiquidGlass
    ? 'bg-white/95 backdrop-blur-2xl'
    : 'bg-white';

  return (
    <>
      <header
        inert={inert}
        className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      >
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto isolate flex w-full max-w-[358px] items-center justify-between rounded-full py-2 pl-4 pr-2 transition-colors duration-300 md:w-auto md:max-w-none ${pillSurface}`}
        >
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="title-3 inline-flex items-center gap-2 rounded-full px-2 py-1 text-[#11161C] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-75"
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 32 32"
              className="shrink-0"
            >
              <path
                d="M6 21a10 10 0 0 1 20 0"
                fill="none"
                stroke="#1E71BA"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <line
                x1="5"
                y1="21"
                x2="27"
                y2="21"
                stroke="#1E71BA"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
            <span>Sora</span>
          </a>

          <div
            aria-hidden={mobileOpen || undefined}
            className="ml-4 hidden items-center gap-1 md:flex"
          >
            {DESKTOP_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`body-5 relative rounded-full px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? 'text-[#114B80]'
                      : 'text-[#55606C] hover:text-[#11161C]'
                  }`}
                >
                  {isActive &&
                    (MOTION_FLAGS.enableLiquidGlass ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={TRANSITION_LAYOUT}
                        className="absolute inset-0 -z-10 rounded-full bg-[#E8F3FC]"
                      />
                    ) : (
                      <span className="absolute inset-0 -z-10 rounded-full bg-[#E8F3FC]" />
                    ))}
                  {item.label}
                </a>
              );
            })}

            <a
              href={`#${PRIMARY_NAV_ITEM.id}`}
              aria-current={
                activeSection === PRIMARY_NAV_ITEM.id ? 'location' : undefined
              }
              className="button-sm ml-2 inline-flex items-center justify-center rounded-full bg-[#1E71BA] px-3 py-2 text-white transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#185E9C] active:scale-[0.98]"
            >
              {PRIMARY_NAV_ITEM.label}
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMobileOpen((open) => !open)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#11161C] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] md:hidden"
          >
            <motion.span
              aria-hidden="true"
              animate={mobileOpen ? { y: 0, rotate: 45 } : { y: -3, rotate: 0 }}
              transition={TRANSITION_HOVER}
              className="absolute h-[1.5px] w-4 rounded-full bg-[#11161C]"
            />
            <motion.span
              aria-hidden="true"
              animate={mobileOpen ? { y: 0, rotate: -45 } : { y: 3, rotate: 0 }}
              transition={TRANSITION_HOVER}
              className="absolute h-[1.5px] w-4 rounded-full bg-[#11161C]"
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={mobilePanelRef}
            id="mobile-nav-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT_IOS }}
            className={`fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto overscroll-contain px-6 pt-24 pb-8 md:hidden ${mobilePanelSurface}`}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {DESKTOP_LINKS.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(index * 0.06, 0.4),
                    ease: EASE_OUT_IOS,
                  }}
                >
                  <a
                    href={`#${item.id}`}
                    aria-current={activeSection === item.id ? 'location' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`heading-5 block border-b border-[rgba(17,22,28,0.08)] py-4 transition-colors duration-300 ${
                      activeSection === item.id
                        ? 'text-[#1E71BA]'
                        : 'text-[#11161C]'
                    }`}
                  >
                    {item.label}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(DESKTOP_LINKS.length * 0.06, 0.4),
                  ease: EASE_OUT_IOS,
                }}
                className="mt-6"
              >
                <a
                  href={`#${PRIMARY_NAV_ITEM.id}`}
                  aria-current={
                    activeSection === PRIMARY_NAV_ITEM.id ? 'location' : undefined
                  }
                  onClick={() => setMobileOpen(false)}
                  className="button-md flex w-full items-center justify-center rounded-full bg-[#1E71BA] px-6 py-3 text-white transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#185E9C] active:scale-[0.98]"
                >
                  {PRIMARY_NAV_ITEM.label}
                </a>
              </motion.div>
            </nav>

            <p className="caption-2 mt-8 text-[#55606C] tabular-nums">
              {HERO_CONTENT.note}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
