export function resetScrollOnLoad(): void {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }
  if (!window.location.hash && typeof window.scrollTo === 'function') {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
}

export function enableSmoothScrollAfterPaint(): () => void {
  const root = document.documentElement;
  if (typeof window.requestAnimationFrame !== 'function') {
    root.classList.add('scroll-smooth-ready');
    return () => root.classList.remove('scroll-smooth-ready');
  }

  let innerFrameId: number | null = null;
  const outerFrameId = window.requestAnimationFrame(() => {
    innerFrameId = window.requestAnimationFrame(() => {
      root.classList.add('scroll-smooth-ready');
    });
  });

  return () => {
    if (typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(outerFrameId);
      if (innerFrameId !== null) {
        window.cancelAnimationFrame(innerFrameId);
      }
    }
    root.classList.remove('scroll-smooth-ready');
  };
}
