## Tailwind CSS

Tailwind **utility class**lardan iborat CSS framework. Tayyor tugma yoki card bermaydi, kichik classlar beradi va dizaynni o'zingiz yig'asiz:

```html
<button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Saqlash</button>
```

Bu ma'lumotlar **v4** uchun. Misol: [index.html](index.html).

### Qaysi holatda qanday ulanadi

| Holat | Ulash usuli |
|---|---|
| O'rganish, sinab ko'rish, bitta HTML fayl | 1. Play CDN |
| Oddiy HTML/CSS/JS sayt, internetga qo'yiladi | 2. Tailwind CLI |
| React, Vue yoki Vite loyiha | 3. Vite plugin |
| Next.js yoki PostCSS ishlatadigan loyiha | 4. PostCSS |

#### 1. Play CDN

`<head>` ichiga bitta qator, hech narsa o'rnatilmaydi:

```html
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
```

> Faqat o'rganish uchun. Stillar foydalanuvchining brauzerida yasaladi, shuning uchun haqiqiy saytda sekinlik qiladi.

O'z rangingizni qo'shish:

```html
<style type="text/tailwindcss">
  @theme {
    --color-brand: #da373d;
  }
</style>
<p class="text-brand">O'z rangim</p>
```

#### 2. Tailwind CLI

Node.js kerak. Loyiha papkasida:

```bash
npm init -y
npm install tailwindcss @tailwindcss/cli
```

`src/input.css` fayliga:

```css
@import "tailwindcss";
```

Ishlab turganda (fayl o'zgarsa, CSS o'zi yangilanadi):

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
```

Internetga qo'yishdan oldin (kichraytirilgan fayl):

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --minify
```

HTMLga **output.css** ulanadi, input.css emas:

```html
<link rel="stylesheet" href="./src/output.css" />
```

Natijaga faqat siz ishlatgan classlar tushadi, shuning uchun fayl kichik bo'ladi.

#### 3. Vite (React, Vue)

```bash
npm create vite@latest my-project
cd my-project
npm install tailwindcss @tailwindcss/vite
```

`vite.config.js` (React uchun):

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

`src/index.css` ning boshiga `@import "tailwindcss";` yoziladi, keyin `npm run dev`.
Reactda `class` emas, `className` yoziladi.

#### 4. PostCSS (Next.js)

```bash
npm install tailwindcss @tailwindcss/postcss postcss
```

`postcss.config.mjs`:

```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

Asosiy CSS faylga `@import "tailwindcss";` yoziladi.

### Eski darslardagi farq (v3 va v4)

| v3 | v4 |
|---|---|
| `@tailwind base; @tailwind components; @tailwind utilities;` | `@import "tailwindcss";` |
| `tailwind.config.js` majburiy edi | shart emas, sozlama CSSda `@theme` ichida |
| `npx tailwindcss -i ...` | `npx @tailwindcss/cli -i ...` |
| `npx tailwindcss init` | yo'q |
| `cdn.tailwindcss.com` | `cdn.jsdelivr.net/npm/@tailwindcss/browser@4` |

### Ko'p ishlatiladigan classlar

Oraliq sonlari 4 ga ko'paytiriladi: `p-4` = 16px.

| Vazifa | Classlar |
|---|---|
| padding | `p-4` `px-4` (chap-o'ng) `py-2` (tepa-past) `pt-2` |
| margin | `m-4` `mx-auto` (o'rtaga) `mt-6` |
| eni / bo'yi | `w-full` `w-64` `max-w-md` `h-10` `min-h-screen` |
| matn | `text-sm` `text-xl` `font-bold` `text-center` `text-gray-600` |
| fon | `bg-white` `bg-blue-600` |
| border | `border` `border-2` `border-gray-300` `rounded-lg` `rounded-full` |
| soya | `shadow-sm` `shadow-lg` |
| flex | `flex` `flex-col` `items-center` `justify-between` `gap-4` |
| grid | `grid` `grid-cols-3` `gap-4` |
| ko'rinishi | `hidden` `block` |
| joylashuv | `relative` `absolute` `fixed` `top-0` |
| aniq qiymat | `w-[350px]` `bg-[#1da1f2]` |

### Holatlar

```html
<button class="bg-blue-600 hover:bg-blue-700 active:scale-95 disabled:opacity-50">Bosing</button>
<input class="border focus:border-blue-500" />
<p class="text-black dark:text-white">dark qurilmaning qorong'i rejimida ishlaydi</p>
```

### Responsive

Avval telefon uchun yoziladi, keyin katta ekranlar qo'shiladi (mobile first). `md:` "768px **va undan katta**" degani.

| Prefiks | Eni |
|---|---|
| (prefikssiz) | hamma ekran |
| `sm:` | 640px dan |
| `md:` | 768px dan |
| `lg:` | 1024px dan |
| `xl:` | 1280px dan |
| `2xl:` | 1536px dan |

```html
<!-- telefonda 1 ta, planshetda 2 ta, kompyuterda 3 ta ustun -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"></div>
```

### JavaScript bilan

```js
menu.classList.toggle("hidden");

// XATO: Tailwind fayllardan to'liq class nomini qidiradi, yig'ilgan nomni topa olmaydi
// el.className = `bg-${rang}-500`;

// TO'G'RI: to'liq nomlar yoziladi
const ranglar = { qizil: "bg-red-500", yashil: "bg-green-500" };
el.className = ranglar.qizil;
```

### Manbalar

- https://tailwindcss.com/docs/installation/using-vite
- https://tailwindcss.com/docs/installation/play-cdn
- https://tailwindcss.com/docs/installation/tailwind-cli
