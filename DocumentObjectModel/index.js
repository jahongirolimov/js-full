"use strict";

// .parent va .child index.html da komment ichida turibdi, shuning uchun hozir bular null
let parent = document.querySelector(".parent"),
  child = document.querySelector(".child"),
  firstTitle = document.querySelector(".child h1"),
  secondTitle = document.querySelector(".child h2"),
  thirdTitle = document.querySelector(".child p");

// console.log(parent.previousElementSibling);
// console.log(firstTitle.parentElement.parentElement.nextElementSibling);
// console.log(parent.childNodes);
// console.log(parent.lastChild);
// console.log(parent.firstChild);
// console.log(parent.firstElementChild);
// console.log(parent.lastElementChild);
//  parent.style.backgroundColor="red";
//  child.style.backgroundColor="violet";
//  child.style.borderRadius="10px";
//  child.style.color="white";
// let isDark=false;
//  function DarkMode(){
//     isDark=!isDark
// if(isDark){
//     parent.style.backgroundColor = "black";
//     child.style.color = "white";
// }else{
//     parent.style.backgroundColor = "white";
//     child.style.color = "black";
// }
//  }
let box = document.querySelector(".box");
box.innerHTML = '<h1 class="text">Dom</h1>';
let h1=document.querySelector('h1')
box.style.width="400px";
box.style.height="500px";
box.style.margin="120px auto"
box.style.border="20px solid blue"
h1.style.color="red"
h1.style.textAlign="center"
// box.style.display="grid"
// box.style.placeItems="center"
box.style.justifyContent="center"
box.style.display="flex"
box.style.alignItems = "center";
// cssText yuqorida box.style bilan berilgan hamma stillarni o'chirib, o'rniga o'zinikini yozadi
box.style.cssText=`
color:red;
width:300px;
height:400px;
margin:150px auto;
background:blue;
display:grid;
padding:20px;
place-items:center;
border:none;
align-items:center;

`

// console.log(box.clientHeight);
// console.log(box.clientWidth);
// console.log(box.offsetHeight);
// console.log(box.offsetWidth);
// console.log(box.offsetTop);
// console.log(box.offsetLeft);
// offsetRight degan property yo'q, o'rniga:
// console.log(box.getBoundingClientRect().right);
