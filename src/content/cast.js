// 角色声线：微软意大利语神经语音（母语发音）+ 共振峰 f、音高 p(Hz)、语速 r(%) 微调，让每个人听起来都不一样
const I = 'it-IT-IsabellaNeural', D = 'it-IT-DiegoNeural';
export const CAST = {
  sofia: { v: I, f: 1.03, p: 4, r: 2 }, carla: { v: I, f: .93, p: -6, r: -4 }, giulia: { v: I, f: 1, p: 0, r: 0 },
  marina: { v: I, f: 1.05, p: -6, r: 3 }, fosca: { v: I, f: .97, p: 8, r: -3 }, imma: { v: I, f: .95, p: -2, r: 0 },
  titina: { v: I, f: .89, p: 2, r: -8 }, chiara: { v: I, f: 1.08, p: 8, r: 3 }, beatrice: { v: I, f: 1.02, p: -4, r: 0 },
  elena: { v: I, f: .98, p: -4, r: 0 }, rosa: { v: I, f: .92, p: 6, r: 0 }, lucia: { v: I, f: .9, p: -8, r: -12 },
  renato: { v: D, f: .97, p: 0, r: 0 }, beppe: { v: D, f: 1.01, p: 6, r: 3 }, vasco: { v: D, f: .9, p: -4, r: -8 },
  alvise: { v: D, f: .96, p: 8, r: 0 }, gennaro: { v: D, f: .94, p: 10, r: 2 }, baciccia: { v: D, f: .87, p: -4, r: -9 },
  luca: { v: D, f: 1.08, p: 10, r: 4 }, ferri: { v: D, f: .98, p: -6, r: -2 }, dario: { v: D, f: 1, p: -2, r: 0 },
  nino: { v: D, f: .95, p: 0, r: -10 }, player_m: { v: D, f: 1.04, p: 2, r: 0 }, player_f: { v: I, f: 1.01, p: 0, r: 0 },
  word: { v: I, f: 1, p: 0, r: 0 },
};
export const RATE = { base: -12, medio: -4, avanzato: 3, player: -7, word: -12 };
export function hash(s) { // cyrb53
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
export const voiceId = (who, tier, text) => hash(who + '|' + tier + '|' + text);
