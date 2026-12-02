// Turns your background video into an image sequence for the scroll animation.
// Usage:  npm run frames -- path/to/video.mp4 [--fps 12] [--width 1280] [--quality 5]
// Needs ffmpeg installed (https://ffmpeg.org/download.html).
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith('--') && !/^\d+$/.test(a));
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
if (!input || !existsSync(input)) {
  console.error('Give the path of your video, for example: npm run frames -- video/salalihini.mp4');
  process.exit(1);
}
const fps = opt('fps', '12');
const width = opt('width', '1280');
const quality = opt('quality', '5'); // 2 = best, 31 = smallest
const out = resolve('public/frames');

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
execFileSync(
  'ffmpeg',
  ['-y', '-i', input, '-vf', `fps=${fps},scale=${width}:-2`, '-q:v', quality, resolve(out, 'f_%04d.jpg')],
  { stdio: 'inherit' }
);
const count = readdirSync(out).filter((f) => f.endsWith('.jpg')).length;
writeFileSync(resolve(out, 'manifest.json'), JSON.stringify({ count, ext: 'jpg', pad: 4 }));
console.log(`Done: ${count} frames written to public/frames`);
