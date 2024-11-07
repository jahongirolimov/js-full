"use strict"

let primaryBtn=document.querySelector(".btn-primary")
let card=document.querySelector('.card')
let i=0
// console.log(primaryBtn);
// primaryBtn.onclick=function(){
//     console.log("f");
// }
card.style
// primaryBtn.addEventListener('click',()=>{
    
//     card.innerHTML=`
    
//     click${i++}
//     `
    
    
    
    
    
    
    
    
//     // console.log("gg");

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
    card.style.display="block";

  // console.log("gg");
});
primaryBtn.addEventListener("mousemove", () => {
  card.innerHTML = `
    
    click${i++}
    `;

  // console.log("gg");
});