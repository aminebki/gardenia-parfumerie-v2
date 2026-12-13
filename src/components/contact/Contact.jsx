import { MapPin, Clock, MessageCircle, AtSign } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal.js';
import { SITE } from '../../data/site.js';
import './contact.css';

function Row({ icon, label, children }) {
  return (
    <div className="detail reveal">
      <span className="detail__icon">{icon}</span>
      <div>
        <dt>{label}</dt>
        <dd>{children}</dd>
      </div>
    </div>
  );
}

const tbc = (t) => <span className="tbc">{t}</span>;

export default function Contact() {
  const ref = useReveal();
  const { address, hours, whatsapp, instagram } = SITE;

  return (
    <section className="section section--paper" id="contact" ref={ref}>
      <div className="section__inner contact">
        <div>
          <p className="kicker reveal">Visit us</p>
          <h2 className="section__title reveal">Come in and find your signature.</h2>
          <p className="section__lede reveal">
            The best way to choose a fragrance is to try it. Visit Gardenia Parfumerie and take your time.
          </p>
          <div className="contact__actions reveal">
            {whatsapp && (
              <a className="btn-s btn-s--ink" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
                Message on WhatsApp
              </a>
            )}
            {instagram && (
              <a className="btn-s btn-s--line" href={`https://instagram.com/${instagram}`} target="_blank" rel="noreferrer">
                Instagram
              </a>
            )}
          </div>
        </div>

        <dl className="details">
          <Row icon={<MapPin size={20} />} label="Address">{address || tbc('Address to be confirmed')}</Row>
          <Row icon={<Clock size={20} />} label="Opening hours">{hours || tbc('Opening hours to be confirmed')}</Row>
          <Row icon={<MessageCircle size={20} />} label="WhatsApp">{whatsapp ? `+${whatsapp}` : tbc('Number to be confirmed')}</Row>
          <Row icon={<AtSign size={20} />} label="Instagram">{instagram ? `@${instagram}` : tbc('Account to be confirmed')}</Row>
        </dl>
      </div>
    </section>
  );
}