const base = { viewBox: '0 0 24 24', width: 22, height: 22, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };

export const ArrowIcon = (p) => (<svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const CloseIcon = (p) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const MenuIcon = (p) => (<svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
export const ChevronLeft = (p) => (<svg {...base} {...p}><path d="m15 5-7 7 7 7" /></svg>);
export const ChevronRight = (p) => (<svg {...base} {...p}><path d="m9 5 7 7-7 7" /></svg>);
export const MotionOnIcon = (p) => (<svg {...base} {...p}><path d="M3 12c3-6 5-6 9 0s6 6 9 0" /></svg>);
export const MotionOffIcon = (p) => (<svg {...base} {...p}><path d="M3 12h18" /></svg>);
export const FacebookIcon = (p) => (<svg {...base} {...p}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></svg>);
export const YoutubeIcon = (p) => (<svg {...base} {...p}><rect x="3" y="6" width="18" height="12" rx="4" /><path d="m10 9.5 5 2.5-5 2.5z" /></svg>);
export const TiktokIcon = (p) => (<svg {...base} {...p}><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.4 2.6 2.2 4.2 5 4.4" /></svg>);
export const SOCIAL_ICONS = { youtube: YoutubeIcon, facebook: FacebookIcon, tiktok: TiktokIcon };
