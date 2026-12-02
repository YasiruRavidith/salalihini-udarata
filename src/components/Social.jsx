import Sinhala from './Sinhala.jsx';
import { SOCIAL_ICONS, ArrowIcon } from './Icons.jsx';
import { SOCIAL } from '../data/content.js';

export default function Social() {
  return (
    <section className="section follow" id="follow">
      <div className="wrap">
        <header className="section-head" data-reveal="up">
          <Sinhala text="අප හා එක්වන්න" as="p" className="head-si" />
          <h2 className="head-en">Follow Salalihini</h2>
        </header>
        <ul className="social-grid">
          {SOCIAL.map((s, n) => {
            const Icon = SOCIAL_ICONS[s.id];
            const inner = (
              <>
                <span className="social-ring"><Icon width={34} height={34} /></span>
                <span className="social-label">{s.label}</span>
                <span className="social-handle">{s.href ? s.handle : 'Link coming soon'}</span>
                {s.href && <ArrowIcon className="social-arrow" width={20} height={20} />}
              </>
            );
            return (
              <li key={s.id} data-reveal="up" style={{ '--i': n }}>
                {s.href ? (
                  <a className="social-card tilt" href={s.href} target="_blank" rel="noreferrer">{inner}</a>
                ) : (
                  <span className="social-card is-off" aria-disabled="true">{inner}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
