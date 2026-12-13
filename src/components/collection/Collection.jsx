import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal.js';
import { COLLECTION } from '../../data/site.js';
import './collection.css';

export default function Collection() {
  const ref = useReveal();
  return (
    <section className="section section--light" id="collection" ref={ref}>
      <div className="section__inner">
        <header className="section__head">
          <p className="kicker reveal">{COLLECTION.kicker}</p>
          <h2 className="section__title reveal">{COLLECTION.title}</h2>
          <p className="section__lede reveal">{COLLECTION.lede}</p>
        </header>

        <div className="cats">
          {COLLECTION.categories.map((c) => (
            <a className="cat reveal" href="#contact" key={c.id}>
              <img src={c.img} alt={c.alt} width="720" height="880" loading="lazy" decoding="async" />
              <span className="cat__label">
                <span>
                  <span className="cat__title">{c.title}</span>
                  <span className="cat__note">{c.note}</span>
                </span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}