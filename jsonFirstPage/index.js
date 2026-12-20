"use strict"



// let person=[

//     {
//         nomi:"ali",
//         age:20,
//     },
//     {
//         nomi:"komil",
//         age:21,
//     }
// ]

// let stringData=JSON.stringify(person)

// let parseData=JSON.parse(stringData)

// console.log(stringData);
// console.log(parseData);


/// Local Storage
// let name="Kamol";
// let age=30;
// localStorage.setItem("name",name)
// localStorage.setItem("age",JSON.stringify(age))
// let person=[{
//     nomi:"qiyshiq",
//     rangi:"qizil",
// }]
// localStorage.setItem("qodir",JSON.stringify(person))
// // localStorage.clear()
// let nomi=document.getElementById('nomi')
// let yoshi=document.getElementById('yoshi');
// let inputYosh=document.getElementById('inputyosh')
// let inputNom=document.getElementById('inputnom')
// let getNomi=localStorage.getItem("name")
// let getYoshi=localStorage.getItem("age")
// let inputyosh=inputYosh.value
// let inputnom=inputNom.value

// nomi.innerText=getNomi
// yoshi.innerText=getYoshi

// Ishlaydigan misol: yozilgan ism va yosh sahifa yangilansa ham saqlanib qoladi
{
  let nomi = document.getElementById("nomi");
  let yoshi = document.getElementById("yoshi");
  let inputYosh = document.getElementById("inputyosh");
  let inputNom = document.getElementById("inputnom");

  // saqlanmagan bo'lsa null keladi, ?? uni bo'sh stringga almashtiradi
  nomi.innerText = inputNom.value = localStorage.getItem("name") ?? "";
  yoshi.innerText = inputYosh.value = localStorage.getItem("age") ?? "";

  inputNom.addEventListener("input", () => {
    localStorage.setItem("name", inputNom.value);
    nomi.innerText = inputNom.value;
  });
  inputYosh.addEventListener("input", () => {
    localStorage.setItem("age", inputYosh.value);
    yoshi.innerText = inputYosh.value;
  });
}
