import { useCallback, useEffect, useRef, useState } from 'react';
import Sinhala from './Sinhala.jsx';
import { Lotus, Moonstone } from './Ornaments.jsx';
import { ChevronLeft, ChevronRight, CloseIcon } from './Icons.jsx';
import { GALLERY_2025 } from '../data/content.js';

const RATIOS = ['3 / 4', '1 / 1', '4 / 3', '1 / 1', '3 / 4', '4 / 3', '1 / 1', '3 / 4', '4 / 3'];

function Plate({ item, n, full }) {
  if (item.src) {
    return <img className="plate-img" src={item.src} alt={item.alt} width={full ? 1200 : 600} height={full ? 800 : 800} loading={full ? 'eager' : 'lazy'} />;
  }
  const Orn = n % 2 ? Lotus : Moonstone;
  return (
    <div className={`plate-art tone-${n % 3}`} role="img" aria-label={`${item.alt} (placeholder artwork)`}>
      <Orn className="plate-orn" />
    </div>
  );
}

export default function Gallery() {
  const [open, setOpen] = useState(null);
  const dialogRef = useRef(null);
  const opener = useRef(null);
  const total = GALLERY_2025.length;
  const go = useCallback((d) => setOpen((v) => (v === null ? v : (v + d + total) % total)), [total]);

  useEffect(() => {
    if (open === null) return undefined;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      opener.current?.focus?.();
    };
  }, [open, go]);

  return (
    <section className="section gallery" id="gallery">
      <div className="wrap">
        <header className="section-head" data-reveal="up">
          <Sinhala text="ගැලරිය" as="p" className="head-si" />
          <h2 className="head-en">Gallery</h2>
          <p className="year-big" aria-hidden="true" data-parallax="0.12">2025</p>
          <p className="head-sub">Moments from last year’s evening.</p>
        </header>

        <ul className="masonry">
          {GALLERY_2025.map((g, n) => (
            <li key={g.caption} data-reveal="scale" style={{ '--i': n % 3 }}>
              <button
                type="button"
                className="plate tilt"
                style={{ aspectRatio: RATIOS[n % RATIOS.length] }}
                onClick={(e) => { opener.current = e.currentTarget; setOpen(n); }}
                aria-label={`Open photo: ${g.caption}`}
              >
                <Plate item={g} n={n} />
                <span className="plate-cap">{g.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Photo ${open + 1} of ${total}: ${GALLERY_2025[open].caption}`} ref={dialogRef} tabIndex={-1} onMouseDown={(e) => e.target === e.currentTarget && setOpen(null)}>
          <button type="button" className="lb-btn lb-close" onClick={() => setOpen(null)} aria-label="Close photo"><CloseIcon /></button>
          <button type="button" className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft /></button>
          <figure className="lb-fig" key={open}>
            <div className="lb-plate"><Plate item={GALLERY_2025[open]} n={open} full /></div>
            <figcaption>{GALLERY_2025[open].caption} <span>· {open + 1} / {total}</span></figcaption>
          </figure>
          <button type="button" className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next photo"><ChevronRight /></button>
        </div>
      )}
    </section>
  );
}
