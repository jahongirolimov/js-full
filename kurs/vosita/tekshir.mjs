// Ishlatish: node kurs/vosita/tekshir.mjs
// Har bir mashqning yechimi testlardan o'tishini, boshlang'ich kod esa o'tmasligini tekshiradi
// va reja.json dagi "birliklar" ro'yxatini yangilaydi.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { ajrat } from "../dastur/ajrat.js";
const asos = fileURLToPath(new URL("../", import.meta.url));
new Function(fs.readFileSync(asos + "dastur/sinov.js", "utf8"))();
const log = console.log;
const rejaYol = asos + "darslar/reja.json";
const reja = JSON.parse(fs.readFileSync(rejaYol, "utf8"));
const idlar = new Set();
let xato = 0, mashqSoni = 0, savolSoni = 0, misolSoni = 0;
const yomon = (...a) => { xato++; log("XATO", ...a); };
const yagona = (id, qayer) => { if (idlar.has(id)) yomon(qayer, "id takrorlangan:", id); idlar.add(id); };
async function yur(x) {
  const n = []; const asl = globalThis.console;
  await globalThis.Sinov.ishlat(x, (m) => n.push(m));
  globalThis.console = asl;
  return { t: n.at(-1), testlar: n.filter((m) => m.tur === "test"), xato: n.find((m) => m.tur === "xato"), log: n.filter((m) => m.tur === "log").map((m) => m.matn) };
}
for (const m of reja.modullar) for (const d of m.darslar || []) {
  yagona(d.id, m.id);
  const dars = ajrat(fs.readFileSync(asos + "darslar/" + d.fayl, "utf8"));
  for (const [, kod] of dars.nazariya.matchAll(/```js ishlat\n([\s\S]*?)```/g)) {
    misolSoni++;
    const r = await yur({ kod });
    if (process.argv.includes("--misol")) log(`[${d.id}]`, JSON.stringify(r.log), r.xato?.xabar || "");
    if (r.xato && !/xato beradi|xato chiqadi/i.test(kod)) yomon(d.id, "misol ishlamadi:", r.xato.xabar);
  }
  for (const x of dars.mashqlar) {
    mashqSoni++; yagona(x.id, d.id);
    for (const k of ["nomi", "shart", "kod", "yechim", "test"]) if (!x[k]) yomon(x.id, "bo'lim bo'sh:", k);
    if (x.tur !== "js") continue; // ts, dom va react mashqlari brauzerda tekshiriladi
    const y = await yur({ kod: x.yechim, test: x.test });
    if (!y.t.jami || y.t.otdi !== y.t.jami) yomon(x.id, "yechim o'tmadi:", y.xato?.xabar, JSON.stringify(y.testlar.filter((t) => !t.ok)));
    const b = await yur({ kod: x.kod, test: x.test });
    if (b.t.jami && b.t.otdi === b.t.jami) yomon(x.id, "boshlang'ich kod testdan o'tib ketdi");
  }
  for (const s of dars.savollar) {
    savolSoni++; yagona(s.id, d.id);
    if (s.javoblar.filter((j) => j.togri).length !== 1 || s.javoblar.length < 2 || !s.izoh) yomon(s.id, "savol to'liq emas");
  }
  dars.bosqichlar.forEach((b) => yagona(b.id, d.id));
  d.birliklar = [...dars.mashqlar, ...dars.savollar, ...dars.bosqichlar].map((b) => b.id);
}
fs.writeFileSync(rejaYol, JSON.stringify(reja, null, 2) + "\n");
log(`${mashqSoni} mashq, ${savolSoni} savol, ${misolSoni} misol tekshirildi. Xatolar: ${xato}`);
process.exit(xato ? 1 : 0);
