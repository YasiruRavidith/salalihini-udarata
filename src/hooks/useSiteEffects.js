import { useEffect } from 'react';

// Page-wide effects: scroll progress (--p), reveal on scroll, parallax (--py),
// pointer tilt on .tilt cards, and the soft cursor glow.
export default function useSiteEffects(reduced) {
  // Reveal on scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );
    const scan = () => document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  // Scroll progress and parallax
  useEffect(() => {
    const root = document.documentElement;
    const visible = new Set();
    const pio = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))),
      { rootMargin: '25% 0px' }
    );
    const scanPar = () => document.querySelectorAll('[data-parallax]').forEach((el) => pio.observe(el));
    scanPar();
    const mo = new MutationObserver(scanPar);
    mo.observe(document.body, { childList: true, subtree: true });

    let queued = false;
    const frame = () => {
      queued = false;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--p', (max > 0 ? window.scrollY / max : 0).toFixed(4));
      if (reduced) return;
      const vh = window.innerHeight;
      const reads = [...visible].map((el) => [el, el.parentElement.getBoundingClientRect(), parseFloat(el.dataset.parallax) || 0.1]);
      reads.forEach(([el, r, s]) => el.style.setProperty('--py', `${((r.top + r.height / 2 - vh / 2) * -s).toFixed(1)}px`));
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(frame);
      }
    };
    frame();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      pio.disconnect();
      mo.disconnect();
    };
  }, [reduced]);

  // Pointer tilt and cursor glow (fine pointers only)
  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const glow = document.querySelector('.cursor-glow');
    let active = null;
    let gx = 0;
    let gy = 0;
    let raf = 0;
    const resetActive = () => {
      if (active) {
        active.style.removeProperty('--rx');
        active.style.removeProperty('--ry');
        active.classList.remove('is-tilting');
        active = null;
      }
    };
    const paintGlow = () => {
      raf = 0;
      if (glow) glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
    };
    const onMove = (e) => {
      gx = e.clientX;
      gy = e.clientY;
      if (!raf) raf = requestAnimationFrame(paintGlow);
      const t = e.target.closest?.('.tilt');
      if (t !== active) resetActive();
      if (!t) return;
      active = t;
      const r = t.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      t.classList.add('is-tilting');
      t.style.setProperty('--rx', `${(-y * 9).toFixed(2)}deg`);
      t.style.setProperty('--ry', `${(x * 11).toFixed(2)}deg`);
      t.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(0)}%`);
      t.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(0)}%`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', resetActive);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', resetActive);
      cancelAnimationFrame(raf);
      resetActive();
    };
  }, [reduced]);
}
