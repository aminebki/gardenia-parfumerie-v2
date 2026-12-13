const CARDS = [
  { title: 'For Him', img: '/images/collection-him.jpg', alt: 'Fragrance bottles lit on the boutique shelves',
    text: 'Woods, spice and amber, from sharp and clean to deep and dark.' },
  { title: 'For Her', img: '/images/collection-her.jpg', alt: 'The glass counter of fragrances under amber light',
    text: 'Florals, musks and soft gourmands, bottled in every colour on the counter.' },
  { title: 'Discover More', img: '/images/collection-more.jpg', alt: 'More fragrances along the boutique wall',
    text: 'Not sure yet? Tell us what you like and we will find the scent that fits.' },
];

export default function Collection() {
  return (
    <section className="collection paper gut" id="collection" aria-label="Collection">
      <div className="in">
        <div className="col__head">
          <h2>The<br />collection</h2>
          <p>Three ways in. Choose where you want to start and ask us to bring the bottles over.</p>
        </div>
        <div className="cards">
          {CARDS.map((c) => (
            <a className="card" href="#contact" key={c.title}>
              <div className="card__plate">
                <div className="card__img">
                  <img src={c.img} width="720" height="880" alt={c.alt} decoding="async" />
                </div>
                <div className="card__t"><h3>{c.title}</h3><span>Ask in store</span></div>
              </div>
              <p className="card__d">{c.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
