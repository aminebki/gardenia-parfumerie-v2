import './styles/site.css';
import Hero from './components/Hero';
import Statement from './components/Statement';
import Walk from './components/Walk';
import Collection from './components/Collection';
import Boutique from './components/Boutique';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Hero />
      <Statement />
      <Walk />
      <Collection />
      <Boutique />
      <Contact />
      <Footer />
    </>
  );
}
