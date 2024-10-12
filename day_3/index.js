// const num=[1,2,3,4,5,6,7,8,9]
// function getNumber(a,b,c,...d){
//     console.log(a,b,c,...d);

// }
// getNumber(1, 2, 3, 4, 5, 6, 7, 8, 9);
// // reset

// //pure function

// function pure(a,b){
//     return a+b
// }
// pure(1,2)

// //impure function

// // global scopeda ozgarish bolsa
// let arr=[]
// function impure(a){
// arr.push(a)
// return arr
// }
// impure(10)

//callback

// functionlar bajarilishi ketma ketligi
//  function funA(test){
//     console.log(" function A"+test);
//  }
//  function funB(test){
//     console.log("function B"+test);
//  }
//  function funC(test,deriv,deriv2){
//     console.log("function C"+test)
// deriv("-2")
// deriv2("-3")
//  }
//  funC(-1,funB,funA)

//closure / lexical enviroment
// ishlab turgan funksiya o'zidan bitta katta yoki undan katta ozgaruvchilarini chaqorib olib ishlatilishi
// let a=20
// function closure(){
//     // let a=12
//     console.log(a)
//     function innerfunC(){
//         // let a=15
//         console.log(a)
//     }
//     innerfunC()
// }
// closure()

// HOF higher order funtion

// funksiya funksiyani qaytarsa hof boladi

// function funF(data){
//     if(data.length>0){
//         return data
//     }
// }
// function HigherOrderFunc(callback){
// return callback([1,2,3,4,5,6])
// }
// const result=HigherOrderFunc(funF)

// function test(){
//     return function(){
//         return "Hello world"
//     }
// }
// const result=test()
// console.log(result())

// currying function

// ishlatilishi quyidagicha asoslanadi

// const a = (a) => {
//     a += 10
//     return (b) => {
//         b++
//         return (c) => {
//             c -= 1
//             return (d) => {

//                 return a + b + d + c;

//             };
//         };
//     };
// };
// console.log(a(1)(2)(3)(4));
// // qoida kelib chiqadi bunda funksiya ozining scopidagi vazifani bajaradi
// // oddiy funcksiyadan farqi ketma ketlik bajarilishini kutishi
// const f=(a,b,c,d)=>{
// return result=a+b+d+c
// }
// f(1,2,3,4)
// console.log(result);

// pipe function

// const task1 = (arg) => arg + 10
// const task2 = (arg) => arg / 2
// const task3 = (arg) => arg * arg
// const result = task3(task2(task1(10)))
// console.log(result);

//fuctory function

// const laptop = (name, brand, color, memory, price) => {
//     return {
//         name,
//         brand,
//         color,
//         memory,
//         price,
//         getFullInfo: function () {
//             console.log(`Get full info :name:${name},brand:${brand},color:${color},memory:${memory},price:${price}`);
//         }
//     }
// }

// let macBookProM2=laptop("macBookProM2","Aplle","Grey","512gb",2700)
// console.log(macBookProM2);
// macBookProM2.getFullInfo()

// function generator

// function* signUpTelegram() {
//     yield "telefon raqamingizni kiriting"
//     yield "sms kodni kiriting"
//     yield "tabriklaymiz"

    
// }
// const telegram=signUpTelegram()
// console.log(telegram.next().value);
// console.log(telegram.next().value);
// console.log(telegram.next());
// console.log(telegram.next());
