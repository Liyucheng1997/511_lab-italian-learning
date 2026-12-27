// 从内容文件提取：全部要合成的句子 → tools/jobs.json；全部词形 → tools/tokens.txt
import fs from 'node:fs';
import { CITIES, TIERS, gender, fillGap, aNpc, aPlayer, aWord, CAST, CLIENTS } from '../src/content/parse.js';
import { PLACEMENT, FINALE, FEEDBACK, GESTURES } from '../src/content/extra.js';
import { RATE } from '../src/content/cast.js';
const jobs = new Map(), freq = new Map(); let errs = 0;
const bad = (...m) => { errs++; console.error('✗', ...m); };
const add = (id, who, tier, text) => {
  const c = CAST[who], rate = (1 + (RATE[tier] + c.r) / 100) / c.f;
  jobs.set(id, { id, text, voice: c.v, rate: Math.round((rate - 1) * 100), pitch: c.p, f: c.f });
};
const tok = t => { for (const w of (t.toLowerCase().match(/[a-zàèéìòóùü0-9]+['’]?/gi) || [])) freq.set(w, (freq.get(w) || 0) + 1); };
const npc = (who, tier, t) => { for (const g of 'mf') { const x = gender(t, g); add(aNpc(who, tier, x), who, tier, x); tok(x); } };
const me = t => { for (const g of 'mf') { const x = fillGap(gender(t, g)); add(aPlayer(g, x), 'player_' + g, 'player', x); tok(x); } };
let turns = 0, dialogs = 0;
for (const c of CITIES) {
  for (const w of c.words) { add(aWord(w.it), 'word', 'word', w.it); add(aWord(w.ex), 'word', 'word', w.ex); tok(w.it); tok(w.ex); if (!w.exZh) bad('词汇缺字段', w.id); }
  for (const n of Object.values(c.npcs)) {
    const d = c.dialogs[n.d]; if (!d) { bad('缺对话', n.d); continue; }
    if (!CAST[n.id]) bad('缺声线', n.id);
    for (const t of TIERS) {
      const T = d.tiers[t]; if (!T) { bad('缺难度', n.d, t); continue; }
      dialogs++; if (!T.note) bad('缺笔记', n.d, t);
      for (const s of T.steps) {
        if (!s.zh && !['choice', 'quiz'].includes(s.type)) bad('缺翻译', n.d, t, s.it);
        if (s.type === 'npc') { npc(n.id, t, s.it); if (s.gesture && !GESTURES[s.gesture]) bad('未知手势', s.gesture); continue; }
        turns++;
        if (s.type === 'choice') { if (s.options.length !== 3 || s.options.filter(o => o.ok).length !== 1) bad('选项数', n.d, t, s.options[0]?.it); s.options.forEach(o => { me(o.it); if (!o.ok && !o.why) bad('缺讲解', o.it); }); }
        else if (s.type === 'quiz') { if (s.bad.length !== 2) bad('听力选项', n.d, t, s.q); if (/^[\x00-\u024f]+$/.test(s.q)) [s.q, s.ok, ...s.bad].forEach(tok); }
        else { me(s.it); if (s.type === 'gap' && (s.wrong.length !== 2 || !s.why)) bad('填空', s.it); }
      }
    }
  }
  const teller = Object.values(c.npcs).find(n => n.story).id;
  c.story.forEach(l => npc(teller, 'medio', l.it));
  const who = c.id === 'toscana' ? 'lucia' : 'nino';
  c.postcard.lines.forEach(l => npc(who, 'medio', l.it));
  if (c.game.orders) for (const t of TIERS) c.game.orders[t].forEach((o, i) => {
    npc(c.game.kind === 'gondola' ? 'alvise' : CLIENTS[i % 4], t, o.it);
    if (c.game.items) o.items.forEach(x => { if (!c.game.items[x]) bad('未知物品', x, o.it); });
  });
  if (c.game.items) for (const v of Object.values(c.game.items)) { const it = v.split('|')[0]; add(aWord(it), 'word', 'word', it); tok(it); }
}
PLACEMENT.forEach(p => { add(aWord(p[0]), 'word', 'word', p[0]); });
FINALE.forEach(p => me(p[0]));
FEEDBACK.forEach(p => add(aWord(p), 'word', 'word', p));
Object.values(GESTURES).forEach(g => add(aWord(g.it), 'word', 'word', g.it));
const sentences = jobs.size, tokens = [...freq.keys()].sort();
tokens.forEach(w => { if (!/^\d/.test(w)) add(aWord(w), 'word', 'word', w); });
fs.writeFileSync('tools/jobs.json', JSON.stringify([...jobs.values()]));
fs.writeFileSync('tools/tokens.txt', tokens.join('\n'));
console.log({ dialogs, turns, sentences, tokens: tokens.length, jobs: jobs.size, errs });
