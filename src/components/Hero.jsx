import { useEffect, useState } from 'react';
import Sinhala from './Sinhala.jsx';
import { Moonstone } from './Ornaments.jsx';
import { ArrowIcon } from './Icons.jsx';
import { useMotion } from '../hooks/motion.jsx';
import { ARTS, EVENT } from '../data/content.js';

export default function Hero() {
  const { reduced } = useMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % ARTS.length), 2800);
    return () => clearInterval(t);
  }, [reduced]);
  const art = ARTS[i];

  return (
    <section className="hero" id="top">
      <div className="hero-stage">
        <div className="hero-stone" data-parallax="0.1">
          <Moonstone className="hero-moon" />
        </div>
      </div>

      <div className="hero-inner">
        <p className="hero-kicker" data-reveal="up">
          {EVENT.faculty} <span aria-hidden="true">·</span> {EVENT.university}
        </p>
        <h1 className="hero-title">
          <Sinhala text={EVENT.nameSi} className="hero-si" />
          <span className="hero-en" translate="no">SALALIHINI</span>
        </h1>
        <div className="hero-rotor" data-reveal="up" style={{ '--i': 2 }}>
          <span key={art.id} className="rotor-word">
            <Sinhala text={art.si} className="rotor-si" />
            <span className="rotor-en">{art.en} · {art.sub}</span>
          </span>
        </div>
        <p className="hero-meta" data-reveal="up" style={{ '--i': 3 }}>
          {EVENT.dateLabel} <span aria-hidden="true">·</span> {EVENT.venueLabel}
        </p>
        <div className="hero-cta" data-reveal="up" style={{ '--i': 4 }}>
          <a className="btn btn-gold" href="#team">Meet the Team <ArrowIcon width={16} height={16} /></a>
          <a className="btn btn-ghost" href="#about">Our Story</a>
        </div>
      </div>

      <a className="scroll-cue" href="#vision" aria-label="Scroll to the vision and mission">
        <span className="cue-line" />
        <span className="cue-text">Scroll</span>
      </a>
    </section>
  );
}
