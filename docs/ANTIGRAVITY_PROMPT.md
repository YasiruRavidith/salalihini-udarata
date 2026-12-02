# Prompt for Google Antigravity

Open the project folder in Antigravity, then paste this to the agent. It describes the project as it is now, so the agent extends it instead of rewriting it.

---

You are working on a React 18 + Vite project for "සැළලිහිණි (Salalihini)", the annual talent showcase of the Faculty of Computing and Technology, University of Kelaniya (natum = dance, sangeethaya = music, natya = drama). The visual theme is Udarata (Kandyan): night maroon background, Kandyan red, temple gold, cream text, sandakada pahana (moonstone) and liyavel (scroll vine) ornaments. Do not use emojis. Keep all editable content in src/data/content.js.

Rules to keep:
1. The Sinhala wordmark uses the legacy-encoded font in src/assets/fonts through src/components/Sinhala.jsx and src/utils/sinhalaLegacy.js. Never type Unicode Sinhala into that font directly. Always render Sinhala through the Sinhala component.
2. Animate only transform, opacity, translate, scale and clip-path. Never use "transition: all". Honor prefers-reduced-motion and the motion toggle in the navigation bar (html[data-motion="off"]).
3. Every interactive element is a real button or link with a visible :focus-visible state. Icon-only buttons have aria-label. Images have alt, width and height. Tabs use role="tablist" with arrow-key support and keep state in the URL query string.
4. The background is a fixed canvas that scrubs through an image sequence in /public/frames according to scroll progress (src/components/ScrollVideo.jsx). If /public/frames/manifest.json is missing, it falls back to the built-in animated moonstone backdrop. Do not remove the fallback.

Sections in order: Hero, About, Vision and Mission, Messages (Dean, Senior Student Counsellor, Head of Software Engineering, Head of Computer Systems Engineering, Head of Applied Computing), The Arts (accordion for natum, sangeethaya, natya), Gallery 2025 (masonry with lightbox), Salalihini Band profiles, Organizing Committee (tabs per department: Software Engineering, Computer Systems Engineering, Applied Computing; each has teams with a team leader name and position), Follow (YouTube, Facebook, TikTok), Footer.

Tasks:
- [Describe what you want to change here, for example: "Add a countdown to the event date in the hero" or "Replace the placeholder band members with the data I paste below".]
- After each change, run `npm run build`, open the site at 390 px and 1366 px widths, and fix any layout overflow or console error.
- Summarise what changed and list any placeholder text that still needs real content.
