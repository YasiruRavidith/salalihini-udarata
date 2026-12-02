import { useEffect, useState } from 'react';
import Sinhala from './Sinhala.jsx';
import { Lotus } from './Ornaments.jsx';
import { COMMITTEE } from '../data/content.js';

const initial = () => {
  const id = new URLSearchParams(window.location.search).get('dept');
  const n = COMMITTEE.findIndex((d) => d.id === id);
  return n >= 0 ? n : 0;
};

export default function Committee() {
  const [active, setActive] = useState(initial);
  const dept = COMMITTEE[active];

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('dept', dept.id);
    window.history.replaceState(null, '', url);
  }, [dept.id]);

  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (active + (e.key === 'ArrowRight' ? 1 : -1) + COMMITTEE.length) % COMMITTEE.length;
    setActive(n);
    document.getElementById(`dept-${COMMITTEE[n].id}`)?.focus();
  };

  return (
    <section className="section team" id="team">
      <div className="wrap">
        <header className="section-head" data-reveal="up">
          <Sinhala text="සංවිධාන කමිටුව" as="p" className="head-si" />
          <h2 className="head-en">Organizing Committee</h2>
          <p className="head-sub">Three departments, four teams each, one stage.</p>
        </header>

        <div className="dept-tabs" role="tablist" aria-label="Departments" onKeyDown={onKey} data-reveal="up">
          {COMMITTEE.map((d, n) => (
            <button key={d.id} id={`dept-${d.id}`} role="tab" type="button" aria-selected={active === n} aria-controls="dept-panel" tabIndex={active === n ? 0 : -1} className="dept-tab" onClick={() => setActive(n)}>
              <span className="dept-short" translate="no">{d.short}</span>
              {d.name}
            </button>
          ))}
        </div>

        <ul className="team-grid" role="tabpanel" id="dept-panel" aria-labelledby={`dept-${dept.id}`} key={dept.id}>
          {dept.teams.map((t, n) => (
            <li key={t.name} className="team-card tilt" style={{ '--i': n }}>
              <h3 className="team-name">{t.name}</h3>
              <div className="leader">
                <div className="leader-photo">
                  {t.leader.photo ? <img src={t.leader.photo} alt={`${t.leader.name}, ${t.leader.position}`} width="64" height="64" loading="lazy" /> : <Lotus className="leader-lotus" />}
                </div>
                <div>
                  <p className="leader-name">{t.leader.name}</p>
                  <p className="leader-pos">{t.leader.position}</p>
                </div>
              </div>
              <ul className="members">
                {t.members.map((m, k) => (<li key={`${m}-${k}`}>{m}</li>))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
