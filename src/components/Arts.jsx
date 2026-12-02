import { useState } from 'react';
import Sinhala from './Sinhala.jsx';
import { ArtIcon } from './Ornaments.jsx';
import { ARTS } from '../data/content.js';

export default function Arts() {
  const [active, setActive] = useState(0);
  return (
    <section className="section arts" id="arts">
      <div className="wrap">
        <header className="section-head" data-reveal="up">
          <Sinhala text="නැටුම" as="p" className="head-si" />
          <h2 className="head-en">Natum, Sangeethaya, Natya</h2>
          <p className="head-sub">Dance, music and drama: three arts, one evening.</p>
        </header>

        <div className="arts-row" data-reveal="up">
          {ARTS.map((a, n) => {
            const on = active === n;
            return (
              <article key={a.id} className={`art ${on ? 'is-active' : ''}`} onMouseEnter={() => setActive(n)}>
                <button type="button" className="art-btn" aria-expanded={on} aria-controls={`art-${a.id}`} onClick={() => setActive(n)} onFocus={() => setActive(n)}>
                  <span className="art-no">{String(n + 1).padStart(2, '0')}</span>
                  <span className="art-rot">{a.en}</span>
                </button>
                <div className="art-body" id={`art-${a.id}`}>
                  <ArtIcon name={a.icon} />
                  <Sinhala text={a.si} as="p" className="art-si" />
                  <h3 className="art-en">{a.en}<span> · {a.sub}</span></h3>
                  <p className="art-text">{a.text}</p>
                  <ul className="art-tags">
                    {a.tags.map((t) => (<li key={t}>{t}</li>))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
