## Object

**1. Object literal**: asosiy usul

```js
const person = {
  name: "Jahongir",
  age: 21,
  hobbies: ["playing", "reading", "swimming"],
};

console.log(person["hobbies"][1]); // "reading" - bracket notation
console.log(person.hobbies[1]); // "reading" - dot notation
```

**2. Object constructor**: natijasi bir xil, amalda kam ishlatiladi

```js
const person = new Object({
  name: "Jahongir",
  age: 21,
  hobbies: ["playing", "reading", "swimming"],
});
console.log(person.name);
```

**3. Class instance**: class asosida yaratilgan object

```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}
const jahongir = new Person("Jahongir", 21);
console.log(jahongir.name);
```

### Object ichida function (method)

```js
const laptop = {
  name: "macbook",
  brand: "apple",
  price: "2000$",
  color: "silver",
  cpu: "16",
  screenSize: ["1980x1080", "2400x1280"],
  language: ["uzbek", "english", "russian"],
  batteryCycle: 110,
  year: 2021,
  getFullName: function () {
    console.log(`${this.brand}, ${this.name}`); // this - laptopning o'zi
  },
};
laptop.getFullName(); // apple, macbook
```

```js
const calc = {
  addNumber: function (a, b) {
    return a + b;
  },
  cutNumber: function (a, b) {
    return a - b;
  },
  kop: function (a, b) {
    return a * b;
  },
  // qisqa yozilishi
  bol(a, b) {
    return a / b;
  },
};
console.log(calc.addNumber(2, 4)); // 6
console.log(calc.cutNumber(16, 4)); // 12
console.log(calc.kop(7, 5)); // 35
console.log(calc.bol(8, 4)); // 2
```

## this

`this` oddiy funksiyada **qanday chaqirilganiga** qarab aniqlanadi.

| Qayerda | `this` nimaga teng |
|---|---|
| object methodi: `user.salom()` | nuqtadan oldingi object (`user`) |
| oddiy chaqiruv: `salom()`, `"use strict"` bilan | `undefined` |
| oddiy chaqiruv: `salom()`, `"use strict"` siz | `window` |
| arrow function | o'ziniki yo'q, **yozilgan joyidagi** tashqi `this` ni oladi |
| `new Person()` | yangi yaratilgan object |
| `addEventListener` ichidagi oddiy funksiya | hodisa ulangan element |
| global scope, oddiy script | `window` |
| global scope, `type="module"` | `undefined` |

Function declaration va function expression bu borada bir xil ishlaydi.

```js
const user = {
  ism: "Ali",
  oddiy() {
    return this.ism;
  },
  ichkiArrow() {
    const f = () => this.ism; // tashqi methodning this ini oladi
    return f();
  },
};
console.log(user.oddiy()); // "Ali"
console.log(user.ichkiArrow()); // "Ali"
```

## Object methodlari

| Method | Nima qaytaradi |
|---|---|
| `Object.keys(obj)` | kalitlar arrayi |
| `Object.values(obj)` | qiymatlar arrayi |
| `Object.entries(obj)` | `[kalit, qiymat]` juftliklari arrayi |
| `Object.fromEntries(arr)` | teskarisi: `[kalit, qiymat]` juftliklaridan object |

```js
const frontend = {
  technologies: ["html", "css", "scss", "js"],
  api: "application programming interface",
  figma: "ui/ux tools",
};

console.log(Object.keys(frontend)); // ["technologies", "api", "figma"]

// Object.keys taxminan shunday ishlaydi
let keys = [];
for (let key in frontend) {
  keys.push(key);
}
console.log(keys);

const juftliklar = Object.entries({ a: 1, b: 2 });
console.log(juftliklar); // [["a", 1], ["b", 2]]
console.log(Object.fromEntries(juftliklar)); // { a: 1, b: 2 }
```

## Reference, shallow copy, deep copy

**1. Reference**: bu nusxa emas, bitta arrayga ikkita nom

```js
let arr = [1, 2, 3, 4];
let b = arr;
arr.push(5);

console.log(arr); // [1, 2, 3, 4, 5]
console.log(b); // [1, 2, 3, 4, 5] - b ham o'zgardi
```

**2. Shallow copy**: faqat birinchi qavat nusxalanadi

```js
let arr = [1, 2, [3, 4]];
let b = [];
for (let i = 0; i < arr.length; i++) {
  b.push(arr[i]);
}
// qisqasi: let b = [...arr]  yoki  arr.slice()

b[0] = 100;
b[2].push(5);
console.log(arr[0]); // 1 - ta'sir qilmadi
console.log(arr[2]); // [3, 4, 5] - ichki array umumiy, o'zgarib ketdi
```

**3. Deep copy**: hamma qavat nusxalanadi

```js
let arr = [1, 2, [3, 4]];
let b = structuredClone(arr);
b[2].push(5);
console.log(arr[2]); // [3, 4] - asl array o'zgarmadi
```

> `JSON.parse(JSON.stringify(obj))` ham deep copy qiladi, lekin function va `undefined` ni yo'qotadi, `Date` ni stringga aylantiradi. `structuredClone` esa ichida function bo'lsa xato beradi.

<hr>

Xotirada joylashuvi (soddalashtirilgan): primitive qiymatlar stackda, objectlar heapda, o'zgaruvchida esa objectning manzili turadi.

![call stack va heap](image.png)
