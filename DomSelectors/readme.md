## DOM

DOM (Document Object Model): brauzer HTMLdan yasaydigan daraxt. JavaScript sahifani shu daraxt orqali o'qiydi va o'zgartiradi.

![DOM tuzilishi](image.png)

## DOM SELECTORS

| Method | Nima beriladi | Nima qaytaradi |
|---|---|---|
| `getElementById("title")` | id nomi, `#` siz | bitta element yoki `null` |
| `getElementsByTagName("li")` | teg nomi | HTMLCollection |
| `getElementsByClassName("card")` | class nomi, `.` siz | HTMLCollection |
| `getElementsByName("email")` | `name` atributi | NodeList |
| `querySelector(".card")` | CSS selector | **birinchi** mos element yoki `null` |
| `querySelectorAll(".card")` | CSS selector | hamma mos elementlar, NodeList |

> `getElementById` dan boshqa `getElements...` nomlari ko'plikda: **Elements**, "s" bilan.

`querySelector` **bitta** string qabul qiladi. Bir nechta selector kerak bo'lsa, ular shu string ichida vergul bilan yoziladi:

```js
document.querySelector("#id");
document.querySelector(".class_name");
document.querySelector("tag_name");
document.querySelectorAll("h1, .card, #menu"); // uchalasidan biriga mos hamma elementlar

// document aslida window.document, "window." ni yozmasa ham bo'ladi
window.document.getElementById("element_id");
```

![DOM daraxti](image-1.png)
