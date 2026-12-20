// querySelector bitta elementni qaytaradi, shuning uchun .value va .textContent ishlaydi
let input = document.querySelector(".input");
let text = document.querySelector(".text");

// "input" hodisasi har bir harf yozilganda ishlaydi
input.addEventListener("input", () => {
  text.textContent = input.value;
});
