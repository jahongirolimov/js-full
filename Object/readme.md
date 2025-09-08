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


![alt text](image.png)



