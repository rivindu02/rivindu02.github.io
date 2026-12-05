// Renders Open Graph cards (1200x630) and GitHub social previews (1280x640)
// from project front matter with a local Chromium. Outputs are committed:
//   public/og/<slug>.png, public/og/default.png, social/<repo>.png
// Usage: CHROME=/path/to/chrome node scripts/make-og.mjs (needs ffmpeg)
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const chrome = process.env.CHROME;
if (!chrome) throw new Error('Set CHROME to a Chromium binary');

const root = resolve(import.meta.dirname, '..');
const dir = join(root, 'src/content/projects');
const tmp = join(tmpdir(), 'og-render');
mkdirSync(tmp, { recursive: true });
mkdirSync(join(root, 'social'), { recursive: true });

const field = (fm, key) => {
  const m = fm.match(new RegExp(`^${key}: (.*)$`, 'm'));
  if (!m) return '';
  const v = m[1].trim();
  return v.startsWith('"') ? JSON.parse(v) : v;
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const page = ({ kicker, title, sub, w, h }) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Plex;src:url('file://${root}/node_modules/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2')}
@font-face{font-family:Mono;src:url('file://${root}/node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')}
*{margin:0;box-sizing:border-box}
body{width:${w}px;height:${h}px;background:#0c0e11;color:#e7e9ec;font-family:Plex;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;border-bottom:10px solid #f2a93b}
.k{font-family:Mono;font-size:26px;color:#9ba3ae}
h1{font-size:${title.length > 40 ? 62 : 72}px;line-height:1.08;letter-spacing:-0.02em;font-weight:600;max-width:20ch}
p{font-size:28px;line-height:1.4;color:#9ba3ae;max-width:46ch;margin-top:26px}
.f{display:flex;align-items:center;gap:18px;font-family:Mono;font-size:24px;color:#9ba3ae}
.m{width:48px;height:48px;border-radius:8px;background:#f2a93b;color:#15110a;display:grid;place-items:center;font-weight:700;font-size:22px}
</style></head><body><div class="k">${esc(kicker)}</div><div><h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>
<div class="f"><div class="m">rk</div>Rivindu Kumarage &nbsp;/&nbsp; rivindu02.github.io</div></body></html>`;

const shoot = (name, html, w, h, out) => {
  const file = join(tmp, `${name}.html`);
  const raw = join(tmp, `${name}.png`);
  writeFileSync(file, html);
  execFileSync(chrome, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
    '--allow-file-access-from-files', `--window-size=${w},${h + 200}`, `--screenshot=${raw}`, `file://${file}`,
  ], { stdio: 'ignore' });
  // Headless viewports are shorter than the window, so render tall and crop.
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-vf', `crop=${w}:${h}:0:0`, out]);
  console.log(out);
};

const trim = (s, n) => (s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + '...' : s);

shoot('default', page({
  kicker: 'Portfolio', title: 'Robotics software for perception, mapping and navigation.',
  sub: 'ROS 2, SLAM and 3D scene graphs for legged robots.', w: 1200, h: 630,
}), 1200, 630, join(root, 'public/og/default.png'));

for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const slug = f.replace(/\.md$/, '');
  const fm = readFileSync(join(dir, f), 'utf8').split('\n---\n')[0];
  const title = field(fm, 'title');
  const result = trim(field(fm, 'result'), 150);
  const kicker = { robotics: 'Robotics', perception: 'Perception and ML', embedded: 'Embedded and hardware', cloud: 'Cloud and backend' }[field(fm, 'category')] ?? '';
  shoot(slug, page({ kicker, title, sub: result, w: 1200, h: 630 }), 1200, 630, join(root, `public/og/${slug}.png`));
  const repo = field(fm, 'repo');
  if (repo.includes('github.com/rivindu02/')) {
    const name = repo.split('/').pop();
    shoot(`${slug}-social`, page({ kicker, title, sub: result, w: 1280, h: 640 }), 1280, 640, join(root, `social/${name}.png`));
  }
}
