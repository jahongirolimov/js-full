## Atributlar va formalar

- element: html tag
- selectors: elementni topish ([DomSelectors](../DomSelectors/readme.md))
- attribute: `class`, `name`, `id`, `alt`, `type`, `value`, `placeholder`, `data-*`

- getAttribute

```js
// atribut qiymatini o'qib beradi, atribut yo'q bo'lsa null
input.getAttribute("placeholder");
```

- setAttribute

```js
// atributga qiymat beradi, atribut yo'q bo'lsa yaratadi
input.setAttribute("placeholder", "ismingiz");
```

### `input.value` va `getAttribute("value")` farqi

- `input.value`: foydalanuvchi **hozir** yozib turgan matn. Formada shu kerak bo'ladi
- `input.getAttribute("value")`: HTMLda yozilgan **boshlang'ich** qiymat

### Forma yuborilishi

Forma ichidagi `<button>` ning turi yozilmasa, u `type="submit"` bo'ladi va bosilganda sahifa qayta yuklanadi.

```js
form.addEventListener("submit", (event) => {
  event.preventDefault(); // sahifa qayta yuklanmaydi
});
```
