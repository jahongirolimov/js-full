// Natijalar faqat shu brauzerda saqlanadi.
const KALIT = "rustili:natija";
const KUN = 86400000;
export const ORALIQ = [1, 3, 7, 14, 30, 60]; // takrorlash oralig'i, kun
export const MUSTAHKAM = 4; // shu darajadan boshlab so'z "mustahkam"
const bosh = () => ({ versiya: 1, b: {}, dars: {}, test: {}, kunlar: {} });
let h = bosh();
try { h = { ...bosh(), ...JSON.parse(localStorage.getItem(KALIT)) }; } catch {}
const saqla = () => { try { localStorage.setItem(KALIT, JSON.stringify(h)); return true; } catch { return false; } };
const kunBoshi = (t) => new Date(t).setHours(0, 0, 0, 0);

export const xotira = {
  birlik: (id) => h.b[id],
  // togri: birinchi urinishda topildimi
  belgila(id, togri) {
    const x = (h.b[id] ??= { d: -1, n: 0, t: 0, x: 0 });
    const muddati = x.d < 0 || x.n <= Date.now();
    if (togri) { x.t++; if (muddati) x.d = Math.min(x.d + 1, ORALIQ.length - 1); }
    else { x.x++; x.d = 0; }
    if (muddati || !togri) x.n = kunBoshi(Date.now()) + ORALIQ[x.d] * KUN;
    h.kunlar[new Date().toLocaleDateString("sv")] = (h.kunlar[new Date().toLocaleDateString("sv")] || 0) + 1;
    saqla();
  },
  navbat: () => Object.entries(h.b).filter(([, x]) => x.n <= Date.now()).sort((a, b) => a[1].d - b[1].d || a[1].n - b[1].n).map(([id]) => id),
  dars: (id) => h.dars[id],
  darsSaqla(id, foiz) { const x = (h.dars[id] ??= { eng: 0, soni: 0 }); x.eng = Math.max(x.eng, foiz); x.oxirgi = foiz; x.soni++; saqla(); },
  test: (n) => h.test[n],
  testSaqla(n, foiz) { const x = (h.test[n] ??= { eng: 0, soni: 0 }); x.eng = Math.max(x.eng, foiz); x.oxirgi = foiz; x.soni++; saqla(); },
  kunlar: () => h.kunlar,
  eksport: () => JSON.stringify(h),
  import(m) {
    const y = JSON.parse(m);
    if (y?.versiya !== 1 || typeof y.b !== "object" || typeof y.dars !== "object") throw new Error("bu fayl rus tili natijasi emas");
    h = { ...bosh(), ...y };
    if (!saqla()) throw new Error("brauzer saqlashga ruxsat bermadi");
  },
};
