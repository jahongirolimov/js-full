## DOM

1. Selectors

```js
document.querySelector(".card");
document.querySelectorAll(".card");

document.getElementsByClassName("card");
document.getElementsByTagName("div");
document.getElementsByName("email");
document.getElementById("title");
```

2. HTMLCollection vs NodeList

| | Qaysi method qaytaradi | `forEach` | Jonli (live) |
|---|---|---|---|
| HTMLCollection | `getElementsByClassName`, `getElementsByTagName`, `children` | yo'q | ha |
| NodeList | `querySelectorAll` | bor | yo'q |
| NodeList | `getElementsByName`, `childNodes` | bor | ha |

"Jonli" degani: sahifaga yangi element qo'shilsa, ro'yxat o'zi yangilanadi.
Ikkalasi ham haqiqiy array emas. `map`, `filter` kerak bo'lsa: `[...list]` yoki `Array.from(list)`.

3. Attributes

```js
element.getAttribute("id"); // qiymatini o'qiydi
element.setAttribute("id", "box"); // qiymat beradi
element.hasAttribute("id"); // true / false
element.removeAttribute("id"); // o'chiradi
```

4. classList -> DOMTokenList (arrayga o'xshaydi, lekin array emas)

```js
element.classList.add("class1", "class2"); // har bir class alohida string, nuqta va ; siz
element.classList.remove("class1", "class2");
element.classList.contains("class1"); // true / false
element.classList.toggle("class1"); // bor bo'lsa o'chiradi, yo'q bo'lsa qo'shadi
```

### Dynamic DOM manipulation

| Yozilishi | Nima qiladi |
|---|---|
| `document.createElement("div")` | yangi element yaratadi (sahifaga hali qo'shilmaydi) |
| `document.createTextNode("salom")` | matn tuguni yaratadi |
| `ota.append(el)` | oxiriga qo'shadi; bir nechta element va string ham qabul qiladi |
| `ota.appendChild(el)` | oxiriga qo'shadi; faqat bitta tugun qabul qiladi va uni qaytaradi |
| `ota.prepend(el)` | boshiga qo'shadi (`prependChild` degan method yo'q) |
| `el.after(yangi)` / `el.before(yangi)` | elementdan keyin / oldin qo'shadi |
| `el.remove()` | elementni o'chiradi |
| `ota.removeChild(bola)` | eski usul, natijasi bir xil |
| `document.createDocumentFragment()` | ko'p elementni yig'ib, sahifaga birdaniga qo'shish uchun |

`innerHTML` va `textContent` method emas, **property**, qavssiz yoziladi:

```js
element.textContent = "<b>salom</b>"; // ekranda aynan <b>salom</b> matni chiqadi
element.innerHTML = "<b>salom</b>"; // qalin yozilgan salom chiqadi
```

> Foydalanuvchi yozgan matnni `innerHTML` ga bermang: u orqali sahifaga begona kod kirishi mumkin (XSS). `textContent` xavfsiz.

### DOM events

```js
button.onclick = () => {}; // bitta hodisaga faqat bitta funksiya
button.addEventListener("click", () => {}); // bir nechta funksiya ulasa bo'ladi, shuni ishlating
```

Hodisa nomlari **faqat kichik harfda** yoziladi. `"dblClick"` yoki `"keyDown"` deb yozilsa, ishlamaydi. Yagona istisno: `DOMContentLoaded`.

#### Mouse

- `click`
- `dblclick`
- `mouseenter` / `mouseleave`: elementga kirganda / chiqqanda
- `mouseover` / `mouseout`: shunga o'xshash, lekin ichki elementlarga o'tganda ham ishlaydi
- `mousemove`

#### Keyboard

- `keydown`: tugma bosilganda
- `keyup`: tugma qo'yib yuborilganda
- `keypress`: **eskirgan**, o'rniga `keydown`
- `event.key === "Enter"`: qaysi tugma ekanini aniqlash (`event.keyCode` eskirgan)
- `input`: maydondagi matn o'zgarganda

#### Browser / window

- `DOMContentLoaded`: HTML o'qib bo'lindi, rasmlar hali yuklanmagan bo'lishi mumkin
- `load`: rasm va stillar bilan hammasi yuklandi
- `scroll`
- `resize`

#### Arrayni sahifaga chiqarish

`forEach`, `map`, `filter`, `reduce`: batafsil [Array](../Array/readme.md) mavzusida. Misol shu papkadagi `index.js` da: `db` dagi har bir mahsulotdan card yasaladi.
