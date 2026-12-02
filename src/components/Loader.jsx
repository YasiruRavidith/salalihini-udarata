import { useEffect, useState } from 'react';
import Sinhala from './Sinhala.jsx';
import { Moonstone } from './Ornaments.jsx';
import { useMotion } from '../hooks/motion.jsx';
import { EVENT } from '../data/content.js';

// Opening curtains: two Kandyan-red curtains part over the Salalihini wordmark.
export default function Loader() {
  const { reduced } = useMotion();
  const [phase, setPhase] = useState('in');
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const t1 = setTimeout(() => setPhase('open'), reduced ? 0 : 1500);
    const t2 = setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
    }, reduced ? 60 : 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = '';
    };
  }, [reduced]);
  if (phase === 'done') return null;
  return (
    <div className={`loader is-${phase}`} aria-hidden="true">
      <div className="curtain curtain-l" />
      <div className="curtain curtain-r" />
      <div className="loader-mark">
        <Moonstone className="loader-moon" />
        <Sinhala text={EVENT.nameSi} className="loader-si" />
      </div>
    </div>
  );
}
