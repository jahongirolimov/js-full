## JSON

JSON: ma'lumotni **string** ko'rinishida saqlash va yuborish formati. Kalitlar ham, matnlar ham qo'shtirnoqda (`"`) yoziladi, oxirgi elementdan keyin vergul qo'yilmaydi. Misol: [db.json](db.json).

```js
const person = { nomi: "Ali", yosh: 20 };

// object yoki arrayni stringga aylantiradi
const matn = JSON.stringify(person);
console.log(matn); // {"nomi":"Ali","yosh":20}

// JSON stringni qaytadan object yoki arrayga aylantiradi
const obyekt = JSON.parse(matn);
console.log(obyekt.nomi); // Ali
```

> `JSON.parse` ga string beriladi, object emas. String noto'g'ri yozilgan bo'lsa, `SyntaxError` chiqadi.

## BROWSER STORAGE

| | localStorage | sessionStorage | Cookies |
|---|---|---|---|
| Hajmi | taxminan 5 MB | taxminan 5 MB | har biri taxminan 4 KB |
| Qachon o'chadi | o'zi o'chmaydi, kod yoki foydalanuvchi o'chiradi | tab yopilganda | `Expires` / `Max-Age` da; berilmasa brauzer yopilganda |
| Serverga yuboriladimi | yo'q | yo'q | ha, har bir so'rov bilan |

Hajm brauzerga qarab biroz farq qilishi mumkin.

```js
localStorage.setItem("ism", "Ali"); // saqlash
localStorage.getItem("ism"); // o'qish, yo'q bo'lsa null
localStorage.removeItem("ism"); // bittasini o'chirish
localStorage.clear(); // hammasini o'chirish
```

`sessionStorage` da ham xuddi shu methodlar ishlaydi.

Storage faqat **string** saqlaydi, shuning uchun object va array JSON orqali saqlanadi:

```js
localStorage.setItem("user", JSON.stringify({ ism: "Ali" }));
const user = JSON.parse(localStorage.getItem("user"));
console.log(user.ism); // Ali
```

> Parol va maxfiy ma'lumotlarni localStorage da saqlamang: sahifadagi istalgan script uni o'qiy oladi.
