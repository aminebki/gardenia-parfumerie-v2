// Fill these in when the client confirms them. null shows "To be confirmed".
const DETAILS = {
  address: null,
  hours: null,
  instagram: 'gardenia.parfumerie_',   // taken from a video file name: confirm with the client
};

export default function Contact() {
  return (
    <section className="contact paper gut" id="contact" aria-label="Contact">
      <div className="in">
        <p className="eyebrow">Visit us</p>
        <h2>Come <em>in.</em></h2>
        <div className="facts">
          <div className="fact"><h3>Address</h3>{DETAILS.address ? <p>{DETAILS.address}</p> : <p className="tbc">To be confirmed</p>}</div>
          <div className="fact"><h3>Hours</h3>{DETAILS.hours ? <p>{DETAILS.hours}</p> : <p className="tbc">To be confirmed</p>}</div>
          <div className="fact"><h3>Instagram</h3><p>@{DETAILS.instagram}</p></div>
        </div>
        <div className="contact__cta">
          <a className="btn" href={`https://www.instagram.com/${DETAILS.instagram}/`} target="_blank" rel="noopener noreferrer">
            Message us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
