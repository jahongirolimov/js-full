// Dars faylini (.txt) qismlarga ajratadi. Brauzerda ham, Node'da ham ishlaydi. Format: kurs/QOLLANMA.md
export function ajrat(matn) {
  const q = matn.replace(/\r/g, "").split("\n");
  const dars = { nazariya: "", mashqlar: [], savollar: [], bosqichlar: [] };
  const naz = [];
  let i = 0, fence = false;
  while (i < q.length) {
    if (/^```/.test(q[i])) fence = !fence;
    const bosh = !fence && /^:::(mashq|savol|reja)\s+(.+)$/.exec(q[i]);
    if (!bosh) { naz.push(q[i++]); continue; }
    const ich = [];
    for (i++; i < q.length && q[i] !== ":::"; i++) ich.push(q[i]);
    if (i >= q.length) throw new Error("Blok yopilmagan: " + bosh[2]);
    i++;
    if (bosh[1] === "mashq") dars.mashqlar.push(mashq(bosh[2], ich));
    else if (bosh[1] === "savol") dars.savollar.push(savol(bosh[2].trim(), ich));
    else dars.bosqichlar = ich.filter((x) => x.startsWith("- ")).map((x) => { const r = /^- (\S+) \| (.+)$/.exec(x); return { id: r[1], matn: r[2] }; });
  }
  dars.nazariya = naz.join("\n").trim();
  return dars;
}

function mashq(bosh, qatorlar) {
  const [id, nomi, tur = "js"] = bosh.split("|").map((x) => x.trim());
  const b = { shart: [] };
  let nom = "shart";
  for (const x of qatorlar) {
    const r = /^--- (kod|yechim|test|turlar|maslahat|html|css)$/.exec(x);
    if (r) b[(nom = r[1])] = [];
    else b[nom].push(x);
  }
  const ol = (k) => (b[k] || []).join("\n").trim();
  return { id, nomi, tur, shart: ol("shart"), kod: ol("kod") || "// kodingizni shu yerga yozing\n", yechim: ol("yechim"), test: ol("test"), turlar: ol("turlar"), maslahat: ol("maslahat"), html: ol("html"), css: ol("css") };
}

function savol(id, qatorlar) {
  const matn = [], javoblar = [];
  let izoh = "";
  for (const x of qatorlar) {
    const r = /^- \[( |x)\] (.+)$/.exec(x);
    if (r) javoblar.push({ matn: r[2], togri: r[1] === "x" });
    else if (x.startsWith("izoh: ")) izoh = x.slice(6);
    else matn.push(x);
  }
  return { id, matn: matn.join("\n").trim(), javoblar, izoh };
}
