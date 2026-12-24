// Mashq kodini ishga tushiradi va tekshiradi. Uch joyda ishlaydi: worker, iframe va vosita/tekshir.mjs (Node).
(function (g) {
  "use strict";
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

  function korinish(v, ichki = false, yol = []) {
    if (typeof v === "string") return ichki ? JSON.stringify(v) : v;
    if (typeof v === "bigint") return v + "n";
    if (typeof v === "symbol") return v.toString();
    if (typeof v === "function") return v.prototype && /^class\s/.test(String(v)) ? `[class ${v.name}]` : `[function ${v.name || "nomsiz"}]`;
    if (Object.is(v, -0)) return "-0";
    if (v === null || typeof v !== "object") return String(v);
    if (yol.includes(v)) return "[aylana havola]";
    if (v instanceof Error) return `${v.name}: ${v.message}`;
    if (v instanceof Date) return isNaN(v) ? "Invalid Date" : v.toISOString();
    if (v instanceof RegExp) return String(v);
    if (v instanceof Promise) return "Promise";
    if (typeof Node !== "undefined" && v instanceof Node) return v.outerHTML || v.nodeName;
    const y = [...yol, v];
    if (Array.isArray(v)) return "[" + Array.from(v, (x) => korinish(x, true, y)).join(", ") + "]";
    if (v instanceof Map) return "Map {" + [...v].map(([k, x]) => korinish(k, true, y) + " => " + korinish(x, true, y)).join(", ") + "}";
    if (v instanceof Set) return "Set {" + [...v].map((x) => korinish(x, true, y)).join(", ") + "}";
    const nom = v.constructor && v.constructor !== Object && v.constructor.name ? v.constructor.name + " " : "";
    const ich = Object.keys(v).map((k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)) + ": " + korinish(v[k], true, y));
    return nom + (ich.length ? "{ " + ich.join(", ") + " }" : "{}");
  }

  function bir(a, b) {
    if (Object.is(a, b)) return true;
    if (a === 0 && b === 0) return true;
    if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (a instanceof Date && b instanceof Date) return +a === +b;
    if (a instanceof Map || a instanceof Set) return a.constructor === b.constructor && bir([...a], [...b]);
    const x = Object.keys(a), y = Object.keys(b);
    return x.length === y.length && x.every((k) => Object.prototype.hasOwnProperty.call(b, k) && bir(a[k], b[k]));
  }

  // Inglizcha xatoni o'zbekcha tushuntiradi. Asl matn ham ko'rsatiladi: ishda xatolar inglizcha keladi.
  function izohla(e) {
    const m = String((e && e.message) || e);
    let r;
    if ((r = m.match(/^(\S+) is not defined/))) return `"${r[1]}" degan nom topilmadi. E'lon qilinganmi, harflari bir xilmi?`;
    if (/before initialization/.test(m)) return "O'zgaruvchi e'lon qilinishidan oldin ishlatilgan. let / const qatorini yuqoriga ko'chiring.";
    if (/Assignment to constant/.test(m)) return "const bilan e'lon qilingan o'zgaruvchiga yangi qiymat berib bo'lmaydi. let kerakdir?";
    if (/is not a function/.test(m)) return "Funksiya bo'lmagan narsa ( ) bilan chaqirilgan. Nomini va turini tekshiring.";
    if (/(of|reading).*(undefined|null)|undefined or null/.test(m)) return "undefined yoki null ichidan qiymat olinmoqda. Nuqtadan oldingi narsa bormi?";
    if (/is not iterable/.test(m)) return "Bu qiymatni for...of yoki ... bilan aylanib bo'lmaydi, u array yoki string emas.";
    if (/already been declared/.test(m)) return "Bu nom ikki marta e'lon qilingan. Ikkinchisida let / const ni olib tashlang.";
    if (/Maximum call stack/.test(m)) return "Funksiya o'zini to'xtovsiz chaqirmoqda. To'xtash sharti kerak.";
    if (/Invalid regular expression/.test(m)) return "RegExp noto'g'ri yozilgan.";
    if (e && e.name === "SyntaxError") return "Yozilishida xato bor: qavs, qo'shtirnoq yoki vergul tushib qolgan bo'lishi mumkin.";
    return "";
  }

  function qator(e) {
    const r = /<anonymous>:(\d+):\d+/.exec((e && e.stack) || "");
    return r ? Math.max(1, r[1] - 2) : null;
  }

  function izohsiz(k) {
    return k.replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`)|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (_, s) => s || "");
  }

  // kod: ishga tushadigan JS. manba: o'quvchi yozgan matn. test: tekshiruv kodi (bo'sh bo'lishi mumkin).
  async function ishlat({ kod, manba = kod, test = "", tur = "js" }, yubor, muhit = {}) {
    let loglar = [], jim = false;
    const asl = g.console;
    const yoz = (daraja) => (...a) => {
      const matn = a.map((x) => korinish(x)).join(" ");
      loglar.push(matn);
      if (!jim) yubor({ tur: "log", daraja, matn });
    };
    const konsol = { ...asl, log: yoz("log"), info: yoz("log"), debug: yoz("log"), warn: yoz("warn"), error: yoz("error"), table: yoz("log"), clear() {} };
    g.console = konsol;

    const vazifa = [];
    let surat = null;
    const qosh = (nom, fn) => { surat ??= [...loglar]; vazifa.push([nom, fn]); };
    const kut = (cond, xabar) => { if (!cond) { const e = new Error(xabar); e.kutilgan = true; throw e; } };
    const api = {
      $teng: (nom, fn, kutilgan) => qosh(nom, async () => { const n = await fn(); kut(bir(n, kutilgan), `Kutilgan: ${korinish(kutilgan, true)}. Sizda: ${korinish(n, true)}`); }),
      $rost: (nom, fn, maslahat) => qosh(nom, async () => kut(await fn(), maslahat || "Shart bajarilmadi")),
      $chiqdi: (nom, kutilgan) => qosh(nom, () => kut(bir(surat, kutilgan.map(String)), `Konsolda kutilgan: ${kutilgan.join(" | ")}. Sizda: ${surat.length ? surat.join(" | ") : "hech narsa chiqmadi"}`)),
      $logda: (nom, fn, kutilgan) => qosh(nom, async () => { loglar = []; await fn(); kut(bir(loglar, kutilgan.map(String)), `Konsolda kutilgan: ${kutilgan.join(" | ")}. Sizda: ${loglar.length ? loglar.join(" | ") : "hech narsa chiqmadi"}`); }),
      $manba: (nom, re, maslahat) => qosh(nom, () => kut(re.test(izohsiz(manba)), maslahat || "Kodda kerakli yozuv topilmadi")),
      $mansiz: (nom, re, maslahat) => qosh(nom, () => kut(!re.test(izohsiz(manba)), maslahat || "Kodda ortiqcha yozuv bor")),
    };
    const $kut = (ms = 30) => new Promise((r) => setTimeout(r, ms));
    const topil = (x) => { const el = typeof x === "string" ? document.querySelector(x) : x; if (!el) { const e = new Error(`Sahifada topilmadi: ${typeof x === "string" ? x : "element"}`); e.kutilgan = true; throw e; } return el; };
    // Foydalanuvchi kabi bosish va yozish: React ham, oddiy addEventListener ham sezadi
    const $bos = async (x) => { topil(x).click(); await $kut(20); };
    const $yoz = async (x, qiymat) => {
      const el = topil(x);
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, qiymat);
      for (const h of ["input", "change"]) el.dispatchEvent(new Event(h, { bubbles: true }));
      await $kut(20);
    };
    const muh = { ...api, $kut, $bos, $yoz, ...(muhit.nomlar || {}) };

    const xato = (e) => yubor({ tur: "xato", nom: e?.name || "Xato", xabar: String(e?.message ?? e), izoh: izohla(e), qator: tur === "js" ? qator(e) : null });
    try {
      new AsyncFunction(...Object.keys(muh), kod); // avval faqat o'quvchi kodini tekshiramiz
      await new AsyncFunction(...Object.keys(muh), kod + "\n;\n" + test)(...Object.values(muh));
      if (muhit.keyin) await muhit.keyin();
    } catch (e) {
      xato(e);
      yubor({ tur: "tugadi", otdi: 0, jami: test ? 1 : 0 });
      return;
    }
    jim = true;
    let otdi = 0;
    for (const [nom, fn] of vazifa) {
      try { await fn(); otdi++; yubor({ tur: "test", nom, ok: true }); }
      catch (e) { yubor({ tur: "test", nom, ok: false, xabar: e.kutilgan ? e.message : `${e.name}: ${e.message}. ${izohla(e)}` }); }
    }
    jim = false;
    yubor({ tur: "tugadi", otdi, jami: vazifa.length });
  }

  // "Qadamma-qadam": izla.js belgilagan kodni yuritib, har qadamdagi qator, o'zgaruvchilar va konsolni yozib oladi.
  const QADAM_CHEGARA = 400;
  async function qadamla({ kod, asinxron = false }, yubor) {
    const qadamlar = [], loglar = [], stek = [], idlar = new Map();
    let qaytdi = null, toldi = false, oxirgiIzi = "", oxirgiLog = 0;
    let suratda = false; // getter va Proxy larni ko'rsatish uchun o'qiganda o'quvchi kodi yana ishlaydi, u qadam hisoblanmaydi
    const asl = g.console;
    const yoz = (daraja) => (...a) => { if (!toldi && !suratda) loglar.push({ q: qadamlar.length, daraja, matn: a.map((x) => korinish(x)).join(" ") }); };
    g.console = { ...asl, log: yoz("log"), info: yoz("log"), debug: yoz("log"), table: yoz("log"), warn: yoz("warn"), error: yoz("error"), clear() {} };
    const qisqa = (s) => (s.length > 220 ? s.slice(0, 220) + "…" : s);
    const surat = (olish) => {
      const r = [];
      for (const [n, f] of olish) {
        let v;
        try { v = f(); } catch { continue; } // hali e'lon qilinmagan
        const o = v !== null && typeof v === "object";
        if (o && !idlar.has(v)) idlar.set(v, idlar.size + 1);
        let matn;
        try { matn = typeof v === "function" ? "funksiya" : qisqa(korinish(v, true)); } catch { matn = "(ko'rsatib bo'lmaydi)"; }
        r.push({ n, v: matn, id: o ? idlar.get(v) : 0 });
      }
      return r;
    };
    const $iz = (qator, olish) => {
      if (suratda) return;
      if (qadamlar.length >= QADAM_CHEGARA) { toldi = true; throw new Error("$chegara"); }
      suratda = true;
      let ozg;
      try { ozg = surat(olish); } finally { suratda = false; }
      const yangi = { qator, ozg, stek: [...stek], qaytdi }, izi = JSON.stringify(yangi);
      qaytdi = null;
      if (izi === oxirgiIzi && loglar.length === oxirgiLog) return; // hech narsa o'zgarmagan qadam ko'rsatilmaydi
      oxirgiIzi = izi; oxirgiLog = loglar.length;
      qadamlar.push(yangi);
    };
    const $qayt = (qator, v) => { if (suratda) return v; suratda = true; try { qaytdi = { qator, v: typeof v === "function" ? "funksiya" : qisqa(korinish(v, true)) }; } catch { qaytdi = null; } finally { suratda = false; } return v; };
    const muh = { $iz, $qayt, $kir: (n) => stek.push(n), $chiq: () => stek.pop() };
    let xato = null;
    try { await new AsyncFunction(...Object.keys(muh), kod)(...Object.values(muh)); }
    catch (e) { if (!toldi) xato = { nom: e?.name || "Xato", xabar: String(e?.message ?? e), izoh: izohla(e) }; }
    if (asinxron) await new Promise((r) => setTimeout(r, 2500));
    yubor({ tur: "qadamlar", qadamlar, loglar, xato, toldi });
  }

  g.Sinov = { ishlat, qadamla, korinish, bir, izohla };
})(globalThis);
