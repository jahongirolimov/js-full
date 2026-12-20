## Array
```
1.let arr=[1,"one",false ,undefined ,null ,10n];


2.let arr= new Array ();

.length arrayda nechta element borligini aniqlashda yordam beradi 

––––––––––––––––––––––––––––––––––––––––––––––––––––
Arrayga doir masala
––––––––––––––––––––––––––––––––––––––––––––––––––––

function arrayNumbers(n){

    let arr=[];

  for(let i=0;i<=n; i++ ){

     if(i%2==0){

         arr.push(i)

       }
  }
  return arr
};

const result=arrayNumbers(10) // istalgan son;

console.log(result)
––––––––––––––––––––––––––––––––––––––––––––––––––––

```
#### Array methods
``push -  arrayning oxiridan element qo'shadi
``
<hr>

``pop - arrayning oxiridan element o'chirib tashlaydi hech qanday qiymat qabul qilmaydi
``
<hr>

``unshift - arrayning boshidan element qo'shadi
``
<hr>

``shift - arrayning boshidan element o'chirib tashlaydi
``
<hr>

``slice(start, end) - elementdan elementgacha nusxalab beradi, end ning o'zi kirmaydi
``
<hr>

``splice(start, nechta) - start indexdan boshlab nechta element kerak bo'lsa shuncha kesib oladi, asl holatiga tasir qiladi
``
<hr>

``includes - array ichidagi elementlarni kiritilgan argument bo'yicha izlaydi va boolean qiymat qaytaradi
``
<hr>

``join - arrayni stringga ogirib beradi
``
<hr>

``reverse - arrayni teskarisiga ogirib beradi
``
<hr>

``sort - alfabit bo'yicha joylashtiradi, sonlar uchun: sort((a, b) => a - b)
``
<hr>

``concat - arrayga arrayni boglab beradi
``

<b>spread operator ->  `` ... `` shallow copy qiladi (ichki object va arraylar umumiy qoladi)</b>

<hr>

``flat - breaket ( yani  [] )ni olib tashlashda ishlatiladi
``
<hr>

![alt text](image.png)

<hr>

#### Destructuring

```
let arr=["data1", "data2", "data3"]

console.log(arr[1])

const [data, error, number]=arr

console.log(error)
–––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
Bu holatda array elementlari tartibi bo'yicha nomlab olindi va bu odatda reactda va shu kabi turli fremworklarda ishlatilinadi 
–––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––

```


<hr>

<hr>

## Qo'shimcha

### Qaysi method asl arrayni o'zgartiradi?

- O'zgartiradi: `push`, `pop`, `unshift`, `shift`, `splice`, `reverse`, `sort`
- O'zgartirmaydi: `slice`, `concat`, `flat`, `join`, `includes`, `map`, `filter`, `reduce`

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

#### Spread va shallow copy

```js
const asl = [1, { ism: "Ali" }];
const nusxa = [...asl];
nusxa[0] = 99;
nusxa[1].ism = "Vali";
console.log(asl[0]); // 1 - o'zgarmadi
console.log(asl[1].ism); // "Vali" - ichki object o'zgarib ketdi!
```

To'liq nusxa uchun: `structuredClone(asl)`.

> Rasmdagi bitta noaniqlik: `forEach` "Edits current Array" bo'limida turibdi, lekin u arrayni o'zi o'zgartirmaydi va `undefined` qaytaradi. Array faqat callback ichida o'zingiz o'zgartirsangiz o'zgaradi.

> `new Array(3)` `[3]` emas, uzunligi 3 ga teng bo'sh array yaratadi.
