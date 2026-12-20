## lesson-1

### input / output

### data types

### variables

<hr>

### input / output

```js
// "use strict" faylning eng birinchi qatorida va qo'shtirnoq ichida yoziladi.
// U yashirin xatolarni (masalan, e'lon qilinmagan o'zgaruvchini) ko'rsatib beradi
"use strict";

// input
const ism = prompt("Ismingizni kiriting"); // string qaytaradi, "Cancel" bosilsa null
const rozimi = confirm("Davom etamizmi?"); // true yoki false qaytaradi

// output
alert("message"); // faqat xabar ko'rsatadi, undefined qaytaradi
console.log("message");
console.warn("message");
console.info("message");
console.error("message");
```

> `prompt` doim **string** qaytaradi. Son kerak bo'lsa: `Number(prompt("Yoshingiz?"))`.
> `prompt`, `alert`, `confirm` faqat brauzerda bor, Node.js da yo'q.

### Operators

| Turi | Operatorlar |
|---|---|
| Arifmetik | `+` `-` `*` `/` `%` (qoldiq) `**` (daraja) |
| Bittaga oshirish / kamaytirish | `++` `--` |
| Qiymat berish | `=` `+=` `-=` `*=` `/=` |
| Solishtirish | `===` `!==` `>` `<` `>=` `<=` |
| Mantiqiy | `&&` `\|\|` `!` `??` |

```js
console.log(5 == "5"); // true  - turini o'zgartirib solishtiradi
console.log(5 === "5"); // false - turini ham solishtiradi, shuni ishlating
```

### Data types in JavaScript

<hr>

**1. Primitive (7 ta)**: qiymatning o'zi nusxalanadi

```js
const matn = "salom"; // 1. string
const son = 42; // 2. number (butun ham, kasr ham: 3.14)
const rostmi = true; // 3. boolean
const bosh = null; // 4. null - "ataylab bo'sh"
let berilmagan; // 5. undefined - qiymat hali berilmagan
const belgi = Symbol("id"); // 6. symbol - takrorlanmas qiymat
const katta = 9007199254740993n; // 7. bigint - juda katta butun sonlar, oxirida n

console.log(typeof matn); // "string"
console.log(typeof berilmagan); // "undefined"
console.log(typeof katta); // "bigint"
console.log(typeof bosh); // "object" - JavaScriptning eski xatosi, null aslida primitive
```

**2. Non-primitive (reference)**: xotiradagi manzili (havolasi) nusxalanadi

Bu bitta tur: **object**. Array va function ham object hisoblanadi.

```js
console.log(typeof { name: "Ali" }); // "object"
console.log(typeof [1, 2, 3]); // "object"
console.log(Array.isArray([1, 2, 3])); // true - arrayni shunday tekshiriladi
console.log(typeof function () {}); // "function" - lekin bu ham object
```

### Variables in JavaScript

| | Scope | Qayta qiymat berish | Qayta e'lon qilish |
|---|---|---|---|
| `var` | function | mumkin | mumkin |
| `let` | block `{ }` | mumkin | mumkin emas |
| `const` | block `{ }` | mumkin emas | mumkin emas |

```js
const user = { name: "Ali" };
user.name = "Vali"; // mumkin: object ichini o'zgartirsa bo'ladi
// user = {};       // TypeError: o'zgaruvchining o'ziga yangi qiymat berib bo'lmaydi
```

> Qoida: avval `const` yozing, qiymati o'zgarishi kerak bo'lsa `let`. `var` ni yangi kodda ishlatmang.

<hr>
