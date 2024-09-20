## lesson-1

### input / output

### data types

### variables

<hr>

input / output

```

// fix bugs
use strict


//input

prompt("enter massage");

// output

alert("massage");

confirm("massage");

console.log("massage")

console.warn("massage")

console.info("massage")

// operators
 + , - , / , * , % , ++ , --

 //veriables

 - var 
 - let
 - const

```
### Data types in javaScript
<hr>
1. Primative
<hr>

1. string

``
``

2. number

``
``

3. boolean

``
``

4. null

``
``

5. underfined

``
``

6. symbol

``
``

7. bigInt

``
``
<hr>
2. Non primative
<hr>

8. object

- object
- array 
- functions
- etc ...
<hr>

### Veriables in javascript

// veriables

 - var 
 - let
 - const

<hr>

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

2.for/of objectninng propertylarini chiqarib beradi
–––––––––––––––––––––––––––––––––––––––––––––––– 
1 - qoidaga misol
arr=["1","2","3","4"];
for(let key in arr){
  console.log(key)
}
–––––––––––––––––––––––––––––––––––––––––––––––––

2 - qoidaga misol [] dotnation ornida qollanilgan

const frontend={
    technalogies:["html", "css"," scss","js" ],
    api:"aplication programming interface",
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
arr=["1","2","3","4"];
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

### Functions
- named functions

1. function decloration

```
function remember( a , b ){
 console.log(` ${a} + ${b} = ${a+b} `)
};
remember ()
```

2. function expression
```
const addNumber=function(){
    console.log(10+12);
};
addNumber();
```


3. arrow function
```
const arrow=()=>{
    console.log(10+12);

};
arrow();
```

<hr>

4. IIFE
```
(function (arg){
console.log(a)
})(11)
```
5. PIPE
6. currying
7. generator function
8.  factory function
9. constructor function


<b>


```

stringga undefinded qo'shilsa type convertion boladi

```
<hr>

## Array
```
1.let arr=[1,"one",false ,undefinded,null ,BigInt];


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

const result=arrayNumbers(istalgan son);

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

``slice - elementdan elementgacha nusxalab beradi
``
<hr>

``splice - elementdan elementgacha kesib oladi asl holatiga tasir qiladi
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

``sort - alfabit bo'yicha joylashtiradi
``
<hr>

``concat - arrayga arrayni boglab beradi
``

<b>spread operator ->  `` ... `` deep cloun qiladi</b>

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
Bu holatda array elementlarini qayta nomlab olindi va bu odatda reactda va shu kabi turli fremworklarda ishlatilinadi 
–––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––

```


<hr>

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

- class instance

const person = new Object({

name: "Jahongir",

age: "21",

hobbie:["playing" , "reading" , "swimming"],

});

```

```

const=laptop={
    name:"macbook",
    brand:"apple",
    price:"2000$",
    color:"silver",
    cpu:"16",
    screenSize:[1980x1080,2400x1280],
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
1. function declorationda - this - "use strict" ishlatilganda undefinded qiymat qaytaradi
2. function expression - this -  "use strict" bolganda undefinded qiymat qaytaradi 
3.  arrow function  da esa - this - global windowni qaytaradi 

- global scopda this windowni qaytaradi

```

```
Object.keys({}) metodi objectni array shaklida qaytaradi

Object.values({}) metodi objectni value larini array shaklida qaytaradi

Object.enteries({}) metodi elementlarni array shaklida qaytaradi va ['key','value']

Object.fromEntries({}) metodi enteries

bu method code quyidagicha ishlaydi
–––––––––––––––––––––––––––
const frontend={
    technalogies:["html", "css"," scss","js" ],
    api:"aplication programming interface",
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
deep copy /// shallow copy
 
 // shallow copy

 let arr=[1,2,3,4];
 let b=arr;
 arr.push(5);

 console.log(arr);
 console,log(b);

  // deep copy

let arr=[1,2,3,4]
let b=[]

for(i=0;i<arr.length;i++){
  b.push(arr[i])
}

```

<hr>






