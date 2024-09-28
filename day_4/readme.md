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
