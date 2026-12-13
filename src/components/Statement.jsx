export default function Statement() {
  return (
    <section className="statement concrete gut" aria-label="Introduction">
      <div className="in statement__grid">
        <div>
          <p className="eyebrow">The house</p>
          <h2>A fragrance is more than a scent. It's a <em>signature.</em></h2>
        </div>
        <div>
          <p>
            Discover a world of fragrances at Gardenia Parfumerie. Explore distinctive scents, find something that speaks to your personality, and make every impression memorable.
          </p>
          <a className="btn" href="#boutique">See inside the shop</a>
        </div>
        <div className="interior">
          <img src="/images/collection-her.jpg" width="720" height="880" decoding="async"
               alt="Shelves of dark glass bottles lit by amber strips above a glass counter of fragrances and a vase of flowers" />
        </div>
        <div className="bottle">
          <img src="/images/bottle.webp" width="888" height="1421" decoding="async"
               alt="A faceted dark glass perfume bottle with a gold collar and a jewelled crown cap" />
        </div>
      </div>
    </section>
  );
}
