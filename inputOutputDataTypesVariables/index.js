// let n=10
// do{
//     console.log(n)
//     n++
// }while(n<=10)
// let sum = 0
// for (let i=0;i<10;i++){
//     sum+=i
//     console.log(sum)
// }
// function numberDegre(n){
// return n**3
// }
// let result = numberDegre(2)
// console.log(result);

// function table(n) {
//   for (let i = 0; i <= n; i++) {
//     for (let j = 0; j <= n; j++) {
//         console.log(`${i}x${j}=${i*j}`)
//     }
//   }
// }
// table(10)

// function arg(a){
//     // --------
// }
///////////////////////////////////////////////
// const laptop = {
//   name: "macbook",
//   brand: "apple",
//   price: "2000$",
//   color: "silver",
//   cpu: "16",
//   screenSize: ["1980x1080", "2400x1280"],
//   language: ["uzbek", "english", "russian"],
//   batterycycle: 110,
//   year: 2021,
//   getFullname: function () {
//     console.log("apple, macbook,",laptop.cpu,laptop.batterycycle);
//   },
// };
// laptop.getFullname();

// const calc = {
//   addNumber: function (a, b) {
//     return a + b;
//   },
//   cutnumber: function (a, b) {
//     return a - b;
//   },
//   kop: function (a, b) {
//     return a * b;
//   },
//   bol: function (a, b) {
//     return a / b;
//   },
// };
// let result = calc.addNumber(2, 4);
// let result2 = calc.cutnumber(16, 4);
// let result3 = calc.kop(7, 5);
// let result4 = calc.bol(8, 4);
// console.log(
//   ` birinchi: ${result}`,
//   ` ikkinchi: ${result2}`,
//   ` uchinchi: ${result3}`,
//   ` tortinchi: ${result4}`
// );

// const nt = {
//   name: "najot talim",
//   branch: [
//     {
//       name: "NAJOT TALIM CHILONZOR FILIALI",
//       size: "large",
//       isMain: true,
//       roomCount: 50,
//     },
//     {
//       name: "NAJOT TALIM XADRA FILIALI",
//       size: "medium",
//       isMain: false,
//       roomCount: 20,
//     },
//     {
//       name: "NAJOT TALIM CHIMBOY FILIALI",
//       size: "medium",
//       isMain: false,
//       roomCount: 20,
//     },
//     {
//       name: "NAJOT TALIM FARGONA FILIALI",
//       size: "large",
//       isMain: false,
//       roomCount: 20,
//     },
//   ],
//   type: "IT EDUCATION SYSTEM",
//   founder: "Timur Adhamov",
//   foundedYear: 2017,
// };
// const chilonzorBranch = {
//   name: "najot talim chilonzor branch",
//   location: "chilonzor 9",
//   roomCount: 50,
// };

// const xadraBranch = {
//   ...chilonzorBranch,
//   name: "xadra branch",
//   location: "xadra",
//   roomCount: 20,
// };

// delete xadraBranch.roomCount;

// console.log(xadraBranch);
// console.log(nt)

// const obj={
//     data:[],
//     getData: function(){
//         return this.data;
//     },
// }
// obj.data.push(11);
// obj.data.unshift(1)
// obj.data.unshift(11);

// const data=obj.getData()
// console.log(data);

// const frontend={
//     technologies:["html", "css","scss","js" ],
//     api:"application programming interface",
//     figma:"ui/ux tools",
//     codeEditor:"vscode,sublime,webstorm",
//     extensions:"prettier",
//     github:""
// }

// for(let key in ['html','css',"sql","c"]){
// console.log(key) // for/in arrayda indexni beradi: 0, 1, 2, 3
// }

// let arr = ["1", "2", "3", "4"];

// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

// for(let key in frontend){
//     console.log(`${key}: `, frontend[key])
// }

// console.log(Object.entries(frontend).flat(2));
// console.log(Object.fromEntries(Object.entries(frontend)));