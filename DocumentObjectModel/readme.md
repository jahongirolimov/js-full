- parentElement
```
elementning ota elementini chiqarib beradi
```
- nextElementSibling
```
elementning ozidan keyingi elementni tanlashda yordam beradi
```
- previousElementSibling

```
elementning ozidan oldingi elementni qaytaradi
```
- children 
```
html collection qaytaradi, elementning ichidagi hamma bola elementlarni belgilab oladi

```

- childNodes

```
childNodes element ichidagi spacelarni "text" va ichidagi elementlarni NodeList da qaytaradi
```

- first/lastChild
```
agar space bolmasa birinchi/oxirgi elementni olib beradi
```

- firstElementChild
```
bo'sh spacelarga qaramasdan birinchi elementni olib beradi
```
- lastElementChild

```
bo'sh spacelarga qaramasdan oxirgi elementni olib beradi

```

- cssText 
```
cssText style berish uchun 

masalan : element.style.cssText="color:red;font-size:40px;
width:400px;"

```
- clientWidth / clientHeight
```
clientWidth elementning enini / balandligini olchab beradi

borderni hisoblamaydi
padding qoshiladi


ps: element.clientWidth / clientHeight

```

- offsetWidth / offsetHeight

```
offsetWidth / Height 

border qoshiladi 
padding qoshiladi

```

- offsetTop 

```

yuqoridan masofa (eng yaqin position berilgan ota elementdan, bolmasa body dan)

```

### https://javascript.info/size-and-scroll

<hr>

## Qo'shimcha

> `cssText` elementning `style` atributini **butunlay almashtiradi**: oldin `element.style...` bilan berilgan hamma stillar o'chadi.
> Har bir qator oxirida `;` bo'lishi shart. Bittasi tushib qolsa, o'sha qator ham, keyingisi ham ishlamaydi.

- `offsetRight` va `offsetBottom` degan property **yo'q**. Kerak bo'lsa: `element.getBoundingClientRect().right`

- Mos element topilmasa, `nextElementSibling` va shunga o'xshashlar `null` qaytaradi.
