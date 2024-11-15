"use strict";
let textInput = document.querySelector("#textInput");
let primaryBtn = document.querySelector(".btn-primary");
let card = document.querySelector(".card");
let i = 0;
// console.log(primaryBtn);
// primaryBtn.onclick=function(){
//     console.log("f");
// }
card.style;
// primaryBtn.addEventListener('click',()=>{

//     card.innerHTML=`

//     click${i++}
//     `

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
// });


// })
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
primaryBtn.addEventListener("mouseleave", () => {
  card.innerHTML = `
    
    click${i++}
    `;
  card.style.display = "block";

  // console.log("gg");
});
primaryBtn.addEventListener("mousemove", () => {
  card.innerHTML = `
    
    click${i++}
    `;

  // console.log("gg");
});
