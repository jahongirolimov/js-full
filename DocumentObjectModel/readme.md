## DOM: elementlar orasida yurish va o'lchamlar

### Elementlar orasida yurish

| Property | Nima qaytaradi |
|---|---|
| `parentElement` | ota element |
| `nextElementSibling` | o'zidan keyingi qo'shni element |
| `previousElementSibling` | o'zidan oldingi qo'shni element |
| `children` | ichidagi **hamma** bola elementlar (HTMLCollection) |
| `childNodes` | hamma bola tugunlar: elementlar, matn (probel va yangi qator ham), kommentlar (NodeList) |
| `firstChild` / `lastChild` | birinchi / oxirgi **tugun**, probel bo'lsa `#text` chiqadi |
| `firstElementChild` / `lastElementChild` | probellarga qaramasdan birinchi / oxirgi **element** |

Mos element topilmasa, `null` qaytadi.

```html
<ul>
  <li>bir</li>
  <li>ikki</li>
</ul>
```

```js
const ul = document.querySelector("ul");
console.log(ul.children.length); // 2
console.log(ul.childNodes.length); // 5 - 2 ta li + 3 ta probelli matn
console.log(ul.firstElementChild.textContent); // "bir"
```

### style va cssText

```js
const element = document.querySelector("ul");
element.style.color = "red"; // bitta xususiyat, nomi camelCase: backgroundColor
element.style.cssText = "color: red; font-size: 40px; width: 400px;";
```

> `cssText` elementning `style` atributini **butunlay almashtiradi**: oldin `element.style...` bilan berilgan hamma stillar o'chadi.
> Har bir qator oxirida `;` bo'lishi shart. Bittasi tushib qolsa, o'sha qator ham, keyingisi ham ishlamaydi.

### O'lchamlar

| Property | Nima o'lchaydi | padding | border |
|---|---|---|---|
| `clientWidth` / `clientHeight` | eni / balandligi | qo'shiladi | qo'shilmaydi |
| `offsetWidth` / `offsetHeight` | eni / balandligi | qo'shiladi | qo'shiladi |

- `offsetTop` / `offsetLeft`: `offsetParent` ning (eng yaqin `position` berilgan ota element, bo'lmasa `body`) yuqorisidan / chapidan masofa
- `offsetRight` va `offsetBottom` degan property **yo'q**. Kerak bo'lsa: `element.getBoundingClientRect().right`

Batafsil: https://javascript.info/size-and-scroll
