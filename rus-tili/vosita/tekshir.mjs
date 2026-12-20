// node rus-tili/vosita/tekshir.mjs : dars fayllarini tekshiradi
import fs from "node:fs";
import { ajrat, tekis } from "../dastur/ajrat.js";
import { darsSavollari, soddalash } from "../dastur/savol.js";
const asos = new URL("../darslar/", import.meta.url);
let xato = 0; const yomon = (...a) => { xato++; console.log("XATO", ...a); };
const hamma = [];
for (let i = 1; i <= 8; i++) hamma.push(...ajrat(fs.readFileSync(new URL(`hafta-${i}.txt`, asos), "utf8")));
const soz = hamma.flatMap((d) => d.sozlar), idlar = new Set();
const uzlar = new Map();
for (const w of soz) { if (uzlar.has(w.uz)) yomon("tarjima bir xil:", w.dars, w.ru, "=", uzlar.get(w.uz).ru, "|", w.uz); uzlar.set(w.uz, w); }
for (const d of hamma) {
  if (d.sozlar.length !== 12 || d.gaplar.length !== 6 || d.mashqlar.length !== 6 || d.dialog.length < 4 || d.nazariya.length < 200) yomon(d.id, d.sozlar.length, d.gaplar.length, d.mashqlar.length, d.dialog.length);
  for (const w of d.sozlar) {
    if (idlar.has(w.id)) yomon(d.id, "so'z takror:", w.ru); idlar.add(w.id);
    for (const s of w.ru.split(/\s+/)) if ((tekis(s).match(/[аеёиоуыэюя]/gi) || []).length > 1 && !/\u0301|ё/.test(s.normalize("NFD").replace(/е\u0308/g, "ё"))) yomon(d.id, "urg'u yo'q:", w.ru);
    if (!w.uz || /[а-яё]/i.test(w.uz)) yomon(d.id, "tarjima:", w.ru, w.uz);
  }
  for (const m of d.mashqlar) if (!m.gap.includes("___") || m.xato.length !== 2 || m.xato.includes(m.javob) || !m.izoh) yomon(m.id, m.gap);
  for (const g of [...d.gaplar, ...d.dialog]) if (!g.ru || !g.uz || /[а-яё]/i.test(g.uz) || /[a-z]/i.test(g.ru)) yomon(d.id, g.ru, g.uz);
  // lotin va kirill aralashgan so'zlar
  for (const s of (d.nazariya + JSON.stringify([d.sozlar, d.mashqlar, d.gaplar])).match(/[A-Za-zА-Яа-яЁё]+/g)) if (/[A-Za-z]/.test(s) && /[А-Яа-яЁё]/.test(s)) yomon(d.id, "aralash alifbo:", s);
  for (let k = 0; k < 30; k++) for (const q of darsSavollari(d, soz, true)) {
    if (q.variant && (new Set(q.variant).size !== q.variant.length || !q.variant.includes(q.javob) || q.variant.length < 3)) yomon(d.id, q.tur, q.javob, q.variant);
    if (q.tur === "yig" && soddalash(q.soz.join(" ")) !== soddalash(q.javob)) yomon(d.id, "yig:", q.javob);
  }
}
console.log(`${hamma.length} dars, ${soz.length} so'z, ${hamma.flatMap((d) => d.gaplar).length} gap, ${hamma.flatMap((d) => d.mashqlar).length} mashq. Xatolar: ${xato}`);
process.exit(xato ? 1 : 0);
