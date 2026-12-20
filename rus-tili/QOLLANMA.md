# Rus tili kursi: davom ettirish qo'llanmasi

Build qadami yo'q, GitHub Pages fayllarni o'z holicha beradi.

- `darslar/hafta-N.txt`: har faylda 4 ta dars. Dars: 12 so'z, 6 gap, 6 mashq, dialog.
- Savollar shu ma'lumotdan o'zi yasaladi (`dastur/savol.js`). Yuklashdan oldin: `node rus-tili/vosita/tekshir.mjs`.
- So'z id si so'zning o'zi, mashq va gap id si esa dars id si va tartib raqami. Shuning uchun mashq va gaplar **tartibini almashtirmang**, yangisini oxiriga qo'shing. Tekshiruvchi hozir har darsda aynan 12/6/6 ta bo'lishini kutadi.

```
# h1-1 | Dars nomi
@nazariya
markdown
@sozlar
дом | uy | m          (m erkak, j ayol, s o'rta; ot bo'lmasa yozilmaydi; urg'u belgisi shart)
@gaplar
Это мой дом. | Bu mening uyim.
@mashq
Это ___ дом. | мой | моя; моё | izoh
@dialog
Анна: Привет! | Salom!
```

Baholash: dars va hafta testi 80% dan o'tadi. Takrorlash oralig'i: 1, 3, 7, 14, 30, 60 kun.

Mavzular tartibi uchun O. Uraevning "Русский язык за 2 месяца" kitobiga (Smart Plus, Buxoro) suyanilgan. Tushuntirish, gap va dialoglar yangidan yozilgan, kitob matni va lug'at ro'yxatlari ko'chirilmagan.

`vendor/`: marked (MIT), PT Sans va PT Serif (OFL).
