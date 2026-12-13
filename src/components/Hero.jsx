import { useParallax } from '../hooks/useParallax';

export default function Hero() {
  const subjectRef = useParallax();
  return (
    <section className="hero paper gut" id="top" aria-label="Gardenia Parfumerie">
      <div className="in">
        <nav className="nav" aria-label="Main">
          <a className="mark" href="#top" aria-label="Gardenia Parfumerie, home">
            <b>GARDENIA</b><span>Parfumerie</span>
          </a>
          <ul>
            <li><a href="#collection">Collection</a></li>
            <li><a href="#boutique">The boutique</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div className="hero__grid">
          <h1 className="h1">
            <span className="ln">Find the</span>
            <span className="ln">scent that</span>
            <span><span className="ln" style={{ display: 'inline' }}>is </span><em className="acc">yours.</em></span>
          </h1>
          <p className="hero__lede">
            Shelf after shelf of fragrance in amber light, a glass counter to try bottles at, fresh flowers by the door. Walk in and take your time.
          </p>
          <div className="hero__cta">
            <a className="btn" href="#collection">Explore the collection</a>
            <a className="link" href="#boutique">Visit the boutique</a>
          </div>

          <figure className="subject" ref={subjectRef} style={{ margin: 0 }}>
            <img src="/images/boutique-storefront.jpg" width="1320" height="1760"
                 alt="The Gardenia Parfumerie storefront at dusk, with its brass sign and glowing glass entrance" />
            <figcaption className="sticker">You smell good.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
