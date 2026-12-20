## Object
```
- object literal syntax

const person={

    name: "Jahongir",

    age: "21",

    hobbie:["playing" , "reading" , "swimming"]

}
///////////////////////////////

console.log(person["hobbie"][1])

///////////////////////////////

console.log(person.hobbie[1])

––––––––––––––––––––––––––––––––––––

- Object constructor

const person = new Object({

name: "Jahongir",

age: "21",

hobbie:["playing" , "reading" , "swimming"],

});

```

```

const laptop={
    name:"macbook",
    brand:"apple",
    price:"2000$",
    color:"silver",
    cpu:"16",
    screenSize:["1980x1080","2400x1280"],
    language:["uzbek","english","russian"],
    batterycycle:110,
    year:2021,
    getFullname: function(){
        console.log("apple, macbook")
    },

};
laptop.getFullname();

––––––––––––––––––––––––––––––––––––––––

––––––––    ––––––––    ––––––––––

- object da function

––––––––    ––––––––    ––––––––––


const calc = {
  addNumber: function (a, b) {
    return a + b;
  },
  cutnumber: function (a, b) {
    return a - b;
  },
  kop: function (a, b) {
    return a * b;
  },
  bol: function (a, b) {
    return a / b;
  },
};
let result = calc.addNumber(2, 4);
let result2 = calc.cutnumber(16, 4);
let result3 = calc.kop(7, 5);
let result4 = calc.bol(8, 4);
console.log(
   `birinchi: ${result}`,
   `ikkinchi: ${result2}`,
   `uchinchi: ${result3}`,
   `tortinchi: ${result4}`
);


```
  
## this
```
1. function declarationda - this - "use strict" ishlatilganda undefined qiymat qaytaradi
2. function expression - this -  "use strict" bolganda undefined qiymat qaytaradi 
3.  arrow function  da esa - ozining this i yoq, yozilgan joyidagi tashqi this ni oladi (global scopeda yozilgan bolsa window) 

- global scopda this windowni qaytaradi

```

```
Object.keys({}) metodi objectni array shaklida qaytaradi

Object.values({}) metodi objectni value larini array shaklida qaytaradi

Object.entries({}) metodi elementlarni array shaklida qaytaradi va ['key','value']

Object.fromEntries([]) metodi entries ning teskarisi: ['key','value'] arraylaridan object yasaydi

bu method code quyidagicha ishlaydi
–––––––––––––––––––––––––––
const frontend={
    technologies:["html", "css","scss","js" ],
    api:"application programming interface",
    figma:"ui/ux tools",
    codeEditor:"vscode,sublime,webstorm",
    extensions:"prettier",
    github:""
};

console.log(Object.keys(frontend));

////////////////////////

let keys=[];

for(let key in frontend){
  keys.push(key);
}
console.log(keys)

////////////////////////
```

```
reference /// shallow copy
 
 // reference (bu nusxa emas, bitta arrayga ikkita nom)

 let arr=[1,2,3,4];
 let b=arr;
 arr.push(5);

 console.log(arr);
 console.log(b);

  // shallow copy (faqat birinchi qavat nusxalanadi)

let arr=[1,2,3,4]
let b=[]

for(let i=0;i<arr.length;i++){
  b.push(arr[i])
}

```

<hr>


![alt text](image.png)

<hr>

## Qo'shimcha

### Class instance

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

### this: hamma holatlar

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

### Shallow copy va deep copy farqi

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

**Deep copy**: hamma qavat nusxalanadi

```js
let arr = [1, 2, [3, 4]];
let b = structuredClone(arr);
b[2].push(5);
console.log(arr[2]); // [3, 4] - asl array o'zgarmadi
```

> `JSON.parse(JSON.stringify(obj))` ham deep copy qiladi, lekin function va `undefined` ni yo'qotadi, `Date` ni stringga aylantiradi. `structuredClone` esa ichida function bo'lsa xato beradi.
