import { marked } from "../vendor/marked.esm.js";
import { ajrat } from "./ajrat.js";
import { xotira, MUSTAHKAM } from "./xotira.js";
import { ayt, jim, ovozBor } from "./ovoz.js";
import { aralash, soddalash, darsSavollari, birlikSavol, mashqSavol, gapSavol, sozSavol, masofa } from "./savol.js";

const OTISH = 80; // dars va test shu foizdan o'tgan hisoblanadi
const HAFTA = ["Tanishuv", "Hozirgi zamon", "Sonlar va narsalar", "O'tgan va kelasi zamon", "Shaharda yurish", "Kelishiklar", "Batafsil gapirish", "Erkin suhbat"];
const sahifa = document.querySelector("#sahifa");
const $ = (s, k = sahifa) => k.querySelector(s);
const xav = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let darslar = [], baza, birliklar, tugmaHodisa = null;

const RU = /[\u0400-\u04FF][\u0400-\u04FF\u0301]*(?:[\s-]+[\u0400-\u04FF][\u0400-\u04FF\u0301]*)*/g;
const ru = (s) => `<span class="ru" lang="ru">${xav(s)}</span>`;
const belgiRu = (s) => xav(s).replace(RU, (m) => `<span class="ru" lang="ru">${m}</span>`);
marked.use({ renderer: {
  text(t) { return t.tokens ? this.parser.parseInline(t.tokens) : belgiRu(t.text.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")); },
  table(t) {
    const q = (c, e) => `<${e}>${this.parser.parseInline(c.tokens)}</${e}>`;
    return `<div class="jadval" tabindex="0"><table>${t.header.some((c) => c.text) ? `<thead><tr>${t.header.map((c) => q(c, "th")).join("")}</tr></thead>` : ""}<tbody>${t.rows.map((r) => `<tr>${r.map((c) => q(c, "td")).join("")}</tr>`).join("")}</tbody></table></div>`;
  },
} });
const OVOZ_IKON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none"/></svg>';
const ovozT = (s, nom = "Eshitish") => `<button class="ovoz" data-ayt="${xav(s)}" aria-label="${nom}: ${xav(s)}">${OVOZ_IKON}</button>`;
document.addEventListener("click", (e) => { const b = e.target.closest("[data-ayt]"); if (b) ayt(b.dataset.ayt, { sekin: b.hasAttribute("data-sekin") }); });

const natija = (d) => xotira.dars(d.id)?.eng ?? null;
const otdi = (d) => (natija(d) ?? -1) >= OTISH;
const navbat = () => xotira.navbat().filter((id) => birliklar.has(id));
const rang = (n) => `style="--yol: var(--y${n}); --yolm: var(--ym${n})"`;

// ---------- bosh sahifa ----------
function bosh() {
  const keyingi = darslar.find((d) => !otdi(d));
  const n = navbat().length, boshlangan = darslar.some((d) => natija(d) !== null);
  const testKerak = [1, 2, 3, 4, 5, 6, 7, 8].find((h) => darslar.filter((d) => d.hafta === h).every(otdi) && (xotira.test(h)?.eng ?? 0) < OTISH);
  const ish = n ? { t: `${n} ta so'z va qoida takrorlash kutmoqda`, p: "Avval eskisini mustahkamlang, keyin yangi darsga o'ting.", h: "#/takror", b: "Takrorlashni boshlash" }
    : testKerak ? { t: `${testKerak}-hafta testi tayyor`, p: "To'rtala dars tugadi. Endi qanchasi esda qolganini tekshiring.", h: `#/test/${testKerak}`, b: "Testni boshlash" }
    : keyingi ? { t: keyingi.nomi, p: boshlangan ? `${keyingi.hafta}-hafta, navbatdagi dars.` : "Har hafta 4 ta dars va 1 ta test. Kuniga 20-30 daqiqa yetadi.", h: `#/dars/${keyingi.id}`, b: boshlangan ? "Davom etish" : "Birinchi darsni boshlash" }
    : { t: "Hamma dars tugadi", p: "Endi takrorlashni tashlamang va odamlar bilan gaplashing.", h: "#/natija", b: "Natijani ko'rish" };
  sahifa.innerHTML = `
    <section class="bugun" ${rang(keyingi?.hafta ?? 8)}>
      <p class="ustki">Bugun</p><h1>${belgiRu(ish.t)}</h1><p>${ish.p}</p>
      <p class="qator"><a class="tugma" href="${ish.h}">${ish.b}</a>${n && keyingi ? `<a class="tugma bosh" href="#/dars/${keyingi.id}">Yangi dars</a>` : ""}${boshlangan ? "" : '<a class="tugma bosh" href="#/daraja">Biroz bilaman, darajamni aniqlash</a>'}</p>
    </section>
    <section class="xarita" aria-label="8 haftalik yo'l">${HAFTA.map((nom, i) => {
      const h = i + 1, ds = darslar.filter((d) => d.hafta === h), t = xotira.test(h);
      return `<section class="yol" ${rang(h)}><h2><span class="raqam">${h}</span>${nom}</h2><ol>${ds.map((d) => {
        const f = natija(d);
        return `<li class="${otdi(d) ? "otdi" : f !== null ? "yarim" : ""} ${d === keyingi ? "joriy" : ""}"><a href="#/dars/${d.id}"><span class="bekat" aria-hidden="true"></span><span class="nom">${xav(d.nomi)}</span><span class="foiz">${f === null ? (d === keyingi ? "shu yerdasiz" : "") : f + "%"}</span></a></li>`;
      }).join("")}<li class="sinov ${(t?.eng ?? 0) >= OTISH ? "otdi" : ""}"><a href="#/test/${h}"><span class="bekat" aria-hidden="true"></span><span class="nom">Hafta testi</span><span class="foiz">${t ? t.eng + "%" : ""}</span></a></li></ol></section>`;
    }).join("")}</section>`;
}

// ---------- dars ----------
const QISM = [["qoida", "Qoida"], ["sozlar", "So'zlar"], ["mashq", "Mashq"], ["dialog", "Dialog"]];
function darsSahifa(id, qism = "qoida") {
  const d = darslar.find((x) => x.id === id);
  if (!d) return topilmadi();
  const n = Math.max(0, QISM.findIndex((q) => q[0] === qism)), i = darslar.indexOf(d);
  sahifa.innerHTML = `<div class="dars" ${rang(d.hafta)}>
    <p class="ustki"><a href="#/">${d.hafta}-hafta: ${HAFTA[d.hafta - 1]}</a></p><h1>${xav(d.nomi)}</h1>
    <nav class="qismlar" aria-label="Dars qismlari">${QISM.map((q, k) => `<a href="#/dars/${id}/${q[0]}" ${k === n ? 'aria-current="step"' : ""}>${q[1]}</a>`).join("")}</nav><div id="qism"></div></div>`;
  const joy = $("#qism"), keyin = (h, t) => `<p class="keyin"><a class="tugma" href="${h}">${t}</a></p>`;
  if (n === 0) joy.innerHTML = `<article class="matn">${marked.parse(d.nazariya)}</article>${keyin(`#/dars/${id}/sozlar`, "So'zlarga o'tish")}`;
  if (n === 1) joy.innerHTML = `${ovozXabar()}<h2 class="kichik-sar">12 ta so'z</h2><ul class="sozlar">${d.sozlar.map((w) => `<li>${ovozT(w.ru)}<span>${ru(w.ru)}${w.jins ? `<small class="jins j-${w.jins[0]}">${w.jins}</small>` : ""}</span><span class="uz">${xav(w.uz)}</span></li>`).join("")}</ul>
    <h2 class="kichik-sar">Gaplarda</h2><ul class="gaplar">${d.gaplar.map((g) => `<li>${ovozT(g.ru)}<div>${ru(g.ru)}<span class="uz">${xav(g.uz)}</span></div></li>`).join("")}</ul>${keyin(`#/dars/${id}/mashq`, "Mashqni boshlash")}`;
  if (n === 2) mashqOyna(joy, { savollar: darsSavollari(d, baza.sozlar, ovozBor()), qaytar: true, tugadi(r) {
    xotira.darsSaqla(d.id, r.foiz); navYangila();
    yakun(joy, r, { otdiMi: r.foiz >= OTISH, matn: r.foiz >= OTISH ? "Dars o'zlashtirildi. So'zlar ertadan boshlab takrorlashda chiqadi." : `O'tish uchun ${OTISH}% kerak. Qoidani yana bir ko'rib, qayta urinib ko'ring.`, tugmalar: r.foiz >= OTISH ? [[`#/dars/${id}/dialog`, "Dialogga o'tish"]] : [[`#/dars/${id}/qoida`, "Qoidani ko'rish"]], qayta: true });
  } });
  if (n === 3) dialogQur(joy, d, keyin(darslar[i + 1] && (i + 1) % 4 ? `#/dars/${darslar[i + 1].id}` : `#/test/${d.hafta}`, darslar[i + 1] && (i + 1) % 4 ? `Keyingi dars: ${xav(darslar[i + 1].nomi)}` : "Hafta testiga o'tish"));
}
const ovozXabar = () => (ovozBor() ? "" : `<p class="eslat">Qurilmangizda ruscha ovoz topilmadi, talaffuz chiqmasligi mumkin. iPhone va Mac'da uni tizim sozlamalarining Accessibility bo'limidan, ovozlar ro'yxatidan yuklab olsa bo'ladi.</p>`);

function dialogQur(joy, d, pastki) {
  let rol = false;
  const chiz = () => {
    joy.innerHTML = `${ovozXabar()}<p class="matn">${rol ? "Endi siz gapirasiz. O'zbekchasini o'qib, ruschasini baland ovozda ayting, keyin tekshiring." : "Avval tinglang va har qatorni ovoz chiqarib takrorlang."}</p>
      <p class="qator"><button class="tugma kichik" data-a="hammasi">${OVOZ_IKON} Hammasini tinglash</button><button class="tugma bosh kichik" data-a="rol" aria-pressed="${rol}">${rol ? "Matnni qaytarish" : "Rolni o'ynash"}</button></p>
      <ol class="dialog">${d.dialog.map((q, i) => { const men = i % 2 === menIndeks; return `<li class="${men ? "men" : ""}" data-i="${i}"><small>${belgiRu(q.kim)}</small><div class="pufak">${rol && men ? `<p class="uz katta">${xav(q.uz)}</p><button class="ochish" data-a="och">Tekshirish</button>` : `${ovozT(q.ru)}<div>${ru(q.ru)}<span class="uz">${xav(q.uz)}</span></div>`}</div></li>`; }).join("")}</ol>${pastki}`;
  };
  const menIndeks = Math.max(0, d.dialog.findIndex((q) => q.kim === "Вы")) % 2 || (d.dialog[0].kim === "Вы" ? 0 : 1);
  let navbatR = 0;
  const ijro = (i, r) => {
    joy.querySelectorAll(".ijro").forEach((x) => x.classList.remove("ijro"));
    if (r !== navbatR || i >= d.dialog.length || !joy.isConnected) return;
    const li = joy.querySelector(`[data-i="${i}"]`); li?.classList.add("ijro");
    ayt(d.dialog[i].ru, { tugadi: () => setTimeout(() => ijro(i + 1, r), 450) });
  };
  joy.onclick = (e) => {
    const b = e.target.closest("[data-a]"); if (!b) { if (e.target.closest("[data-ayt]")) navbatR++; return; }
    if (b.dataset.a === "rol") { rol = !rol; navbatR++; jim(); chiz(); }
    if (b.dataset.a === "hammasi") ijro(0, ++navbatR);
    if (b.dataset.a === "och") { const li = b.closest("li"), q = d.dialog[li.dataset.i]; $(".pufak", li).innerHTML = `${ovozT(q.ru)}<div>${ru(q.ru)}<span class="uz">${xav(q.uz)}</span></div>`; ayt(q.ru); }
  };
  chiz();
}

// ---------- mashq oynasi ----------
const KLAV = ["йцукенгшщзхъ", "фывапролджэ", "ячсмитьбюё-"];
function mashqOyna(joy, { savollar, qaytar, sinov = false, tugadi }) {
  const jami = savollar.length, birinchi = new Map(), qator = [...savollar];
  let bajarildi = 0, joriy = null, kut = false, tanlangan = [], ikkinchi = false;
  joy.innerHTML = `<div class="oyna"><div class="holat"><progress max="${jami}" value="0" aria-label="Bajarilgan"></progress><span class="sanoq"></span></div><div class="savol"></div><div class="javobpanel" role="status" hidden></div></div>`;
  const S = $(".savol", joy), P = $(".javobpanel", joy);
  const keyingi = () => {
    jim(); P.hidden = true; kut = false; tanlangan = []; ikkinchi = false;
    $("progress", joy).value = bajarildi; $(".sanoq", joy).textContent = `${Math.min(bajarildi + 1, jami)} / ${jami}`;
    joriy = qator.shift();
    if (!joriy) return yakunla();
    chiz(joriy);
    joy.scrollIntoView({ block: "nearest" });
  };
  function yakunla() {
    const r = [...birinchi.values()], t = r.filter((x) => x.togri).length;
    tugmaHodisa = null;
    tugadi({ foiz: Math.round((t / jami) * 100), togri: t, jami, xatolar: r.filter((x) => !x.togri).map((x) => x.q), hammasi: r });
  }
  function chiz(q) {
    const savolMatni = q.gap ? `<p class="katta-matn ru" lang="ru">${belgiRu(q.gap).replace("___", '<span class="bosh-joy" aria-label="bo\'sh joy"></span>')}</p>`
      : q.ovoz ? `<p class="eshit"><button class="ovoz katta" data-ayt="${xav(q.ovoz)}" aria-label="Eshitish">${OVOZ_IKON}</button><button class="ovoz" data-ayt="${xav(q.ovoz)}" data-sekin aria-label="Sekin eshitish">Sekin</button></p>`
      : q.ru ? `<p class="katta-matn">${ru(q.ru)} ${sinov ? "" : ovozT(q.ru)}</p>` : `<p class="katta-matn">${xav(q.uz)}</p>`;
    let pastki = "";
    if (q.variant) pastki = `<div class="variantlar ${q.tur === "jins" ? "uch" : ""}">${q.variant.map((v, i) => `<button class="variant" data-v="${i}"><kbd>${i + 1}</kbd>${q.ruVariant ? ru(v) : xav(v)}</button>`).join("")}</div>`;
    if (q.tur === "yoz") pastki = `<form class="yozish"><input class="ru" lang="ru" aria-label="Ruscha javob" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${matchMedia("(pointer: coarse)").matches ? 'inputmode="none"' : ""}/><button class="tugma">Tekshirish</button></form>
      <div class="klav" aria-label="Rus klaviaturasi">${KLAV.map((q) => `<div>${[...q].map((h) => `<button type="button" tabindex="-1" data-h="${h}">${h}</button>`).join("")}</div>`).join("")}<div><button type="button" tabindex="-1" data-h=" " class="probel">probel</button><button type="button" tabindex="-1" data-h="<" aria-label="O'chirish" class="ochir">⌫</button></div></div>`;
    if (q.tur === "yig") pastki = `<div class="yigma" aria-label="Sizning gapingiz"></div><div class="bolaklar">${q.bolak.map((b, i) => `<button class="bolak ru" lang="ru" data-b="${i}">${xav(b)}</button>`).join("")}</div><p class="qator"><button class="tugma" data-tek disabled>Tekshirish</button></p>`;
    S.innerHTML = `<h2>${q.sarlavha}</h2>${savolMatni}${pastki}<button class="bilmayman" data-bil>Bilmayman</button>`;
    if (q.ovoz) ayt(q.ovoz);
    if (q.tur === "yoz") { const i = $("input", S); i.focus({ preventScroll: true }); $("form", S).onsubmit = (e) => { e.preventDefault(); if (kut) keyingi(); else if (i.value.trim()) yozTek(i.value); }; }
  }
  function yozTek(v) {
    const a = soddalash(v), b = soddalash(joriy.javob);
    const m = masofa(a, b);
    const boshqa = baza.sozlar.find((w) => w !== joriy.b && w.uz.replace(/\s*\(.*/, "") === joriy.b.uz.replace(/\s*\(.*/, "") && soddalash(w.ru) === a);
    if (boshqa && !ikkinchi) { ikkinchi = true; P.hidden = false; P.className = "javobpanel eslatma"; P.innerHTML = `<p><b>Yaqin, lekin boshqa so'z kerak.</b> ${ru(boshqa.ru)}: ${xav(boshqa.uz)}. Qavs ichidagi izohga qarang.</p>`; return; }
    if (a === b) bahola(true); else if (b.length >= 6 && m === 1) bahola(true, "Deyarli to'g'ri, imlosiga qarang.");
    else bahola(false);
  }
  function yigTek() {
    const s = tanlangan.map((i) => joriy.bolak[i]), a = soddalash(s.join(" ")), b = soddalash(joriy.javob);
    if (a === b) return bahola(true);
    if (!ikkinchi && [...a.split(" ")].sort().join() === [...b.split(" ")].sort().join()) { ikkinchi = true; P.hidden = false; P.className = "javobpanel eslatma"; P.innerHTML = "<p><b>So'zlar to'g'ri tanlandi.</b> Endi odatiy tartibini toping.</p>"; return; }
    bahola(false);
  }
  function bahola(togri, qoshimcha = "") {
    kut = true;
    if (!birinchi.has(joriy)) { birinchi.set(joriy, { q: joriy, togri }); xotira.belgila(joriy.b.id, togri); }
    if (togri || !qaytar) bajarildi++; else qator.splice(Math.min(3, qator.length), 0, joriy);
    S.querySelectorAll("button:not(.ovoz), input").forEach((b) => (b.disabled = true));
    if (sinov) return setTimeout(keyingi, 250);
    S.querySelectorAll(".variant").forEach((b) => { if (joriy.variant[b.dataset.v] === joriy.javob) b.classList.add("togri"); });
    const bj = $(".bosh-joy", S); if (bj) { bj.textContent = joriy.javob; bj.classList.add("toldi"); }
    const toliq = joriy.gap ? joriy.gap.replace("___", joriy.javob).replace(/\s*\([^)]*\)/g, "") : joriy.b.ru;
    const rus = /[а-яё]/i.test(toliq) && !/nima deysiz|qanday eshitiladi/.test(toliq);
    P.hidden = false; P.className = `javobpanel ${togri ? "ha" : "yoq"}`;
    P.innerHTML = `<div><p><b>${togri ? "To'g'ri" : "Xato"}</b>${qoshimcha ? " " + qoshimcha : ""}</p><p class="qator-ru">${rus ? ovozT(toliq) : ""}${belgiRu(toliq)}${joriy.b.uz ? `<span class="uz">${xav(joriy.b.uz)}</span>` : ""}${joriy.tur === "jins" ? `<span class="uz">${joriy.javob} jins</span>` : ""}</p>${joriy.izoh ? `<p>${belgiRu(joriy.izoh)}</p>` : ""}</div><button class="tugma" data-keyin>Davom etish</button>`;
    if (rus) ayt(toliq);
    $("[data-keyin]", P).focus({ preventScroll: true });
    P.scrollIntoView({ block: "nearest" });
  }
  const tanla = (i) => {
    const b = S.querySelector(`[data-v="${i}"]`); if (!b || kut) return;
    const t = joriy.variant[i] === joriy.javob;
    b.classList.add(sinov ? "tanlandi" : t ? "togri" : "xato"); bahola(t);
  };
  const yigChiz = () => {
    $(".yigma", S).innerHTML = tanlangan.map((i) => `<button class="bolak ru" lang="ru" data-o="${i}">${xav(joriy.bolak[i])}</button>`).join("");
    S.querySelectorAll("[data-b]").forEach((b) => (b.disabled = tanlangan.includes(+b.dataset.b)));
    $("[data-tek]", S).disabled = !tanlangan.length; P.hidden = true;
  };
  joy.onclick = (e) => {
    const b = e.target.closest("button"); if (!b || b.disabled) return;
    const k = b.dataset;
    if ("keyin" in k) return keyingi();
    if (kut) return;
    if ("bil" in k) return bahola(false);
    if (k.v) tanla(k.v);
    if (k.b) { tanlangan.push(+k.b); yigChiz(); }
    if (k.o) { tanlangan = tanlangan.filter((x) => x !== +k.o); yigChiz(); }
    if ("tek" in k) yigTek();
    if (k.h) { const i = $("input", S), p = i.selectionStart ?? i.value.length; if (k.h === "<") { if (p) i.setRangeText("", p - 1, p, "end"); } else i.setRangeText(k.h, p, i.selectionEnd, "end"); i.focus({ preventScroll: true }); }
  };
  tugmaHodisa = (e) => { if (!kut && /^[1-4]$/.test(e.key) && joriy?.variant && !e.ctrlKey && !e.metaKey) { e.preventDefault(); tanla(e.key - 1); } };
  keyingi();
}
function xatoRoyxat(xatolar) {
  if (!xatolar.length) return "";
  return `<h3>Qayta ko'rib chiqing</h3><ul class="xatolar">${xatolar.map((q) => { const t = q.gap ? q.gap.replace("___", q.javob) : q.b.ru; return `<li>${ovozT(t)}<div>${belgiRu(t)}<span class="uz">${q.b.uz ? xav(q.b.uz) : ""}${q.tur === "jins" ? ` (${q.javob} jins)` : ""}${q.izoh ? belgiRu(q.izoh) : ""}</span></div></li>`; }).join("")}</ul>`;
}
function yakun(joy, r, { otdiMi, matn, tugmalar, qayta, qoshimcha = "" }) {
  joy.innerHTML = `<section class="yakun" role="status"><p class="ball ${otdiMi ? "ha" : "yoq"}">${r.foiz}%</p><p class="matn"><b>${r.jami} savoldan ${r.togri} tasi birinchi urinishda to'g'ri.</b> ${matn}</p>
    <p class="qator">${tugmalar.map(([h, t]) => `<a class="tugma" href="${h}">${t}</a>`).join("")}${qayta ? '<button class="tugma bosh" data-qayta>Qayta ishlash</button>' : ""}</p>${qoshimcha}${xatoRoyxat(r.xatolar)}</section>`;
  joy.onclick = (e) => e.target.closest("[data-qayta]") && yonalt();
  scrollTo(0, 0);
}

// ---------- test, daraja, takrorlash ----------
const mavzuFoiz = (r) => {
  const m = new Map();
  for (const x of r.hammasi) { const k = x.q.b.dars, y = m.get(k) ?? { t: 0, j: 0 }; y.j++; if (x.togri) y.t++; m.set(k, y); }
  return [...m].map(([id, y]) => ({ d: darslar.find((d) => d.id === id), f: Math.round((y.t / y.j) * 100) })).sort((a, b) => a.f - b.f);
};
const mavzuHtml = (l) => `<h3>Mavzular bo'yicha</h3><ul class="mavzular">${l.map(({ d, f }) => `<li><a href="#/dars/${d.id}">${xav(d.nomi)}</a><meter min="0" max="100" low="50" high="79" optimum="100" value="${f}"></meter><span>${f}%</span></li>`).join("")}</ul>`;
function testSahifa(n) {
  n = Number(n);
  if (!HAFTA[n - 1]) return topilmadi();
  const shu = darslar.filter((d) => d.hafta === n), oldin = darslar.filter((d) => d.hafta < n), t = xotira.test(n);
  sahifa.innerHTML = `<div class="dars" ${rang(n)}><p class="ustki"><a href="#/">${n}-hafta: ${HAFTA[n - 1]}</a></p><h1>Hafta testi</h1><div id="qism" class="matn"><p>24 ta savol: shu haftaning to'rt darsi${n > 1 ? " va oldingi haftalardan to'rttasi" : ""}. Javob to'g'rimi yoki yo'qmi, oxirida bilasiz. O'tish uchun ${OTISH}% kerak.</p>${t ? `<p>Eng yaxshi natijangiz: <b>${t.eng}%</b>.</p>` : ""}<p><button class="tugma" data-bosh>Testni boshlash</button></p></div></div>`;
  $("[data-bosh]").onclick = () => {
    const ozi = n > 1 ? 5 : 6, sav = [];
    for (const d of shu) { const s = aralash(d.sozlar); sav.push(...aralash(d.mashqlar).slice(0, ozi - 3).map(mashqSavol), sozSavol(s[0], "uz-ru", baza.sozlar), sozSavol(s[1], "yoz", baza.sozlar), gapSavol(aralash(d.gaplar)[0], d.gaplar)); }
    if (n > 1) sav.push(...aralash(oldin.flatMap((d) => d.mashqlar)).slice(0, 4).map(mashqSavol));
    const joy = $("#qism"); joy.className = "";
    mashqOyna(joy, { savollar: aralash(sav), qaytar: false, sinov: true, tugadi(r) {
      xotira.testSaqla(n, r.foiz); navYangila();
      const ok = r.foiz >= OTISH;
      yakun(joy, r, { otdiMi: ok, matn: ok ? "Hafta yopildi." : "Pastdagi ro'yxatda foizi past mavzulardan boshlab qayta o'ting.", tugmalar: ok ? [["#/", n < 8 ? "Yo'lga qaytish" : "Bosh sahifa"]] : [["#/takror", "Takrorlash"]], qayta: true, qoshimcha: mavzuHtml(mavzuFoiz(r)) });
    } });
  };
}
function darajaSahifa() {
  sahifa.innerHTML = `<div class="dars" ${rang(1)}><h1>Darajani aniqlash</h1><div id="qism" class="matn"><p>24 ta qisqa savol, har haftadan uchtadan, osondan qiyinga. Bilmasangiz, taxmin qilmay "Bilmayman" ni bosing. Oxirida qaysi haftadan boshlash kerakligini aytaman.</p><p><button class="tugma" data-bosh>Boshlash</button></p></div></div>`;
  $("[data-bosh]").onclick = () => {
    const joy = $("#qism"); joy.className = "";
    const sav = HAFTA.flatMap((_, i) => aralash(darslar.filter((d) => d.hafta === i + 1).map((d) => aralash(d.mashqlar)[0])).slice(0, 3).map(mashqSavol));
    mashqOyna(joy, { savollar: sav, qaytar: false, sinov: true, tugadi(r) {
      const h = HAFTA.findIndex((_, i) => r.hammasi.filter((x) => x.q.b.dars[1] == i + 1 && x.togri).length < 3) + 1 || 8;
      const d = darslar.find((x) => x.hafta === h);
      yakun(joy, r, { otdiMi: true, matn: `${h}-haftadan boshlang: ${HAFTA[h - 1]}. ${h > 1 ? "Undan oldingi darslarni xohlasangiz, faqat mashqini ishlab, tez o'tib keting." : "Poydevorni mustahkam quramiz."}`, tugmalar: [[`#/dars/${d.id}`, "Shu darsni ochish"]], qoshimcha: mavzuHtml(mavzuFoiz(r)) });
    } });
  };
}
function takrorSahifa() {
  const n = navbat();
  if (!n.length) { sahifa.innerHTML = `<div class="dars"><h1>Takrorlash</h1><p class="matn">Hozircha hammasi joyida. O'rgangan so'z va qoidalaringiz 1, 3, 7, 14, 30 va 60 kundan keyin shu yerga qaytadi. Xato qilganingiz ertasigayoq chiqadi.</p><p><a class="tugma" href="#/">Darslarga qaytish</a></p></div>`; return; }
  sahifa.innerHTML = `<div class="dars"><p class="ustki">Navbatda ${n.length} ta</p><h1>Takrorlash</h1><div id="qism"></div></div>`;
  const joy = $("#qism");
  mashqOyna(joy, { savollar: aralash(n.slice(0, 20)).map((id) => birlikSavol(birliklar.get(id), baza, ovozBor(), xotira.birlik(id).d)), qaytar: true, tugadi(r) {
    navYangila(); const q = navbat().length;
    yakun(joy, r, { otdiMi: r.foiz >= OTISH, matn: q ? `Yana ${q} ta qoldi.` : "Bugungi takrorlash tugadi.", tugmalar: q ? [] : [["#/", "Yo'lga qaytish"]], qayta: q > 0 });
  } });
}

// ---------- lug'at va natija ----------
const holatN = (id) => { const x = xotira.birlik(id); return !x ? 0 : x.d >= MUSTAHKAM ? 2 : 1; };
const HOLAT = ["yangi", "o'rganilyapti", "mustahkam"];
function lugatSahifa() {
  sahifa.innerHTML = `<div class="dars"><h1>Lug'at</h1><p><input class="qidir" type="search" placeholder="Ruscha yoki o'zbekcha qidiring" aria-label="Lug'atdan qidirish" /></p><p class="uz" id="soni" role="status"></p><ul class="sozlar" id="royxat"></ul></div>`;
  const chiz = (s) => {
    const k = s.trim().toLowerCase(), r = baza.sozlar.filter((w) => !k || w.uz.toLowerCase().includes(k) || (soddalash(k) && soddalash(w.ru).includes(soddalash(k))));
    $("#soni").textContent = `${r.length} ta so'z`;
    $("#royxat").innerHTML = r.map((w) => `<li>${ovozT(w.ru)}<span>${ru(w.ru)}${w.jins ? `<small class="jins j-${w.jins[0]}">${w.jins}</small>` : ""}</span><span class="uz">${xav(w.uz)}<small class="belgicha h${holatN(w.id)}">${HOLAT[holatN(w.id)]}</small></span></li>`).join("");
  };
  $(".qidir").oninput = (e) => chiz(e.target.value); chiz("");
}
function natijaSahifa() {
  const s = [0, 0, 0]; baza.sozlar.forEach((w) => s[holatN(w.id)]++);
  const ot = darslar.filter(otdi).length, kun = Object.keys(xotira.kunlar()).length;
  const zaif = darslar.map((d) => { const x = d.mashqlar.map((m) => xotira.birlik(m.id)).filter(Boolean), t = x.reduce((a, y) => a + y.t, 0), j = x.reduce((a, y) => a + y.t + y.x, 0); return { d, f: j ? Math.round((t / j) * 100) : null }; }).filter((x) => x.f !== null && x.f < OTISH).sort((a, b) => a.f - b.f).slice(0, 5);
  sahifa.innerHTML = `<div class="dars"><h1>Natija</h1>
    <p class="matn">32 darsdan <b>${ot}</b> tasi o'zlashtirilgan, <b>${kun}</b> kun shug'ullangansiz.</p>
    <h2>So'zlar</h2><div class="taqsim" role="img" aria-label="${s[2]} mustahkam, ${s[1]} o'rganilyapti, ${s[0]} yangi"><i class="h2" style="flex:${s[2]}"></i><i class="h1" style="flex:${s[1]}"></i><i class="h0" style="flex:${s[0]}"></i></div>
    <ul class="izohlar"><li><i class="h2"></i>${s[2]} mustahkam</li><li><i class="h1"></i>${s[1]} o'rganilyapti</li><li><i class="h0"></i>${s[0]} yangi</li></ul>
    <p class="matn uz">So'z 1, 3, 7 va 14 kunlik takrorlashlarda to'g'ri topilsa, mustahkam hisoblanadi.</p>
    <h2>Hafta testlari</h2><ul class="mavzular">${HAFTA.map((h, i) => { const t = xotira.test(i + 1); return `<li><a href="#/test/${i + 1}">${i + 1}. ${h}</a>${t ? `<meter min="0" max="100" low="50" high="79" optimum="100" value="${t.eng}"></meter><span>${t.eng}%</span>` : '<span class="uz">topshirilmagan</span><span></span>'}</li>`; }).join("")}</ul>
    ${zaif.length ? `<h2>Qoidalarda qiynalayotgan joylaringiz</h2>${mavzuHtml(zaif).replace(/<h3>.*?<\/h3>/, "")}` : ""}
    <h2>Boshqa qurilmaga o'tkazish</h2><p class="matn">Natijalar faqat shu brauzerda saqlanadi. Vaqti-vaqti bilan faylga saqlab qo'ying.</p>
    <p class="qator"><button class="tugma" id="yukla">Faylga saqlash</button><label class="tugma bosh">Fayldan tiklash<input type="file" id="tikla" accept=".json,application/json" /></label></p><p id="xabar" role="status"></p></div>`;
  $("#yukla").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([xotira.eksport()], { type: "application/json" })); a.download = `rus-tili-${new Date().toLocaleDateString("sv")}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $("#tikla").onchange = async (e) => {
    const f = e.target.files[0]; if (!f || !confirm("Bu brauzerdagi hozirgi natijalar fayldagisi bilan almashtiriladi. Davom etamizmi?")) return;
    try { xotira.import(await f.text()); natijaSahifa(); navYangila(); $("#xabar").textContent = "Natijalar tiklandi."; } catch (x) { $("#xabar").textContent = "Tiklab bo'lmadi: " + x.message; }
  };
}
const topilmadi = () => { sahifa.innerHTML = `<h1>Bunday sahifa yo'q</h1><p><a class="tugma" href="#/">Bosh sahifa</a></p>`; };
function navYangila() { const n = navbat().length; document.querySelector("#navTakror").innerHTML = "Takrorlash" + (n ? ` <span class="son">${n}</span>` : ""); }

function yonalt() {
  jim(); tugmaHodisa = null;
  const [, nom = "", a, b] = location.hash.split("/");
  ({ "": bosh, dars: () => darsSahifa(a, b), test: () => testSahifa(a), takror: takrorSahifa, lugat: lugatSahifa, natija: natijaSahifa, daraja: darajaSahifa }[nom] ?? topilmadi)();
  navYangila();
  document.title = ($("h1")?.textContent || "Rus tili") + " · Rus tili";
  scrollTo(0, 0);
}
document.addEventListener("keydown", (e) => { if (e.target.tagName !== "INPUT") tugmaHodisa?.(e); });
try {
  const m = await Promise.all(HAFTA.map(async (_, i) => { const j = await fetch(new URL(`../darslar/hafta-${i + 1}.txt`, import.meta.url), { cache: "no-cache" }); if (!j.ok) throw new Error("dars fayli topilmadi"); return j.text(); }));
  darslar = m.flatMap(ajrat);
  baza = { sozlar: darslar.flatMap((d) => d.sozlar), gaplar: darslar.flatMap((d) => d.gaplar) };
  birliklar = new Map(darslar.flatMap((d) => [...d.sozlar, ...d.gaplar, ...d.mashqlar]).map((b) => [b.id, b]));
  addEventListener("hashchange", yonalt);
  yonalt();
} catch (e) { sahifa.innerHTML = `<h1>Dastur ochilmadi</h1><p>${xav(e.message)}. Internetni tekshirib, sahifani yangilang.</p>`; }
