const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), vm = require('node:vm');
const config = hostname => { const w = {}; vm.runInNewContext(fs.readFileSync('site-config.js', 'utf8'), { window: w, location: { hostname } }); return w.SLOWLIGHT_PUBLIC; };
const V = 'https://slow-light.vercel.app';
test('g-datalabs.com and GitHub Pages use the Vercel functions', () => {
  for (const h of ['www.g-datalabs.com', 'g-datalabs.com', 'g-datalabs-website.vercel.app', 'gdatalabs.github.io']) for (const u of Object.values(config(h))) assert.ok(u.startsWith(V + '/api/'), h + ' ' + u);
});
test('its own address and local development are unchanged', () => {
  for (const u of Object.values(config('slow-light.vercel.app'))) assert.ok(u.startsWith('/api/'));
  assert.equal(config('localhost').live, '/api/orb-live');
  assert.equal(config('localhost').brain, V + '/api/orb');
});
test('the functions accept g-datalabs.com and still refuse strangers', async () => {
  const call = async (name, origin) => {
    let code = 200; const res = { setHeader() {}, status(c) { code = c; return res; }, json() { return res; }, send() { return res; }, end() { return res; } };
    await require('../api/' + name + '.js')({ method: 'POST', headers: { origin, host: 'slow-light.vercel.app' }, query: {}, url: '/', body: {}, socket: {} }, res).catch?.(() => {});
    return code;
  };
  for (const n of ['orb', 'orb-live', 'orb-video', 'orb-world', 'eleven']) assert.equal(await call(n, 'https://example.com'), 403, n);
  for (const o of ['https://www.g-datalabs.com', 'https://g-datalabs-website.vercel.app']) for (const n of ['orb', 'orb-live', 'orb-video', 'orb-world']) assert.notEqual(await call(n, o), 403, n + ' ' + o);
});

test('g-datalabs.com/slow-light is the Orb alone', () => {
  const html = fs.readFileSync('orb.html', 'utf8'), code = html.match(/<script>\n\/\* g-datalabs[\s\S]*?<\/script>/)[0].replace(/<\/?script>/g, '');
  const at = (hostname, pathname, search = '') => { const w = {}, seen = []; vm.runInNewContext(code, { window: w, location: { hostname, pathname, search, hash: '' }, history: { state: null, replaceState: (a, b, u) => seen.push(u) }, document: { documentElement: { classList: { add() {} } } } }); return [w.ORB_ONLY, w.ORB_FROM_GUIDEAI, seen[0]]; };
  assert.deepEqual(at('www.g-datalabs.com', '/slow-light', '?from=guideai'), [true, true, '/slow-light/?from=guideai']);
  assert.deepEqual(at('www.g-datalabs.com', '/slow-light/index.html'), [true, false, '/slow-light/']);
  assert.equal(at('slow-light.vercel.app', '/orb.html')[0], false);
  assert.equal(at('gdatalabs.github.io', '/slow-light/orb.html')[0], false);
  for (const m of html.matchAll(/<a [^>]*href="(index|history)\.html"/g)) assert.match(m[0], /full-site/);
});
