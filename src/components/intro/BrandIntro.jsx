import { INTRO } from '../../data/site.js';

// Inline SVG placeholder — replaced by a real photo when the client supplies one.
// TODO(client): transparent PNG ~900px tall in public/images/, then pass bottleSrc to HeroIntro.
function PlaceholderBottle() {
  return (
    <svg viewBox="0 0 200 360" role="img" aria-label="Placeholder perfume bottle" className="intro__svg">
      <rect x="78" y="14" width="44" height="34" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="90" y="48" width="20" height="18" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="24" y="66" width="152" height="270" rx="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="52" y="150" width="96" height="110" rx="4" fill="none" stroke="currentColor" strokeWidth="1" opacity=".6" />
      <text x="100" y="212" textAnchor="middle" fontSize="11" letterSpacing="3" fill="currentColor">PLACEHOLDER</text>
    </svg>
  );
}

export default function BrandIntro({ bottleSrc = null }) {
  return (
    <div className="intro" id="intro">
      <div className="intro__veil" />
      <div className="intro__glow" />

      <div className="intro__bottle">
        {bottleSrc
          ? <img src={bottleSrc} alt="Gardenia Parfumerie fragrance bottle" className="intro__img" />
          : <PlaceholderBottle />}
        <span className="intro__shadow" />
      </div>

      <div className="intro__text">
        <p className="intro__eyebrow">{INTRO.eyebrow}</p>
        <h2 className="intro__title">{INTRO.title}</h2>
        <p className="intro__body">{INTRO.body}</p>
      </div>

      <span className="intro__cue" aria-hidden="true">Scroll</span>
    </div>
  );
}