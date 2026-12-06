// =====================================================================
// 物販リンク(アフィリエイト)
//
// 潮を調べた人が次に要る道具を、関係の深いページの末尾にだけ置く。
// 地点ハブには置かない(本文を広告で薄めないため)。年間潮見表は紙で手元に
// 置きたい人が来るページなので、末尾に置く。印刷には出さない(style.css)。
//
// url はアフィリエイトの管理画面で発行した商品リンクの href を入れる。
// 計測用の画像(1x1)が付くリンクなら、その src を pixel に入れる。
// もしもアフィリエイト(楽天市場)の商品リンクは「//af.moshimo.com/...」と
// 発行されるので、先頭に https: を付けて入れる。
// url が空の商品は出力しないので、候補を並べたままにしておいてよい。
// 1つも url が無いページでは枠ごと出さない。
//
// 景品表示法(ステルスマーケティング規制, 2023年10月〜)により、広告で
// あることを見出しと本文の両方で明示している。文言は外さないこと。
// =====================================================================

import { esc, attr } from './html.mjs';

// もしもアフィリエイト(楽天市場)の計測画像。商品によらず同じ。
const PIXEL = 'https://i.moshimo.com/af/i/impression?a_id=5943811&p_id=54&pc_id=54&pl_id=616';

export const AFFILIATE_ITEMS = {
  // 潮干狩り・釣り・水深は 2026-12-07 に楽天市場の商品で発行。
  shiohigari: [
    { name: '網付きの熊手', note: '掻いた貝がそのまま網に入ります。浜によってはジョレンなど大きな道具が禁止されています。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fyminfo%2F10000308%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fyminfo%2Fi%2F10000308%2F',
      pixel: PIXEL },
    { name: '貝を入れる網袋', note: '網袋なら採った貝をそのまま海水で洗えます。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Flexstore%2F34lrbrpm8oiwxdc6kigwgnk%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Flexstore%2Fi%2F10185559%2F',
      pixel: PIXEL },
    { name: 'マリンシューズ（大人・子ども）', note: '干潟には貝殻やカキ殻があり、素足やサンダルは危険です。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Foc-style%2F100760001%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Foc-style%2Fi%2F10029310%2F',
      pixel: PIXEL },
    { name: 'ゴム引きの作業手袋（5双組）', note: '貝殻で手を切らないよう、ゴム引きのものが使いやすいです。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fshizaicom-rt%2F10006515%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fshizaicom-rt%2Fi%2F10006515%2F',
      pixel: PIXEL },
    { name: 'クーラーボックス（コールマン 15L・28L）', note: '持ち帰る貝は海水と一緒に冷やして運びます。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fcoleman%2Fcol6595%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fcoleman%2Fi%2F10000333%2F',
      pixel: PIXEL },
  ],
  tsuri: [
    { name: 'ライフジャケット（桜マーク・タイプA）', note: '堤防や磯でも着用をおすすめします。桜マーク付きは船でも使えます。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fneonet%2Fgrp-ol-wr1%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fneonet%2Fi%2F10023558%2F',
      pixel: PIXEL },
    { name: 'タイドグラフ付きの腕時計', note: '釣り場で潮の満ち引きを手元で確認できます。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fvanilla-vague%2Flad019%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fvanilla-vague%2Fi%2F10520692%2F',
      pixel: PIXEL },
    { name: '釣り用のヘッドライト（赤ライト付き）', note: '夕まずめから夜にかけての釣りや、暗いうちの移動に。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fseabonds%2Fheadlight%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fseabonds%2Fi%2F10000000%2F',
      pixel: PIXEL },
  ],
  // 年間潮見表(一覧と各地点)。もしもアフィリエイト経由の楽天市場(2026-12-06 発行)。
  // カレンダーは年版ごとに商品が変わるので、次の年の表に切り替えるときは
  // 商品名の年と url を一緒に差し替える。潮汐表の本は楽天に無かった。
  nenkan: [
    { name: '釣りカレンダー サンデーフィッシング（2027年）', note: '潮汐表付きの壁掛けカレンダーです。どの港の潮が載っているかは、商品ページで確かめてください。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fenishido%2F20000552%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fenishido%2Fi%2F10003729%2F',
      pixel: 'https://i.moshimo.com/af/i/impression?a_id=5943811&p_id=54&pc_id=54&pl_id=616' },
    { name: 'A4のラミネートフィルム（100μm・100枚）', note: '印刷した潮見表を水ぬれから守れます。使うにはラミネーターが必要です。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamada-denki%2F3198716012%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fyamada-denki%2Fi%2F10139596%2F',
      pixel: 'https://i.moshimo.com/af/i/impression?a_id=5943811&p_id=54&pc_id=54&pl_id=616' },
    { name: 'A4の書類用防水ケース', note: '印刷した潮見表を入れて、堤防や船の上でも見られます。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbiccamera%2F4952417911102%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbiccamera%2Fi%2F10971526%2F',
      pixel: 'https://i.moshimo.com/af/i/impression?a_id=5943811&p_id=54&pc_id=54&pl_id=616' },
  ],
  suishin: [
    { name: 'ヨット・モーターボート用参考図', note: '海図をもとにした沿岸の水深図です。航海には正式な海図を使ってください。', url: '', pixel: '' },
  // 参考図は楽天に無かったので url は空のまま(表示されない)。
    { name: 'ポータブル魚群探知機（ホンデックス PS-611CN2）', note: 'ボートに付けて、実際の水深と海底の形を測れます。',
      url: 'https://af.moshimo.com/af/c/click?a_id=5943811&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fcasting%2F4580113182740%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fcasting%2Fi%2F10522151%2F',
      pixel: PIXEL },
  ],
};
// 潮干狩りカレンダーは潮干狩りと同じ道具
AFFILIATE_ITEMS['shiohigari-calendar'] = AFFILIATE_ITEMS.shiohigari;

const live = key => (AFFILIATE_ITEMS[key] || []).filter(x => x.url);

export function hasAffiliate() {
  return Object.keys(AFFILIATE_ITEMS).some(k => live(k).length);
}

export function affiliateBlock(key) {
  const items = live(key);
  if (!items.length) return '';
  return `<aside class="aff" aria-label="広告">
  <h2>あると便利な道具<span class="aff-pr">PR</span></h2>
  <p class="note">以下は広告です。リンク先で購入されると、当サイトに紹介料が支払われます。</p>
  <ul>${items.map(x => `<li><a href="${attr(x.url)}" rel="sponsored nofollow noopener" referrerpolicy="no-referrer-when-downgrade" target="_blank">${esc(x.name)}</a>`
    + `<span class="note">${esc(x.note)}</span>`
    + (x.pixel ? `<img src="${attr(x.pixel)}" width="1" height="1" alt="" loading="lazy">` : '') + '</li>').join('')}</ul>
</aside>`;
}
