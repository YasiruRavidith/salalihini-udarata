# සැළලිහිණි (Salalihini) — Udarata Edition

React + Vite site for the Salalihini talent showcase (natum, sangeethaya, natya) of the Faculty of Computing and Technology, University of Kelaniya.

```bash
npm install
npm run dev
npm run build
```

Node 18 or newer is required.

## What is on the page
Opening curtains, hero, About, Vision and Mission, Messages (Dean, Senior Student Counsellor and the three department heads), The Arts, Gallery 2025 with lightbox, Salalihini Band profiles, Organizing Committee by department with team leaders, and YouTube, Facebook and TikTok links.

## Scroll-driven background video
1. Make the video (see `docs/VIDEO_PROMPTS.md`).
2. Install ffmpeg, then run: `npm run frames -- path/to/video.mp4 --fps 8 --width 1280`
3. This writes `public/frames/` with a `manifest.json`. Reload the site: scrolling now plays the video frame by frame.

Without frames the site shows a built-in animated moonstone backdrop that turns as you scroll.

## Edit content
Everything is in `src/data/content.js`: names, messages, vision and mission text, gallery photos (`/public/gallery/2025/`), band members, committee teams, and social links. Text marked "Name to be added" or in square brackets is a placeholder.

## Animation toggle
The wave button in the navigation bar turns animations on and off. The site starts with animations off for visitors whose system asks for reduced motion.

## Sinhala font
`tharu_digital_rusiru.ttf` is a legacy-encoded font. Use `<Sinhala text="සැළලිහිණි" />`; it converts the text and falls back to Noto Serif Sinhala for letter combinations the converter does not cover.

## Prompts
`docs/VIDEO_PROMPTS.md` has the Flow (Veo) video prompts. `docs/ANTIGRAVITY_PROMPT.md` has the prompt for Google Antigravity.
