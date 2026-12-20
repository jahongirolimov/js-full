// Talaffuz: qurilmaning o'z ruscha ovozi ishlatiladi.
import { tekis } from "./ajrat.js";
const S = window.speechSynthesis;
let ovoz = null;
function top() {
  const r = (S?.getVoices() || []).filter((v) => /^ru/i.test(v.lang));
  ovoz = r.find((v) => /milena|yuri|google|premium|enhanced|natural/i.test(v.name)) || r[0] || null;
}
top();
S?.addEventListener?.("voiceschanged", top);
export const ovozBor = () => { if (!ovoz) top(); return !!ovoz; };
export function ayt(matn, { sekin = false, tugadi } = {}) {
  if (!S) return tugadi?.();
  S.cancel();
  const u = new SpeechSynthesisUtterance(tekis(matn).replace(/___/g, " "));
  u.lang = "ru-RU";
  if (ovoz) u.voice = ovoz;
  u.rate = sekin ? 0.6 : 0.9;
  if (tugadi) { u.onend = tugadi; u.onerror = tugadi; }
  S.speak(u);
}
export const jim = () => S?.cancel();
