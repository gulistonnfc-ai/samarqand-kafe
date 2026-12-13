let currentLang = "uz";
let currentCategory = "all";

const UI = {
  uz: {
    popular: "Mashhur",
    empty: "Bu kategoriyada hozircha taomlar yo'q.",
    currency: "so'm",
    footer: "© 2026 Samarqand kafe. Barcha huquqlar himoyalangan.",
  },
  ru: {
    popular: "Хит",
    empty: "В этой категории пока нет блюд.",
    currency: "сум",
    footer: "© 2026 Кафе Самарканд. Все права защищены.",
  },
};

const categoriesEl = document.getElementById("categories");
const gridEl = document.getElementById("menuGrid");
const emptyEl = document.getElementById("empty");

function formatPrice(value) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function renderCategories() {
  categoriesEl.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-btn" + (cat.id === currentCategory ? " active" : "");
    btn.textContent = cat.name[currentLang];
    btn.dataset.cat = cat.id;
    btn.addEventListener("click", () => {
      currentCategory = cat.id;
      renderCategories();
      renderMenu();
    });
    categoriesEl.appendChild(btn);
  });
}

function cardMedia(item) {
  const media = document.createElement("div");
  media.className = "card-media";

  const img = document.createElement("img");
  img.src = "assets/images/" + item.image;
  img.alt = item.name[currentLang];
  img.loading = "lazy";
  // Rasm topilmasa — placeholder ko'rsatamiz
  img.addEventListener("error", () => {
    img.remove();
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.textContent = item.name[currentLang].charAt(0).toUpperCase();
    media.appendChild(ph);
  });
  media.appendChild(img);

  if (item.popular) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = UI[currentLang].popular;
    media.appendChild(badge);
  }
  return media;
}

function renderMenu() {
  gridEl.innerHTML = "";
  const items = MENU.filter(
    (item) => currentCategory === "all" || item.category === currentCategory
  );

  emptyEl.hidden = items.length !== 0;
  emptyEl.textContent = UI[currentLang].empty;

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    card.appendChild(cardMedia(item));

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h3");
    title.textContent = item.name[currentLang];

    const desc = document.createElement("p");
    desc.className = "desc";
    desc.textContent = item.desc[currentLang];

    const foot = document.createElement("div");
    foot.className = "card-foot";

    const price = document.createElement("span");
    price.className = "price";
    const priceNumber = item.priceText ? item.priceText : formatPrice(item.price);
    price.innerHTML =
      priceNumber +
      `<span class="currency">${UI[currentLang].currency}</span>`;

    foot.appendChild(price);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(foot);
    card.appendChild(body);
    gridEl.appendChild(card);
  });
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.getElementById("siteName").textContent = SITE.name[currentLang];
  document.getElementById("siteTagline").textContent = SITE.tagline[currentLang];
  document.getElementById("footerText").textContent = UI[currentLang].footer;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  renderCategories();
  renderMenu();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentLang = btn.dataset.lang;
    applyLanguage();
  });
});

applyLanguage();
