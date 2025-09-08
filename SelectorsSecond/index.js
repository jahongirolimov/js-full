"use strict";

let box = document.querySelector(".box-wrapper");
let body=document.querySelector("body")
let darkBtn=document.querySelector(".dark-btn")
let mouse=document.querySelector(".mouse")
// let div=document.createElement("div")

// div.setAttribute("id","box")

// console.log(div);
// box.innerHTML="<div class='btn btn-primary border'> SUBMIT </div>"
// for(let i=0;i<100;i++){
//   div.setAttribute("id", "box");
//   div.textConten="salom"
//   div.classList.add("w-40px;","h-40px;","bg-black;" )
//   console.log(div, i);
// }

// let boxItem=document.createElement('div')
// boxItem.classList.add("border-2","bg-warning","p-4", "m-1")
// boxItem.textContent=`box item`
// box.append(boxItem)

// console.log(product);

// for (let i = 0; i < product.length; i++) {
//   let card = document.createElement("div");
//   card.innerHTML = ` 
         
//         <div class="border border-3 p-1">
//             <img src="https://picsum.photos/id/123/300/250" alt="product" />
//           <div class="card-body">
//             <h5>${product[i].name}</h5>
//             <p><strong>price:</strong>${product[i].price}</p>
//             <ul>
//               <li>memory:${product[i].id}</li>
//               <li>brand:${product[i].brand}</li>
//               <li>color:${product[i].count}</li>
//             </ul>
//           </div>
//         </div>


// `;
// box.append(card)
// console.log(card);

// }
// console.log(product);
console.log(darkBtn);

db.forEach((el)=>{
let card=document.createElement('div')
card.classList.add('card')
card.innerHTML = `


 <img src="${el.image}" alt="">
            <div class="card-body">
            <h5>${el.category}</h5>
            <strong>${el.price}</strong>
            </div>
          <p>${el.description.substring(0, 20)}</p>
            <span${el.description}</span>
            <div class="salom">
                <span>rating: ${el.rating.rate}</span>
                <span>count: ${el.rating.count}</span>
                
            </div>
              <button class="btn btn-primary"> add to shop</button>

`;
console.log(el.rating[0]);
box.append(card)
})
darkBtn.addEventListener("click", () => {
  body.classList.toggle("bg-black");
 
});

// mouse.classList="bg-black"
// mouse.addEventListener("mousemove",(e)=>{
// let x=e.clientX
// y=e.clienty
// })



//  body.classList.add("bg-black")
  

// console.log(darkBtn);