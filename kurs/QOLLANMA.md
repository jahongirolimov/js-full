# Qadam: kursni davom ettirish qo'llanmasi

Brauzerda kod yozib o'rganiladigan kurs. Build qadami yo'q: GitHub Pages fayllarni o'z holicha beradi.

## Qoidalar

1. **Mashq, savol va bosqich id lari hech qachon o'zgarmaydi va qayta ishlatilmaydi.** O'quvchining natijasi shu id ga bog'langan (`m1-06-b`, `m2-03-a`).
2. Yangi modul uchun `dastur/` ga tegilmaydi: dars fayli yoziladi va `darslar/reja.json` ga qo'shiladi.
3. Har 3-4 darsdan keyin `takror`, modul oxirida `loyiha` turadi. Takrorlash oldingi modullarni ham qamraydi.
4. Yuklashdan oldin: `node kurs/vosita/tekshir.mjs`. U hamma yechimni sinaydi va `birliklar` ro'yxatini yangilaydi.
5. `ts`, `dom` va `react` mashqlarini bu skript yuritmaydi, ularni brauzerda tekshirish kerak.
6. Ustoz materiallari faqat mavzular tartibi uchun manba. Matn va kod ko'chirilmaydi.

## Yangi modul qo'shish

`reja.json` da modulning `holat` ini `"tayyor"` qiling, `mavzular` o'rniga `darslar` yozing:
`{ "id": "m2-01", "nomi": "...", "tur": "dars | takror | loyiha", "tavsif": "...", "fayl": "js-malumot/01-array.txt" }`

## Dars fayli

Oddiy markdown. ` ```js ishlat ` bloki ostida "Ishga tushirish" tugmasi chiqadi. Ataylab xato beradigan misolda "xato beradi" degan izoh bo'lsin.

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

Turlari: `js` (standart), `ts`, `dom` (`index.html` qismi `--- html` da), `react` (TSX, `export default` komponent chiqariladi).

## Test funksiyalari

| Funksiya | Nima tekshiradi |
|---|---|
| `$teng(nom, () => qiymat, kutilgan)` | chuqur tenglik, async ham bo'ladi |
| `$rost(nom, () => shart, maslahat)` | shart true |
| `$chiqdi(nom, [qatorlar])` | o'quvchi kodi konsolga chiqargan hamma qator |
| `$logda(nom, () => f(), [qatorlar])` | shu chaqiruvda chiqqan qatorlar |
| `$manba(nom, /re/, maslahat)` | kodda bor (izohlar hisobga olinmaydi) |
| `$mansiz(nom, /re/, maslahat)` | kodda yo'q |
| `$kut(ms)` | dom va react da kutish |

Testlar o'quvchi o'zgaruvchilarini to'g'ridan-to'g'ri ko'radi.

## Reja manbalari

[mukhriddin-dev](https://github.com/mukhriddin-dev) ochiq repolari: JavaScript-course, Reactjs, React-dev-roadmap-2024, FRONTEND-BOOTCAMP-N8, web-group-55, hamda shu repodagi konspekt.

Yangilangan joylari: create-react-app o'rniga Vite, node-sass o'rniga sass, createStore o'rniga Redux Toolkit, PropTypes o'rniga TypeScript, `keypress` o'rniga `keydown`.

## Tashqi kutubxonalar

`vendor/`: marked (MIT), React (MIT). CDN dan: monaco-editor 0.52.2 va typescript 5.9.3 (jsDelivr).
