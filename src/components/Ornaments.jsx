// Udarata ornaments drawn as SVG: liyavel (scroll vine), sandakada pahana (moonstone),
// lotus, and three line icons for the three arts.

function vinePath(width, h, unit) {
  let d = `M0 ${h / 2}`;
  for (let x = 0; x < width; x += unit) {
    d += ` C${x + unit * 0.25} ${h * 0.02} ${x + unit * 0.5} ${h * 0.02} ${x + unit * 0.5} ${h / 2} S${x + unit * 0.75} ${h * 0.98} ${x + unit} ${h / 2}`;
  }
  return d;
}

export function Liyavel({ className = '' }) {
  const W = 1200;
  const H = 64;
  const U = 100;
  const curls = [];
  for (let x = 0; x < W; x += U) {
    const cx = x + U * 0.25;
    curls.push(
      <path key={`c${x}`} d={`M${cx} 9c-9 0-13 9-8 15c5 5 13 1 11-6`} />,
      <path key={`l${x}`} d={`M${x + U * 0.75} ${H - 9}c9 0 13-9 8-15c-5-5-13-1-11 6`} />,
      <path key={`f${x}`} d={`M${x + U * 0.5} ${H / 2}c6-14 20-16 28-8c-8 8-18 10-28 8z`} />
    );
  }
  return (
    <svg className={`liyavel ${className}`} data-reveal="draw" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path className="vine-main" pathLength="1" d={vinePath(W, H, U)} />
      <g className="vine-decor">{curls}</g>
    </svg>
  );
}

function petal(len, wid) {
  return `M0 0C${wid} ${-len * 0.3} ${wid * 0.8} ${-len * 0.8} 0 ${-len}C${-wid * 0.8} ${-len * 0.8} ${-wid} ${-len * 0.3} 0 0z`;
}

export function Moonstone({ className = '' }) {
  const outer = Array.from({ length: 24 }, (_, i) => <path key={i} transform={`rotate(${i * 15}) translate(0 -118)`} d={petal(70, 15)} />);
  const inner = Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={petal(64, 20)} />);
  const geese = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    return <ellipse key={i} cx={Math.sin(a) * 98} cy={-Math.cos(a) * 98} rx="4.6" ry="2.4" transform={`rotate(${(i / 24) * 360} ${Math.sin(a) * 98} ${-Math.cos(a) * 98})`} />;
  });
  let vine = '';
  for (let i = 0; i <= 120; i += 1) {
    const a = (i / 120) * Math.PI * 2;
    const r = 80 + Math.sin(a * 18) * 5;
    vine += `${i ? 'L' : 'M'}${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`;
  }
  return (
    <svg className={`moonstone ${className}`} viewBox="-200 -200 400 400" aria-hidden="true" focusable="false">
      <g className="ms-fixed">
        <circle r="196" />
        <circle r="190" />
        <circle r="112" />
        <circle r="106" />
        <circle r="88" />
        <circle r="72" />
      </g>
      <g className="ms-spin ms-a">{outer}</g>
      <g className="ms-spin ms-b">{geese}</g>
      <g className="ms-spin ms-a"><path d={`${vine}Z`} /></g>
      <g className="ms-spin ms-b">{inner}</g>
      <circle className="ms-core" r="9" />
    </svg>
  );
}

export function Lotus({ className = '' }) {
  return (
    <svg className={`lotus ${className}`} viewBox="-60 -60 120 120" aria-hidden="true" focusable="false">
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 45})`} d={petal(52, 14)} />
      ))}
      <circle r="6" />
    </svg>
  );
}

// Dancer: a Ves headdress fan above a face.
export function DancerIcon({ className = '' }) {
  const rays = Array.from({ length: 11 }, (_, i) => {
    const a = (-75 + i * 15) * (Math.PI / 180);
    const x1 = 50 + Math.sin(a) * 22;
    const y1 = 44 - Math.cos(a) * 22;
    const x2 = 50 + Math.sin(a) * 42;
    const y2 = 44 - Math.cos(a) * 42;
    return <path key={i} d={`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`} />;
  });
  return (
    <svg className={`art-icon icon-dancer ${className}`} viewBox="0 0 100 110" aria-hidden="true" focusable="false">
      <g className="icon-sway">
        {rays}
        <path d="M24 46a26 26 0 0 1 52 0" />
        <ellipse cx="50" cy="56" rx="12" ry="15" />
        <path d="M44 55q2 2 4 0M52 55q2 2 4 0M47 64q3 2 6 0" />
        <path d="M18 108c4-22 16-30 32-30s28 8 32 30" />
        <path d="M34 86q16 14 32 0" />
        <circle cx="50" cy="92" r="3" />
      </g>
    </svg>
  );
}

// Geta bera drum with sound ripples.
export function DrumIcon({ className = '' }) {
  return (
    <svg className={`art-icon icon-drum ${className}`} viewBox="0 0 100 110" aria-hidden="true" focusable="false">
      <g className="icon-ripples">
        <circle cx="50" cy="30" r="18" />
        <circle cx="50" cy="30" r="18" />
        <circle cx="50" cy="30" r="18" />
      </g>
      <g className="icon-thump">
        <ellipse cx="50" cy="34" rx="30" ry="9" />
        <path d="M20 34C14 56 14 72 22 92M80 34C86 56 86 72 78 92" />
        <path d="M22 92c8 8 48 8 56 0" />
        <path d="M24 40l10 46M36 43l8 48M48 44l4 50M60 43l-2 48M72 40l-10 46" />
        <path d="M18 56c10 6 54 6 64 0M16 70c12 7 56 7 68 0" />
      </g>
    </svg>
  );
}

// Kolam-style mask with flame crown.
export function MaskIcon({ className = '' }) {
  return (
    <svg className={`art-icon icon-mask ${className}`} viewBox="0 0 100 110" aria-hidden="true" focusable="false">
      <path d="M50 4c-4 10 4 14 0 22M34 10c-6 8 2 14-2 22M66 10c6 8-2 14 2 22M20 20c-6 6 0 12-4 20M80 20c6 6 0 12 4 20" />
      <path d="M22 42c0-10 12-14 28-14s28 4 28 14c0 26-8 52-28 62C30 94 22 68 22 42z" />
      <path d="M30 46q8-8 16-2M70 46q-8-8-16-2" />
      <g className="icon-eyes">
        <ellipse cx="38" cy="54" rx="6" ry="4" />
        <ellipse cx="62" cy="54" rx="6" ry="4" />
      </g>
      <path d="M50 58v14" />
      <path d="M36 80q14 10 28 0M40 82l2 8l3-7M60 82l-2 8l-3-7" />
    </svg>
  );
}

const ICONS = { dancer: DancerIcon, drum: DrumIcon, mask: MaskIcon };
export const ArtIcon = ({ name, className }) => {
  const C = ICONS[name];
  return C ? <C className={className} /> : null;
};
