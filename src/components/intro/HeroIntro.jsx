import Hero from '../hero/Hero.jsx';
import BrandIntro from './BrandIntro.jsx';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import './scrollIntro.css';

export default function HeroIntro() {
  const stageRef = useScrollProgress();
  return (
    <section className="stage" ref={stageRef}>
      <div className="stage__sticky">
        <Hero />
        <BrandIntro />
      </div>
    </section>
  );
}