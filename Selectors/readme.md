- element html tags
- selectors
- attribute :class name id alt type value placeholder data set attribute

- getAttribute
```
atributnni  belgilab olish 
```

- setAttribute

```
atributnni yuborish (atributga qiymat berish)
```

<hr>

## Qo'shimcha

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
