/*
  Samarqand kafe — elektron menyu ma'lumotlari
  Rasmlarni almashtirish uchun: assets/images/<rasm-fayl>
  Har bir taomga "image" maydonidagi fayl nomini o'zgartiring.
*/

const CATEGORIES = [
  { id: "all", name: { uz: "Barchasi", ru: "Все" } },
  { id: "manti", name: { uz: "Manti va somsa", ru: "Манты и самса" } },
  { id: "suyuq", name: { uz: "Suyuq taomlar", ru: "Первые блюда" } },
  { id: "lagmon", name: { uz: "Lagmonlar", ru: "Лагманы" } },
  { id: "toplam", name: { uz: "To'plamlar", ru: "Комплекты" } },
  { id: "non", name: { uz: "Non", ru: "Хлеб" } },
  { id: "shashlik", name: { uz: "Shashliklar", ru: "Шашлыки" } },
  { id: "qozon", name: { uz: "Qozon taomlari", ru: "Блюда из казана" } },
  { id: "ichimlik", name: { uz: "Ichimliklar", ru: "Напитки" } },
];

const MENU = [
  {
    id: 23,
    category: "ichimlik",
    name: { uz: "Choy", ru: "Чай" },
    desc: { uz: "Choynak", ru: "Чайник" },
    price: 5000,
    image: "choy.jpg",
    popular: false,
  },
  {
    id: 22,
    category: "non",
    name: { uz: "Non", ru: "Хлеб" },
    desc: { uz: "Tandir noni", ru: "Тандырная лепёшка" },
    price: 5000,
    image: "non.jpg",
    popular: false,
  },
  {
    id: 21,
    category: "shashlik",
    name: { uz: "Shashlik (turli)", ru: "Шашлык (ассорти)" },
    desc: { uz: "Turli xil shashliklar", ru: "Разные виды шашлыка" },
    price: 6000,
    priceText: "6 000 – 10 000",
    image: "shashlik-turli.webp",
    popular: true,
  },
  {
    id: 20,
    category: "qozon",
    name: { uz: "Qozon kabob (1 porsiya)", ru: "Казан-кебаб (1 порция)" },
    desc: { uz: "Qozonda qovurilgan go'sht va kartoshka", ru: "Мясо с картофелем, жаренное в казане" },
    price: 60000,
    image: "qozon-kabob.webp",
    popular: true,
  },
  {
    id: 19,
    category: "lagmon",
    name: { uz: "Qovurma lag'mon", ru: "Жареный лагман" },
    desc: { uz: "Qo'y go'shti va sabzavotlar bilan qovurilgan", ru: "Обжаренный с бараниной и овощами" },
    price: 35000,
    image: "qovurma-lagmon.webp",
    popular: false,
  },
  {
    id: 18,
    category: "manti",
    name: { uz: "Manti porsasi", ru: "Порция манты" },
    desc: { uz: "Qo'y go'shti va piyoz bilan bug'da pishirilgan", ru: "На пару с бараниной и луком" },
    price: 35000,
    image: "manti.webp",
    popular: true,
  },
  {
    id: 17,
    category: "suyuq",
    name: { uz: "Mastava", ru: "Мастава" },
    desc: { uz: "Guruch va sabzavotli suyuq taom", ru: "Суп с рисом и овощами" },
    price: 25000,
    image: "mastava.webp",
    popular: false,
  },
  {
    id: 16,
    category: "toplam",
    name: { uz: "Non, salat va choy", ru: "Хлеб, салат и чай" },
    desc: { uz: "To'plam: non, salat va choy ichida", ru: "Набор: хлеб, салат и чай включены" },
    price: 15000,
    image: "non-salat-choy.webp",
    popular: false,
  },
  {
    id: 15,
    category: "lagmon",
    name: { uz: "Suyuq lag'mon", ru: "Жидкий лагман" },
    desc: { uz: "Qo'y go'shti va sabzavotlar bilan", ru: "С бараниной и овощами" },
    price: 35000,
    image: "suyuq-lagmon.webp",
    popular: true,
  },
  {
    id: 14,
    category: "shashlik",
    name: { uz: "Jigar qovurdoq", ru: "Жареная печень" },
    desc: { uz: "Piyoz va ziravorlar bilan qovurilgan jigar", ru: "Печень с луком и специями" },
    price: 40000,
    image: "jigar-qovurdoq.webp",
    popular: false,
  },
  {
    id: 13,
    category: "shashlik",
    name: { uz: "Qanot", ru: "Крылышки" },
    desc: { uz: "Ko'mirda qovurilgan tovuq qanotlari", ru: "Куриные крылышки на углях" },
    price: 40000,
    image: "qanot.webp",
    popular: true,
  },
];

const SITE = {
  name: { uz: "Samarqand kafe", ru: "Кафе Самарканд" },
  tagline: { uz: "Asl Samarqand ta'mi", ru: "Подлинный вкус Самарканда" },
  logo: "assets/logo/logo.jpg",
};
