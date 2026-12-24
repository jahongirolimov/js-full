// O'quvchi kodini acorn bilan o'qib, ikki ish qiladi:
//  belgila()  - "Qadamma-qadam" uchun har bir buyruq oldiga $iz(...) qo'yadi
//  qoriqla()  - iframe ichidagi sikllarga $qoriqchi() qo'yadi (cheksiz sikl sahifani qotirmasin)
import { parse } from "../vendor/acorn.js";

const oqi = (kod) => parse(kod, { ecmaVersion: "latest", locations: true, allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true });

/** Yozilish xatosining qatori. Xato bo'lmasa null. */
export function xatoQatori(kod) {
  try { oqi(kod); return null; } catch (e) { return e.loc?.line ?? null; }
}

const bolalar = (n) => {
  const r = [];
  for (const k in n) {
    if (k === "loc") continue;
    const v = n[k];
    if (Array.isArray(v)) { for (const x of v) if (x?.type) r.push(x); }
    else if (v?.type) r.push(v);
  }
  return r;
};
const FUNKSIYA = /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/;
const SIKL = /^(For|ForIn|ForOf|While|DoWhile)Statement$/;

// Bir joyga bir nechta yozuv tushsa: avval yopiladiganlar (ichkaridan tashqariga), keyin ochiladiganlar
function yozuvchi(kod) {
  const ochiq = new Map(), yopiq = new Map();
  const qosh = (m, p, t) => m.set(p, (m.get(p) || "") + t);
  return {
    och: (p, t) => qosh(ochiq, p, t),
    yop: (p, t) => qosh(yopiq, p, t),
    natija() {
      let r = "", oldin = 0;
      for (const p of [...new Set([...ochiq.keys(), ...yopiq.keys()])].sort((a, b) => a - b)) {
        r += kod.slice(oldin, p) + (yopiq.get(p) || "") + (ochiq.get(p) || "");
        oldin = p;
      }
      return r + kod.slice(oldin);
    },
  };
}

export function qoriqla(kod) {
  const y = yozuvchi(kod);
  (function yur(n) {
    if (SIKL.test(n.type)) { y.och(n.body.start, "{$qoriqchi();"); }
    bolalar(n).forEach(yur);
    if (SIKL.test(n.type)) y.yop(n.body.end, "}");
  })(oqi(kod));
  return y.natija();
}

function nomlar(p, r = []) {
  if (!p) return r;
  if (p.type === "Identifier") r.push(p.name);
  else if (p.type === "ObjectPattern") p.properties.forEach((x) => nomlar(x.value || x.argument, r));
  else if (p.type === "ArrayPattern") p.elements.forEach((x) => nomlar(x, r));
  else if (p.type === "AssignmentPattern") nomlar(p.left, r);
  else if (p.type === "RestElement") nomlar(p.argument, r);
  return r;
}
const elon = (n) => (n?.type === "VariableDeclaration" ? n.declarations.flatMap((d) => nomlar(d.id)) : []);
const blokNomlari = (tana) => tana.flatMap(elon);
function varlar(n, r = []) {
  if (n.type === "VariableDeclaration" && n.kind === "var") r.push(...elon(n));
  for (const b of bolalar(n)) if (!FUNKSIYA.test(b.type)) varlar(b, r);
  return r;
}

export function belgila(kod) {
  const daraxt = oqi(kod), y = yozuvchi(kod);
  const iz = (n, kor) => `$iz(${n ? n.loc.start.line : 0},[${[...new Set(kor)].map((x) => `["${x}",()=>${x}]`).join(",")}])`;

  function royxat(tana, kor) {
    for (const s of tana) {
      if (s.type !== "FunctionDeclaration" && s.type !== "EmptyStatement") y.och(s.start, iz(s, kor) + ";");
      yur(s, kor);
    }
  }
  // { } siz yozilgan if / sikl tanasi
  function tana(s, kor) {
    if (!s) return;
    if (s.type === "BlockStatement") return yur(s, kor);
    y.och(s.start, "{" + (s.type === "EmptyStatement" ? "" : iz(s, kor) + ";"));
    yur(s, kor);
    y.yop(s.end, "}");
  }
  function shart(t, kor) {
    if (!t) return;
    y.och(t.start, `(${iz(t, kor)},(`); yur(t, kor); y.yop(t.end, "))");
  }
  function funksiya(n, kor, nom) {
    const ichki = [...n.params.flatMap((p) => nomlar(p))];
    n.params.forEach((p) => yur(p, [...ichki, ...kor]));
    if (n.body.type !== "BlockStatement") {
      const k = [...ichki, ...kor];
      y.och(n.body.start, `(${iz(n.body, k)},$qayt(${n.body.loc.start.line},(`); yur(n.body, k); y.yop(n.body.end, ")))");
      return;
    }
    const k = [...blokNomlari(n.body.body), ...varlar(n.body), ...ichki, ...kor];
    const stek = !n.async && !n.generator;
    if (stek) y.och(n.body.start + 1, `$kir(${JSON.stringify(n.id?.name || nom || "")});try{`);
    royxat(n.body.body, k);
    if (stek) y.yop(n.body.end - 1, "}finally{$chiq();}");
  }
  function yur(n, kor, nom) {
    switch (n.type) {
      case "FunctionDeclaration": case "FunctionExpression": case "ArrowFunctionExpression":
        return funksiya(n, kor, nom);
      case "VariableDeclarator":
        yur(n.id, kor);
        return n.init && yur(n.init, kor, n.id.name);
      case "Property": case "MethodDefinition": case "PropertyDefinition":
        if (n.computed) yur(n.key, kor);
        return n.value && yur(n.value, kor, n.key.name);
      case "BlockStatement":
        return royxat(n.body, [...blokNomlari(n.body), ...kor]);
      case "IfStatement":
        yur(n.test, kor); tana(n.consequent, kor); return tana(n.alternate, kor);
      case "ForStatement": {
        const k = [...elon(n.init), ...kor];
        if (n.init) yur(n.init, k);
        shart(n.test, k);
        if (n.update) yur(n.update, k);
        return tana(n.body, k);
      }
      case "ForOfStatement": case "ForInStatement":
        yur(n.right, kor);
        return tana(n.body, [...elon(n.left), ...kor]);
      case "WhileStatement": shart(n.test, kor); return tana(n.body, kor);
      case "DoWhileStatement": tana(n.body, kor); return shart(n.test, kor);
      case "SwitchStatement": {
        const k = [...n.cases.flatMap((c) => blokNomlari(c.consequent)), ...kor];
        yur(n.discriminant, kor);
        return n.cases.forEach((c) => { if (c.test) yur(c.test, k); royxat(c.consequent, k); });
      }
      case "CatchClause":
        return yur(n.body, [...nomlar(n.param), ...kor]);
      case "ReturnStatement":
        if (!n.argument) return;
        y.och(n.argument.start, `$qayt(${n.loc.start.line},(`); yur(n.argument, kor); return y.yop(n.argument.end, "))");
      default:
        bolalar(n).forEach((b) => yur(b, kor));
    }
  }
  const k = [...blokNomlari(daraxt.body), ...varlar(daraxt)];
  royxat(daraxt.body, k);
  return y.natija() + `\n;${iz(null, k)};`;
}
