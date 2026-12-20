## Array

```js
// 1. array literal - asosiy usul
let arr = [1, "one", false, undefined, null, 10n];

// 2. Array constructor
let arr2 = new Array(1, 2, 3); // [1, 2, 3]
let arr3 = new Array(3); // diqqat: [3] emas, uzunligi 3 ga teng bo'sh array

console.log(arr.length); // 6 - arrayda nechta element borligi
```

**Arrayga doir masala**: 0 dan n gacha bo'lgan juft sonlar

```js
function arrayNumbers(n) {
  let arr = [];
  for (let i = 0; i <= n; i++) {
    if (i % 2 === 0) {
      arr.push(i);
    }
  }
  return arr;
}

const result = arrayNumbers(10); // istalgan son
console.log(result); // [0, 2, 4, 6, 8, 10]
```

#### Array methods

**Asl arrayni o'zgartiradi (mutation)**

| Method | Nima qiladi | Nima qaytaradi |
|---|---|---|
| `push(x)` | oxiriga element qo'shadi | yangi uzunlik |
| `pop()` | oxiridan bitta element o'chiradi | o'chirilgan element |
| `unshift(x)` | boshiga element qo'shadi | yangi uzunlik |
| `shift()` | boshidan bitta element o'chiradi | o'chirilgan element |
| `splice(start, nechta, ...yangi)` | `start` indexdan boshlab `nechta` elementni kesadi, o'rniga yangisini qo'yishi mumkin | kesilgan elementlar arrayi |
| `reverse()` | teskari tartibga o'giradi | o'sha arrayning o'zi |
| `sort()` | tartiblaydi | o'sha arrayning o'zi |

**Asl arrayga tegmaydi**

| Method | Nima qiladi | Nima qaytaradi |
|---|---|---|
| `slice(start, end)` | `start` dan `end` gacha nusxa oladi, **`end` ning o'zi kirmaydi** | yangi array |
| `concat(arr2)` | arraylarni birlashtiradi | yangi array |
| `flat(chuqurlik)` | ichma-ich `[]` larni ochadi, berilmasa 1 qavat | yangi array |
| `join("-")` | elementlarni stringga birlashtiradi | string |
| `includes(x)` | element bor-yo'qligini tekshiradi | boolean |

```js
const sonlar = [10, 20, 30, 40, 50];
console.log(sonlar.slice(1, 3)); // [20, 30]
console.log(sonlar.splice(1, 3)); // [20, 30, 40] - 1-indexdan 3 TA element
console.log(sonlar); // [10, 50] - asl array o'zgardi

// sort() sonlarni ham string kabi solishtiradi!
console.log([1, 10, 2].sort()); // [1, 10, 2] - noto'g'ri
console.log([1, 10, 2].sort((a, b) => a - b)); // [1, 2, 10] - to'g'ri

console.log([1, [2, [3]]].flat()); // [1, 2, [3]]
console.log([1, [2, [3]]].flat(Infinity)); // [1, 2, 3]
```

#### Aylanib chiquvchi methodlar

| Method | Nima uchun | Nima qaytaradi |
|---|---|---|
| `forEach` | har element uchun ish bajarish | `undefined` |
| `map` | har elementni o'zgartirish | o'sha uzunlikdagi yangi array |
| `filter` | shartga mos elementlarni ajratish | yangi array |
| `reduce` | hammasini bitta qiymatga yig'ish | bitta qiymat |

```js
const narxlar = [100, 250, 400];
console.log(narxlar.map((n) => n * 2)); // [200, 500, 800]
console.log(narxlar.filter((n) => n > 200)); // [250, 400]
console.log(narxlar.reduce((jami, n) => jami + n, 0)); // 750
```

#### Spread operator `...`

**Shallow copy** (yuzaki nusxa) qiladi, deep copy emas: ichki object va arraylar umumiy bo'lib qoladi.

```js
const asl = [1, { ism: "Ali" }];
const nusxa = [...asl];
nusxa[0] = 99;
nusxa[1].ism = "Vali";
console.log(asl[0]); // 1 - o'zgarmadi
console.log(asl[1].ism); // "Vali" - ichki object o'zgarib ketdi!
```

To'liq nusxa uchun: `structuredClone(asl)`.

<hr>

![array methodlari](image.png)

> Rasmdagi bitta noaniqlik: `forEach` "Edits current Array" bo'limida turibdi, lekin u arrayni o'zi o'zgartirmaydi va `undefined` qaytaradi. Array faqat callback ichida o'zingiz o'zgartirsangiz o'zgaradi.

<hr>

#### Destructuring

Array elementlarini **tartibi bo'yicha** alohida o'zgaruvchilarga olish. Nomlarni o'zimiz tanlaymiz.

```js
let arr = ["data1", "data2", "data3"];
const [data, error, number] = arr;

console.log(arr[1]); // "data2"
console.log(error); // "data2" - ikkinchi o'rinda turgani uchun
```

Bu usul Reactda ko'p ishlatiladi: `const [count, setCount] = useState(0)`.

<hr>
