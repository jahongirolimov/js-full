// Kod muharriri: kompyuterda Monaco (VS Code muharriri), telefonda yoki internet bo'lmasa oddiy maydon.
import { skript } from "./ishga.js";
const VS = "https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs";
let vada;
function yukla() {
  return (vada ??= (async () => {
    window.MonacoEnvironment = { getWorkerUrl: () => "data:text/javascript;charset=utf-8," + encodeURIComponent(`self.MonacoEnvironment={baseUrl:"${VS}/../"};importScripts("${VS}/base/worker/workerMain.js");`) };
    await skript(VS + "/loader.js");
    window.require.config({ paths: { vs: VS } });
    await new Promise((ok, yoq) => window.require(["vs/editor/editor.main"], ok, yoq));
    const t = monaco.languages.typescript;
    t.typescriptDefaults.setCompilerOptions({ target: t.ScriptTarget.ESNext, module: t.ModuleKind.ESNext, moduleResolution: t.ModuleResolutionKind.NodeJs, strict: true, jsx: t.JsxEmit.ReactJSX, allowNonTsExtensions: true, moduleDetection: 3 });
    t.javascriptDefaults.setCompilerOptions({ target: t.ScriptTarget.ESNext, module: t.ModuleKind.ESNext, moduleResolution: t.ModuleResolutionKind.NodeJs, allowJs: true, jsx: t.JsxEmit.ReactJSX, allowNonTsExtensions: true });
    // React turlari yuklanmagan, "modul topilmadi" degan yolg'on xatolar yashiriladi
    t.typescriptDefaults.setDiagnosticsOptions({ diagnosticCodesToIgnore: [2307, 2875, 7016, 7026, 1378, 2792] });
    return monaco;
  })());
}
// React turlari: muharrir komponent, hook va atribut nomlarini taklif qiladi
let turVada;
function reactTur(t) {
  turVada ??= Promise.all([["@types/react/index", "@types/react@19.3.4/index"], ["@types/react/global", "@types/react@19.3.4/global"], ["@types/react/jsx-runtime", "@types/react@19.3.4/jsx-runtime"], ["csstype/index", "csstype@3.2.4/index"]].map(async ([n, m]) => {
    const j = await fetch(`https://cdn.jsdelivr.net/npm/${m}.d.ts`);
    if (!j.ok) return;
    const matn = await j.text();
    for (const d of [t.typescriptDefaults, t.javascriptDefaults]) d.addExtraLib(matn, `file:///node_modules/${n}.d.ts`);
  })).catch(() => { turVada = null; });
}
const telefon = () => matchMedia("(pointer: coarse) and (max-width: 900px)").matches;

/** Oddiy maydonda Enter bosilganda abzasni saqlaydi, Tab esa ikki bo'shliq qo'yadi. */
export function abzas(e) {
  const m = e.target;
  if (e.key === "Tab" && !e.shiftKey && !e.metaKey && !e.ctrlKey && m.selectionStart !== m.value.length) {
    e.preventDefault();
    m.setRangeText("  ", m.selectionStart, m.selectionEnd, "end");
  } else if (e.key === "Enter") {
    const a = m.value.slice(0, m.selectionStart), boshi = /^[ \t]*/.exec(a.slice(a.lastIndexOf("\n") + 1))[0];
    e.preventDefault();
    m.setRangeText("\n" + boshi + (/[{[(]$/.test(a) ? "  " : ""), m.selectionStart, m.selectionEnd, "end");
  } else return;
  m.dispatchEvent(new Event("input", { bubbles: true }));
}

export function muharrir(joy, { kod, tur, turli, ozgardi, tekshir }) {
  const m = document.createElement("textarea");
  m.className = "oddiy-muharrir";
  m.value = kod;
  m.spellcheck = false;
  m.setAttribute("aria-label", "Kod");
  m.setAttribute("autocapitalize", "off");
  m.setAttribute("autocorrect", "off");
  m.oninput = () => ozgardi(m.value);
  m.onkeydown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") { e.preventDefault(); tekshir(); }
    else abzas(e);
  };
  joy.replaceChildren(m);
  let ed = null, yopildi = false;
  if (!telefon()) {
    yukla().then((mo) => {
      if (yopildi) return;
      const fokus = document.activeElement === m;
      const til = { ts: "typescript", react: turli ? "typescript" : "javascript", html: "html", css: "css" }[tur] || "javascript";
      const model = mo.editor.createModel(m.value, til, mo.Uri.parse(`file:///${Date.now()}/index.${{ react: turli ? "tsx" : "jsx", ts: "ts", html: "html", css: "css" }[tur] || "js"}`));
      if (tur === "react") reactTur(mo.languages.typescript);
      joy.replaceChildren();
      ed = mo.editor.create(joy, { model, theme: "vs-dark", automaticLayout: true, minimap: { enabled: false }, fontSize: 15, tabSize: 2, scrollBeyondLastLine: false, wordWrap: "on", padding: { top: 12 }, fixedOverflowWidgets: true });
      ed.onDidChangeModelContent(() => ozgardi(ed.getValue()));
      ed.addCommand(mo.KeyMod.CtrlCmd | mo.KeyCode.Enter, tekshir);
      if (fokus) ed.focus();
    }).catch(() => { vada = null; });
  }
  return {
    ol: () => (ed ? ed.getValue() : m.value),
    qoy(k) { if (ed) ed.setValue(k); else m.value = k; ozgardi(k); },
    xato(q, matn) {
      if (!ed) return;
      const mod = ed.getModel();
      monaco.editor.setModelMarkers(mod, "qadam", q && q <= mod.getLineCount() ? [{ startLineNumber: q, endLineNumber: q, startColumn: 1, endColumn: mod.getLineMaxColumn(q), message: matn, severity: 8 }] : []);
    },
    yop() { yopildi = true; if (ed) { ed.getModel()?.dispose(); ed.dispose(); } },
  };
}
