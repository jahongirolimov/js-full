// Ishlatish: node kurs/vosita/brauzer.mjs [modul-id yoki dars-id]
// html, css, dom, react va ts mashqlarini hamda jonli misollarni haqiqiy brauzerda tekshiradi. Playwright kerak.
// Internet bo'lmasa: KURS_NPM=/yol/node_modules (ichida typescript va monaco-editor) bilan ishlating.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { ajrat } from "../dastur/ajrat.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const asos = fileURLToPath(new URL("../", import.meta.url));
const TUR = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".txt": "text/plain; charset=utf-8" };

export async function och() {
  const server = http.createServer((q, j) => {
    const f = path.join(asos, decodeURIComponent(new URL(q.url, "http://x").pathname).replace(/\/$/, "/index.html"));
    if (!f.startsWith(asos) || !fs.existsSync(f)) { j.writeHead(404).end(); return; }
    j.writeHead(200, { "Content-Type": TUR[path.extname(f)] || "application/octet-stream" }).end(fs.readFileSync(f));
  });
  await new Promise((r) => server.listen(0, r));
  const brauzer = await chromium.launch();
  const kontekst = await brauzer.newContext({ viewport: { width: 1280, height: 900 } });
  if (process.env.KURS_NPM) await kontekst.route("https://cdn.jsdelivr.net/npm/**", (r) => {
    const f = path.join(process.env.KURS_NPM, new URL(r.request().url()).pathname.replace("/npm/", "").replace(/@\d[^/]*/, ""));
    return fs.existsSync(f) ? r.fulfill({ path: f, headers: { "Access-Control-Allow-Origin": "*" } }) : r.abort();
  });
  const sahifa = await kontekst.newPage();
  const manzil = `http://localhost:${server.address().port}/`;
  return { sahifa, manzil, yop: async () => { await brauzer.close(); server.close(); } };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const faqat = process.argv[2];
  const reja = JSON.parse(fs.readFileSync(asos + "darslar/reja.json", "utf8"));
  const { sahifa, manzil, yop } = await och();
  let xato = 0, mashq = 0, misol = 0;
  const yomon = (...a) => { xato++; console.log("XATO", ...a); };
  const yurgiz = (sahifa) => (x) => sahifa.evaluate(async (x) => {
    const { ishgaTushir } = await import(new URL("dastur/ishga.js", location.href).href);
    window.__joy ??= document.body.appendChild(Object.assign(document.createElement("div"), { style: "position:fixed;top:0;left:0;width:700px;height:400px;z-index:9" }));
    return new Promise((ok) => {
      const n = [], tugat = () => { clearTimeout(s); ok(n); };
      const s = setTimeout(() => { n.push({ tur: "xato", xabar: "15 soniyada tugamadi" }); ok(n); }, 15000);
      ishgaTushir({ ...x, oyna: window.__joy }, (m) => { n.push(m); if (m.tur === "tugadi") setTimeout(tugat, x.kutish || 0); });
    });
  }, x);
  async function darsTekshir(d, yur) {
    const dars = ajrat(fs.readFileSync(asos + "darslar/" + d.fayl, "utf8"));
    for (const [, til, kod] of dars.nazariya.matchAll(/```(html|jsx|tsx) jonli\n([\s\S]*?)```/g)) {
      misol++;
      const r = await yur({ kod, tur: til === "html" ? "html" : "react", kutish: 150 });
      const x = r.find((y) => y.tur === "xato");
      if (x && !/xato beradi/i.test(kod)) yomon(d.id, "jonli misol:", x.xabar, "|", kod.slice(0, 80));
    }
    for (const [, kod] of dars.nazariya.matchAll(/```ts ishlat\n([\s\S]*?)```/g)) {
      misol++;
      const r = await yur({ kod, tur: "ts", kutish: /setTimeout|fetch|await/.test(kod) ? 300 : 0 });
      const t = r.find((y) => y.tur === "turxato"), x = r.find((y) => y.tur === "xato");
      if (process.argv.includes("--misol")) console.log(`[${d.id}]`, JSON.stringify(r.filter((y) => y.tur === "log" || y.tur === "turxato").map((y) => (y.tur === "log" ? y.matn : `TUR ${y.qator} (${y.kod}): ${y.xabar}`))), x?.xabar || "");
      if (!!(t || x) !== /xato beradi/i.test(kod)) yomon(d.id, "ts misol:", t ? `${t.qator}-qator: ${t.xabar}` : x?.xabar || "xato berishi kerak edi", "|", kod.slice(0, 80));
    }
    for (const x of dars.mashqlar) {
      if (x.tur === "js") continue;
      mashq++;
      const asl = { tur: x.tur, html: x.html, css: x.css, test: x.test, turlar: x.turlar };
      const y = await yur({ ...asl, kod: x.yechim }), t = y.at(-1);
      const xx = y.find((z) => z.tur === "xato" || z.tur === "turxato");
      if (!t.jami || t.otdi !== t.jami || xx) yomon(x.id, "yechim o'tmadi:", xx?.xabar || "", JSON.stringify(y.filter((z) => z.tur === "test" && !z.ok)));
      const b = (await yur({ ...asl, kod: x.kod })).at(-1);
      if (b.jami && b.otdi === b.jami) yomon(x.id, "boshlang'ich kod testdan o'tib ketdi");
    }
  }
  const darslar = reja.modullar.flatMap((m) => (m.darslar || []).filter((d) => !faqat || faqat === m.id || faqat === d.id));
  // Darslar bir nechta sahifada yonma-yon tekshiriladi
  await Promise.all(Array.from({ length: Math.min(4, darslar.length) }, async (_, i) => {
    const s = i ? await sahifa.context().newPage() : sahifa;
    await s.goto(manzil);
    await s.waitForFunction(() => document.title.endsWith(" · Qadam")); // dastur ochilganda natija oynalarini tozalaydi, undan keyin boshlaymiz
    const yur = yurgiz(s);
    for (let d; (d = darslar.shift()); ) await darsTekshir(d, yur);
  }));
  await yop();
  console.log(`Brauzerda ${mashq} mashq, ${misol} jonli misol tekshirildi. Xatolar: ${xato}`);
  process.exit(xato ? 1 : 0);
}
