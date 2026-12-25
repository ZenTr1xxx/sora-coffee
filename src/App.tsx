import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalModal } from './components/LegalModal';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { NotFound } from './components/NotFound';
import { PointTwoSheet } from './components/PointTwoSheet';
import { StoryChapters } from './components/StoryChapters';
import { TaglineReveal } from './components/TaglineReveal';
import { Ticker } from './components/Ticker';
import { NAV_ITEMS } from './data/content';
import { resolveRoute } from './lib/routing';
import { resetScrollOnLoad, enableSmoothScrollAfterPaint } from './lib/scroll';

export default function App() {
  const [pathname, setPathname] = useState<string>(
    () => window.location.pathname
  );
  const [activeSection, setActiveSection] = useState<string>('');
  const [activeLegal, setActiveLegal] = useState<'privacy' | 'terms' | null>(
    null
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const legalTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname;
      const nextRoute = resolveRoute(nextPath, import.meta.env.BASE_URL);
      setPathname(nextPath);
      if (nextRoute !== 'home') {
        setActiveLegal(null);
        setMobileMenuOpen(false);
        legalTriggerRef.current = null;
      } else if (!window.location.hash && typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const route = resolveRoute(pathname, import.meta.env.BASE_URL);

  useEffect(() => {
    if (route !== 'home') return;
    resetScrollOnLoad();
    return enableSmoothScrollAfterPaint();
  }, [route]);

  useEffect(() => {
    if (route !== 'home') return;

    const sectionIds = ['top', ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'top' ? '' : entry.target.id);
          }
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [route]);

  const handleGoHome = useCallback(() => {
    const homePath = import.meta.env.BASE_URL;
    window.history.pushState({}, '', homePath);
    setActiveLegal(null);
    setMobileMenuOpen(false);
    legalTriggerRef.current = null;
    setPathname(homePath);
    resetScrollOnLoad();
  }, []);

  const handleOpenLegal = useCallback(
    (doc: 'privacy' | 'terms', trigger: HTMLButtonElement | null) => {
      legalTriggerRef.current = trigger;
      setActiveLegal(doc);
    },
    []
  );

  const handleCloseLegal = useCallback(() => {
    setActiveLegal(null);
    legalTriggerRef.current?.focus();
  }, []);

  if (route === 'not-found') {
    return <NotFound onGoHome={handleGoHome} />;
  }

  const isMainInert = activeLegal !== null || mobileMenuOpen;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FFFFFF] text-[#11161C]">
      <a
        href="#main"
        inert={isMainInert}
        className="button-sm sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-[#1E71BA] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <Header
        activeSection={activeSection}
        inert={activeLegal !== null}
        onMobileOpenChange={setMobileMenuOpen}
      />

      <main id="main" inert={isMainInert} aria-hidden={isMainInert || undefined}>
        <Hero />
        <Ticker />
        <StoryChapters />
        <TaglineReveal />
        <MenuSection />
        <LocationSection />
        <PointTwoSheet onOpenLegal={handleOpenLegal} />
      </main>

      <LegalModal doc={activeLegal} onClose={handleCloseLegal} />
    </div>
  );
}
