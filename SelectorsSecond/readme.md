## Dom

1. selectors

```

querySelector

querySelectorAll

––––––––––––––––––––––––––
getElementsByClassName

getElementsByTagName

getElementsByName

getElementById

```

2. HtmlCollection vs NodeList

```

- querySelectorAll -> NodeList

- getElementsByName -> NodeList

- getElementsByClassName , getElementsByTagName -> HTMLCollection

```

3. Attributes

```

getAttribute(name)

setAttribute(name , value )

hasAttribute(name) / boolean

```

4. classList-> DOMTokenList (arrayga o'xshaydi)


```

- .add("className1", "className2","className3")

- .remove("className1","className2","className3")

- .contains("className1") // boolean

- .toggle("className1") // bor bo'lsa o'chiradi (false), yo'q bo'lsa qo'shadi (true) 


```

## Dom 

### Dynamically dom manipulation

- createElement('tagName') // htmlda yangi element qurib beradi

- createTextNode()
 
- appendChild(element)  //  append(element )

```
elementni oxiridan   qoshib beradi
```

- prepend(element)

```
elementni boshidan   qoshib beradi

```
- after / before

```
after elementdan keyin before elementdan oldin
```

- innerHTML  // method emas, property: qavssiz yoziladi

- textContent  // bu ham property

- createDocumentFragment()

- parentNode.removeChild(childNode)

-  maping

### DOM event


- on // addEventListener

#### on mouse

- click
- dblclick
- mouseleave
- mouseover
- mousemove


#### on keyboard

- keydown
- keyup
- keypress  // eskirgan, o'rniga keydown

#### Browser / window events
-  DOMContentLoaded / load
- scroll 
- resize


#### maping

- forEach
- map 
- filter
- reduce

<hr>

## Qo'shimcha

### HTMLCollection va NodeList farqi

| | Qaysi method qaytaradi | `forEach` | Jonli (live) |
|---|---|---|---|
| HTMLCollection | `getElementsByClassName`, `getElementsByTagName`, `children` | yo'q | ha |
| NodeList | `querySelectorAll` | bor | yo'q |
| NodeList | `getElementsByName`, `childNodes` | bor | ha |

"Jonli" degani: sahifaga yangi element qo'shilsa, ro'yxat o'zi yangilanadi.
Ikkalasi ham haqiqiy array emas. `map`, `filter` kerak bo'lsa: `[...list]` yoki `Array.from(list)`.

### innerHTML va textContent farqi

```js
element.textContent = "<b>salom</b>"; // ekranda aynan <b>salom</b> matni chiqadi
element.innerHTML = "<b>salom</b>"; // qalin yozilgan salom chiqadi
```

> Foydalanuvchi yozgan matnni `innerHTML` ga bermang: u orqali sahifaga begona kod kirishi mumkin (XSS). `textContent` xavfsiz.

### Hodisalar haqida

- Hodisa nomlari faqat kichik harfda yoziladi (`dblclick`, `keydown`). Yagona istisno: `DOMContentLoaded`.
- `onclick` ga bitta funksiya beriladi, `addEventListener` bilan bir nechta ulasa bo'ladi.
- `DOMContentLoaded`: HTML o'qib bo'lindi. `load`: rasm va stillar ham yuklandi.
- `event.key === "Enter"` ishlating, `event.keyCode` eskirgan.
