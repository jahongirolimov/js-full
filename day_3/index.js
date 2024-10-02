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
let a=20
function closure(){
    // let a=12
    console.log(a)
    function innerfunC(){
        // let a=15
        console.log(a)
    }
    innerfunC()
}
closure()