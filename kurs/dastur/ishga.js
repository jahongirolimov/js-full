// Kodni ishga tushirish: js va ts worker ichida, html, css, dom va react iframe ichida.
import { belgila, qoriqla, xatoQatori } from "./izla.js";
const BAZA = new URL("./", import.meta.url).href;
const TS_URL = "https://cdn.jsdelivr.net/npm/typescript@5.9.3/lib/typescript.js";
const VAQT = 4000;

let tsVada;
export function skript(src) {
  return new Promise((ok, yoq) => {
    const s = Object.assign(document.createElement("script"), { src, onload: ok, onerror: () => yoq(new Error("Yuklanmadi: " + src)) });
    document.head.append(s);
  });
}
function tsYukla() {
  if (!tsVada) {
    // Monaco'ning AMD yuklagichi bor paytda typescript o'zini unga topshirmasligi uchun define vaqtincha yashiriladi
    const d = window.define; window.define = undefined;
    tsVada = skript(TS_URL).finally(() => { window.define = d; }).catch((e) => { tsVada = null; throw e; });
  }
  return tsVada;
}

// TS/JSX ni JS ga o'giradi va har bir siklga qo'riqchi qo'yadi (iframe'ni tashqaridan to'xtatib bo'lmaydi)
async function ogir(kod, tur) {
  await tsYukla();
  const ts = window.ts, f = ts.factory;
  const qoriqchi = (ctx) => (manba) => {
    const yur = (n) => {
      n = ts.visitEachChild(n, yur, ctx);
      if (!ts.isIterationStatement(n, false)) return n;
      const q = f.createExpressionStatement(f.createCallExpression(f.createIdentifier("$qoriqchi"), undefined, []));
      const tana = f.createBlock([q, ...(ts.isBlock(n.statement) ? n.statement.statements : [n.statement])], true);
      if (ts.isForStatement(n)) return f.updateForStatement(n, n.initializer, n.condition, n.incrementor, tana);
      if (ts.isWhileStatement(n)) return f.updateWhileStatement(n, n.expression, tana);
      if (ts.isDoStatement(n)) return f.updateDoStatement(n, tana, n.expression);
      if (ts.isForOfStatement(n)) return f.updateForOfStatement(n, n.awaitModifier, n.initializer, n.expression, tana);
      return f.updateForInStatement(n, n.initializer, n.expression, tana);
    };
    return ts.visitNode(manba, yur);
  };
  const r = ts.transpileModule(kod, {
    fileName: tur === "react" ? "index.tsx" : "index.ts",
    reportDiagnostics: true,
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    transformers: tur === "ts" ? undefined : { before: [qoriqchi] },
  });
  const d = r.diagnostics?.[0];
  if (d) {
    const e = new SyntaxError(ts.flattenDiagnosticMessageText(d.messageText, " "));
    e.qator = d.file ? d.file.getLineAndCharacterOfPosition(d.start).line + 1 : null;
    throw e;
  }
  return r.outputText;
}

// Turlar alohida ishchida, haqiqiy kompilyator bilan tekshiriladi (tur-ishchi.js)
let turIshchi, turRaqam = 0;
const turKutilgan = new Map();
function turTekshir(savol) {
  if (!turIshchi) {
    const yiqil = (xabar) => { turKutilgan.forEach((ok) => ok({ yiqildi: xabar })); turKutilgan.clear(); turIshchi?.terminate(); turIshchi = null; };
    try { turIshchi = new Worker(BAZA + "tur-ishchi.js"); } catch (e) { return Promise.resolve({ yiqildi: e.message }); }
    turIshchi.onmessage = (e) => { turKutilgan.get(e.data.id)?.(e.data); turKutilgan.delete(e.data.id); };
    turIshchi.onerror = (e) => yiqil(e.message || "Ishchi ishga tushmadi");
  }
  return new Promise((ok) => { const id = ++turRaqam; turKutilgan.set(id, ok); turIshchi.postMessage({ ...savol, id }); });
}

// Har bir natija oynasi alohida to'xtatiladi: bitta darsda bir nechta jonli misol yonma-yon turadi
const ochiqlar = new Map();
export function toxtat(kalit) {
  if (kalit === undefined) { [...ochiqlar.keys()].forEach((k) => toxtat(k)); return; }
  ochiqlar.get(kalit)?.();
  ochiqlar.delete(kalit);
}

const YOZUV = "Yozilishida xato bor: qavs, qo'shtirnoq yoki vergul tushib qolgan bo'lishi mumkin.";
// Sahifa ichidagi <script> larga ham sikl qo'riqchisi qo'yiladi
const skriptlar = (html) => html.replace(/(<script(?![^>]*\bsrc=)[^>]*>)([\s\S]*?)(<\/script>)/gi, (m, a, k, z) => { try { return a + qoriqla(k) + z; } catch { return m; } });

export async function ishgaTushir({ kod, test = "", tur = "js", html = "", css = "", turlar = "", oyna }, yubor) {
  const kalit = oyna || "worker";
  toxtat(kalit);
  let bekor = false;
  ochiqlar.set(kalit, () => { bekor = true; });
  if (tur === "html") return ramka({ kod: "", manba: kod, test, tur }, { html: skriptlar(kod), css, oyna }, yubor);
  if (tur === "css") return ramka({ kod: "", manba: kod, test, tur }, { html, css: kod, oyna }, yubor);
  let tayyor = kod;
  const turli = tur === "ts" || turlar;
  const turVada = turli && turTekshir({ kod, turlar, tur });
  try {
    if (tur === "dom") tayyor = qoriqla(kod);
    else if (tur !== "js") tayyor = await ogir(kod, tur);
  } catch (e) {
    if (bekor) return;
    yubor({ tur: "xato", nom: e.name, xabar: e.message, qator: e.qator ?? e.loc?.line ?? null, izoh: e.name === "SyntaxError" ? YOZUV : "TypeScript yuklanmadi. Internetni tekshirib, qayta bosing." });
    return yubor({ tur: "tugadi", otdi: 0, jami: 1 });
  }
  if (turli) {
    const r = await turVada;
    if (bekor) return;
    if (r.yiqildi) {
      yubor({ tur: "xato", nom: "Turlar tekshirilmadi", xabar: r.yiqildi, izoh: "Internetni tekshirib, qayta bosing.", qator: null });
      return yubor({ tur: "tugadi", otdi: 0, jami: 1 });
    }
    r.xatolar.forEach((x) => yubor({ tur: "turxato", ...x }));
    if (test || turlar) {
      const t = [{ nom: "Turlarda xato yo'q", ok: !r.xatolar.length, xabar: r.xatolar[0] && `${r.xatolar[0].qator}-qator: ${r.xatolar[0].izoh || r.xatolar[0].xabar}` }, ...r.testlar];
      t.forEach((x) => yubor({ tur: "test", ...x }));
      const asl = yubor;
      yubor = (m) => asl(m.tur === "tugadi" ? { ...m, otdi: m.otdi + t.filter((x) => x.ok).length, jami: m.jami + t.length } : m);
    }
  }
  if (bekor) return;
  const yuk = { kod: tayyor, manba: kod, test, tur };
  if (tur === "js" || tur === "ts") worker(yuk, (m) => yubor(m.tur === "xato" && m.nom === "SyntaxError" && !m.qator && tur === "js" ? { ...m, qator: xatoQatori(kod) } : m));
  else ramka(yuk, { html, css, oyna }, yubor);
}

/** Kodni yozib olib yuritadi: { qadamlar, loglar, xato, toldi } */
export function qadamla(kod) {
  toxtat("qadam");
  let tayyor;
  try { tayyor = belgila(kod); }
  catch (e) { return Promise.resolve({ qadamlar: [], loglar: [], xato: { nom: "SyntaxError", xabar: e.message, izoh: YOZUV, qator: e.loc?.line } }); }
  return new Promise((ok) => {
    const w = new Worker(BAZA + "ishchi.js");
    const tugat = (r) => { clearTimeout(soat); w.terminate(); ok(r); };
    const yiqildi = (nom, xabar) => tugat({ qadamlar: [], loglar: [], xato: { nom, xabar, izoh: "" } });
    const soat = setTimeout(() => yiqildi("Vaqt tugadi", "Kod juda uzoq ishladi"), VAQT + 3000);
    w.onmessage = (e) => { if (e.data.tur === "qadamlar") tugat(e.data); };
    w.onerror = (e) => yiqildi("Xato", e.message || "Ishga tushmadi");
    w.postMessage({ qadam: true, kod: tayyor, asinxron: ASINXRON.test(kod) });
    ochiqlar.set("qadam", () => { clearTimeout(soat); w.terminate(); });
  });
}
const ASINXRON = /setTimeout|setInterval|fetch|Promise|async|queueMicrotask/;

function worker(yuk, yubor) {
  if (yuk.tur === "ts") yuk.kod = "var exports = {};\n" + yuk.kod;
  const w = new Worker(BAZA + "ishchi.js");
  let soat;
  const yop = () => { clearTimeout(soat); w.terminate(); };
  soat = setTimeout(() => {
    yop();
    yubor({ tur: "xato", nom: "Vaqt tugadi", xabar: "Kod 4 soniyada tugamadi", izoh: "Cheksiz sikl bo'lishi mumkin. Sikl sharti qachondir false bo'ladimi?", qator: null });
    yubor({ tur: "tugadi", otdi: 0, jami: 1 });
  }, VAQT);
  w.onmessage = (e) => {
    yubor(e.data);
    if (e.data.tur === "tugadi") {
      clearTimeout(soat);
      // setTimeout va fetch natijalari ham konsolga chiqishi uchun biroz kutiladi
      soat = setTimeout(yop, ASINXRON.test(yuk.manba) ? 10000 : 50);
    }
  };
  w.onerror = (e) => { yop(); yubor({ tur: "xato", nom: "Xato", xabar: e.message || "Ishga tushmadi", izoh: "", qator: null }); yubor({ tur: "tugadi", otdi: 0, jami: 1 }); };
  w.postMessage(yuk);
  ochiqlar.set("worker", yop);
}

// Sahifadan oldin ishlaydi: konsol, xatolar va xotira o'quvchining <script> laridan oldin tayyor turadi
const IFRAME_BOSH = `
{ const ombor = () => { const m = new Map(); return { getItem: (k) => m.has(String(k)) ? m.get(String(k)) : null, setItem: (k, v) => void m.set(String(k), String(v)), removeItem: (k) => void m.delete(String(k)), clear: () => m.clear(), key: (i) => [...m.keys()][i] ?? null, get length() { return m.size; } }; };
for (const n of ["localStorage", "sessionStorage"]) Object.defineProperty(window, n, { value: ombor() });
window.$yubor = (m) => parent.postMessage({ qadam: true, ...m }, "*");
const yoz = (daraja) => (...a) => $yubor({ tur: "log", daraja, matn: a.map((x) => Sinov.korinish(x)).join(" ") });
window.console = { ...console, log: yoz("log"), info: yoz("log"), warn: yoz("warn"), error: yoz("error") };
const xatoYubor = (e) => $yubor({ tur: "xato", nom: e?.name || "Xato", xabar: String(e?.message ?? e), izoh: Sinov.izohla(e), qator: null });
addEventListener("error", (e) => { if (e.error || e.message) xatoYubor(e.error || e.message); });
addEventListener("unhandledrejection", (e) => xatoYubor(e.reason));
addEventListener("submit", (e) => e.preventDefault());
addEventListener("click", (e) => { const a = e.target.closest?.("a[href]"); if (!a) return; const h = a.getAttribute("href"); e.preventDefault(); if (h.length > 1 && h[0] === "#") document.getElementById(h.slice(1))?.scrollIntoView({ behavior: "smooth" }); });
let t0 = 0, qurol = false;
window.$qoriqchi = () => { if (!qurol) { qurol = true; t0 = performance.now(); setTimeout(() => { qurol = false; }); } else if (performance.now() - t0 > 2000) throw new Error("Sikl 2 soniyadan oshdi: cheksiz sikl bo'lishi mumkin"); }; }
`;
// React ekotizimi kutubxonalari faqat kodda import qilinganda yuklanadi (vosita/kutubxona.mjs yig'adi)
const KUTUB = { router: ["react-router"], zustand: ["zustand"], forma: ["zod", "react-hook-form", "@hookform/resolvers"], axios: ["axios"], query: ["@tanstack/react-query"], redux: ["@reduxjs/toolkit", "react-redux"], sinash: ["vitest", "@testing-library"] };
const kutubxonalar = (kod) => {
  const nomlar = [...kod.matchAll(/(?:from|import|require\()\s*["']([^."'][^"']*)["']/g)].map((m) => m[1]);
  return Object.keys(KUTUB).filter((k) => KUTUB[k].some((n) => nomlar.some((x) => x === n || x.startsWith(n + "/"))));
};
const IFRAME_KOD = `
const modul = { exports: {} };
const require = (n) => { const m = window.__react?.[n]; if (!m) throw new Error('"' + n + '" moduli bu yerda mavjud emas'); return m; };
const keyin = async () => {
  const sinash = window.__react?.vitest;
  if (sinash) (await sinash.$yurgiz()).forEach((t) => console[t.ok ? "log" : "error"]((t.ok ? "\u2713 " : "\u2717 ") + t.nom + (t.ok ? "" : ": " + t.xabar)));
  const App = modul.exports.default;
  if (!App || !window.__react) return;
  const ildiz = document.getElementById("root") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "root" }));
  window.__react["react-dom/client"].createRoot(ildiz).render(window.__react.react.createElement(App));
  await new Promise((r) => setTimeout(r, 50));
};
// Testlar bitta komponentni alohida, istalgan props bilan chizishi uchun
const $chiz = async (K, props) => {
  const { react, "react-dom/client": dom } = window.__react, el = document.body.appendChild(document.createElement("div"));
  const ildiz = dom.createRoot(el), chiz = async (p) => { ildiz.render(react.createElement(K, p)); await new Promise((r) => setTimeout(r, 30)); return el; };
  el.qayta = chiz; el.ochir = () => { ildiz.unmount(); el.remove(); };
  return chiz(props);
};
Sinov.ishlat(YUK, $yubor, { keyin, nomlar: { exports: modul.exports, module: modul, require, $chiz } });
`;

function ramka(yuk, { html, css, oyna }, yubor) {
  const xavfsiz = (s) => s.replace(/<\/(script|style)/gi, "<\\/$1");
  const f = document.createElement("iframe");
  f.setAttribute("sandbox", "allow-scripts allow-modals allow-forms");
  f.title = "Natija";
  const eshit = (e) => { if (e.source === f.contentWindow && e.data?.qadam) yubor(e.data); };
  addEventListener("message", eshit);
  const react = yuk.tur === "react";
  f.srcdoc = `<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><script src="${BAZA}sinov.js"><\/script><script src="${BAZA}server.js"><\/script><script>${IFRAME_BOSH}<\/script><style>body{font:16px system-ui;margin:16px}</style><style>${xavfsiz(css)}</style></head><body>${html}
${react ? ["react", ...kutubxonalar(yuk.manba + yuk.test).map((k) => "kutub/" + k)].map((n) => `<script src="${new URL(`../vendor/${n}.js`, BAZA)}"><\/script>`).join("") : ""}
<script>{const YUK = ${xavfsiz(JSON.stringify(yuk)).replace(/<!--/g, "<\\!--")};${IFRAME_KOD}}<\/script></body></html>`;
  oyna.replaceChildren(f);
  ochiqlar.set(oyna, () => { removeEventListener("message", eshit); f.remove(); });
}
