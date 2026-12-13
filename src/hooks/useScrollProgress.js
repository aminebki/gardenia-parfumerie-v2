import { useEffect, useRef } from 'react';

/**
 * Writes scroll progress (0..1) of a tall wrapper into the CSS
 * variable --p on that element, and toggles data-covered once the
 * veil is full. No React state: direct DOM writes, max once per frame.
 */
export function useScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let visible = true;
    let covered = null;

    const update = () => {
      raf = 0;
      let p = 1;
      if (!reduce.matches) {
        const sticky = el.firstElementChild;
        const total = el.offsetHeight - sticky.offsetHeight;
        const scrolled = -el.getBoundingClientRect().top;
        p = total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : 1;
      }
      el.style.setProperty('--p', p.toFixed(4));

      // veil is full at p = 0.28; hide covered hero content from view + input
      const isCovered = !reduce.matches && p > 0.3;
      if (isCovered !== covered) {
        covered = isCovered;
        el.dataset.covered = String(isCovered);
      }
    };

    const onScroll = () => { if (!raf && visible) raf = requestAnimationFrame(update); };

    const io = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; if (visible) onScroll(); },
      { rootMargin: '25% 0px' }
    );
    io.observe(el);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reduce.addEventListener('change', onScroll);
    update();

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reduce.removeEventListener('change', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}