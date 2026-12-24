// "Qadamma-qadam" oynasi: kod qaysi qatorda turgani, o'zgaruvchilar va konsol har qadamda ko'rinadi.
import { qadamla } from "./ishga.js";

const xav = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export async function qadamOyna(joy, kod, boya) {
  joy.hidden = false;
  joy.innerHTML = '<p class="qq-kut">Kod qadamlarga ajratilmoqda…</p>';
  const r = await qadamla(kod);
  const { qadamlar: q, loglar } = r;
  if (!q.length) {
    joy.innerHTML = `<div class="qq"><p class="qq-izoh">${r.xato ? `<b>${xav(r.xato.nom)}: ${xav(r.xato.xabar)}</b>${r.xato.qator ? ` (${r.xato.qator}-qator)` : ""}<br>${xav(r.xato.izoh)}` : "Bu kodda bajariladigan qator yo'q."}</p></div>`;
    return;
  }
  // Xato bo'lsa, oxirgi qadam xato chiqqan qatorda qoladi
  if (r.xato) q.push({ ...q.at(-1), xato: r.xato, qaytdi: null });
  joy.innerHTML = `<section class="qq" aria-label="Kodni qadamma-qadam ko'rish">
    <div class="qq-boshqar">
      <button class="kichik ikkinchi" data-q="bosh" aria-label="Boshiga qaytish">⏮</button>
      <button class="kichik ikkinchi" data-q="oldin">Oldingi</button>
      <button class="kichik" data-q="keyin">Keyingi qadam</button>
      <button class="kichik ikkinchi" data-q="avto">O'zi yursin</button>
      <input type="range" min="0" max="${q.length - 1}" value="0" aria-label="Qadam" />
      <span class="qq-son"></span>
      <button class="kichik ikkinchi" data-q="yop">Yopish</button>
    </div>
    <p class="qq-izoh" aria-live="polite"></p>
    <div class="qq-ikki">
      <div class="qq-kod" tabindex="0"><div class="qq-chiziq"></div><pre class="qq-raqam" aria-hidden="true">${kod.split("\n").map((_, i) => i + 1).join("\n")}</pre><pre><code>${boya(kod)}</code></pre></div>
      <div class="qq-holat"><h4>O'zgaruvchilar</h4><div class="qq-ozg"></div><h4>Konsol</h4><div class="qq-konsol"></div></div>
    </div></section>`;
  const $ = (s) => joy.querySelector(s);
  const sur = $("input"), chiziq = $(".qq-chiziq"), kodJoy = $(".qq-kod");
  let n = 0, soat = null;

  function chiz() {
    const s = q[n], old = q[n - 1];
    sur.value = n;
    $(".qq-son").textContent = `${n + 1} / ${q.length}`;
    chiziq.hidden = !s.qator;
    chiziq.className = "qq-chiziq" + (s.xato ? " xato" : "");
    chiziq.style.setProperty("--q", s.qator - 1);
    const lh = parseFloat(getComputedStyle(chiziq).height) || 24, y = (s.qator - 1) * lh;
    if (s.qator && (y < kodJoy.scrollTop || y > kodJoy.scrollTop + kodJoy.clientHeight - 2 * lh)) kodJoy.scrollTop = y - kodJoy.clientHeight / 2;

    const eski = new Map((old?.ozg || []).map((x) => [x.n, x]));
    const takror = s.ozg.filter((x) => x.id).map((x) => x.id).filter((id, i, a) => a.indexOf(id) !== i);
    const ozgardi = [];
    $(".qq-ozg").innerHTML = s.ozg.length ? `<table><tbody>${s.ozg.map((x) => {
      const e = eski.get(x.n), yangi = old && (!e || e.v !== x.v || e.id !== x.id);
      if (yangi && x.v !== "funksiya") ozgardi.push(e && e.v !== x.v ? `<b>${xav(x.n)}</b>: ${xav(e.v)} → ${xav(x.v)}` : `<b>${xav(x.n)}</b> = ${xav(x.v)}`);
      return `<tr class="${yangi ? "yangi" : ""}"><th>${xav(x.n)}</th><td>${xav(x.v)}${takror.includes(x.id) ? ` <span class="havola" title="Bir xil raqam: nomlar xotiradagi bitta narsaga qaraydi">bitta narsa №${x.id}</span>` : ""}</td></tr>`;
    }).join("")}</tbody></table>` : '<p class="xira">Hali o\'zgaruvchi yo\'q</p>';

    const chiqqan = loglar.filter((l) => l.q <= n || (s.xato && n === q.length - 1));
    $(".qq-konsol").innerHTML = chiqqan.map((l) => `<pre class="${old && l.q === n ? "yangi" : ""}">${xav(l.matn)}</pre>`).join("") || '<p class="xira">Hali bo\'sh</p>';
    $(".qq-konsol").scrollTop = 1e6;

    const gap = [];
    if (s.qaytdi) gap.push(`${s.qaytdi.qator}-qator <b>${xav(s.qaytdi.v)}</b> qaytardi.`);
    if (ozgardi.length) gap.push(`O'zgardi: ${ozgardi.join(", ")}.`);
    if (old && loglar.some((l) => l.q === n)) gap.push("Konsolga yozildi.");
    if (s.xato) gap.push(`<b>${xav(s.xato.nom)}: ${xav(s.xato.xabar)}</b> ${xav(s.xato.izoh)}`);
    else if (!s.qator) gap.push("Kod tugadi.");
    else gap.push(`Endi ${s.qator}-qator bajariladi${s.stek.length ? ` (${s.stek.at(-1) ? `<b>${xav(s.stek.at(-1))}</b> funksiyasi` : "nomsiz funksiya"} ichida${s.stek.length > 1 ? `, chaqiruvlar: ${s.stek.map((x) => xav(x || "nomsiz")).join(" › ")}` : ""})` : ""}.`);
    if (r.toldi && n === q.length - 1) gap.push("Kod uzun, shuning uchun faqat birinchi 400 qadam ko'rsatildi.");
    $(".qq-izoh").innerHTML = gap.join(" ");
    $('[data-q="oldin"]').disabled = n === 0;
    $('[data-q="keyin"]').disabled = n === q.length - 1;
  }
  const bor = (k) => { n = Math.max(0, Math.min(q.length - 1, k)); chiz(); };
  const toxta = () => { clearInterval(soat); soat = null; const b = $('[data-q="avto"]'); if (b) b.textContent = "O'zi yursin"; };
  sur.oninput = () => { toxta(); bor(+sur.value); };
  $(".qq").onclick = (e) => {
    const a = e.target.closest("[data-q]")?.dataset.q;
    if (!a) return;
    if (a === "avto") {
      if (soat) return toxta();
      if (n === q.length - 1) bor(0);
      e.target.textContent = "To'xtatish";
      soat = setInterval(() => { if (!joy.isConnected || n >= q.length - 1) return toxta(); bor(n + 1); }, 1100);
      return;
    }
    toxta();
    if (a === "bosh") bor(0);
    if (a === "oldin") bor(n - 1);
    if (a === "keyin") bor(n + 1);
    if (a === "yop") { joy.hidden = true; joy.innerHTML = ""; }
  };
  chiz();
}
