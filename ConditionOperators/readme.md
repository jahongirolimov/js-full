### Condition operators

1. if else

```js
const ball = 75;

if (ball >= 90) {
  console.log("a'lo");
} else if (ball >= 70) {
  console.log("yaxshi");
} else {
  console.log("yana o'qish kerak");
}
```

2. switch case

```js
const kun = 2;

switch (kun) {
  case 1:
    console.log("dushanba");
    break; // break yozilmasa, keyingi case ham bajarilib ketadi
  case 2:
    console.log("seshanba");
    break;
  default:
    console.log("boshqa kun");
}
```

3. ternary

```js
const yosh = 20;
const natija = yosh >= 18 ? "katta" : "kichik"; // shart ? true bo'lsa : false bo'lsa
console.log(natija);
```

**Object va arraylarni solishtirish**: ular qiymati bilan emas, xotiradagi manzili bilan solishtiriladi.

```js
console.log([1, 2] === [1, 2]); // false - ikkita alohida array
const a = [1, 2];
const b = a;
console.log(a === b); // true - bitta arrayga ikkita nom
```

<hr>

### Loops

- for

```js
for (let n = 0; n < 10; n++) {
  console.log(n); // 0 dan 9 gacha
}
```

- for/in

`for/in` objectning **kalitlarini** (property nomlarini) chiqarib beradi. Arrayda esa indexlarini beradi.

```js
const frontend = {
  technologies: ["html", "css", "scss", "js"],
  api: "application programming interface",
  figma: "ui/ux tools",
  codeEditor: "vscode, sublime, webstorm",
  extensions: "prettier",
  github: "",
};

for (let key in frontend) {
  // key o'zgaruvchi bo'lgani uchun dot notation (frontend.key) emas,
  // bracket notation (frontend[key]) ishlatiladi
  console.log(`${key}: `, frontend[key]);
}

const arr = ["1", "2", "3", "4"];
for (let key in arr) {
  console.log(key, typeof key); // "0" string, "1" string ... - index string bo'lib keladi
}
```

> Array uchun `for/in` emas, `for/of` yoki `forEach` ishlating.

- for/of

`for/of` arrayning (va string, Map, Set ning) **elementlarini** chiqarib beradi. Oddiy objectda ishlamaydi: `TypeError: ... is not iterable`.

```js
const arr = ["1", "2", "3", "4"];

for (let element of arr) {
  console.log(element);
}

// xuddi shu natija oddiy for bilan
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
```

- while

Shart **avval** tekshiriladi.

```js
let n = 0;

while (n < 10) {
  n++;
  console.log(n); // 1 dan 10 gacha
}
```

- do while

Avval **bir marta bajariladi**, keyin shart tekshiriladi.

```js
let n = 100;

do {
  console.log(n); // shart noto'g'ri bo'lsa ham 100 bir marta chiqadi
  n++;
} while (n < 20);
```
