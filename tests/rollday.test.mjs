// 日付が変わったあとの差し替え(public/app.js の rollDay)。
// 前日の曲線に今の時刻を当てた「いまの潮位」を出さないことを確かめる。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
const body = src.slice(src.indexOf('  function todayJST()'), src.indexOf('  // 開いたまま日付をまたいだら'));

const el = (extra = {}) => ({
  attrs: new Set(['data-now', 'data-activity-today']), removed: false, innerHTML: '前日',
  removeAttribute(n) { this.attrs.delete(n); },
  remove() { this.removed = true; },
  ...extra,
});

async function run({ pageDay, nowUtc, fetch }) {
  const nodes = {
    '[data-now]': el(), '[data-activity-today]': el(), '.activity-now': el(), '.dev-note': el(),
    '[data-day-part="main"]': el(), '[data-day-part="faq"]': el(),
  };
  const art = {
    dataset: { day: pageDay, next: '/next/hiroshima/呉/' }, notices: [], firstChild: null,
    querySelector: s => nodes[s] || null,
    insertBefore(n) { this.notices.push(n.textContent); },
  };
  const document = {
    title: '前日の題', body: { dataset: { file: '呉_' + pageDay } },
    querySelector: s => (s === 'article[data-day]' ? art : null),
    createElement: () => ({ setAttribute() {} }),
  };
  class FakeDate extends Date {
    constructor(...a) { super(...(a.length ? a : [nowUtc])); }
    static now() { return Date.parse(nowUtc); }
  }
  const window = { fetch };
  const ctx = vm.createContext({ document, window, fetch, Date: FakeDate, setTimeout, clearTimeout, console });
  vm.runInContext(`function run(n, f) { f(); }\n${body}\nthis.rollDay = rollDay;`, ctx);
  let calls = 0;
  await new Promise(r => ctx.rollDay(() => { calls++; r(); }));
  return { nodes, art, document, calls };
}

const ok = urls => async u => {
  urls.push(u);
  return { ok: true, json: async () => ({ title: '当日の題', file: '呉_2026-12-02', main: '当日の本文', faq: '当日の質問' }) };
};

test('ページの日付が今日なら何も読み込まない', async () => {
  const urls = [];
  const r = await run({ pageDay: '2026-12-02', nowUtc: '2026-12-02T05:00:00Z', fetch: ok(urls) });
  assert.deepEqual(urls, []);
  assert.equal(r.nodes['[data-day-part="main"]'].innerHTML, '前日');
  assert.equal(r.calls, 1);
});

test('日本時間の日付が変わったら当日の本文に差し替える', async () => {
  const urls = [];
  // UTC ではまだ12月1日だが、日本では12月2日 0:30
  const r = await run({ pageDay: '2026-12-01', nowUtc: '2026-12-01T15:30:00Z', fetch: ok(urls) });
  assert.deepEqual(urls, ['/next/hiroshima/呉/2026-12-02.json']);
  assert.equal(r.nodes['[data-day-part="main"]'].innerHTML, '当日の本文');
  assert.equal(r.nodes['[data-day-part="faq"]'].innerHTML, '当日の質問');
  assert.equal(r.document.title, '当日の題');
  assert.equal(r.document.body.dataset.file, '呉_2026-12-02');
  assert.equal(r.nodes['.dev-note'].removed, true);
  assert.deepEqual(r.art.notices, []);
});

test('差し替えられないときは、いまの潮位を出さず何日の潮かを示す', async () => {
  const r = await run({ pageDay: '2026-12-01', nowUtc: '2026-12-04T05:00:00Z', fetch: async () => ({ ok: false, status: 404 }) });
  assert.equal(r.nodes['[data-now]'].attrs.has('data-now'), false);
  assert.equal(r.nodes['[data-activity-today]'].attrs.has('data-activity-today'), false);
  assert.match(r.art.notices[0], /12月1日の潮です/);
  assert.equal(r.calls, 1);
});
