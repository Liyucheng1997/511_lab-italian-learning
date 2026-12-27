/*
 对话文本格式（每行一条，字段用 | 分隔）：
   == base|medio|avanzato          难度分区（A1–A2 / B1 / B2–C1）
   N[:手势] 意语 | 中文            NPC 台词
   C                               选择题，后面跟 + 正确项、- 错误项 | 中文 | 讲解
   B 意语 | 中文                   连词成句
   S 意语 | 中文                   开口说
   F 带 [空格] 的意语 | 中文 | 错误项, 错误项 | 讲解     填空
   Q 问题 | 正确 | 错 | 错         听力理解（针对上一句 NPC 台词）
   G 标题 | 内容                   语法 / 文化笔记
 {o/a} 表示随玩家性别变化：前面是阳性，后面是阴性。
*/
import { CAST, voiceId } from './cast.js';
import roma from './roma.js';
import firenze from './firenze.js';
import venezia from './venezia.js';
import napoli from './napoli.js';
import cinqueterre from './cinqueterre.js';
import milano from './milano.js';
import toscana from './toscana.js';

export const TIERS = ['base', 'medio', 'avanzato'];
const lines = s => s.split('\n').map(l => l.trim()).filter(Boolean);
const cells = s => s.split('|').map(c => c.trim());
export const gender = (t, g) => t.replace(/\{([^}/]*)\/([^}]*)\}/g, (_, m, f) => (g === 'f' ? f : m));
export const fillGap = t => t.replace(/\[([^\]]*['’])\]\s+/g, '$1').replace(/[[\]]/g, '');

function parseDialog(text, id) {
  const tiers = {}; let cur, choice = null;
  for (const line of lines(text)) {
    if (line.startsWith('==')) { cur = { steps: [], note: null }; tiers[line.slice(2).trim()] = cur; continue; }
    const tag = line[0], rest = line.slice(1).trim();
    if (tag === 'C') { choice = { type: 'choice', options: [] }; cur.steps.push(choice); }
    else if (tag === '+' || tag === '-') { const [it, zh, why] = cells(rest); choice.options.push({ it, zh, why, ok: tag === '+' }); }
    else if (tag === 'N') {
      const m = rest.match(/^:(\w+)\s+(.*)$/); const [it, zh] = cells(m ? m[2] : rest);
      cur.steps.push({ type: 'npc', it, zh, gesture: m && m[1] });
    }
    else if (tag === 'B') { const [it, zh] = cells(rest); cur.steps.push({ type: 'build', it, zh }); }
    else if (tag === 'S') { const [it, zh] = cells(rest); cur.steps.push({ type: 'say', it, zh }); }
    else if (tag === 'F') { const [it, zh, wrong, why] = cells(rest); cur.steps.push({ type: 'gap', it, zh, answer: it.match(/\[([^\]]*)\]/)[1], wrong: wrong.split(',').map(s => s.trim()), why }); }
    else if (tag === 'Q') { const [q, ok, ...bad] = cells(rest); cur.steps.push({ type: 'quiz', q, ok, bad }); }
    else if (tag === 'G') { const i = rest.indexOf('|'); cur.note = { id: id, title: rest.slice(0, i).trim(), text: rest.slice(i + 1).trim() }; }
    else throw new Error('无法解析：' + id + ' ' + line);
  }
  return tiers;
}

function parseCity(c) {
  const city = { ...c };
  city.words = lines(c.words).map(l => { const [id, it, zh, ex, exZh] = cells(l); return { id, it, zh, ex, exZh }; });
  city.dialogs = Object.fromEntries(Object.entries(c.dialogs).map(([id, d]) => [id, { ...d, id, tiers: parseDialog(d.text, id) }]));
  city.story = lines(c.story).map(l => { const [it, zh] = cells(l.slice(1)); return { it, zh }; });
  city.postcard = { ...c.postcard, lines: lines(c.postcard.text).map(l => { const [it, zh] = cells(l); return { it, zh }; }) };
  if (c.game.orders) {
    const orders = {}; let cur;
    for (const l of lines(c.game.orders)) {
      if (l.startsWith('==')) { orders[l.slice(2).trim()] = cur = []; continue; }
      const [it, zh, items] = cells(l); cur.push({ it, zh, items: items.split(/\s+/) });
    }
    city.game = { ...c.game, orders };
  }
  for (const k in city.npcs) city.npcs[k] = { id: k, ...city.npcs[k] };
  return city;
}

export const CITIES = [roma, firenze, venezia, napoli, cinqueterre, milano, toscana].map(parseCity);
export const CITY = Object.fromEntries(CITIES.map(c => [c.id, c]));

// ---- 语音编号 ----
export const CLIENTS = ['giulia', 'renato', 'marina', 'ferri'];
export const aNpc = (npc, tier, text) => voiceId(npc, tier, text);
export const aPlayer = (g, text) => voiceId(g === 'f' ? 'player_f' : 'player_m', 'player', text);
export const aWord = text => voiceId('word', 'word', text);
export { CAST, voiceId };
