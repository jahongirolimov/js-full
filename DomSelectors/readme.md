## DOM 

![alt text](image.png)

## DOM SELECTORS

```
getElementById('element_id')
getElementsByTagName('element_tag_name')
getElementsByClassName('element_class_Name')
querySelector("#id")  yoki  querySelector("tag_name")  yoki  querySelector(".class_name")
querySelectorAll("tag_name, .class_name")


window.document.getElementById('element_id')
```
![alt text](image-1.png)

<hr>

## Qo'shimcha

| Method | Nima beriladi | Nima qaytaradi |
|---|---|---|
| `getElementById("title")` | id nomi, `#` siz | bitta element yoki `null` |
| `getElementsByTagName("li")` | teg nomi | HTMLCollection |
| `getElementsByClassName("card")` | class nomi, `.` siz | HTMLCollection |
| `getElementsByName("email")` | `name` atributi | NodeList |
| `querySelector(".card")` | CSS selector | **birinchi** mos element yoki `null` |
| `querySelectorAll(".card")` | CSS selector | hamma mos elementlar, NodeList |

`querySelector` va `querySelectorAll` **bitta** string qabul qiladi. Bir nechta selector shu string ichida vergul bilan yoziladi.
