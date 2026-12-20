### Condition operators
1. if else
2. switch case
3. ternary

<hr>

### Loops
- for
```
for (let n = 0; n < 10; n++ ){
    console.log(n)
}

```

- for/in
```
1.for/in arrayning ichidagi elementlarni indexlarini chiqarib beradi

2.for/in objectning propertylarini chiqarib beradi
–––––––––––––––––––––––––––––––––––––––––––––––– 
1 - qoidaga misol
let arr=["1","2","3","4"];
for(let key in arr){
  console.log(key)
}
–––––––––––––––––––––––––––––––––––––––––––––––––

2 - qoidaga misol [] dot notation ornida qollanilgan

const frontend={
    technologies:["html", "css","scss","js" ],
    api:"application programming interface",
    figma:"ui/ux tools",
    codeEditor:"vscode,sublime,webstorm",
    extensions:"prettier",
    github:""
}


for(let key in frontend){
    console.log(`${key}: `, frontend[key])
}

```
- for/of

```

1. for/of arrayning elementlarini chiqarib beradi

––––––––––––––––––
let arr=["1","2","3","4"];
for(let key of arr){
  console.log(key)
}
––––––––––––––––––

for(let i=0;i<arr.length;i++){
console.log(arr[i])
}


```

- while
```
let n = 0;

while (n<10){

    n++;

    console.log(n);
}

```

- do while
```

let n = 0;

do{

    n++;
    console.log(n);

} while(n<20);

```

<hr>

## Qo'shimcha

### Condition operators misollari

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

### Looplar haqida

- `for/in` arrayda indexlarni **string** qilib beradi (`"0"`, `"1"`), shuning uchun arrayga `for/of` qulayroq.
- `for/of` oddiy objectda ishlamaydi: `TypeError: ... is not iterable`.
- `while` shartni avval tekshiradi. `do while` esa avval bir marta bajaradi, keyin tekshiradi.
