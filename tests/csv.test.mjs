// 表の CSV 書き出し(public/app.js)。列の違う集計表でも見出しと中身がずれないこと。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { weekTable } from '../lib/components.mjs';

const src = fs.readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
const body = src.slice(src.indexOf('  function tableGrid('), src.indexOf('  // table.prefsum は県ページ'));
const ctx = vm.createContext({});
vm.runInContext(body + '\nthis.tableGrid = tableGrid;', ctx);

const row = (...cells) => ({ cells: cells.map(c => (typeof c === 'string' ? { t: c } : c)) });
const grid = rows => JSON.parse(JSON.stringify(ctx.tableGrid(rows, c => c.t)));

test('集計表は画面の見出しどおりに書き出す', () => {
  assert.deepEqual(grid([row('指標', '値'), row('平均の干満差', '275 cm')]), [['指標', '値'], ['平均の干満差', '275 cm']]);
});

test('結合セルがあっても列がずれない', () => {
  assert.deepEqual(grid([
    row('海', '地点', '差'),
    row({ t: '瀬戸内海', rowSpan: 2 }, '呉', '275'),
    row('広島', '277'),
    row({ t: '注記', colSpan: 3 }),
  ]), [['海', '地点', '差'], ['瀬戸内海', '呉', '275'], ['瀬戸内海', '広島', '277'], ['注記', '', '']]);
});

test('棒グラフだけの列は落とす', () => {
  assert.deepEqual(grid([row('月', '日数', ''), row('1月', '3', '')]), [['月', '日数'], ['1月', '3']]);
});

test('週間表の行には年を含む日付がある', () => {
  const html = weekTable([{ dayMs: Date.UTC(2027, 0, 2), ymd: '2027-01-02', href: null, cel: { shio: '中潮', age: 23.2 }, day: null, fc: null }]);
  assert.ok(html.includes('data-ymd="2027-01-02"'));
});
