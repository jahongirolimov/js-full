"use strict"


let box=document.querySelector(".box")
let div=document.createElement("div")

div.setAttribute("id","box")

console.log(div);
box.innerHTML="<div class='btn btn-primary border'> SUBMIT </div>"
for(let i=0;i<100;i++){
  div.setAttribute("id", "box");
  div.textConten="salom"
  div.classList.add("w-40px;","h-40px;","bg-black;" )
  console.log(div, i);  
}