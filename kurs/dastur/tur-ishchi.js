// TypeScript turlarini haqiqiy kompilyator bilan tekshiradigan ishchi (worker). Sahifa qotmasligi uchun alohida yuradi.
const CDN = "https://cdn.jsdelivr.net/npm/";
importScripts(CDN + "typescript@5.9.3/lib/typescript.js");

const matnlar = new Map(); // virtual fayl nomi -> matn
const manbalar = new Map(); // kutubxona fayllari qayta o'qilmasligi uchun
const yukla = async (nom, manzil) => {
  if (matnlar.has(nom)) return;
  const j = await fetch(CDN + manzil);
  if (!j.ok) throw new Error("Yuklanmadi: " + manzil);
  matnlar.set(nom, await j.text());
};
const korilgan = new Set();
async function lib(nom) {
  if (korilgan.has(nom)) return;
  korilgan.add(nom);
  const f = `lib.${nom}.d.ts`;
  await yukla("/lib/" + f, "typescript@5.9.3/lib/" + f);
  await Promise.all([...matnlar.get("/lib/" + f).matchAll(/<reference lib="([^"]+)"/g)].map((m) => lib(m[1])));
}
let asosVada, reactVada;
const asos = () => (asosVada ??= Promise.all([lib("es2023"), lib("dom"), lib("dom.iterable")]).catch((e) => { asosVada = null; korilgan.clear(); throw e; }));
const REACT = [["react/index", "@types/react@19.3.4/index"], ["react/global", "@types/react@19.3.4/global"], ["react/jsx-runtime", "@types/react@19.3.4/jsx-runtime"], ["csstype/index", "csstype@3.2.4/index"]];
const reactTur = () => (reactVada ??= Promise.all(REACT.map(([n, m]) => yukla(`/node_modules/${n}.d.ts`, m + ".d.ts"))).catch((e) => { reactVada = null; throw e; }));

// Eng ko'p uchraydigan xabarlarning o'zbekcha izohi
const IZOH = {
  2304: "Bunday nom topilmadi. Yozilishini yoki import qilinganini tekshiring.",
  2322: "Qiymatning turi kutilgan turga mos emas.",
  2339: "Bu turda shunday xususiyat yo'q.",
  2345: "Funksiyaga berilgan qiymatning turi mos emas.",
  2353: "Object'da turda aytilmagan ortiqcha xususiyat bor.",
  2367: "Bu ikki qiymat hech qachon teng bo'lolmaydi.",
  2531: "Qiymat null bo'lishi mumkin. Avval tekshiring.",
  2532: "Qiymat undefined bo'lishi mumkin. Avval tekshiring.",
  2540: "Bu xususiyat faqat o'qish uchun (readonly).",
  2551: "Bu turda shunday xususiyat yo'q, yozilishida xato bo'lishi mumkin.",
  2554: "Argumentlar soni mos emas.",
  2739: "Object'da majburiy xususiyatlar yetishmayapti.",
  2820: "Bunday variant yo'q, yozilishida xato bo'lishi mumkin.",
  2741: "Object'da majburiy xususiyat yetishmayapti.",
  2769: "Berilgan qiymatlar bu funksiyaning hech qaysi ko'rinishiga mos emas.",
  7006: "Parametrning turi yozilmagan.",
  7031: "Parametrning turi yozilmagan.",
  7053: "Bunday kalit bilan murojaat qilish xavfli, kalit turi noma'lum.",
  18046: "Qiymatning turi unknown. Ishlatishdan oldin tekshiring.",
  18047: "Qiymat null bo'lishi mumkin. Avval tekshiring.",
  18048: "Qiymat undefined bo'lishi mumkin. Avval tekshiring.",
};
const YORDAM = `
type $Teng<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type $Rost<T extends true> = T;`;

async function tekshir({ kod, turlar = "", tur }) {
  await Promise.all([asos(), tur === "react" ? reactTur() : 0]);
  const nom = tur === "react" ? "/App.tsx" : "/index.ts";
  const bosh = kod + "\n" + YORDAM + "\n", toliq = bosh + turlar;
  const opt = {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
    moduleDetection: ts.ModuleDetectionKind.Force, jsx: ts.JsxEmit.ReactJSX, strict: true, noEmit: true, skipLibCheck: true, types: [],
    lib: ["lib.es2023.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
  };
  const oqi = (f) => (f === nom ? toliq : matnlar.get(f));
  const host = {
    fileExists: (f) => oqi(f) !== undefined, readFile: oqi,
    getSourceFile(f, v) {
      if (f === nom) return ts.createSourceFile(f, toliq, v, true);
      if (!manbalar.has(f) && oqi(f) !== undefined) manbalar.set(f, ts.createSourceFile(f, oqi(f), v));
      return manbalar.get(f);
    },
    getDefaultLibFileName: () => "/lib/lib.es2023.d.ts", getDefaultLibLocation: () => "/lib",
    writeFile() {}, getCurrentDirectory: () => "/", getCanonicalFileName: (f) => f, useCaseSensitiveFileNames: () => true, getNewLine: () => "\n",
    directoryExists: () => true, getDirectories: () => [],
  };
  const dastur = ts.createProgram([nom], opt, host), fayl = dastur.getSourceFile(nom);
  const hammasi = [...dastur.getSyntacticDiagnostics(fayl), ...dastur.getSemanticDiagnostics(fayl)]
    .map((d) => ({ joy: d.start, qator: fayl.getLineAndCharacterOfPosition(d.start).line + 1, kod: d.code, xabar: ts.flattenDiagnosticMessageText(d.messageText, "\n"), izoh: IZOH[d.code] || "" }));
  const xatolar = hammasi.filter((d) => d.joy < bosh.length);
  // "//: nomi | maslahat" bilan boshlangan har bo'lak bitta tekshiruv: ichida xato chiqsa, yiqiladi
  const qatorlar = turlar.split("\n"), siljish = bosh.split("\n").length;
  const testlar = [];
  qatorlar.forEach((q, i) => {
    const m = /^\/\/: ([^|]+)(?:\|(.+))?$/.exec(q);
    if (m) { if (testlar.length) testlar.at(-1).oxir = i; testlar.push({ nom: m[1].trim(), maslahat: m[2]?.trim(), bosh: i, oxir: qatorlar.length }); }
  });
  for (const t of testlar) {
    const d = hammasi.find((d) => d.joy >= bosh.length && d.qator - siljish >= t.bosh && d.qator - siljish < t.oxir);
    t.ok = !d;
    if (d) t.xabar = t.maslahat || (d.kod === 2578 ? "Bu yerda TypeScript xato berishi kerak edi, lekin bermadi" : d.xabar.split("\n")[0]);
  }
  return { xatolar, testlar: testlar.map(({ nom, ok, xabar }) => ({ nom, ok, xabar })) };
}

let navbat = Promise.resolve();
onmessage = ({ data }) => {
  navbat = navbat.then(() => tekshir(data)).then((r) => postMessage({ id: data.id, ...r }), (e) => postMessage({ id: data.id, yiqildi: e.message }));
};
