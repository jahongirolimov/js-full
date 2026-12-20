## lesson-1

### input / output

### data types

### variables

<hr>

input / output

```

// fix bugs
"use strict"


//input

prompt("enter message");

// output

alert("message");

confirm("message");

console.log("message")

console.warn("message")

console.info("message")

// operators
 + , - , / , * , % , ++ , --

 //variables

 - var 
 - let
 - const

```
### Data types in javaScript
<hr>
1. Primitive
<hr>

1. string

`"salom"`

2. number

`42 , 3.14`

3. boolean

`true , false`

4. null

`null`

5. undefined

`undefined`

6. symbol

`Symbol("id")`

7. bigInt

`9007199254740993n`
<hr>
2. Non primitive
<hr>

8. object

- object
- array 
- functions
- etc ...
<hr>

### Variables in javascript

// variables

 - var 
 - let
 - const

<hr>

<hr>

## Qo'shimcha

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

### Turini aniqlash: typeof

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

```js
console.log(typeof { name: "Ali" }); // "object"
console.log(typeof [1, 2, 3]); // "object"
console.log(Array.isArray([1, 2, 3])); // true - arrayni shunday tekshiriladi
console.log(typeof function () {}); // "function" - lekin bu ham object
```

### var, let, const farqi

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
