import { marked } from "../vendor/marked.esm.js";
import { ajrat } from "./ajrat.js";
import { xotira } from "./xotira.js";
import { ishgaTushir, toxtat } from "./ishga.js";
import { muharrir } from "./muharrir.js";

const sahifa = document.querySelector("#sahifa");
const DARS = new URL("../darslar/", import.meta.url);
let reja, darslar = [], joriyMuharrir = null;
const kesh = new Map();

// ---------- yordamchilar ----------
const xav = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const $ = (s, k = sahifa) => k.querySelector(s);

const KALIT = /^(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|default|new|class|extends|typeof|of|in|import|from|export|async|await|try|catch|finally|throw|null|undefined|true|false|this|interface|type)$/;
function boya(kod) {
  return kod.replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`)|(\b\d[\d_.]*n?\b)|([A-Za-z_$][\w$]*)(?=(\s*\()?)|[&<>]/g, (m, izoh, matn, son, soz, qavs) => {
    const t = xav(m);
    if (izoh) return `<i class="k-izoh">${t}</i>`;
    if (matn) return `<i class="k-matn">${t}</i>`;
    if (son) return `<i class="k-son">${t}</i>`;
    if (soz) return KALIT.test(soz) ? `<i class="k-kalit">${t}</i>` : qavs ? `<i class="k-fn">${t}</i>` : t;
    return t;
  });
}
marked.use({ renderer: {
  code({ text, lang = "" }) {
    const ish = /\bishlat\b/.test(lang), js = /^(js|ts|jsx|tsx)\b/.test(lang);
    return `<div class="misol"><pre tabindex="0"><code>${js ? boya(text) : xav(text)}</code></pre>${ish ? `<div class="misol-tugma"><button class="kichik" data-ishlat>Ishga tushirish</button><button class="kichik ikkinchi" data-ozgartir>O'zgartirib ko'rish</button></div><pre class="chiqish" hidden aria-live="polite"></pre>` : ""}</div>`;
  },
  table(token) {
    const qat = (c, t) => `<${t}>${this.parser.parseInline(c.tokens)}</${t}>`;
    return `<div class="jadval" tabindex="0"><table><thead><tr>${token.header.map((c) => qat(c, "th")).join("")}</tr></thead><tbody>${token.rows.map((r) => `<tr>${r.map((c) => qat(c, "td")).join("")}</tr>`).join("")}</tbody></table></div>`;
  },
} });
const md = (s) => marked.parse(s);

async function darsOl(meta) {
  if (!kesh.has(meta.id)) {
    const j = await fetch(new URL(meta.fayl, DARS), { cache: "no-cache" });
    if (!j.ok) throw new Error(`Dars fayli topilmadi: ${meta.fayl}`);
    kesh.set(meta.id, ajrat(await j.text()));
  }
  return kesh.get(meta.id);
}

// Darsning hisobi reja.json dagi "birliklar" ro'yxatidan olinadi (uni vosita/tekshir.mjs yozadi)
const tayyormi = (id) => xotira.mashqTayyor(id) || xotira.savolTogri(id) || xotira.bosqich(id);
const hisob = (d) => ({ jami: d.birliklar.length, qilindi: d.birliklar.filter(tayyormi).length });
const tugadi = (d) => { const h = hisob(d); return h.jami > 0 && h.qilindi === h.jami; };

function navYangila() {
  const n = xotira.navbatdagilar().filter((id) => darslar.some((d) => d.birliklar.includes(id))).length;
  document.querySelector("#navTakror").innerHTML = "Takrorlash" + (n ? ` <span class="son">${n}</span>` : "");
}

// ---------- bosh sahifa ----------
function boshSahifa() {
  const oxirgi = darslar.find((d) => d.id === xotira.oxirgi);
  const davom = oxirgi && !tugadi(oxirgi) ? oxirgi : darslar.find((d) => !tugadi(d)) || darslar.at(-1);
  const boshlangan = darslar.some((d) => hisob(d).qilindi);
  const h = hisob(davom);
  sahifa.innerHTML = `
    <section class="davom">
      <p class="ustki">${davom.modul.nomi}</p>
      <h1>${xav(davom.nomi)}</h1>
      <p>${h.qilindi ? `${h.jami} topshiriqdan ${h.qilindi} tasi bajarilgan.` : xav(davom.tavsif || "")}</p>
      <a class="tugma" href="#/dars/${davom.id}">${boshlangan ? "Davom etish" : "Birinchi darsni boshlash"}</a>
    </section>
    <section class="yol" aria-labelledby="yolNomi">
      <h2 id="yolNomi">Yo'l</h2>
      <ol class="modullar">${reja.modullar.map((m) => modulHtml(m, davom)).join("")}</ol>
    </section>`;
}
function modulHtml(m, davom) {
  if (m.holat !== "tayyor") return `<li class="modul kutilmoqda"><details><summary><span class="modul-nomi">${xav(m.nomi)}</span><span class="holat">keyingi bosqichlarda</span></summary><p>${xav(m.tavsif)}</p><ul class="mavzular">${m.mavzular.map((x) => `<li>${xav(x)}</li>`).join("")}</ul></details></li>`;
  const j = m.darslar.reduce((s, d) => { const h = hisob(d); s.q += h.qilindi; s.j += h.jami; return s; }, { q: 0, j: 0 });
  return `<li class="modul"><details ${davom.modul === m ? "open" : ""}><summary><span class="modul-nomi">${xav(m.nomi)}</span><span class="holat">${j.q} / ${j.j}</span></summary>
    <progress max="${j.j}" value="${j.q}" aria-label="${xav(m.nomi)} natijasi"></progress><p>${xav(m.tavsif)}</p>
    <ol class="darslar">${m.darslar.map((d) => { const h = hisob(d); return `<li><a href="#/dars/${d.id}" class="${d === davom ? "joriy" : ""}"><span class="belgicha ${tugadi(d) ? "bor" : ""}" aria-hidden="true"></span><span>${xav(d.nomi)}${d.tur === "takror" ? ' <em class="tur">takrorlash</em>' : d.tur === "loyiha" ? ' <em class="tur">loyiha</em>' : ""}</span><span class="hisob">${tugadi(d) ? "tayyor" : `${h.qilindi}/${h.jami}`}</span></a></li>`; }).join("")}</ol></details></li>`;
}

// ---------- dars ----------
async function darsSahifa(id, qism) {
  const meta = darslar.find((d) => d.id === id);
  if (!meta) return topilmadi();
  const d = await darsOl(meta);
  xotira.oxirgi = id;
  const qismlar = [{ k: "oqish", nomi: meta.tur === "dars" ? "Nazariya" : meta.tur === "loyiha" ? "Topshiriq" : "Eslatma", tayyor: () => null }];
  d.mashqlar.forEach((m, i) => qismlar.push({ k: m.id, nomi: `Mashq ${i + 1}`, mashq: m, tayyor: () => xotira.mashqTayyor(m.id) }));
  if (d.savollar.length) qismlar.push({ k: "savollar", nomi: "Savollar", tayyor: () => d.savollar.every((s) => xotira.savolTogri(s.id)) });
  const n = Math.max(0, qismlar.findIndex((q) => q.k === qism));
  const q = qismlar[n], i = darslar.indexOf(meta);
  const keyingi = qismlar[n + 1] ? { h: `#/dars/${id}/${qismlar[n + 1].k}`, t: qismlar[n + 1].nomi } : darslar[i + 1] ? { h: `#/dars/${darslar[i + 1].id}`, t: darslar[i + 1].nomi } : { h: "#/", t: "Bosh sahifa" };

  sahifa.innerHTML = `
    <div class="dars-bosh"><p class="ustki"><a href="#/">${xav(meta.modul.nomi)}</a></p><h1>${xav(meta.nomi)}</h1>
      <nav class="qismlar" aria-label="Dars qismlari">${qismlar.map((x, j) => `<a href="#/dars/${id}/${x.k}" ${j === n ? 'aria-current="step"' : ""}>${x.tayyor() ? '<span class="belgicha bor" aria-label="bajarilgan"></span>' : ""}${x.nomi}</a>`).join("")}</nav></div>
    <div id="qism"></div>
    <div class="keyingi"><a class="tugma" href="${keyingi.h}">Keyingisi: ${xav(keyingi.t)}</a></div>`;
  const joy = $("#qism");
  const belgila = () => { const a = $('.qismlar [aria-current="step"]'); if (q.tayyor() && a && !a.querySelector(".bor")) a.prepend(el('<span class="belgicha bor" aria-label="bajarilgan"></span>')); navYangila(); };
  if (q.mashq) mashqQur(joy, q.mashq, { bajarildi: (mid) => { xotira.mashqBajarildi(mid); belgila(); } });
  else if (q.k === "savollar") savollarQur(joy, d.savollar, belgila);
  else {
    joy.innerHTML = `<article class="matn">${md(d.nazariya)}</article>`;
    if (d.bosqichlar.length) bosqichQur(joy, d.bosqichlar);
    misollarUla(joy);
  }
}
function bosqichQur(joy, bosqichlar) {
  const b = el(`<section class="bosqichlar matn"><h2>Bajarilgan ishlarni belgilang</h2>${bosqichlar.map((x) => `<label><input type="checkbox" value="${x.id}" ${xotira.bosqich(x.id) ? "checked" : ""}/> <span>${marked.parseInline(x.matn)}</span></label>`).join("")}</section>`);
  b.onchange = (e) => xotira.bosqichSaqla(e.target.value, e.target.checked);
  joy.append(b);
}
function misollarUla(joy) {
  joy.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ishlat],[data-ozgartir]");
    if (!b) return;
    const q = b.closest(".misol"), kod = q.querySelector("code").textContent;
    if (b.hasAttribute("data-ozgartir")) { xotira.kodSaqla("maydon", kod); location.hash = "#/maydon"; return; }
    const ch = q.querySelector(".chiqish");
    ch.hidden = false; ch.textContent = "";
    ishgaTushir({ kod }, (m) => {
      if (m.tur === "log") ch.textContent += m.matn + "\n";
      if (m.tur === "xato") ch.textContent += `${m.nom}: ${m.xabar}\n${m.izoh}\n`;
      if (m.tur === "tugadi" && !ch.textContent) ch.textContent = "(konsolga hech narsa chiqmadi)";
    });
  });
}

// ---------- mashq ----------
const FAYL = { js: "index.js", ts: "index.ts", dom: "index.js", react: "App.tsx" };
function mashqQur(joy, m, { bajarildi, yangidan = false, maydon = false }) {
  const oyna = m.tur === "dom" || m.tur === "react";
  const kalit = yangidan ? null : m.id;
  let urinish = 0;
  joy.innerHTML = `<div class="ish ${maydon ? "maydon" : ""}">
    ${maydon ? "" : `<section class="shart matn"><h2>${xav(m.nomi)}</h2>${md(m.shart)}
      <ul class="testlar" hidden></ul>
      <div class="yordam">${m.maslahat ? '<button class="kichik ikkinchi" data-a="maslahat">Maslahat</button>' : ""}<button class="kichik ikkinchi" data-a="yechim">Yechimni ko'rish</button></div>
      <div class="yordam-matn" aria-live="polite"></div></section>`}
    <section class="stol" aria-label="Kod muharriri">
      <div class="stol-tepa"><span class="fayl">${FAYL[m.tur]}</span>
        <button class="stol-tugma" data-a="qaytadan">Qaytadan</button>
        <button class="stol-tugma" data-a="ishlat">Ishga tushirish</button>
        ${maydon ? "" : '<button class="stol-tugma asosiy" data-a="tekshir" title="Ctrl / Cmd + Enter">Tekshirish</button>'}</div>
      <div class="kod"></div>
      ${oyna ? '<div class="oyna" aria-label="Sahifa natijasi"></div>' : ""}
      <div class="konsol" role="log" aria-label="Konsol" tabindex="0"><p class="konsol-bosh">Konsol</p></div>
    </section></div>`;
  const konsol = $(".konsol", joy), testlar = $(".testlar", joy), yordam = $(".yordam-matn", joy);
  const ed = (joriyMuharrir = muharrir($(".kod", joy), {
    kod: (kalit && xotira.kod(kalit)) ?? m.kod, tur: m.tur,
    ozgardi: (k) => kalit && xotira.kodSaqla(kalit, k),
    tekshir: () => yur(!maydon),
  }));
  const yoz = (sinf, matn) => { const p = document.createElement("pre"); p.className = sinf; p.textContent = matn; konsol.append(p); konsol.scrollTop = konsol.scrollHeight; };

  function yur(tekshir) {
    konsol.innerHTML = '<p class="konsol-bosh">Konsol</p>';
    ed.xato(null);
    const natija = [];
    let xato = false;
    if (testlar && tekshir) { testlar.hidden = false; testlar.innerHTML = "<li>Tekshirilmoqda…</li>"; }
    ishgaTushir({ kod: ed.ol(), test: tekshir ? m.test : "", tur: m.tur, html: m.html, css: m.css, oyna: $(".oyna", joy) }, (x) => {
      if (x.tur === "log") yoz("log " + x.daraja, x.matn);
      else if (x.tur === "test") natija.push(x);
      else if (x.tur === "xato") {
        xato = true;
        yoz("log error", `${x.nom}: ${x.xabar}${x.qator ? ` (${x.qator}-qator)` : ""}`);
        if (x.izoh) yoz("log izoh", x.izoh);
        ed.xato(x.qator, x.xabar);
      } else if (x.tur === "tugadi" && tekshir) {
        const hammasi = x.jami > 0 && x.otdi === x.jami;
        testlar.innerHTML = xato && !natija.length ? '<li class="yoq">Kod xato bilan to\'xtadi. Konsoldagi xabarni o\'qing.</li>' : natija.map((t) => `<li class="${t.ok ? "ha" : "yoq"}">${xav(t.nom)}${t.ok ? "" : `<small>${xav(t.xabar)}</small>`}</li>`).join("");
        if (hammasi) { testlar.append(el('<li class="xulosa" role="status">Hamma tekshiruvdan o\'tdi. Barakalla!</li>')); bajarildi(m.id); }
        else urinish++;
      }
    });
  }
  joy.onclick = (e) => {
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "ishlat") yur(false);
    if (a === "tekshir") yur(true);
    if (a === "qaytadan" && confirm("Yozgan kodingiz o'chib, boshlang'ich holatga qaytadi. Davom etamizmi?")) { ed.qoy(m.kod); if (kalit) xotira.kodOchir(kalit); }
    if (a === "maslahat") yordam.innerHTML = md(m.maslahat);
    if (a === "yechim") {
      if (urinish < 3 && !xotira.mashqTayyor(m.id) && !confirm(`Hali ${urinish} marta tekshirdingiz. O'zingiz topsangiz, yaxshiroq eslab qolasiz. Baribir ko'rsatilsinmi?`)) return;
      yordam.innerHTML = `<h3>Yechimlardan biri</h3><div class="misol"><pre tabindex="0"><code>${boya(m.yechim)}</code></pre></div><p>O'qib chiqing, keyin yopib, o'zingiz qayta yozing.</p>`;
    }
  };
}

// ---------- savollar ----------
function savollarQur(joy, savollar, bajarildi) {
  joy.innerHTML = `<div class="savollar matn">${savollar.map((s, i) => `<fieldset data-i="${i}"><legend>${i + 1}-savol</legend>${md(s.matn)}${s.javoblar.map((j, k) => `<button class="javob" data-k="${k}">${marked.parseInline(j.matn)}</button>`).join("")}<div class="javob-izoh" aria-live="polite"></div></fieldset>`).join("")}</div>`;
  const ochil = (f, s) => {
    f.querySelectorAll(".javob").forEach((b, k) => { b.disabled = true; if (s.javoblar[k].togri) b.classList.add("togri"); });
    f.querySelector(".javob-izoh").innerHTML = md("**To'g'ri.** " + s.izoh);
  };
  joy.querySelectorAll("fieldset").forEach((f) => xotira.savolTogri(savollar[f.dataset.i].id) && ochil(f, savollar[f.dataset.i]));
  joy.onclick = (e) => {
    const b = e.target.closest(".javob");
    if (!b) return;
    const f = b.closest("fieldset"), s = savollar[f.dataset.i];
    if (s.javoblar[b.dataset.k].togri) { xotira.savolSaqla(s.id); ochil(f, s); bajarildi(); }
    else { b.classList.add("xato"); b.disabled = true; f.querySelector(".javob-izoh").innerHTML = "<p>Bu emas. Yana o'ylab ko'ring.</p>"; }
  };
}

// ---------- takrorlash, maydon, natijalar ----------
async function takrorSahifa() {
  const navbat = xotira.navbatdagilar().filter((id) => darslar.some((d) => d.birliklar.includes(id)));
  if (!navbat.length) {
    sahifa.innerHTML = `<div class="bosh-holat"><h1>Takrorlash</h1><p>Hozir takrorlanadigan mashq yo'q. Bajargan mashqlaringiz 1, 3, 7, 21 va 60 kundan keyin shu yerga qaytib keladi, shunda mavzular esdan chiqmaydi.</p><a class="tugma" href="#/">Darslarga qaytish</a></div>`;
    return;
  }
  const meta = darslar.find((d) => d.birliklar.includes(navbat[0]));
  const m = (await darsOl(meta)).mashqlar.find((x) => x.id === navbat[0]);
  sahifa.innerHTML = `<div class="dars-bosh"><p class="ustki">Takrorlash, navbatda ${navbat.length} ta</p><h1>${xav(meta.nomi)}</h1><p>Kodni yoddan, boshidan yozing.</p></div><div id="qism"></div><div class="keyingi"><button class="tugma ikkinchi-katta" id="keyin">Keyingi mashq</button></div>`;
  let otdi = false;
  mashqQur($("#qism"), m, { yangidan: true, bajarildi: (id) => { if (!otdi) { otdi = true; xotira.takrorlandi(id); navYangila(); } } });
  $("#keyin").onclick = () => (otdi ? takrorSahifa() : confirm("Bu mashq hali yechilmadi, u navbatda qoladi. Bosh sahifaga qaytamizmi?") && (location.hash = "#/"));
}
function maydonSahifa() {
  sahifa.innerHTML = `<div class="dars-bosh"><h1>Maydon</h1><p>Istalgan JavaScript kodini sinab ko'ring. Yozganingiz saqlanib qoladi.</p></div><div id="qism"></div>`;
  mashqQur($("#qism"), { id: "maydon", tur: "js", kod: 'console.log("Salom!");\n', test: "" }, { maydon: true, bajarildi() {} });
}
function natijaSahifa() {
  const b = darslar.flatMap((d) => d.birliklar), n = b.filter(tayyormi).length;
  sahifa.innerHTML = `<div class="bosh-holat"><h1>Natijalarim</h1><p>${b.length} topshiriqdan <b>${n}</b> tasi bajarilgan, ${darslar.length} darsdan <b>${darslar.filter(tugadi).length}</b> tasi tugagan.</p><progress max="${b.length}" value="${n}" aria-label="Umumiy natija"></progress>
    <h2>Boshqa qurilmaga o'tkazish</h2><p>Natija va kodlaringiz faqat shu brauzerda saqlanadi. Brauzer ma'lumotlarini tozalasangiz, ular ham o'chadi. Haftada bir marta faylga saqlab qo'ying.</p>
    <p class="qator"><button class="tugma" id="yukla">Faylga saqlash</button><label class="tugma ikkinchi-katta">Fayldan tiklash<input type="file" id="tikla" accept=".json,application/json" /></label></p><p id="xabar" role="status"></p></div>`;
  $("#yukla").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([xotira.eksport()], { type: "application/json" }));
    a.download = `qadam-natija-${new Date().toLocaleDateString("sv")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $("#tikla").onchange = async (e) => {
    const f = e.target.files[0];
    if (!f || !confirm("Bu brauzerdagi hozirgi natijalar fayldagisi bilan almashtiriladi. Davom etamizmi?")) return;
    try { xotira.import(await f.text()); natijaSahifa(); navYangila(); $("#xabar").textContent = "Natijalar tiklandi."; }
    catch (x) { $("#xabar").textContent = "Tiklab bo'lmadi: " + x.message; }
  };
}
function topilmadi() { sahifa.innerHTML = `<div class="bosh-holat"><h1>Bunday sahifa yo'q</h1><a class="tugma" href="#/">Bosh sahifa</a></div>`; }

// ---------- yo'naltirish ----------
async function yonalt() {
  toxtat();
  joriyMuharrir?.yop(); joriyMuharrir = null;
  const [, nom = "", a, b] = location.hash.split("/");
  try {
    if (!nom) boshSahifa();
    else if (nom === "dars") await darsSahifa(a, b);
    else if (nom === "takror") await takrorSahifa();
    else if (nom === "maydon") maydonSahifa();
    else if (nom === "natija") natijaSahifa();
    else topilmadi();
  } catch (e) {
    sahifa.innerHTML = `<div class="bosh-holat"><h1>Sahifa ochilmadi</h1><p>${xav(e.message)}</p><button class="tugma" onclick="location.reload()">Qayta urinish</button></div>`;
  }
  navYangila();
  document.title = ($("h1")?.textContent || "Qadam") + " · Qadam";
  scrollTo(0, 0);
}

try {
  const j = await fetch(new URL("reja.json", DARS), { cache: "no-cache" });
  if (!j.ok) throw new Error("Dars rejasi yuklanmadi");
  reja = await j.json();
  for (const m of reja.modullar) for (const d of m.darslar || []) { d.modul = m; darslar.push(d); }
  addEventListener("hashchange", yonalt);
  await yonalt();
} catch (e) {
  sahifa.innerHTML = `<div class="bosh-holat"><h1>Dastur ochilmadi</h1><p>${xav(e.message)}. Internetni tekshirib, sahifani yangilang.</p></div>`;
}
