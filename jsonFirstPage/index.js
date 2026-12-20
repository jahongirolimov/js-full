"use strict";

/// JSON
// let person = [
//   { nomi: "ali", yosh: 20 },
//   { nomi: "komil", yosh: 21 },
// ];

// let stringData = JSON.stringify(person);
// let parseData = JSON.parse(stringData);

// console.log(stringData); // string
// console.log(parseData); // array

/// Local Storage
// let person = [{ nomi: "qiyshiq", rangi: "qizil" }];
// localStorage.setItem("qodir", JSON.stringify(person)); // array faqat string bo'lib saqlanadi
// console.log(JSON.parse(localStorage.getItem("qodir")));
// localStorage.removeItem("qodir");

// Misol: yozilgan ism va yosh sahifa yangilansa ham saqlanib qoladi
let nomi = document.getElementById("nomi");
let yoshi = document.getElementById("yoshi");
let inputNom = document.getElementById("inputnom");
let inputYosh = document.getElementById("inputyosh");

// getItem faqat kalitni oladi. Saqlanmagan bo'lsa null keladi, ?? uni bo'sh stringga almashtiradi
inputNom.value = localStorage.getItem("nomi") ?? "";
inputYosh.value = localStorage.getItem("yosh") ?? "";

function korsat() {
  nomi.textContent = inputNom.value;
  yoshi.textContent = inputYosh.value;
}
korsat();

inputNom.addEventListener("input", () => {
  localStorage.setItem("nomi", inputNom.value);
  korsat();
});

inputYosh.addEventListener("input", () => {
  localStorage.setItem("yosh", inputYosh.value);
  korsat();
});
