// ///// /// // / / / / / / / /
// forEach method
// condition ishlaydi

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// numbers.forEach((elements, index, array) => {
//   console.log("elements ", elements);
//   console.log("index", index);
//   console.log("array ", array);
// });

//
/*
for(let i=0;numbers.length>i;i++){
console.log(numbers[i]);
}
*/
//
//
/* for(let ell of numbers){
 console.log(ell);
 }*/
//
//
// for (let ell in numbers) {
//   console.log(ell);
// }


//  map return array // iteration method // shallow copy // no mutation // condition (ishlamaydi)
// numbers.map((elements,ind,arr)=>{
// console.log(elements,ind,arr);
// }) 


// filter
// return filtered array/value
// no mutation
// implemented condition
// const filteredValue=numbers.filter((ell, ind, arr)=>{
// console.log(ell,ind);
// return ell>5 // shart return qilinmasa, natija bo'sh array bo'ladi
// })

// reduce 
// const reduceCount=numbers.reduce((a,b)=>{
//     return a+b
// },0)
// console.log(reduceCount)