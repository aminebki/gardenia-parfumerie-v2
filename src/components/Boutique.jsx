export default function Boutique() {
  return (
    <section className="boutique concrete gut" id="boutique" aria-label="The boutique">
      <div className="in">
        <div className="boutique__top">
          <h2>The<br />boutique,<br /><em>inside.</em></h2>
          <div>
            <p className="eyebrow">Step off the street</p>
            <p style={{ fontSize: '1.1rem', color: 'var(--champ-2)', maxWidth: '28rem', margin: 0 }}>
              Warm light on every shelf, a glass counter of bottles to try, rose petals kept in a jar and flowers by the wall. Come in, look around and take as long as you like.
            </p>
          </div>
        </div>
        <div className="collage">
          <img className="c1" src="/images/boutique-1.jpg" width="720" height="880" alt="Inside the boutique, shelves of bottles" decoding="async" />
          <img className="c2" src="/images/boutique-2.jpg" width="720" height="880" alt="A closer look at the shelves and counter" decoding="async" />
          <img className="c3" src="/images/boutique-3.jpg" width="720" height="880" alt="The boutique counter and displays" decoding="async" />
          <div className="glass">
            <b>Try before you choose</b>
            <p>Ask at the counter and we will open any bottle for you.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
