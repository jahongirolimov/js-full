// Darsdagi so'z, gap va mashqlardan savollar yasaydi.
import { tekis } from "./ajrat.js";
export const aralash = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const soddalash = (s) => tekis(s).toLowerCase().replace(/ё/g, "е").replace(/[^а-я0-9\s-]/g, " ").replace(/(^|\s)-+(?=\s|$)/g, " ").replace(/\s+/g, " ").trim();

function variantlar(w, hammasi, kalit) {
  const bor = new Set([w[kalit]]), r = [];
  const yaqin = aralash(hammasi.filter((x) => x.dars === w.dars)), uzoq = aralash(hammasi.filter((x) => x.dars !== w.dars));
  for (const x of [...yaqin, ...uzoq]) {
    if (r.length === 3) break;
    // ma'nosi ustma-ust tushadigan so'zlar variant bo'lmaydi
    const ustma = x.uz.split(/[,;(]/).some((p) => p.trim() && w.uz.split(/[,;(]/).some((q) => q.trim() === p.trim()));
    if (!bor.has(x[kalit]) && !ustma && x.id !== w.id) { bor.add(x[kalit]); r.push(x[kalit]); }
  }
  return aralash([w[kalit], ...r]);
}

export function sozSavol(w, tur, hammasi) {
  if (tur === "jins" && !w.jins) tur = "ru-uz";
  if (tur === "ru-uz") return { tur, b: w, sarlavha: "Ma'nosini tanlang", ru: w.ru, javob: w.uz, variant: variantlar(w, hammasi, "uz") };
  if (tur === "uz-ru") return { tur, b: w, sarlavha: "Ruschasini tanlang", uz: w.uz, javob: w.ru, variant: variantlar(w, hammasi, "ru"), ruVariant: true };
  if (tur === "eshit") return { tur, b: w, sarlavha: "Eshitib, so'zni tanlang", ovoz: w.ru, javob: w.ru, variant: variantlar(w, hammasi, "ru"), ruVariant: true };
  if (tur === "jins") return { tur, b: w, sarlavha: "Qaysi jins?", ru: w.ru, javob: w.jins, variant: ["erkak", "ayol", "o'rta"] };
  return { tur: "yoz", b: w, sarlavha: "Ruscha yozing", uz: w.uz, javob: w.ru };
}
export function gapSavol(g, gaplar, eshit = false) {
  const toza = (s) => s.replace(/[.,!?«»:]/g, "").split(/\s+/).filter((x) => x && x !== "—");
  const soz = toza(g.ru);
  const bor = new Set(soz.map(soddalash));
  const ortiqcha = aralash(gaplar.filter((x) => x.id !== g.id).flatMap((x) => toza(x.ru)).filter((x) => !bor.has(soddalash(x)) && x === x.toLowerCase())).slice(0, 2);
  return { tur: "yig", b: g, sarlavha: eshit ? "Eshitgan gapingizni yig'ing" : "Gapni ruscha yig'ing", uz: eshit ? null : g.uz, ovoz: eshit ? g.ru : null, javob: g.ru, bolak: aralash([...soz, ...new Set(ortiqcha)]), soz };
}
export const mashqSavol = (m) => ({ tur: "toldir", b: m, sarlavha: "Bo'sh joyni to'ldiring", gap: m.gap, javob: m.javob, variant: aralash([m.javob, ...m.xato]), ruVariant: true, izoh: m.izoh });

const TUR = ["ru-uz", "uz-ru", "ru-uz", "eshit", "uz-ru", "yoz", "ru-uz", "yoz", "eshit", "uz-ru", "ru-uz", "yoz"];
export function darsSavollari(d, hammaSoz, ovozli) {
  const soz = aralash(d.sozlar).map((w, i) => sozSavol(w, TUR[i] === "eshit" && !ovozli ? "uz-ru" : TUR[i], hammaSoz));
  const jins = aralash(d.sozlar.filter((w) => w.jins)).slice(0, 2).map((w) => sozSavol(w, "jins", hammaSoz));
  const gap = aralash(d.gaplar).slice(0, 4).map((g, i) => gapSavol(g, d.gaplar, ovozli && i === 3));
  const m = aralash(d.mashqlar).map(mashqSavol);
  // osondan qiyinga: so'zlar, keyin qoida va gaplar
  return [...soz.slice(0, 7), ...jins, ...m.slice(0, 3), ...gap.slice(0, 2), ...soz.slice(7), ...m.slice(3), ...gap.slice(2)];
}
export function birlikSavol(b, baza, ovozli, daraja = 0) {
  if (b.tur === "mashq") return mashqSavol(b);
  if (b.tur === "gap") return gapSavol(b, baza.gaplar.filter((g) => g.dars === b.dars));
  const t = daraja < 1 ? ["ru-uz", "uz-ru"] : daraja < 2 ? ["uz-ru", ovozli ? "eshit" : "yoz"] : ["yoz"];
  return sozSavol(b, aralash(t)[0], baza.sozlar);
}
export function masofa(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; }
  return p[b.length];
}
