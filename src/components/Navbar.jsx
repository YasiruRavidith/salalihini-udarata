import { useEffect, useState } from 'react';
import Sinhala from './Sinhala.jsx';
import { MenuIcon, CloseIcon, MotionOnIcon, MotionOffIcon } from './Icons.jsx';
import { useMotion } from '../hooks/motion.jsx';
import { EVENT } from '../data/content.js';

const LINKS = [
  ['about', 'About'],
  ['vision', 'Vision'],
  ['messages', 'Messages'],
  ['arts', 'The Arts'],
  ['gallery', 'Gallery'],
  ['band', 'Band'],
  ['team', 'Team'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [solid, setSolid] = useState(false);
  const { reduced, toggle } = useMotion();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className={`nav ${solid ? 'is-solid' : ''}`}>
      <div className="nav-inner">
        <a className="nav-brand" href="#top" aria-label="Salalihini, back to top">
          <Sinhala text={EVENT.nameSi} className="nav-brand-si" />
        </a>
        <nav className="nav-links" aria-label="Primary">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
          ))}
        </nav>
        <div className="nav-right">
          <button type="button" className="icon-btn" onClick={toggle} aria-pressed={reduced} aria-label={reduced ? 'Turn animations on' : 'Turn animations off'} title={reduced ? 'Animations are off' : 'Animations are on'}>
            {reduced ? <MotionOffIcon /> : <MotionOnIcon />}
          </button>
          <a className="nav-cta" href="#follow">Follow</a>
          <button type="button" className="icon-btn nav-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" className={`nav-mobile ${open ? 'is-open' : ''}`}>
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a href="#follow" onClick={() => setOpen(false)}>Follow Us</a>
      </div>
    </header>
  );
}
