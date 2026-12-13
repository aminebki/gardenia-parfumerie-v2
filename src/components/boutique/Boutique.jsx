import { useReveal } from '../../hooks/useReveal.js';
import { BOUTIQUE } from '../../data/site.js';
import './boutique.css';

export default function Boutique() {
  const ref = useReveal();
  return (
    <section className="section section--dark" id="boutique" ref={ref}>
      <div className="section__inner boutique">
        <figure className="boutique__front reveal">
          <img src={BOUTIQUE.storefront.src} alt={BOUTIQUE.storefront.alt}
               width="1320" height="1760" loading="lazy" decoding="async" />
        </figure>

        <div className="boutique__body">
          <p className="kicker reveal">{BOUTIQUE.kicker}</p>
          <h2 className="section__title reveal">{BOUTIQUE.title}</h2>
          <p className="section__lede reveal">{BOUTIQUE.lede}</p>
          <a className="btn-s btn-s--ink reveal" href="#contact">Plan your visit</a>

          <div className="gallery">
            {BOUTIQUE.gallery.map((g) => (
              <img className="reveal" key={g.src} src={g.src} alt={g.alt}
                   width="720" height="880" loading="lazy" decoding="async" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}