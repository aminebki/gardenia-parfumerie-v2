import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { SITE } from '../../data/site.js';
import './hero.css';

export default function Hero() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true; // set property; React's muted attribute is unreliable
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setPaused(true);
    } else {
      const p = v.play();
      if (p && p.catch) p.catch(() => setPaused(true));
    }
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPaused(false); }
    else { v.pause(); setPaused(true); }
  };

  return (
    <header className="hero" id="top">
      <video
        ref={videoRef}
        className="hero__video"
        autoPlay muted loop playsInline
        preload="auto"
        poster={SITE.hero.poster}
        aria-hidden="true"
      >
        <source src={SITE.hero.videoWebm} type="video/webm" />
        <source src={SITE.hero.videoMp4} type="video/mp4" />
      </video>

      <nav className="hero__nav" aria-label="Main">
        <a className="hero__mark" href="#top">
          <b>GARDENIA</b>
          <span>Parfumerie</span>
        </a>
        <ul className="hero__links">
          {SITE.nav.map((item) => (
            <li key={item.href}><a href={item.href}>{item.label}</a></li>
          ))}
        </ul>
      </nav>

      <div className="hero__copy">
        <p className="hero__eyebrow">{SITE.eyebrow}</p>
        <h1>
          Walk in <em>Find the scent</em> that is yours
        </h1>
        <div className="hero__actions">
          <a className="btn btn--gold" href="#collection">Explore the collection</a>
          <a className="btn btn--link" href="#boutique">Visit the boutique</a>
        </div>
      </div>

      <button
        className="hero__ctl"
        onClick={toggle}
        aria-label={paused ? 'Play background video' : 'Pause background video'}
      >
        {paused ? <Play size={18} /> : <Pause size={18} />}
      </button>
    </header>
  );
}