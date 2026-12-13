import { usePlayInView } from '../hooks/usePlayInView';

export default function Walk() {
  const { videoRef, paused, toggle } = usePlayInView();
  return (
    <section className="walk paper gut" aria-label="Walk in">
      <div className="in">
        <p className="eyebrow">Walk in</p>
        <h2>Step<br />inside.</h2>
      </div>
      <div className="frame">
        <video ref={videoRef} muted loop playsInline preload="metadata"
               poster="/videos/gardenia_hero_poster.jpg"
               aria-label="A walk from the street, through the glass door and along the shelves of the boutique">
          <source src="/videos/gardenia_hero.webm" type="video/webm" />
          <source src="/videos/gardenia_hero.mp4" type="video/mp4" />
        </video>
        <button className="ctl" type="button" onClick={toggle} aria-label={paused ? 'Play video' : 'Pause video'}>
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
      <div className="in">
        <p className="walk__note">From the street, through the glass door, past the shelves to the counter. This is the shop as it is.</p>
      </div>
    </section>
  );
}
