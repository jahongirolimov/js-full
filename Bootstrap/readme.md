## Bootstrap

Bootstrap **tayyor komponentlar** beradigan CSS framework: tugma, card, navbar, modal, forma. Bitta class yozsangiz, tayyor ko'rinish chiqadi:

```html
<button class="btn btn-primary">Saqlash</button>
```

Bu ma'lumotlar **v5.3** uchun. Misol: [index.html](index.html).

### Qaysi holatda qanday ulanadi

| Holat | Ulash usuli |
|---|---|
| Oddiy HTML sayt, o'rganish | 1. CDN (haqiqiy saytda ham ishlatsa bo'ladi) |
| Internetsiz ishlash kerak | 2. Faylni yuklab olish |
| Vite loyiha | 3. npm |
| React | 4. react-bootstrap |

#### 1. CDN

CSS `<head>` ichiga, JS esa `</body>` dan oldin qo'yiladi:

```html
<!doctype html>
<html lang="uz">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX" crossorigin="anonymous" />
    <!-- o'z CSS faylingiz Bootstrapdan KEYIN ulanadi, shunda uni o'zgartira oladi -->
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <button class="btn btn-primary">Salom</button>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js" integrity="sha384-WyOxWvTyr1QaMPfiPJSv76iReVthorl5uWlFtZPyK0IEB0hGzo9y5Bp9mYanr8Bu" crossorigin="anonymous"></script>
  </body>
</html>
```

**JS qachon kerak?**

| Faqat CSS yetadi | JS ham kerak |
|---|---|
| tugma, card, grid, jadval, forma, alert | modal, dropdown, collapse, telefondagi navbar menyusi, carousel, tooltip |

`bundle` fayli ichida Popper ham bor (dropdown va tooltip uchun), alohida ulash shart emas. Bootstrap 5 ga **jQuery kerak emas**.

> `integrity` faylning o'zgarmaganini tekshiradi. Versiyani o'zgartirsangiz, `integrity` ni ham yangi versiyanikiga almashtiring, aks holda fayl yuklanmaydi.

#### 2. Yuklab olish

getbootstrap.com saytidan "Compiled CSS and JS" ni yuklab, loyihaga qo'ying:

```html
<link rel="stylesheet" href="./css/bootstrap.min.css" />
<script src="./js/bootstrap.bundle.min.js"></script>
```

#### 3. npm (Vite)

```bash
npm install bootstrap @popperjs/core
```

`main.js` ichida:

```js
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"; // modal, dropdown va boshqalar kerak bo'lsa
```

#### 4. React

```bash
npm install react-bootstrap bootstrap
```

```jsx
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";

<Button variant="primary">Saqlash</Button>;
```

### Grid

Tartib doim shunday: `container` > `row` > `col`. Bir qator **12 qism**ga bo'linadi.

```html
<div class="container">
  <div class="row g-3">
    <!-- telefonda 12/12 (to'liq), planshetda 6/12 (yarmi), kompyuterda 4/12 (uchdan biri) -->
    <div class="col-12 col-md-6 col-lg-4">1</div>
    <div class="col-12 col-md-6 col-lg-4">2</div>
    <div class="col-12 col-md-6 col-lg-4">3</div>
  </div>
</div>
```

| Belgisi | Eni |
|---|---|
| (belgisiz) | hamma ekran |
| `sm` | 576px dan |
| `md` | 768px dan |
| `lg` | 992px dan |
| `xl` | 1200px dan |
| `xxl` | 1400px dan |

### Ko'p ishlatiladigan classlar

| Vazifa | Classlar |
|---|---|
| tugma | `btn btn-primary` `btn-outline-danger` `btn-lg` |
| forma | `form-label` `form-control` `form-select` `form-check` |
| card | `card` `card-body` `card-title` `card-img-top` |
| jadval | `table table-striped` |
| oraliq (0 dan 5 gacha) | `p-3` `px-3` `mt-4` `mx-auto` `g-3` |
| flex | `d-flex` `justify-content-between` `align-items-center` `gap-2` |
| matn | `text-center` `fw-bold` `fs-4` `text-danger` |
| fon | `bg-dark` `text-bg-success` |
| ko'rinishi | `d-none` `d-md-block` |
| border | `border` `rounded` `rounded-pill` |

Ranglar: `primary` `secondary` `success` `danger` `warning` `info` `light` `dark`

Dark mode: `<html data-bs-theme="dark">`

### JS komponent: modal

JavaScript yozmasdan, `data-bs-...` atributlari bilan ishlaydi:

```html
<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#oyna">Ochish</button>

<div class="modal fade" id="oyna" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-body">Salom</div>
    </div>
  </div>
</div>
```

Kod orqali ochish: `new bootstrap.Modal("#oyna").show()`

## Tailwind yoki Bootstrap?

| | Bootstrap | Tailwind |
|---|---|---|
| Nima beradi | tayyor komponentlar | kichik utility classlar |
| Boshlash | tez, CSSni kam bilsa ham bo'ladi | CSSni bilish kerak |
| Ko'rinishi | saytlar bir-biriga o'xshab qoladi | dizayn to'liq sizniki |
| Modal, dropdown | tayyor, JS bilan | o'zingiz yozasiz yoki kutubxona olasiz |
| Qachon | admin panel, tezkor loyiha, ichki tizim | o'ziga xos dizaynli sayt, React loyihalar |

> Ikkalasini bitta loyihada ishlatmang. Bir xil nomli classlar bor, lekin qiymati har xil: `p-4` Tailwindda 16px, Bootstrapda 24px.

### Manbalar

- https://getbootstrap.com/docs/5.3/getting-started/introduction/
