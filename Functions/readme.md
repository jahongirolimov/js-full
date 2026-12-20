### Functions

1. function declaration

E'lon qilingan joyidan **oldin** ham chaqirsa bo'ladi (hoisting).

```js
function remember(a, b) {
  console.log(`${a} + ${b} = ${a + b}`);
}
remember(2, 3); // 2 + 3 = 5
remember(); // undefined + undefined = NaN - argument berilmasa shunday bo'ladi
```

2. function expression

Faqat e'lon qilingandan **keyin** chaqiriladi.

```js
const addNumber = function () {
  console.log(10 + 12);
};
addNumber();
```

3. arrow function

O'zining `this` i va `arguments` i yo'q.

```js
const arrow = () => {
  console.log(10 + 12);
};
arrow();

const kvadrat = (n) => n * n; // { } bo'lmasa, return yozilmaydi
console.log(kvadrat(5)); // 25
```

<hr>

4. IIFE: yaratilgan zahoti o'zi chaqiriladigan funksiya

```js
(function (arg) {
  console.log(arg); // 11
})(11);
```

5. pipe: bir funksiyaning natijasini keyingisiga uzatish

```js
const pipe = (...funksiyalar) => (qiymat) =>
  funksiyalar.reduce((natija, fn) => fn(natija), qiymat);

const hisobla = pipe(
  (n) => n + 10,
  (n) => n / 2,
  (n) => n * n
);
console.log(hisobla(10)); // 100
```

6. currying: ko'p argumentli funksiyani bittadan argument oladigan funksiyalarga bo'lish

```js
const qosh = (a) => (b) => (c) => a + b + c;
console.log(qosh(1)(2)(3)); // 6
```

7. generator function: `yield` da to'xtab, `next()` da davom etadi

```js
function* sanash() {
  yield 1;
  yield 2;
}
const g = sanash();
console.log(g.next()); // { value: 1, done: false }
console.log(g.next()); // { value: 2, done: false }
console.log(g.next()); // { value: undefined, done: true }
```

8. factory function: object qaytaradigan oddiy funksiya

```js
const laptop = (name, price) => ({ name, price });
console.log(laptop("macbook", 2000));
```

9. constructor function: `new` bilan chaqiriladi, nomi katta harfdan boshlanadi

```js
function Laptop(name, price) {
  this.name = name;
  this.price = price;
}
console.log(new Laptop("macbook", 2000));
```

10. pure function: bir xil argumentga doim bir xil natija beradi va tashqaridagi narsani o'zgartirmaydi

11. callback: boshqa funksiyaga argument qilib berilgan funksiya

12. higher order function (HOF): funksiyani argument qilib **oladigan** yoki funksiya **qaytaradigan** funksiya. `map`, `filter`, `forEach` ham HOF.

13. closure: ichki funksiya tashqi funksiyaning o'zgaruvchilarini eslab qoladi, tashqi funksiya ishini tugatgandan keyin ham

```js
function hisoblagich() {
  let son = 0;
  return function () {
    son++;
    return son;
  };
}
const oshir = hisoblagich();
console.log(oshir()); // 1
console.log(oshir()); // 2 - son eslab qolindi
```

<hr>

**Type conversion**: stringga boshqa tur qo'shilsa, u stringga aylanadi.

```js
console.log("salom " + undefined); // "salom undefined"
console.log("5" + 2); // "52"
console.log("5" - 2); // 3 - ayirishda esa songa aylanadi
console.log(5 + undefined); // NaN
```
