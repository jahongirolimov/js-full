// React ekotizimi darslaridagi kutubxonalarni bitta fayldan yuklanadigan qilib yig'adi: vendor/kutub/*.js
// Ishlatish: bo'sh papkada `npm i esbuild react react-dom react-router zustand zod react-hook-form @hookform/resolvers axios
//   @tanstack/react-query @reduxjs/toolkit react-redux @testing-library/react @testing-library/dom @testing-library/user-event @vitest/expect @vitest/spy`,
// keyin `KURS_NPM=/yol/node_modules node kurs/vosita/kutubxona.mjs`
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const npm = process.env.KURS_NPM;
const { build } = createRequire(path.join(npm, "x.js"))("esbuild");
const chiqish = fileURLToPath(new URL("../vendor/kutub/", import.meta.url));
export const TOPLAM = {
  router: ["react-router", "react-router/dom"],
  zustand: ["zustand", "zustand/middleware", "zustand/react/shallow"],
  forma: ["zod", "react-hook-form", "@hookform/resolvers/zod"],
  axios: ["axios"],
  query: ["@tanstack/react-query"],
  redux: ["@reduxjs/toolkit", "react-redux", "@reduxjs/toolkit/query/react"],
  sinash: ["vitest", "@testing-library/react", "@testing-library/user-event"],
};
// Mashqlarda "vitest" ning kichik nusxasi: expect va vi.fn haqiqiysidan, test() esa natijani shu yerda yig'adi
const VITEST = `
import * as chai from "chai";
import { JestExtend, JestChaiExpect, JestAsymmetricMatchers, GLOBAL_EXPECT, setState } from "@vitest/expect";
import { fn, spyOn } from "@vitest/spy";
import { cleanup } from "@testing-library/react";
// Chrome bosilmagan sandbox iframe'da el.focus() ni e'tiborsiz qoldiradi, user-event esa faol elementga yozadi. Shuning uchun fokusni o'zimiz yuritamiz
let faol = null;
const aslFokus = HTMLElement.prototype.focus, aslBlur = HTMLElement.prototype.blur;
const aslFaol = Object.getOwnPropertyDescriptor(Document.prototype, "activeElement").get;
const xabar = (el, tur, boshqa) => el?.isConnected && el.dispatchEvent(new FocusEvent(tur, { bubbles: tur.length > 5, relatedTarget: boshqa }));
const joriy = () => (faol?.isConnected ? faol : aslFaol.call(document));
Object.defineProperty(document, "activeElement", { configurable: true, get: joriy });
HTMLElement.prototype.focus = function (o) {
  const eski = joriy();
  if (eski === this || this.disabled || !this.matches("a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]")) return;
  aslFokus.call(this, o);
  if (aslFaol.call(document) === this) { faol = null; return; }
  if (faol) { xabar(eski, "blur", this); xabar(eski, "focusout", this); }
  faol = this;
  xabar(this, "focus", eski); xabar(this, "focusin", eski);
};
HTMLElement.prototype.blur = function () {
  if (faol !== this) return aslBlur.call(this);
  faol = null; xabar(this, "blur"); xabar(this, "focusout");
};
chai.use(JestExtend); chai.use(JestChaiExpect); chai.use(JestAsymmetricMatchers);
const expect = (q, m) => chai.expect(q, m);
Object.assign(expect, chai.expect);
Object.defineProperty(globalThis, GLOBAL_EXPECT, { value: expect, writable: true, configurable: true });
setState({ assertionCalls: 0 }, expect);
expect.extend = (m) => chai.expect.extend(expect, m);
expect.extend({
  toBeInTheDocument: (e) => ({ pass: !!e && document.contains(e), message: () => "Element sahifada topilmadi" }),
  toBeDisabled: (e) => ({ pass: !!e?.disabled, message: () => "Element o'chirilmagan (disabled emas)" }),
  toHaveTextContent: (e, m) => { const t = e.textContent.replace(/\\s+/g, " ").trim(); return { pass: m instanceof RegExp ? m.test(t) : t.includes(m), message: () => "Matn: " + JSON.stringify(t) + ", kutilgan: " + m }; },
  toHaveValue: (e, v) => ({ pass: e.value === String(v), message: () => "Qiymat: " + JSON.stringify(e.value) + ", kutilgan: " + JSON.stringify(v) }),
});
let royxat = [], oldin = [], keyin = [], yol = [];
const test = (nom, ish) => { royxat.push({ nom: [...yol, nom].join(" > "), ish, oldin: [...oldin], keyin: [...keyin] }); };
test.each = (r) => (nom, ish) => r.forEach((x) => { const a = Array.isArray(x) ? x : [x]; let i = 0; test(nom.replace(/%[sdij]/g, () => String(a[i++])), () => ish(...a)); });
const describe = (nom, ish) => { const o = oldin, k = keyin; oldin = [...o]; keyin = [...k]; yol.push(nom); ish(); yol.pop(); oldin = o; keyin = k; };
const yurgiz = async () => { const n = []; for (const t of royxat) { try { for (const f of t.oldin) await f(); await t.ish(); n.push({ nom: t.nom, ok: true }); } catch (e) { n.push({ nom: t.nom, ok: false, xabar: String(e.message).split("\\n")[0] }); } for (const f of t.keyin) await f(); cleanup(); } return n; };
const vi = { fn, spyOn, useFakeTimers() { throw new Error("vi.useFakeTimers bu yerda yo'q, o'z loyihangizda ishlaydi"); } };
export { expect, test, test as it, describe, vi, yurgiz as $yurgiz };
export const beforeEach = (f) => { oldin.push(f); }, afterEach = (f) => { keyin.push(f); };
export const $tozala = () => { royxat = []; oldin = []; keyin = []; yol = []; };
`;
const tashqi = ["react", "react-dom", "react-dom/client", "react/jsx-runtime", "react-dom/test-utils"];
const qism = {
  name: "qism",
  setup(b) {
    b.onResolve({ filter: /^vitest$/ }, () => ({ path: "vitest", namespace: "ichki" }));
    b.onLoad({ filter: /.*/, namespace: "ichki" }, () => ({ contents: VITEST, resolveDir: path.dirname(npm) }));
    b.onResolve({ filter: /^react(-dom)?(\/.*)?$/ }, (a) => (tashqi.includes(a.path) ? { path: a.path, namespace: "tashqi" } : null));
    b.onLoad({ filter: /.*/, namespace: "tashqi" }, (a) => ({ contents: `module.exports = window.__react[${JSON.stringify(a.path)}] || {}`, loader: "js" }));
  },
};

fs.mkdirSync(chiqish, { recursive: true });
for (const [nom, m] of Object.entries(TOPLAM)) {
  const versiya = m.map((x) => x.split("/").slice(0, x[0] === "@" ? 2 : 1).join("/")).filter((x, i, a) => a.indexOf(x) === i && x !== "vitest")
    .map((x) => { const j = JSON.parse(fs.readFileSync(path.join(npm, x, "package.json"))); return `${j.name} ${j.version} (${j.license})`; }).join(", ");
  await build({
    stdin: { contents: m.map((x, i) => `import * as m${i} from ${JSON.stringify(x)};`).join("") + (nom === "axios" ? `m0.default.defaults.adapter = "fetch";` : "") + `Object.assign(window.__react, {${m.map((x, i) => `${JSON.stringify(x)}: { ...m${i}, __esModule: true }`).join(",")}});`, resolveDir: path.dirname(npm) },
    bundle: true, minify: true, format: "iife", platform: "browser", target: "es2022", legalComments: "none",
    define: { "process.env.NODE_ENV": '"development"', "process.env": "{}", global: "window" },
    banner: { js: `/* ${versiya}. vosita/kutubxona.mjs yig'gan. */` },
    outfile: chiqish + nom + ".js", plugins: [qism], logLevel: "warning",
  });
  console.log(nom, (fs.statSync(chiqish + nom + ".js").size / 1024).toFixed(0) + " KB", versiya);
}
