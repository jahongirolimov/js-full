"use strict";

let loginform = document.querySelector("#loginform");
let nameuser = document.querySelector("#username");
let parol = document.querySelector("#password");
let btn = document.querySelector("button");
let resetBtn=document.querySelector("#reset")
let h1=document.querySelectorAll('h1')[1]
// let body = document.querySelector("body");
// console.log(loginform.id);
// console.log(username.type);
// console.log(password.placeholder);
//  username.type="range"

// let value=username.getAttribute("placeholder")
// password.setAttribute('ate','salom')
// console.log(value);
// username.setAttribute("value","join the group")
// console.log(username.getAttribute("value"));

function toggleForm(event) {
  event.preventDefault(); // sahifa qayta yuklanib, yozilganlar o'chib ketmasligi uchun
  //   let usrname = username.getAttribute("value");
  //   let pssword = password.getAttribute("value");

  let username = nameuser.value;
  let password = parol.value;

  

  if (username.length < 8 || password.length < 8) {
    nameuser.style.cssText = `
      border:2px solid green;`;
    // body.style.cssText=`
    // display:none;
    // `
  }
  if (username.length < 8) {
    nameuser.style.cssText = `
      border:2px solid red;
      `;
  } else if (username.length >= 8) {
    nameuser.style.cssText = `border:2px solid limegreen;`;
  }
    if (password.length < 8) {
      parol.style.cssText = `
      border:2px solid red;
      `;
    } else if (password.length >= 8) {
      parol.style.cssText = `border:2px solid limegreen;`;
    }
    console.log(username);
}

function resetForm(){
    parol.value=""
    nameuser.value=""
}
h1.setAttribute("class" , "h1_edit")
// h1.textContent=""
h1.innerHTML = "<i>oga siz zorisiz</i> salom dunyo";