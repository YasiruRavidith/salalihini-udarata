import Sinhala from './Sinhala.jsx';
import { Lotus, Liyavel } from './Ornaments.jsx';
import { VISION, MISSION } from '../data/content.js';

export default function Vision() {
  return (
    <section className="section vision" id="vision">
      <Liyavel className="divider" />
      <div className="wrap vm-grid">
        <article className="vm-card tilt" data-reveal="left">
          <Lotus className="vm-lotus" />
          <Sinhala text={VISION.si} as="p" className="vm-si" />
          <h2 className="vm-title">{VISION.title}</h2>
          <p className="vm-text">{VISION.text}</p>
        </article>
        <article className="vm-card tilt" data-reveal="right">
          <Lotus className="vm-lotus" />
          <Sinhala text={MISSION.si} as="p" className="vm-si" />
          <h2 className="vm-title">{MISSION.title}</h2>
          <ol className="vm-list">
            {MISSION.points.map((p, n) => (
              <li key={p} data-reveal="up" style={{ '--i': n + 1 }}>
                <span className="vm-no">{String(n + 1).padStart(2, '0')}</span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
