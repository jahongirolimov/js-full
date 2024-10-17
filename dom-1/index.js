"use strict"
// let massage=prompt("send massage")
// let h1=document.getElementById('text')
// let ul=document.getElementsByName("list")
// let li=document.getElementsByTagName("li")
// let p=document.getElementsByClassName('class')
// h1.innerHTML=massage
// console.log(h1,ul,li);


//==-==-==   query selector    ==-==-==// 
// let h1=document.querySelector("#text")
// let li=document.querySelectorAll("li")
// console.log(h1,li[0]);
// console.log(h1.innerHTML);
// console.log(h1.textContent);
// console.log(h1.outerHTML);
// ====== 
let card = document.querySelector(".card")
let str=""
for(let i=0;i<=100;i++){
    str+="salom " + i +"<br>"
}
card.innerHTML=str