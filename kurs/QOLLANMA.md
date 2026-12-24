# Qadam: kursni davom ettirish qo'llanmasi

Brauzerda kod yozib o'rganiladigan kurs. Build qadami yo'q: GitHub Pages fayllarni o'z holicha beradi.

## Qoidalar

1. **Mashq, savol va bosqich id lari hech qachon o'zgarmaydi va qayta ishlatilmaydi.** O'quvchining natijasi shu id ga bog'langan (`m1-06-b`, `m2-03-a`).
2. Yangi modul uchun `dastur/` ga tegilmaydi: dars fayli yoziladi va `darslar/reja.json` ga qo'shiladi.
3. Har 3-4 darsdan keyin `takror`, modul oxirida `loyiha` turadi. Takrorlash oldingi modullarni ham qamraydi.
4. Yuklashdan oldin: `node kurs/vosita/tekshir.mjs`. U hamma yechimni sinaydi va `birliklar` ro'yxatini yangilaydi.
5. `html`, `css`, `dom`, `react`, `ts` mashqlari va jonli misollar: `node kurs/vosita/brauzer.mjs [modul-id]` (Playwright kerak).
6. Ustoz materiallari faqat mavzular tartibi uchun manba. Matn va kod ko'chirilmaydi.

## Yangi modul qo'shish

`reja.json` da modulning `holat` ini `"tayyor"` qiling, `mavzular` o'rniga `darslar` yozing:
`{ "id": "m2-01", "nomi": "...", "tur": "dars | takror | loyiha | qollanma", "tavsif": "...", "fayl": "js-malumot/01-array.txt" }`

## Dars fayli

Oddiy markdown va shu maxsus bloklar:

| Blok | Nima chiqadi |
|---|---|
| ` ```js ishlat ` | "Ishga tushirish" va "Qadamma-qadam" tugmalari |
| ` ```ts ishlat ` | turlari haqiqiy kompilyator bilan tekshiriladi, keyin ishga tushadi |
| ` ```html jonli ` | o'zgartirsa bo'ladigan sahifa, natijasi yonida (`<style>` va `<script>` ham ishlaydi) |
| ` ```jsx jonli ` | o'zgartirsa bo'ladigan React komponenti (`export default`) |
| ` ```terminal ` | terminal buyrug'i, nusxa olish tugmasi bilan |
| `:::sayt YouTube \| Sarlavha` ... `:::` | mashhur saytdan misol |
| `:::tanlov` + `== Windows` ... `:::` | varaqlar, tanlov eslab qolinadi |

Ataylab xato beradigan misolda "xato beradi" degan izoh bo'lsin. `"/api/..."` ga `fetch` o'quv serveriga boradi (`dastur/server.js`: mahsulotlar, foydalanuvchilar, vazifalar, kirish, profil, xato, uzilgan).

```
:::mashq m2-01-a | Mashq nomi | js
Shart (markdown)
--- kod
boshlang'ich kod
--- html      (faqat dom va react)
--- css       (faqat dom va react)
--- yechim
to'liq yechim
--- test
tekshiruvlar
--- turlar    (faqat ts va react: tur tekshiruvlari)
//: Tekshiruv nomi | maslahat
type _1 = $Rost<$Teng<typeof narx, number>>;
//: Satr berilsa xato
// @ts-expect-error
narxQoy("5");
--- maslahat  (ixtiyoriy)
:::

:::savol m2-01-s1
Savol matni
- [ ] noto'g'ri
- [x] to'g'ri (faqat bitta)
izoh: nega shunday
:::

:::reja m2-10
- m2-10-1 | Loyiha bosqichi
:::
```

Turlari: `js` (standart), `ts`, `html` (o'quvchi HTML yozadi), `css` (HTML `--- html` da tayyor turadi), `dom` (`index.html` qismi `--- html` da), `react` (`export default` komponent chiqariladi; `--- turlar` bo'lsa TSX, bo'lmasa JSX).

## Test funksiyalari

| Funksiya | Nima tekshiradi |
|---|---|
| `$teng(nom, () => qiymat, kutilgan)` | chuqur tenglik, async ham bo'ladi |
| `$rost(nom, () => shart, maslahat)` | shart true |
| `$chiqdi(nom, [qatorlar])` | o'quvchi kodi konsolga chiqargan hamma qator |
| `$logda(nom, () => f(), [qatorlar])` | shu chaqiruvda chiqqan qatorlar |
| `$manba(nom, /re/, maslahat)` | kodda bor (izohlar hisobga olinmaydi) |
| `$mansiz(nom, /re/, maslahat)` | kodda yo'q |
| `$kut(ms)` | kutish |
| `await $bos(selector yoki element)` | bosish (dom, react) |
| `await $yoz(selector yoki element, qiymat)` | maydonga yozish yoki tanlash (dom, react) |
| `await $chiz(Komponent, props)` | komponentni alohida chizib, elementini qaytaradi; `el.qayta(props)`, `el.ochir()` (react) |

Testlar o'quvchi o'zgaruvchilarini to'g'ridan-to'g'ri ko'radi.

## Reja va manbalar

Nima qilindi, nima qoldi: [REJA.md](REJA.md).


Qaysi repolar o'rganilgani va mavzular qayerdan olingani: [MANBALAR.md](MANBALAR.md).

## Tashqi kutubxonalar

`vendor/`: marked (MIT), React (MIT), acorn (MIT). `vendor/kutub/`: React ekotizimi darslari uchun react-router, zustand, zod, react-hook-form, axios, TanStack Query, Redux Toolkit va Testing Library (hammasi MIT), `vosita/kutubxona.mjs` yig'adi. Ular `react` turidagi kodda import qilinsa, o'zi yuklanadi. `vitest` ning `test`, `expect`, `vi.fn` qismlari ham bor. Router'da `MemoryRouter` yoki `createMemoryRouter` ishlating: natija oynasida haqiqiy manzil yo'q. CDN dan: monaco-editor 0.52.2 va typescript 5.9.3 (jsDelivr).
