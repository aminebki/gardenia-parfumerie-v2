import { useEffect, useRef, useState } from 'react';

// Plays a muted video while it is on screen, pauses it when it is not,
// and respects reduced motion and the viewer's own pause button.
export function usePlayInView() {
  const videoRef = useRef(null);
  const userPaused = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true; // React does not always render the muted attribute
    const play = () => { const r = v.play(); if (r && r.catch) r.catch(() => {}); };
    const sync = () => setPaused(v.paused);
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!userPaused.current) play(); } else { v.pause(); }
    }, { threshold: 0.25 });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener('play', sync); v.removeEventListener('pause', sync); };
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { userPaused.current = false; const r = v.play(); if (r && r.catch) r.catch(() => {}); }
    else { userPaused.current = true; v.pause(); }
  };

  return { videoRef, paused, toggle };
}
