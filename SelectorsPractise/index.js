// "use strict";
// let textInput = document.querySelector("#textInput");
// let primaryBtn = document.querySelector(".btn-primary");
// let card = document.querySelector(".card");
// let i = 0;
// console.log(primaryBtn);
// primaryBtn.onclick=function(){
//     console.log("f");
// }

// primaryBtn.addEventListener('click',()=>{

//     card.innerHTML=`

//     click${i++}
//     `
// })

// keypress eskirgan, o'rniga keydown ishlatiladi
// textInput.addEventListener("keypress", (ev) => {
//   console.log(ev.target.value);
//   if(ev.target.value==="hide"){
//     card.style=`display:none;`
//   }else if(ev.target.value==="show"){
//     card.style=`display:block;`
//   }

// });

// textInput.addEventListener("keydown", (ev) => {
//   console.log(ev.target.value);
//   if (ev.target.value === "hide") {
//     card.style = `display:none;`;
//   } else if (ev.target.value === "show") {
//     card.style = `display:block;`;
//   }
// });

// textInput.addEventListener("keyup", (ev) => {
//   console.log(ev.target.value);
//   if (ev.target.value === "hide") {
//     card.style = `display:none;`;
//   } else if (ev.target.value === "show") {
//     card.style = `display:block;`;
//   }

//   console.log(ev.key); // keyCode eskirgan
//   if(ev.key==="Enter"){
//     textInput.value=""
//   }

// });

// primaryBtn.addEventListener("dblclick", () => {
//   card.innerHTML = `

//     click${i++}
//     `;

//   // console.log("gg");
// });
// primaryBtn.addEventListener("mouseover", () => {
//   card.innerHTML = `

//     click${i++}
//     `;
// card.style.display="none";

//   // console.log("gg");
// });
// primaryBtn.addEventListener("mouseout", () => {
//   card.innerHTML = `

//     click${i++}
//     `;

//   // console.log("gg");
// });
// primaryBtn.addEventListener("mouseleave", () => {
//   card.innerHTML = `
    
//     click${i++}
//     `;
//   card.style.display = "block";

//   // console.log("gg");
// });
// primaryBtn.addEventListener("mousemove", () => {
//   card.innerHTML = `
    
//     click${i++}
//     `;

//   // console.log("gg");
// });

// window.addEventListener("DOMContentLoaded",(e)=>{console.log("loaded1");})
// window.addEventListener("load",(e)=>{console.log("loaded2");})
// window.addEventListener("resize",(e)=>{console.log(e.currentTarget.innerWidth);})
// window.addEventListener("scroll",(a)=>{console.log(a);
// })