import { useEffect, useRef, useState } from 'react';
import Sinhala from './Sinhala.jsx';
import { Moonstone, Liyavel } from './Ornaments.jsx';
import { useMotion } from '../hooks/motion.jsx';
import { ABOUT } from '../data/content.js';

function CountUp({ to, suffix }) {
  const ref = useRef(null);
  const { reduced } = useMotion();
  const [n, setN] = useState(reduced ? to : 0);
  useEffect(() => {
    if (reduced) { setN(to); return undefined; }
    const el = ref.current;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 1600);
        setN(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, reduced]);
  return <span ref={ref} className="count">{n}{suffix}</span>;
}

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div className="about-copy">
          <header className="section-head left" data-reveal="up">
            <Sinhala text="අප ගැන" as="p" className="head-si" />
            <h2 className="head-en">About Salalihini</h2>
          </header>
          {ABOUT.paragraphs.map((p, n) => (
            <p key={p} className="about-p" data-reveal="up" style={{ '--i': n + 1 }}>{p}</p>
          ))}
          <dl className="facts">
            {ABOUT.facts.map((f, n) => (
              <div key={f.label} className="fact" data-reveal="up" style={{ '--i': n + 2 }}>
                <dt><CountUp to={f.to} suffix={f.suffix} /></dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about-art" data-reveal="scale">
          <div className="about-moon-wrap" data-parallax="-0.08">
            <Moonstone className="about-moon" />
          </div>
        </div>
      </div>
      <Liyavel className="divider divider-bottom" />
    </section>
  );
}
