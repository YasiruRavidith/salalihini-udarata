import Sinhala from './Sinhala.jsx';
import { Lotus } from './Ornaments.jsx';
import { BAND } from '../data/content.js';

export default function Band() {
  return (
    <section className="section band" id="band">
      <div className="wrap">
        <header className="section-head" data-reveal="up">
          <Sinhala text="සංගීතය" as="p" className="head-si" />
          <h2 className="head-en">The Salalihini Band</h2>
          <div className="eq" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => (<span key={i} style={{ '--d': `${(i * 83) % 700}ms`, '--h': `${30 + ((i * 37) % 70)}%` }} />))}
          </div>
          <p className="head-sub">{BAND.intro}</p>
        </header>
        <ul className="band-grid">
          {BAND.members.map((m, n) => (
            <li key={m.role} data-reveal="up" style={{ '--i': n % 4 }}>
              <article className="member tilt">
                <div className="member-disc">
                  <div className="member-photo">
                    {m.photo ? <img src={m.photo} alt={`${m.name}, ${m.role}`} width="240" height="240" loading="lazy" /> : <Lotus className="member-lotus" />}
                  </div>
                </div>
                <h3 className="member-name">{m.name}</h3>
                <p className="member-role">{m.role}</p>
                <p className="member-note">{m.note}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
