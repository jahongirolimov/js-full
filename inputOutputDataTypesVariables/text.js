// class nomi nuqtasiz yoziladi, [0] esa ro'yxatdan birinchi elementni oladi
let input=document.getElementsByClassName("input")[0]
let text=document.getElementsByClassName("text")[0]
// har bir harf yozilganda ishlaydi
input.addEventListener("input",()=>{
text.textContent=input.value
})
