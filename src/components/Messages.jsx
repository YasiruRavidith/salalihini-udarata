import { useEffect, useRef, useState } from 'react';
import Sinhala from './Sinhala.jsx';
import { Lotus } from './Ornaments.jsx';
import { MESSAGES } from '../data/content.js';

const initial = () => {
  const id = new URLSearchParams(window.location.search).get('message');
  const n = MESSAGES.findIndex((m) => m.id === id);
  return n >= 0 ? n : 0;
};

export default function Messages() {
  const [active, setActive] = useState(initial);
  const tabs = useRef([]);
  const m = MESSAGES[active];

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('message', m.id);
    window.history.replaceState(null, '', url);
  }, [m.id]);

  const onKey = (e) => {
    const k = e.key;
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(k)) return;
    e.preventDefault();
    let n = active;
    if (k === 'ArrowDown' || k === 'ArrowRight') n = (active + 1) % MESSAGES.length;
    if (k === 'ArrowUp' || k === 'ArrowLeft') n = (active - 1 + MESSAGES.length) % MESSAGES.length;
    if (k === 'Home') n = 0;
    if (k === 'End') n = MESSAGES.length - 1;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <section className="section messages" id="messages">
      <div className="wrap">
        <header className="section-head" data-reveal="up">
          <Sinhala text="පණිවිඩය" as="p" className="head-si" />
          <h2 className="head-en">Messages</h2>
        </header>

        <div className="msg-grid">
          <div className="msg-tabs" role="tablist" aria-label="Messages" aria-orientation="vertical" onKeyDown={onKey} data-reveal="left">
            {MESSAGES.map((x, n) => (
              <button
                key={x.id}
                ref={(el) => { tabs.current[n] = el; }}
                role="tab"
                type="button"
                id={`tab-${x.id}`}
                aria-selected={active === n}
                aria-controls="msg-panel"
                tabIndex={active === n ? 0 : -1}
                className="msg-tab"
                onClick={() => setActive(n)}
              >
                <span className="msg-tab-no">{String(n + 1).padStart(2, '0')}</span>
                {x.tab}
              </button>
            ))}
          </div>

          <div className="msg-panel" role="tabpanel" id="msg-panel" aria-labelledby={`tab-${m.id}`} key={m.id}>
            <div className="msg-portrait">
              <div className="arch">
                {m.photo ? <img src={m.photo} alt={`${m.name}, ${m.role}`} width="320" height="400" loading="lazy" /> : <Lotus className="arch-lotus" />}
              </div>
            </div>
            <div className="msg-body">
              <p className="msg-quote" aria-hidden="true">“</p>
              {m.text.map((t) => (<p key={t} className="msg-text">{t}</p>))}
              <p className="msg-name">{m.name}</p>
              <p className="msg-role">{m.role}</p>
              <p className="msg-org">{m.org}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
