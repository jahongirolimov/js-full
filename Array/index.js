// ///// /// // / / / / / / / /
// forEach method
// har element uchun ish bajaradi, undefined qaytaradi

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


// map - iteration method
// yangi array qaytaradi, asl arrayni o'zgartirmaydi (deep clone emas, ichki objectlar umumiy qoladi)
// elementlarni shart bo'yicha ajratmaydi, buning uchun filter bor
// const doubled=numbers.map((element,ind,arr)=>{
// return element*2
// })
// console.log(doubled)


// filter
// return filtered array/value
// no mutation
// implemented condition
// const filteredValue=numbers.filter((ell, ind, arr)=>{
// return ell>5 // shart return qilinmasa, natija bo'sh array bo'ladi
// })
// console.log(filteredValue)

// reduce
// const reduceCount=numbers.reduce((a,b)=>{
//     return a+b
// },0)
// console.log(reduceCount)