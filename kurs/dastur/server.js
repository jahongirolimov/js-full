// O'quv serveri: "/api/..." manziliga yuborilgan fetch so'rovlariga internetsiz javob beradi.
// Worker, iframe va vosita/tekshir.mjs da bir xil ishlaydi. Ma'lumot har ishga tushirishda boshidan boshlanadi.
(function (g) {
  "use strict";
  const bosh = () => ({
    mahsulotlar: [
      { id: 1, nomi: "Quloqchin", narx: 320000, tur: "texnika", bor: true },
      { id: 2, nomi: "Klaviatura", narx: 450000, tur: "texnika", bor: true },
      { id: 3, nomi: "Daftar", narx: 12000, tur: "kitob", bor: true },
      { id: 4, nomi: "Sichqoncha", narx: 180000, tur: "texnika", bor: false },
      { id: 5, nomi: "Lug'at", narx: 65000, tur: "kitob", bor: true },
      { id: 6, nomi: "Choynak", narx: 95000, tur: "uy", bor: true },
    ],
    foydalanuvchilar: [
      { id: 1, ism: "Ali", shahar: "Buxoro" },
      { id: 2, ism: "Laylo", shahar: "Toshkent" },
      { id: 3, ism: "Sardor", shahar: "Nukus" },
    ],
    vazifalar: [
      { id: 1, matn: "Non olish", bajarildi: false },
      { id: 2, matn: "Kitob o'qish", bajarildi: true },
      { id: 3, matn: "Mashq qilish", bajarildi: false },
    ],
  });
  let baza = bosh(), sessiya = { raqam: 0, yangila: null, tugaydi: 0 };
  const aslFetch = g.fetch ? g.fetch.bind(g) : null;
  const javob = (malumot, status = 200) => new Response(status === 204 ? null : JSON.stringify(malumot), { status, headers: { "Content-Type": "application/json" } });
  const xato = (status, x) => javob({ xato: x }, status);

  function hal(usul, url, tana, sarlavha) {
    const [, , nom, id] = url.pathname.split("/");
    if (nom === "xato") return xato(500, "Serverda xatolik yuz berdi");
    if (nom === "kirish") {
      if (usul !== "POST") return xato(405, "Bu manzil faqat POST qabul qiladi");
      return tana?.login === "ali" && tana?.parol === "qadam123" ? javob({ token: "token-ali-1", ism: "Ali" }) : xato(401, "Login yoki parol noto'g'ri");
    }
    if (nom === "profil") return sarlavha.get("Authorization") === "Bearer token-ali-1" ? javob({ ism: "Ali", shahar: "Buxoro" }) : xato(401, "Avval tizimga kiring");
    // Qisqa muddatli access va almashib turadigan refresh token: access 1 soniya yashaydi
    if (nom === "sessiya") {
      if (usul !== "POST") return xato(405, "Bu manzil faqat POST qabul qiladi");
      if (id === "yangila" ? !sessiya.yangila || tana?.refresh !== sessiya.yangila : tana?.login !== "ali" || tana?.parol !== "qadam123") return xato(401, id ? "Refresh token yaroqsiz" : "Login yoki parol noto'g'ri");
      const n = sessiya.raqam + 1;
      sessiya = { raqam: n, yangila: "refresh-" + n, tugaydi: Date.now() + 1000 };
      return javob({ access: "access-" + n, refresh: sessiya.yangila });
    }
    if (nom === "hisobot") return sarlavha.get("Authorization") === "Bearer access-" + sessiya.raqam && Date.now() < sessiya.tugaydi ? javob({ savdo: 1250000, buyurtma: 18 }) : xato(401, "Access token eskirgan");
    const r = baza[nom];
    if (!r) return xato(404, "Bunday manzil yo'q");
    if (!id) {
      if (usul === "POST") {
        if (!tana || typeof tana !== "object") return xato(400, "Ma'lumot yuborilmadi");
        const yangi = { ...tana, id: Math.max(0, ...r.map((x) => x.id)) + 1 };
        r.push(yangi);
        return javob(yangi, 201);
      }
      if (usul !== "GET") return xato(405, "Bu usul ishlamaydi");
      let n = r;
      const q = url.searchParams, bet = +q.get("bet"), soni = +q.get("soni") || 2;
      if (q.get("qidir")) n = n.filter((x) => (x.nomi || x.ism || x.matn).toLowerCase().includes(q.get("qidir").toLowerCase()));
      if (q.get("tur")) n = n.filter((x) => x.tur === q.get("tur"));
      if (bet) n = n.slice((bet - 1) * soni, bet * soni);
      return javob(n);
    }
    const i = r.findIndex((x) => x.id === Number(id));
    if (i < 0) return xato(404, "Topilmadi");
    if (usul === "GET") return javob(r[i]);
    if (usul === "PATCH") return javob((r[i] = { ...r[i], ...tana, id: r[i].id }));
    if (usul === "PUT") return javob((r[i] = { ...tana, id: r[i].id }));
    if (usul === "DELETE") { r.splice(i, 1); return javob(null, 204); }
    return xato(405, "Bu usul ishlamaydi");
  }

  // axios va RTK Query fetch'ga tayyor Request beradi: undan manzil, usul va tanani ajratamiz
  async function sorovdan(s, soz) {
    const u = new URL(s.url), tana = s.method === "GET" || s.method === "HEAD" ? undefined : await s.clone().text();
    return g.fetch(u.pathname + u.search, { method: s.method, headers: s.headers, body: tana || undefined, signal: s.signal, ...soz });
  }

  g.fetch = function (manzil, soz = {}) {
    if (manzil instanceof Request && new URL(manzil.url).pathname.startsWith("/api/")) return sorovdan(manzil, soz);
    const m = typeof manzil === "object" && manzil?.url ? manzil.url : String(manzil);
    if (!m.startsWith("/api/")) return aslFetch ? aslFetch(manzil, soz) : Promise.reject(new TypeError("Failed to fetch"));
    const url = new URL(m, "http://qadam.local");
    return new Promise((ok, yoq) => {
      const uzildi = () => { clearTimeout(soat); yoq(soz.signal.reason); };
      const soat = setTimeout(() => {
        soz.signal?.removeEventListener("abort", uzildi);
        if (url.pathname === "/api/uzilgan") return yoq(new TypeError("Failed to fetch"));
        let tana;
        try { tana = soz.body ? JSON.parse(soz.body) : undefined; } catch { return ok(xato(400, "JSON noto'g'ri")); }
        ok(hal((soz.method || "GET").toUpperCase(), url, tana, new Headers(soz.headers)));
      }, Number(url.searchParams.get("kut")) || 60);
      if (soz.signal?.aborted) uzildi(); else soz.signal?.addEventListener("abort", uzildi, { once: true });
    });
  };
  g.OquvServer = { tikla() { baza = bosh(); sessiya = { raqam: 0, yangila: null, tugaydi: 0 }; } };
})(globalThis);
