import { useEffect, useRef, useState } from 'react';
import { FRAMES } from '../data/content.js';
import { Moonstone } from './Ornaments.jsx';
import { useMotion } from '../hooks/motion.jsx';

// Fixed background. When /public/frames holds an image sequence (see README), the page
// scroll scrubs through it frame by frame on a canvas. Without frames it shows a built-in
// animated Udarata backdrop whose moonstone turns with the scroll.

function Embers() {
  const ref = useRef(null);
  const { reduced } = useMotion();
  useEffect(() => {
    const c = ref.current;
    if (!c || reduced) return undefined;
    const ctx = c.getContext('2d');
    let w = 0;
    let h = 0;
    let raf = 0;
    const size = () => {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
    };
    size();
    const dots = Array.from({ length: 44 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 2.2, v: 0.25 + Math.random() * 0.7, d: Math.random() * Math.PI * 2, a: 0.25 + Math.random() * 0.6 }));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((p) => {
        p.y -= p.v;
        p.d += 0.012;
        p.x += Math.sin(p.d) * 0.4;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        ctx.beginPath();
        ctx.fillStyle = `rgba(242, 200, 110, ${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('resize', size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
    };
  }, [reduced]);
  return <canvas ref={ref} className="embers" />;
}

export default function ScrollVideo() {
  const canvasRef = useRef(null);
  const store = useRef({ images: [], loaded: [], count: 0 });
  const [mode, setMode] = useState('loading');
  const { reduced } = useMotion();

  // Load the manifest and the frames
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${FRAMES.path}/manifest.json`, { cache: 'no-cache' });
        if (!res.ok) throw new Error('no manifest');
        const m = await res.json();
        if (!m.count) throw new Error('empty manifest');
        const pad = m.pad || 4;
        const ext = m.ext || 'jpg';
        const url = (i) => `${FRAMES.path}/f_${String(i + 1).padStart(pad, '0')}.${ext}`;
        const s = store.current;
        s.count = m.count;
        s.images = new Array(m.count);
        s.loaded = new Array(m.count).fill(false);
        const load = (i) =>
          new Promise((resolve) => {
            const img = new Image();
            img.decoding = 'async';
            img.onload = () => { s.loaded[i] = true; resolve(true); };
            img.onerror = () => resolve(false);
            img.src = url(i);
            s.images[i] = img;
          });
        const ok = await load(0);
        if (!ok || cancelled) throw new Error('first frame failed');
        setMode('frames');
        let next = 1;
        const worker = async () => {
          while (!cancelled && next < m.count) {
            const i = next;
            next += 1;
            await load(i);
          }
        };
        await Promise.all(Array.from({ length: 6 }, worker));
      } catch {
        if (!cancelled) setMode('fallback');
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // Scrub the canvas with the scroll position
  useEffect(() => {
    if (mode !== 'frames') return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const s = store.current;
    let cur = 0;
    let last = -1;
    let raf = 0;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      last = -1;
    };
    const draw = (idx) => {
      let i = idx;
      while (i > 0 && !s.loaded[i]) i -= 1;
      const img = s.images[i];
      if (!img || !s.loaded[i]) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const k = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * k;
      const h = img.naturalHeight * k;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };
    const tick = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const target = max > 0 ? window.scrollY / max : 0;
      cur += (target - cur) * (reduced ? 1 : 0.14);
      const idx = Math.min(s.count - 1, Math.max(0, Math.round(cur * (s.count - 1))));
      if (idx !== last) { draw(idx); last = idx; }
      raf = requestAnimationFrame(tick);
    };
    size();
    tick();
    window.addEventListener('resize', size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
    };
  }, [mode, reduced]);

  return (
    <div className={`backdrop is-${mode}`} aria-hidden="true">
      {mode === 'frames' && <canvas ref={canvasRef} className="backdrop-canvas" />}
      {mode === 'fallback' && (
        <div className="backdrop-fallback">
          <div className="bf-glow" />
          <Moonstone className="bf-moon" />
          <Embers />
        </div>
      )}
      <div className="backdrop-shade" />
    </div>
  );
}
