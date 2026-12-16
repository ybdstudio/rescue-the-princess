// Record an ad hook video, frame-exact, from the game's built-in auto-play mode.
// Usage: node scripts/record-hook.js <win|lose|near> [maxSeconds=40] [level] [k]
//   k (near only): how many screws before the end the player starts tapping carelessly.
// Needs Playwright (npm i -D playwright) and ffmpeg on PATH. Output: marketing/hook-<kind>.mp4 (720x1280, 30 fps).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
(async () => {
  const [hook = 'win', secs = 40, lvl, k] = process.argv.slice(2);
  const root = path.resolve(__dirname, '..'), dir = path.join(root, '.frames-' + hook);
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2 });
  const q = `?hook=${hook}&rec=1${lvl ? '&lvl=' + lvl : ''}${k ? '&k=' + k : ''}`;
  await pg.goto('file://' + path.join(root, 'index.html') + q);
  await pg.waitForFunction(() => window.__frame && window.__G && __G.S);
  await pg.waitForTimeout(800);
  const N = Math.round(secs * 30); let endAt = -1;
  for (let i = 0; i < N; i++) {
    await pg.evaluate(() => __frame(1));
    await pg.screenshot({ path: `${dir}/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 88 });
    if (i % 30 === 0 && endAt < 0 && await pg.evaluate(() => !document.getElementById('home').classList.contains('hide'))) endAt = i + 75;
    if (endAt > 0 && i >= endAt) break;
  }
  await b.close();
  const out = path.join(root, 'marketing', `hook-${hook}.mp4`);
  execSync(`ffmpeg -y -loglevel error -framerate 30 -i "${dir}/f%04d.jpg" -c:v libx264 -pix_fmt yuv420p -crf 20 -movflags +faststart "${out}"`);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('wrote', out);
})();
