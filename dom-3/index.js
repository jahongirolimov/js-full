"use strict";

let loginform = document.querySelector("#loginform");
let nameuser = document.querySelector("#username");
let parol = document.querySelector("#password");
let btn = document.querySelector("button");
let resetBtn=document.querySelector("reset")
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

function toggleForm() {
  //   let usrname = username.getAttribute("value");
  //   let pssword = password.getAttribute("value");

  let username = nameuser.value;
  let password = parol.value;

  console.log(username);
  console.log(password);

  if (username.length < 8 || password.length < 8) {
    //   alert("o' yban blya")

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
  } else if (username.length > 8) {
    nameuser.style.cssText = `border:2px solid limegreen;`;
  }
    if (password.length < 8) {
      parol.style.cssText = `
      border:2px solid red;
      `;
    } else if (password.length > 8) {
      parol.style.cssText = `border:2px solid limegreen;`;
    }
}

function resetForm(){
    parol.value=""
    nameuser.value=""
}