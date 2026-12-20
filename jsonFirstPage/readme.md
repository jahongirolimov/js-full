## JSON
- JSON.stringify(object/array)

```
object yoki arrayni stringga orab beradi
```

- JSON.parse(string)


```
object/arrayni stringdan chiqaradi
```
## BROWSER STORAGE

1. LOCAL STORAGE

```
SIZE - taxminan 5 MB
EXPIRE - INFINITY
BROWSER
```
1. localStorage.setItem()
2. localStorage.getItem()
3. localStorage.removeItem()
4. localStorage.clear()

##

2. SESSION STORAGE

```
SIZE - taxminan 5 MB
EXPIRE - TAB CLOSE
BROWSER
```

##

3. COOKIES

```
SIZE -  taxminan 4KB
EXPIRE - Expires / Max-Age da, berilmasa brauzer yopilganda
BROWSER
SERVER
```

<hr>

## Qo'shimcha

### JSON misoli

```js
const person = { nomi: "Ali", yosh: 20 };

// object yoki arrayni stringga aylantiradi
const matn = JSON.stringify(person);
console.log(matn); // {"nomi":"Ali","yosh":20}

// JSON stringni qaytadan object yoki arrayga aylantiradi
const obyekt = JSON.parse(matn);
console.log(obyekt.nomi); // Ali
```

### Storage da object saqlash

Storage faqat **string** saqlaydi, shuning uchun object va array JSON orqali saqlanadi:

```js
localStorage.setItem("user", JSON.stringify({ ism: "Ali" }));
const user = JSON.parse(localStorage.getItem("user"));
console.log(user.ism); // Ali
```

> Parol va maxfiy ma'lumotlarni localStorage da saqlamang: sahifadagi istalgan script uni o'qiy oladi.
