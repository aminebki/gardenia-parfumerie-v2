import { useEffect, useRef } from 'react';

/** Fades elements with class 'reveal' in as they enter the viewport. */
export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const items = root.querySelectorAll('.reveal');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );

    items.forEach((el, i) => {
      el.style.setProperty('--d', `${(i % 4) * 90}ms`);
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return ref;
}