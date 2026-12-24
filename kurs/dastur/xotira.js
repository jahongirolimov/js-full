// O'quvchi natijalari. Kalitlar mashq id siga bog'langan: yangi darslar qo'shilsa ham eskisi yo'qolmaydi.
const KALIT = "qadam:natija";
const bosh = () => ({ versiya: 1, mashq: {}, savol: {}, bosqich: {}, kod: {}, xatoSavol: {}, soz: {}, oxirgi: null });
let holat = bosh();
try { holat = { ...bosh(), ...JSON.parse(localStorage.getItem(KALIT)) }; } catch {}
const KUN = 86400000;
const ORALIQ = [1, 3, 7, 21, 60]; // takrorlash kunlari

function saqla() {
  try { localStorage.setItem(KALIT, JSON.stringify(holat)); return true; } catch { return false; }
}
export const xotira = {
  get oxirgi() { return holat.oxirgi; },
  set oxirgi(v) { holat.oxirgi = v; saqla(); },
  kod: (id) => holat.kod[id],
  kodSaqla(id, k) { holat.kod[id] = k; saqla(); },
  kodOchir(id) { delete holat.kod[id]; saqla(); },
  mashqTayyor: (id) => !!holat.mashq[id],
  mashqBajarildi(id) {
    if (!holat.mashq[id]) holat.mashq[id] = { qachon: Date.now(), daraja: 0, navbat: Date.now() + ORALIQ[0] * KUN };
    saqla();
  },
  takrorlandi(id) {
    const m = holat.mashq[id];
    if (!m) return;
    m.daraja = Math.min(m.daraja + 1, ORALIQ.length - 1);
    m.navbat = Date.now() + ORALIQ[m.daraja] * KUN;
    saqla();
  },
  navbatdagilar: () => Object.entries(holat.mashq).filter(([, m]) => m.navbat <= Date.now()).sort((a, b) => a[1].navbat - b[1].navbat).map(([id]) => id),
  savolTogri: (id) => !!holat.savol[id],
  savolSaqla(id) { holat.savol[id] = true; saqla(); },
  // Xato javob berilgan savol ertasi kuni Takrorlashda qaytadi, birinchi urinishda topilsa navbatdan chiqadi
  savolXato(id) { holat.xatoSavol[id] = Date.now() + KUN; saqla(); },
  savolTuzaldi(id) { delete holat.xatoSavol[id]; saqla(); },
  xatoSavollar: () => Object.entries(holat.xatoSavol).filter(([, t]) => t <= Date.now()).sort((a, b) => a[1] - b[1]).map(([id]) => id),
  soz: (k, standart) => holat.soz[k] ?? standart,
  sozSaqla(k, v) { holat.soz[k] = v; saqla(); },
  bosqich: (id) => !!holat.bosqich[id],
  bosqichSaqla(id, v) { if (v) holat.bosqich[id] = true; else delete holat.bosqich[id]; saqla(); },
  eksport: () => JSON.stringify(holat, null, 1),
  import(matn) {
    const y = JSON.parse(matn);
    if (y?.versiya !== 1 || typeof y.mashq !== "object") throw new Error("Bu fayl Qadam natijalari emas");
    holat = { ...bosh(), ...y };
    if (!saqla()) throw new Error("Brauzer saqlashga ruxsat bermadi");
  },
};
