// "use strict";
// Har bir misolni alohida ko'ring: avval shu uchta qatorni, keyin kerakli misolni kommentdan oching.
// let textInput = document.querySelector("#textInput");
// let primaryBtn = document.querySelector(".btn-primary");
// let card = document.querySelector(".card");
// let i = 0;

//==-==-==   mouse   ==-==-==//

// onclick: bitta hodisaga faqat bitta funksiya
// primaryBtn.onclick = function () {
//   console.log("f");
// };

// primaryBtn.addEventListener("click", () => {
//   i++;
//   card.textContent = `click ${i}`;
// });

// primaryBtn.addEventListener("dblclick", () => {
//   i++;
//   card.textContent = `dblclick ${i}`;
// });

// tugma ustiga kelganda card yashirinadi
// primaryBtn.addEventListener("mouseover", () => {
//   card.style.display = "none";
// });

// tugmadan chiqqanda card qaytadi
// primaryBtn.addEventListener("mouseleave", () => {
//   card.style.display = "block";
// });

// primaryBtn.addEventListener("mouseout", () => {
//   i++;
//   card.textContent = `mouseout ${i}`;
// });

// primaryBtn.addEventListener("mousemove", () => {
//   i++;
//   card.textContent = `mousemove ${i}`;
// });

//==-==-==   keyboard   ==-==-==//

// keydown tugma bosilganda ishlaydi, shu payt yangi harf hali value ga tushmagan bo'ladi
// textInput.addEventListener("keydown", (ev) => {
//   console.log(ev.key, ev.target.value);
// });

// keyup da yangi harf value ichida bo'ladi
// textInput.addEventListener("keyup", (ev) => {
//   if (ev.target.value === "hide") {
//     card.style.display = "none";
//   } else if (ev.target.value === "show") {
//     card.style.display = "block";
//   }
//   // keyCode eskirgan, o'rniga key ishlatiladi
//   if (ev.key === "Enter") {
//     textInput.value = "";
//   }
// });

// keypress eskirgan, o'rniga keydown ishlating

//==-==-==   window   ==-==-==//

// window.addEventListener("DOMContentLoaded", () => {
//   console.log("HTML o'qib bo'lindi");
// });
// window.addEventListener("load", () => {
//   console.log("rasm va stillar ham yuklandi");
// });
// window.addEventListener("resize", () => {
//   console.log(window.innerWidth);
// });
// window.addEventListener("scroll", () => {
//   console.log(window.scrollY);
// });
