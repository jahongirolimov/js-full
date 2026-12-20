"use strict";

let loginform = document.querySelector("#loginform");
let nameuser = document.querySelector("#username");
let parol = document.querySelector("#password");
let resetBtn = document.querySelector("#reset"); // id uchun # kerak
let h1 = document.querySelectorAll("h1")[1];

// console.log(loginform.id);
// console.log(nameuser.type);
// console.log(parol.placeholder);

// let value = nameuser.getAttribute("placeholder");
// console.log(value);
// nameuser.setAttribute("placeholder", "join the group");

// kamida 8 ta belgi bo'lsa yashil, bo'lmasa qizil
function tekshir(input) {
  if (input.value.length >= 8) {
    input.style.border = "2px solid limegreen";
  } else {
    input.style.border = "2px solid red";
  }
}

// submit hodisasi tugma bosilganda ham, Enter bosilganda ham ishlaydi
loginform.addEventListener("submit", (event) => {
  event.preventDefault(); // sahifa qayta yuklanib ketmasligi uchun
  tekshir(nameuser);
  tekshir(parol);
});

resetBtn.addEventListener("click", () => {
  nameuser.value = "";
  parol.value = "";
  nameuser.style.border = "";
  parol.style.border = "";
});

h1.setAttribute("class", "h1_edit");
h1.innerHTML = "<i>oga siz zorisiz</i> salom dunyo";
