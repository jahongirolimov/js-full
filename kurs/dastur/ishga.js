// Kodni ishga tushirish: js va ts worker ichida, dom va react iframe ichida.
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

let joriy = null;
export function toxtat() { joriy?.(); joriy = null; }

export async function ishgaTushir({ kod, test = "", tur = "js", html = "", css = "", oyna }, yubor) {
  toxtat();
  let bekor = false;
  joriy = () => { bekor = true; };
  let tayyor = kod;
  if (tur !== "js") {
    try { tayyor = await ogir(kod, tur); }
    catch (e) {
      const yozuv = e.name === "SyntaxError";
      yubor({ tur: "xato", nom: e.name, xabar: e.message, qator: e.qator ?? null, izoh: yozuv ? "Yozilishida xato bor: qavs, qo'shtirnoq yoki vergul tushib qolgan bo'lishi mumkin." : "TypeScript yuklanmadi. Internetni tekshirib, qayta bosing." });
      return yubor({ tur: "tugadi", otdi: 0, jami: 1 });
    }
    if (bekor) return;
  }
  const yuk = { kod: tayyor, manba: kod, test, tur };
  if (tur === "js" || tur === "ts") worker(yuk, yubor);
  else ramka(yuk, { html, css, oyna }, yubor);
}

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
      soat = setTimeout(yop, /setTimeout|setInterval|fetch|Promise|async/.test(yuk.manba) ? 10000 : 50);
    }
  };
  w.onerror = (e) => { yop(); yubor({ tur: "xato", nom: "Xato", xabar: e.message || "Ishga tushmadi", izoh: "", qator: null }); yubor({ tur: "tugadi", otdi: 0, jami: 1 }); };
  w.postMessage(yuk);
  joriy = yop;
}

const IFRAME_KOD = `
const ombor = () => { const m = new Map(); return { getItem: (k) => m.has(String(k)) ? m.get(String(k)) : null, setItem: (k, v) => void m.set(String(k), String(v)), removeItem: (k) => void m.delete(String(k)), clear: () => m.clear(), key: (i) => [...m.keys()][i] ?? null, get length() { return m.size; } }; };
for (const n of ["localStorage", "sessionStorage"]) Object.defineProperty(window, n, { value: ombor() });
const yubor = (m) => parent.postMessage({ qadam: true, ...m }, "*");
const xatoYubor = (e) => yubor({ tur: "xato", nom: e?.name || "Xato", xabar: String(e?.message ?? e), izoh: Sinov.izohla(e), qator: null });
addEventListener("error", (e) => xatoYubor(e.error || e.message));
addEventListener("unhandledrejection", (e) => xatoYubor(e.reason));
addEventListener("submit", (e) => e.preventDefault());
let t0 = 0, qurol = false;
const $qoriqchi = () => { if (!qurol) { qurol = true; t0 = performance.now(); setTimeout(() => { qurol = false; }); } else if (performance.now() - t0 > 2000) throw new Error("Sikl 2 soniyadan oshdi: cheksiz sikl bo'lishi mumkin"); };
const modul = { exports: {} };
const require = (n) => { const m = window.__react?.[n]; if (!m) throw new Error('"' + n + '" moduli bu yerda mavjud emas'); return m; };
const $kut = (ms = 30) => new Promise((r) => setTimeout(r, ms));
const keyin = async () => {
  const App = modul.exports.default;
  if (!App || !window.__react) return;
  const ildiz = document.getElementById("root") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "root" }));
  window.__react["react-dom/client"].createRoot(ildiz).render(window.__react.react.createElement(App));
  await $kut(50);
};
Sinov.ishlat(YUK, yubor, { keyin, nomlar: { exports: modul.exports, module: modul, require, $qoriqchi, $kut } });
`;

function ramka(yuk, { html, css, oyna }, yubor) {
  const xavfsiz = (s) => s.replace(/<\/(script|style)/gi, "<\\/$1");
  const f = document.createElement("iframe");
  f.setAttribute("sandbox", "allow-scripts allow-modals allow-forms");
  f.title = "Natija";
  const eshit = (e) => { if (e.source === f.contentWindow && e.data?.qadam) yubor(e.data); };
  addEventListener("message", eshit);
  f.srcdoc = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{font:16px system-ui;margin:16px}${xavfsiz(css)}</style><body>${html}
<script src="${BAZA}sinov.js"><\/script>${yuk.tur === "react" ? `<script src="${new URL("../vendor/react.js", BAZA)}"><\/script>` : ""}
<script>{const YUK = ${xavfsiz(JSON.stringify(yuk)).replace(/<!--/g, "<\\!--")};${IFRAME_KOD}}<\/script>`;
  oyna.replaceChildren(f);
  joriy = () => { removeEventListener("message", eshit); f.remove(); };
}
