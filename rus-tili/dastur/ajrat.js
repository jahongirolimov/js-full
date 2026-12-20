// hafta-N.txt fayllarini darslarga ajratadi. Format: ../QOLLANMA.md
export const tekis = (s) => s.normalize("NFD").replace(/\u0301/g, "").normalize("NFC"); // urg'u belgisini oladi
const JINS = { m: "erkak", j: "ayol", s: "o'rta" };

export function ajrat(matn) {
  const darslar = [];
  let d, b;
  for (const q of matn.replace(/\r/g, "").split("\n")) {
    if (q.startsWith("# ")) {
      const [id, nomi] = q.slice(2).split(" | ");
      darslar.push((d = { id, nomi, hafta: Number(id[1]), nazariya: [], sozlar: [], gaplar: [], mashqlar: [], dialog: [] }));
      b = null;
    } else if (q.startsWith("@")) b = q.slice(1).trim();
    else if (b === "nazariya") d.nazariya.push(q);
    else if (q.trim()) {
      const p = q.split(" | ").map((x) => x.trim());
      if (b === "sozlar") d.sozlar.push({ id: "s:" + tekis(p[0]), tur: "soz", dars: d.id, ru: p[0], uz: p[1], jins: JINS[p[2]] });
      else if (b === "gaplar") d.gaplar.push({ id: `${d.id}:g${d.gaplar.length}`, tur: "gap", dars: d.id, ru: p[0], uz: p[1] });
      else if (b === "mashq") d.mashqlar.push({ id: `${d.id}:m${d.mashqlar.length}`, tur: "mashq", dars: d.id, gap: p[0], javob: p[1], xato: p[2].split(";").map((x) => x.trim()), izoh: p[3] });
      else if (b === "dialog") { const i = p[0].indexOf(":"); d.dialog.push({ kim: p[0].slice(0, i), ru: p[0].slice(i + 1).trim(), uz: p[1] }); }
      else throw new Error("Noma'lum qator: " + q);
    }
  }
  for (const x of darslar) x.nazariya = x.nazariya.join("\n").trim();
  return darslar;
}
