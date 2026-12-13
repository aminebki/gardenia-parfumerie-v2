import { SITE } from '../../data/site.js';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section__inner footer__inner">
        <a className="footer__mark" href="#top" aria-label="Gardenia Parfumerie, back to top">
          <b>GARDENIA</b>
          <span>Parfumerie</span>
        </a>
        <nav aria-label="Footer" className="footer__nav">
          {SITE.nav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
          <a href="#top">Back to top</a>
        </nav>
        <p className="footer__copy">&copy; {new Date().getFullYear()} {SITE.name}</p>
      </div>
    </footer>
  );
}