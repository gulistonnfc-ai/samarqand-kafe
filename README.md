# Samarqand Milliy Osh Markazi — Elektron Menyu

Narx, rasm, nom va kategoriyalar bilan ikki tilli (UZ/RU) elektron menyu.
Faqat HTML, CSS va JavaScript — server talab qilinmaydi, GitHub Pages'da bepul joylashadi.

## Fayl strukturasi

```
samarqand-osh-menyu/
├─ index.html
├─ styles.css
├─ app.js
├─ data.js               ← taomlar, narxlar va kategoriyalar shu yerda
└─ assets/
   ├─ logo/
   │  └─ logo.svg        ← logoni shu fayl bilan almashtiring
   └─ images/            ← taom rasmlarini shu yerga qo'ying
```

## Rasm va logoni almashtirish

1. Logoni `assets/logo/` ichiga qo'ying (masalan `logo.png`).
   So'ng `index.html` va `data.js` dagi `logo.svg` yozuvini o'z fayl nomingizga o'zgartiring.
2. Taom rasmlarini `assets/images/` ichiga qo'ying.
   `data.js` dagi har bir taomning `image` maydonida fayl nomi ko'rsatilgan —
   masalan `"samarqand-oshi.jpg"`. O'z rasmingiz nomini yozing.
   Rasm topilmasa, avtomatik harfli placeholder ko'rsatiladi.

## Yangi taom qo'shish

`data.js` faylidagi `MENU` massiviga yangi obyekt qo'shing:

```js
{
  id: 13,
  category: "osh",            // osh | shashlik | salat | ichimlik | shirinlik
  name: { uz: "Nomi", ru: "Название" },
  desc: { uz: "Tavsif", ru: "Описание" },
  price: 50000,
  image: "nomi.jpg",
  popular: false,             // true bo'lsa "Mashhur" belgisi chiqadi
},
```

## GitHub'ga yuklash va saytni yoqish

```bash
git init
git add .
git commit -m "Elektron menyu"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git push -u origin main
```

So'ng GitHub'da:

1. **Settings → Pages** bo'limiga o'ting.
2. **Source** da `Deploy from a branch` ni tanlang.
3. **Branch**: `main`, **Folder**: `/ (root)` → **Save**.
4. 1–2 daqiqadan so'ng sayt manzili:
   `https://<USERNAME>.github.io/<REPO>/`

## Mahalliy (lokal) ko'rish

`index.html` faylini brauzerda ochish kifoya.
