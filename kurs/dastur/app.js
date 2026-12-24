import { marked } from "../vendor/marked.esm.js";
import { ajrat } from "./ajrat.js";
import { xotira } from "./xotira.js";
import { ishgaTushir, toxtat } from "./ishga.js";
import { muharrir, abzas } from "./muharrir.js";
import { qadamOyna } from "./qadam.js";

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
const nusxaTugma = '<button class="kichik ikkinchi" data-nusxa>Nusxa olish</button>';
marked.use({ renderer: {
  code({ text, lang = "" }) {
    const til = lang.split(/\s/)[0], js = /^(js|ts|jsx|tsx)$/.test(til);
    if (/\bjonli\b/.test(lang)) return `<div class="jonli" data-tur="${js ? "react" : "html"}"><div class="jonli-kod"><p class="jonli-bosh">Kod <span>o'zgartirib ko'ring</span></p><textarea class="oddiy-muharrir" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="Jonli misol kodi" rows="${Math.min(26, text.split("\n").length + 1)}">${xav(text)}</textarea></div><div class="jonli-natija"><p class="jonli-bosh">Natija <button class="kichik ikkinchi" data-tikla-jonli>Boshlang'ich holat</button></p><div class="oyna"></div><pre class="chiqish" hidden aria-live="polite"></pre></div></div>`;
    if (til === "terminal") return `<div class="misol terminal"><p class="jonli-bosh">Terminal ${nusxaTugma}</p><pre tabindex="0"><code>${xav(text)}</code></pre></div>`;
    const ish = /\bishlat\b/.test(lang);
    return `<div class="misol"><pre tabindex="0"><code>${js ? boya(text) : xav(text)}</code></pre><div class="misol-tugma">${ish ? `<button class="kichik" data-ishlat data-til="${til}">Ishga tushirish</button>${til === "ts" ? "" : '<button class="kichik ikkinchi" data-qadam>Qadamma-qadam</button>'}<button class="kichik ikkinchi" data-ozgartir>O'zgartirib ko'rish</button>` : til && til !== "matn" ? nusxaTugma : ""}</div>${ish ? '<pre class="chiqish" hidden aria-live="polite"></pre><div class="qadam-joy" hidden></div>' : ""}</div>`;
  },
  table(token) {
    const qat = (c, t) => `<${t}>${this.parser.parseInline(c.tokens)}</${t}>`;
    return `<div class="jadval" tabindex="0"><table><thead><tr>${token.header.map((c) => qat(c, "th")).join("")}</tr></thead><tbody>${token.rows.map((r) => `<tr>${r.map((c) => qat(c, "td")).join("")}</tr>`).join("")}</tbody></table></div>`;
  },
} });
// Nazariyadagi maxsus bloklar: ":::sayt YouTube | Qidiruv" (haqiqiy saytdan misol) va ":::tanlov" (Windows / macOS, JS / TS kabi varaqlar)
function md(s) {
  let r = "", oxir = 0;
  for (const m of s.matchAll(/^:::(sayt|tanlov)[ \t]*(.*)\n([\s\S]*?)\n:::$/gm)) {
    r += marked.parse(s.slice(oxir, m.index)) + (m[1] === "sayt" ? saytHtml(m[2], m[3]) : tanlovHtml(m[3]));
    oxir = m.index + m[0].length;
  }
  return r + marked.parse(s.slice(oxir));
}
function saytHtml(bosh, ich) {
  const [sayt, nomi = ""] = bosh.split("|").map((x) => x.trim());
  return `<aside class="sayt"><p class="sayt-bosh"><b>${xav(sayt)}</b> ${xav(nomi)}</p>${marked.parse(ich)}</aside>`;
}
function tanlovHtml(ich) {
  const v = ich.split(/^== /m).slice(1).map((x) => { const i = x.indexOf("\n"); return { nom: x.slice(0, i).trim(), matn: x.slice(i + 1) }; });
  const tanlangan = Math.max(0, v.findIndex((x) => x.nom === xotira.soz("tanlov:" + v.map((y) => y.nom).join())));
  return `<div class="tanlov" data-kalit="${xav("tanlov:" + v.map((x) => x.nom).join())}"><div role="tablist">${v.map((x, i) => `<button role="tab" aria-selected="${i === tanlangan}" data-tanla="${i}">${xav(x.nom)}</button>`).join("")}</div>${v.map((x, i) => `<div role="tabpanel" ${i === tanlangan ? "" : "hidden"}>${marked.parse(x.matn)}</div>`).join("")}</div>`;
}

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

const navbat = () => [...xotira.navbatdagilar(), ...xotira.xatoSavollar()].filter((id) => darslar.some((d) => d.birliklar.includes(id)));

function navYangila() {
  const n = navbat().length;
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
    <ol class="darslar">${m.darslar.map((d) => { const h = hisob(d); return `<li><a href="#/dars/${d.id}" class="${d === davom ? "joriy" : ""}"><span class="belgicha ${tugadi(d) ? "bor" : ""}" aria-hidden="true"></span><span>${xav(d.nomi)}${d.tur === "takror" ? ' <em class="tur">takrorlash</em>' : d.tur === "loyiha" ? ' <em class="tur">loyiha</em>' : d.tur === "qollanma" ? ' <em class="tur">VS Code\'da</em>' : ""}</span><span class="hisob">${tugadi(d) ? "tayyor" : `${h.qilindi}/${h.jami}`}</span></a></li>`; }).join("")}</ol></details></li>`;
}

// ---------- dars ----------
async function darsSahifa(id, qism) {
  const meta = darslar.find((d) => d.id === id);
  if (!meta) return topilmadi();
  const d = await darsOl(meta);
  xotira.oxirgi = id;
  const qismlar = [{ k: "oqish", nomi: meta.tur === "dars" ? "Nazariya" : meta.tur === "qollanma" ? "Qo'llanma" : meta.tur === "loyiha" ? "Topshiriq" : "Eslatma", tayyor: () => null }];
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
  joy.querySelectorAll(".jonli").forEach(jonliUla);
  joy.addEventListener("click", async (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-tanla")) {
      const t = b.closest(".tanlov");
      // Bir xil tanlov (masalan Windows / macOS) darsning hamma joyida birga almashadi
      joy.querySelectorAll(".tanlov").forEach((x) => {
        if (x.dataset.kalit !== t.dataset.kalit) return;
        x.querySelectorAll("[role=tab]").forEach((y) => y.setAttribute("aria-selected", y.dataset.tanla === b.dataset.tanla));
        x.querySelectorAll("[role=tabpanel]").forEach((y, i) => { y.hidden = i !== +b.dataset.tanla; });
      });
      xotira.sozSaqla(t.dataset.kalit, b.textContent);
      return;
    }
    const q = b.closest(".misol"), kod = q?.querySelector("code")?.textContent;
    if (!q) return;
    if (b.hasAttribute("data-nusxa")) {
      try { await navigator.clipboard.writeText(kod); b.textContent = "Nusxa olindi"; }
      catch { b.textContent = "Qo'lda belgilab oling"; }
      setTimeout(() => { b.textContent = "Nusxa olish"; }, 1500);
    }
    if (b.hasAttribute("data-ozgartir")) { const ts = q.querySelector("[data-til=ts]"); xotira.kodSaqla(ts ? "maydon-ts" : "maydon", kod); location.hash = ts ? "#/maydon/ts" : "#/maydon"; }
    if (b.hasAttribute("data-qadam")) qadamOyna(q.querySelector(".qadam-joy"), kod, boya);
    if (b.hasAttribute("data-ishlat")) {
      const ch = q.querySelector(".chiqish");
      ch.hidden = false; ch.textContent = "";
      if (b.dataset.til === "ts") ch.textContent = "Turlar tekshirilmoqda…";
      const chiqar = chiqaruvchi(ch, true);
      let boshi = true;
      ishgaTushir({ kod, tur: b.dataset.til }, (m) => { if (boshi) { ch.textContent = ""; boshi = false; } chiqar(m); });
    }
  });
}
const turMatn = (m) => `Tur xatosi, ${m.qator}-qator: ${m.xabar}\n${m.izoh ? m.izoh + "\n" : ""}\n`;
const chiqaruvchi = (ch, boshHam) => (m) => {
  if (m.tur === "log") ch.textContent += m.matn + "\n";
  if (m.tur === "turxato") ch.textContent += turMatn(m);
  if (m.tur === "xato") ch.textContent += `${m.nom}: ${m.xabar}\n${m.izoh}\n`;
  if (m.tur === "tugadi" && !ch.textContent && boshHam) ch.textContent = "(konsolga hech narsa chiqmadi)";
  if (ch.textContent) ch.hidden = false;
};
// Yozilgan sari natijasi yangilanadigan misol. Ekranga yaqinlashganda birinchi marta ishga tushadi.
function jonliUla(j) {
  const m = j.querySelector("textarea"), oyna = j.querySelector(".oyna"), ch = j.querySelector(".chiqish"), asl = m.value;
  let soat;
  const boyla = () => { m.style.minHeight = Math.min(m.scrollHeight, 720) + "px"; }; // uzun qatorlar bo'linsa ham kod to'liq ko'rinsin
  boyla();
  const yur = () => { ch.hidden = true; ch.textContent = ""; ishgaTushir({ kod: m.value, tur: j.dataset.tur, oyna }, chiqaruvchi(ch)); };
  m.oninput = () => { boyla(); clearTimeout(soat); soat = setTimeout(yur, 600); };
  m.onkeydown = abzas;
  j.querySelector("[data-tikla-jonli]").onclick = () => { m.value = asl; yur(); };
  new IntersectionObserver((x, k) => { if (x.some((y) => y.isIntersecting)) { k.disconnect(); yur(); } }, { rootMargin: "200px" }).observe(j);
}

// ---------- mashq ----------
const FAYL = { js: "index.js", ts: "index.ts", dom: "index.js", react: "App.jsx", html: "index.html", css: "style.css" };
function mashqQur(joy, m, { bajarildi, yangidan = false, maydon = false }) {
  const oyna = ["dom", "react", "html", "css"].includes(m.tur);
  // Shu mashqdagi tayyor fayllar: o'quvchi ularni ko'radi, lekin o'zgartirmaydi
  const tayyorFayl = [m.html && m.tur !== "html" && ["index.html", m.html], m.css && m.tur !== "css" && ["style.css", m.css]].filter(Boolean);
  const kalit = yangidan ? null : m.id;
  const jonliKalit = oyna ? "jonli:oyna" : "jonli:js";
  let urinish = 0, soat = null;
  joy.innerHTML = `<div class="ish ${maydon ? "maydon" : ""}">
    ${maydon ? "" : `<section class="shart matn"><h2>${xav(m.nomi)}</h2>${md(m.shart)}
      <ul class="testlar" hidden></ul>
      <div class="yordam">${m.maslahat ? '<button class="kichik ikkinchi" data-a="maslahat">Maslahat</button>' : ""}<button class="kichik ikkinchi" data-a="yechim">Yechimni ko'rish</button></div>
      <div class="yordam-matn" aria-live="polite"></div></section>`}
    <section class="stol" aria-label="Kod muharriri">
      <div class="stol-tepa"><span class="fayllar" role="tablist"><button role="tab" class="fayl" data-fayl="-1" aria-selected="true">${m.tur === "react" && m.turlar ? "App.tsx" : FAYL[m.tur]}</button>${tayyorFayl.map(([n], i) => `<button role="tab" class="fayl" data-fayl="${i}" aria-selected="false">${n} <small>tayyor</small></button>`).join("")}</span>
        <button class="stol-tugma" data-a="qaytadan">Qaytadan</button>
        ${m.tur === "js" ? '<button class="stol-tugma" data-a="qadam">Qadamma-qadam</button>' : ""}
        <label class="stol-jonli"><input type="checkbox" data-jonli ${xotira.soz(jonliKalit, oyna) ? "checked" : ""}/> Jonli natija</label>
        <button class="stol-tugma" data-a="ishlat">Ishga tushirish</button>
        ${maydon ? "" : '<button class="stol-tugma asosiy" data-a="tekshir" title="Ctrl / Cmd + Enter">Tekshirish</button>'}</div>
      <div class="kod"></div>
      ${tayyorFayl.map(([, k], i) => `<pre class="tayyor-fayl" data-korsat="${i}" tabindex="0" hidden>${xav(k)}</pre>`).join("")}
      ${oyna ? `<div class="oyna-tepa"><span>Natija</span><button class="stol-tugma" data-a="telefon" aria-pressed="false">Telefon kengligi</button></div><div class="oyna" aria-label="Sahifa natijasi"></div>` : ""}
      <div class="konsol" role="log" aria-label="Konsol" tabindex="0"><p class="konsol-bosh">Konsol</p></div>
    </section><div class="qadam-joy keng" hidden></div></div>`;
  const konsol = $(".konsol", joy), testlar = $(".testlar", joy), yordam = $(".yordam-matn", joy);
  const ed = (joriyMuharrir = muharrir($(".kod", joy), {
    kod: (kalit && xotira.kod(kalit)) ?? m.kod, tur: m.tur, turli: !!m.turlar,
    ozgardi(k) {
      if (kalit) xotira.kodSaqla(kalit, k);
      clearTimeout(soat);
      if ($("[data-jonli]", joy).checked) soat = setTimeout(() => joy.isConnected && yur(false), 700);
    },
    tekshir: () => yur(!maydon),
  }));
  const yoz = (sinf, matn) => { const p = document.createElement("pre"); p.className = sinf; p.textContent = matn; konsol.append(p); konsol.scrollTop = konsol.scrollHeight; };

  $("[data-jonli]", joy).onchange = (e) => { xotira.sozSaqla(jonliKalit, e.target.checked); if (e.target.checked) yur(false); };
  if (oyna && xotira.soz(jonliKalit, true)) yur(false);

  function yur(tekshir) {
    clearTimeout(soat);
    konsol.innerHTML = '<p class="konsol-bosh">Konsol</p>';
    ed.xato(null);
    const natija = [];
    let xato = false;
    if (tekshir && /IntersectionObserver/.test(m.yechim)) $(".oyna", joy)?.scrollIntoView({ block: "nearest" }); // kuzatuvchi faqat ekranda turgan oynada ishlaydi
    if (testlar && tekshir) { testlar.hidden = false; testlar.innerHTML = "<li>Tekshirilmoqda…</li>"; }
    ishgaTushir({ kod: ed.ol(), test: tekshir ? m.test : "", turlar: tekshir ? m.turlar : "", tur: m.tur, html: m.html, css: m.css, oyna: $(".oyna", joy) }, (x) => {
      if (x.tur === "log") yoz("log " + x.daraja, x.matn);
      else if (x.tur === "test") natija.push(x);
      else if (x.tur === "turxato") yoz("log turxato", turMatn(x).trim());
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
    const fayl = e.target.closest("[data-fayl]");
    if (fayl) {
      joy.querySelectorAll("[data-fayl]").forEach((x) => x.setAttribute("aria-selected", x === fayl));
      $(".kod", joy).hidden = fayl.dataset.fayl !== "-1";
      joy.querySelectorAll("[data-korsat]").forEach((x) => { x.hidden = x.dataset.korsat !== fayl.dataset.fayl; });
    }
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "telefon") { const t = $(".oyna", joy).classList.toggle("telefon"); e.target.setAttribute("aria-pressed", t); }
    if (a === "qadam") { const q = $(".qadam-joy", joy); qadamOyna(q, ed.ol(), boya).then(() => q.scrollIntoView({ block: "nearest", behavior: "smooth" })); }
    if (a === "ishlat") yur(false);
    if (a === "tekshir") yur(true);
    if (a === "qaytadan" && confirm("Yozgan kodingiz o'chib, boshlang'ich holatga qaytadi. Davom etamizmi?")) { ed.qoy(m.kod); if (kalit) xotira.kodOchir(kalit); }
    if (a === "maslahat") yordam.innerHTML = md(m.maslahat);
    if (a === "yechim") {
      if (urinish < 3 && !xotira.mashqTayyor(m.id) && !confirm(`Hali ${urinish} marta tekshirdingiz. O'zingiz topsangiz, yaxshiroq eslab qolasiz. Baribir ko'rsatilsinmi?`)) return;
      yordam.innerHTML = `<h3>Yechimlardan biri</h3><div class="misol"><pre tabindex="0"><code>${/^(html|css)$/.test(m.tur) ? xav(m.yechim) : boya(m.yechim)}</code></pre></div><p>O'qib chiqing, keyin yopib, o'zingiz qayta yozing.</p>`;
    }
  };
}

// ---------- savollar ----------
// Savol faqat birinchi bosishda topilsa bajarilgan bo'ladi. Xato bosilsa, izoh ochiladi va javoblar
// aralashtirilib qayta so'raladi, savol ertasi kuni Takrorlashda ham qaytadi.
const aralash = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
function savollarQur(joy, savollar, bajarildi) {
  joy.innerHTML = `<div class="savollar matn">${savollar.map((s, i) => `<fieldset data-i="${i}"><legend>${savollar.length > 1 ? `${i + 1}-savol` : "Savol"}</legend>${md(s.matn)}<div class="javoblar"></div><div class="javob-izoh" aria-live="polite"></div></fieldset>`).join("")}</div>`;
  const javoblar = (f, s, tartib) => { $(".javoblar", f).innerHTML = tartib.map((j) => `<button class="javob" data-k="${s.javoblar.indexOf(j)}">${marked.parseInline(j.matn)}</button>`).join(""); $(".javob-izoh", f).innerHTML = ""; };
  const ochil = (f, s, matn) => {
    f.querySelectorAll(".javob").forEach((b) => { b.disabled = true; if (s.javoblar[b.dataset.k].togri) b.classList.add("togri"); });
    $(".javob-izoh", f).innerHTML = md(matn + " " + s.izoh);
  };
  joy.querySelectorAll("fieldset").forEach((f) => {
    const s = savollar[f.dataset.i];
    javoblar(f, s, s.javoblar);
    if (xotira.savolTogri(s.id) && !s.qayta) ochil(f, s, "**To'g'ri.**");
  });
  joy.onclick = (e) => {
    const f = e.target.closest("fieldset"), s = f && savollar[f.dataset.i];
    if (e.target.closest("[data-qayta]")) return javoblar(f, s, aralash(s.javoblar));
    const b = e.target.closest(".javob");
    if (!b) return;
    if (s.javoblar[b.dataset.k].togri) { xotira.savolSaqla(s.id); ochil(f, s, "**To'g'ri.**"); bajarildi(s); }
    else {
      b.classList.add("xato");
      xotira.savolXato(s.id);
      s.xatoBerdi = true;
      ochil(f, s, "**Bu emas.**");
      $(".javob-izoh", f).append(el('<button class="kichik ikkinchi" data-qayta>Izohni o\'qidim, qayta javob beraman</button>'));
    }
  };
}

// ---------- takrorlash, maydon, natijalar ----------
let otkazilgan = []; // "Keyinroq" bosilganlar shu safar navbat oxiriga tushadi
async function takrorSahifa() {
  const hammasi = navbat();
  otkazilgan = otkazilgan.filter((id) => hammasi.includes(id));
  if (!hammasi.length) {
    sahifa.innerHTML = `<div class="bosh-holat"><h1>Takrorlash</h1><p>Hozir takrorlanadigan narsa yo'q. Bajargan mashqlaringiz 1, 3, 7, 21 va 60 kundan keyin, xato javob bergan savollaringiz esa ertasi kuni shu yerga qaytadi. Shunda mavzular esdan chiqmaydi.</p><a class="tugma" href="#/">Darslarga qaytish</a></div>`;
    return;
  }
  const id = [...hammasi.filter((x) => !otkazilgan.includes(x)), ...otkazilgan][0];
  const meta = darslar.find((d) => d.birliklar.includes(id));
  const dars = await darsOl(meta);
  const m = dars.mashqlar.find((x) => x.id === id), s = dars.savollar.find((x) => x.id === id);
  sahifa.innerHTML = `<div class="dars-bosh"><p class="ustki">Takrorlash, navbatda ${hammasi.length} ta</p><h1>${xav(meta.nomi)}</h1><p>${m ? "Kodni yoddan, boshidan yozing." : "Bu savolda avval xato qilgansiz."} <a href="#/dars/${meta.id}">Darsni qayta o'qish</a></p></div><div id="qism"></div><div class="keyingi"><button class="tugma ikkinchi-katta" id="keyin">${hammasi.length > 1 ? "Keyinroq qaytaman, keyingisi" : "Bosh sahifa"}</button></div>`;
  let otdi = false;
  const tugma = $("#keyin");
  const boldi = () => { otdi = true; navYangila(); tugma.textContent = navbat().length ? "Keyingisi" : "Tugatish"; tugma.classList.remove("ikkinchi-katta"); };
  if (m) mashqQur($("#qism"), m, { yangidan: true, bajarildi: (x) => { if (!otdi) { xotira.takrorlandi(x); boldi(); } } });
  else savollarQur($("#qism"), [{ ...s, qayta: true }], (x) => { if (!x.xatoBerdi) xotira.savolTuzaldi(id); boldi(); });
  tugma.onclick = () => {
    if (!otdi) { otkazilgan = [...otkazilgan.filter((x) => x !== id), id]; if (hammasi.length < 2) { location.hash = "#/"; return; } }
    toxtat(); joriyMuharrir?.yop(); joriyMuharrir = null;
    takrorSahifa();
  };
}
const MAYDON = {
  js: { nomi: "JavaScript", kod: 'console.log("Salom!");\n' },
  ts: { nomi: "TypeScript", kod: 'type Kitob = { nomi: string; bet: number };\n\nconst kitob: Kitob = { nomi: "Atom odatlar", bet: 320 };\nconsole.log(kitob.nomi.toUpperCase());\n' },
  html: { nomi: "HTML sahifa", kod: '<style>\n  h1 { color: teal; }\n</style>\n\n<h1>Salom!</h1>\n<button>Bos</button>\n\n<script>\n  document.querySelector("button").onclick = () => console.log("bosildi");\n</script>\n' },
  react: { nomi: "React", kod: 'import { useState } from "react";\n\nexport default function App() {\n  const [son, setSon] = useState(0);\n  return <button onClick={() => setSon(son + 1)}>Bosildi: {son}</button>;\n}\n' },
};
function maydonSahifa(tur) {
  if (!MAYDON[tur]) tur = "js";
  sahifa.innerHTML = `<div class="dars-bosh"><h1>Maydon</h1><p>Istalgan kodni sinab ko'ring. Yozganingiz saqlanib qoladi.</p><nav class="qismlar" aria-label="Maydon turi">${Object.entries(MAYDON).map(([k, x]) => `<a href="#/maydon/${k}" ${k === tur ? 'aria-current="step"' : ""}>${x.nomi}</a>`).join("")}</nav></div><div id="qism"></div>`;
  mashqQur($("#qism"), { id: tur === "js" ? "maydon" : "maydon-" + tur, tur, kod: MAYDON[tur].kod, test: "" }, { maydon: true, bajarildi() {} });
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
    else if (nom === "maydon") maydonSahifa(a);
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
