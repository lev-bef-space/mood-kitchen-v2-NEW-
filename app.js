const moods = [
  { id: "all", label: "Все блюда", emoji: "✨", soft: "#eee9df", color: "#315c4d" },
  { id: "cozy", label: "Уют", emoji: "🛋️", soft: "#f7e8d7", color: "#b87945" },
  { id: "romantic", label: "Романтика", emoji: "🌹", soft: "#f8e3e5", color: "#c76578" },
  { id: "energy", label: "Энергия", emoji: "⚡", soft: "#f8edc9", color: "#a77a19" },
  { id: "fresh", label: "Лёгкость", emoji: "🌿", soft: "#e2eee2", color: "#4f7c58" },
  { id: "celebration", label: "Праздник", emoji: "🎉", soft: "#eee4f5", color: "#82619b" },
  { id: "hearty", label: "Сытно", emoji: "🥔", soft: "#eee5dc", color: "#8a6248" }
];

const recipes = [
  {
    id: "pumpkin-cream-soup",
    title: "Тыквенный крем-суп",
    category: "Супы",
    description: "Бархатистый суп с тыквой, сливками и тёплыми специями.",
    note: "Бархатистый вкус осени",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82",
    time: 30,
    difficulty: "Лёгкий",
    calories: 210,
    rating: 4.9,
    popularity: 98,
    moods: ["cozy", "fresh"],
    ingredients: ["500 г тыквы", "1 луковица", "100 мл сливок", "300 мл овощного бульона", "1 ст. л. оливкового масла", "Соль и мускатный орех"],
    steps: ["Нарежьте тыкву и лук кубиками, обжарьте лук на оливковом масле до прозрачности.", "Добавьте тыкву и бульон, варите 20 минут до мягкости.", "Измельчите суп блендером, влейте сливки и прогрейте без кипения.", "Приправьте солью и мускатным орехом, подавайте с зеленью."]
  },
  {
    id: "lemon-parmesan-pasta",
    title: "Паста с лимоном и пармезаном",
    category: "Паста",
    description: "Нежная паста с цитрусовой ноткой, сыром и чёрным перцем.",
    note: "Просто, но очень элегантно",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=82",
    time: 25,
    difficulty: "Лёгкий",
    calories: 520,
    rating: 4.8,
    popularity: 95,
    moods: ["romantic", "cozy"],
    ingredients: ["250 г спагетти", "1 лимон", "60 г пармезана", "30 г сливочного масла", "2 зубчика чеснока", "Чёрный перец и соль"],
    steps: ["Отварите пасту до состояния al dente, сохраните стакан воды от варки.", "Обжарьте чеснок в сливочном масле, добавьте цедру и сок лимона.", "Соедините пасту с соусом и небольшим количеством воды от варки.", "Добавьте пармезан, перец и перемешивайте до шелковистой текстуры."]
  },
  {
    id: "rainbow-quinoa-bowl",
    title: "Радужный боул с киноа",
    category: "Боулы",
    description: "Киноа, хрустящие овощи, авокадо и яркий лимонный соус.",
    note: "Цвета и полезная энергия",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=82",
    time: 20,
    difficulty: "Лёгкий",
    calories: 390,
    rating: 4.7,
    popularity: 92,
    moods: ["energy", "fresh"],
    ingredients: ["150 г киноа", "1 авокадо", "150 г черри", "1 огурец", "100 г феты", "Лимонный сок и оливковое масло"],
    steps: ["Промойте киноа и отварите в подсоленной воде 15 минут.", "Нарежьте огурец, авокадо и черри.", "Смешайте лимонный сок, масло, соль и перец.", "Выложите ингредиенты в миску, добавьте фету и заправку."]
  },
  {
    id: "margherita-pizza",
    title: "Пицца Маргарита",
    category: "Выпечка",
    description: "Тонкое тесто, томатный соус, моцарелла и ароматный базилик.",
    note: "Классика для большого стола",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=82",
    time: 35,
    difficulty: "Средний",
    calories: 640,
    rating: 4.9,
    popularity: 97,
    moods: ["celebration", "hearty", "cozy"],
    ingredients: ["300 г муки", "180 мл тёплой воды", "7 г дрожжей", "200 г томатного соуса", "125 г моцареллы", "Свежий базилик"],
    steps: ["Смешайте муку, дрожжи и воду, замесите тесто и оставьте на 20 минут.", "Раскатайте тесто и распределите томатный соус.", "Добавьте моцареллу и выпекайте при 230 °C около 12 минут.", "Посыпьте базиликом и сразу подавайте."]
  },
  {
    id: "salmon-with-vegetables",
    title: "Лосось с овощами",
    category: "Основные блюда",
    description: "Запечённый лосось с кабачком, черри и лимонным маслом.",
    note: "Лёгкий ужин в ресторанном стиле",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=82",
    time: 30,
    difficulty: "Средний",
    calories: 450,
    rating: 4.8,
    popularity: 90,
    moods: ["romantic", "energy"],
    ingredients: ["2 стейка лосося", "1 кабачок", "150 г черри", "1 лимон", "2 ст. л. оливкового масла", "Укроп, соль и перец"],
    steps: ["Разогрейте духовку до 200 °C.", "Выложите лосося и овощи на противень, сбрызните маслом и лимонным соком.", "Приправьте и запекайте 18–20 минут.", "Посыпьте укропом и подавайте с долькой лимона."]
  },
  {
    id: "syrniki-with-sour-cream",
    title: "Сырники со сметаной",
    category: "Завтраки",
    description: "Пышные творожные сырники с золотистой корочкой.",
    note: "Уютное начало дня",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=82",
    time: 20,
    difficulty: "Лёгкий",
    calories: 380,
    rating: 4.9,
    popularity: 96,
    moods: ["cozy", "celebration", "hearty"],
    ingredients: ["400 г творога", "1 яйцо", "3 ст. л. сахара", "4 ст. л. муки", "Щепотка соли", "Сметана для подачи"],
    steps: ["Смешайте творог, яйцо, сахар и соль.", "Всыпьте муку и аккуратно перемешайте.", "Сформируйте сырники и обжарьте с двух сторон на среднем огне.", "Накройте крышкой на 3 минуты и подавайте со сметаной."]
  },
  {
    id: "chocolate-fondant",
    title: "Шоколадный фондан",
    category: "Десерты",
    description: "Тёплый шоколадный десерт с жидким центром.",
    note: "Маленький шоколадный праздник",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=82",
    time: 35,
    difficulty: "Средний",
    calories: 520,
    rating: 5,
    popularity: 99,
    moods: ["romantic", "celebration"],
    ingredients: ["150 г тёмного шоколада", "120 г сливочного масла", "2 яйца", "80 г сахара", "50 г муки", "Щепотка соли"],
    steps: ["Растопите шоколад со сливочным маслом.", "Взбейте яйца с сахаром до светлой массы.", "Соедините обе массы, добавьте муку и соль.", "Выпекайте в формочках при 200 °C 10–12 минут."]
  },
  {
    id: "avocado-egg-toast",
    title: "Тост с авокадо и яйцом",
    category: "Завтраки",
    description: "Хрустящий тост, спелый авокадо и яйцо пашот.",
    note: "Свежий заряд на утро",
    image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=900&q=82",
    time: 15,
    difficulty: "Лёгкий",
    calories: 310,
    rating: 4.7,
    popularity: 93,
    moods: ["energy", "fresh"],
    ingredients: ["2 ломтика хлеба", "1 спелый авокадо", "2 яйца", "Сок половины лимона", "Хлопья чили", "Соль и перец"],
    steps: ["Подсушите хлеб в тостере.", "Разомните авокадо с лимонным соком, солью и перцем.", "Приготовьте яйца пашот или обжарьте их.", "Выложите авокадо на тосты, добавьте яйца и хлопья чили."]
  },
  {
    id: "coconut-chicken-curry",
    title: "Куриное карри с кокосом",
    category: "Основные блюда",
    description: "Нежное карри с кокосовым молоком и ароматными специями.",
    note: "Тёплые специи для уютного вечера",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=82",
    time: 35,
    difficulty: "Средний",
    calories: 560,
    rating: 4.8,
    popularity: 94,
    moods: ["cozy", "energy", "hearty"],
    ingredients: ["500 г куриного филе", "400 мл кокосового молока", "1 луковица", "2 ст. л. карри", "1 ст. л. томатной пасты", "Рис для подачи"],
    steps: ["Обжарьте лук и курицу до золотистой корочки.", "Добавьте карри и томатную пасту, прогрейте 1 минуту.", "Влейте кокосовое молоко и томите 15 минут.", "Подавайте с рисом и свежей зеленью."]
  },
  {
    id: "greek-salad",
    title: "Греческий салат",
    category: "Салаты",
    description: "Огурцы, томаты, фета и оливки с орегано.",
    note: "Средиземноморская лёгкость",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=82",
    time: 15,
    difficulty: "Лёгкий",
    calories: 220,
    rating: 4.6,
    popularity: 88,
    moods: ["fresh", "energy"],
    ingredients: ["3 томата", "1 огурец", "100 г феты", "80 г оливок", "0,5 красной луковицы", "Оливковое масло и орегано"],
    steps: ["Крупно нарежьте томаты и огурец.", "Добавьте оливки и тонко нарезанный лук.", "Сверху выложите фету.", "Полейте оливковым маслом и посыпьте орегано."]
  },
  {
    id: "berry-pancakes",
    title: "Панкейки с ягодами",
    category: "Завтраки",
    description: "Воздушные панкейки с ягодным соусом и кленовым сиропом.",
    note: "Воскресный завтрак без спешки",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=82",
    time: 25,
    difficulty: "Лёгкий",
    calories: 420,
    rating: 4.9,
    popularity: 95,
    moods: ["cozy", "celebration", "hearty"],
    ingredients: ["180 г муки", "250 мл молока", "1 яйцо", "2 ст. л. сахара", "150 г ягод", "Кленовый сироп"],
    steps: ["Смешайте муку, сахар, молоко и яйцо до однородности.", "Обжарьте небольшие панкейки с двух сторон.", "Прогрейте ягоды с ложкой сахара до мягкости.", "Подавайте панкейки с ягодами и сиропом."]
  },
  {
    id: "herb-omelette",
    title: "Омлет с зеленью",
    category: "Завтраки",
    description: "Пышный омлет с укропом, зелёным луком и сыром.",
    note: "Просто, свежо и очень быстро",
    image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=900&q=82",
    time: 15,
    difficulty: "Лёгкий",
    calories: 280,
    rating: 4.5,
    popularity: 85,
    moods: ["fresh", "energy"],
    ingredients: ["3 яйца", "2 ст. л. молока", "Горсть зелёного лука", "Горсть укропа", "30 г сыра", "Сливочное масло и соль"],
    steps: ["Взбейте яйца с молоком и солью.", "Добавьте нарезанную зелень и сыр.", "Обжарьте омлет на сливочном масле под крышкой.", "Сверните пополам и подавайте горячим."]
  },
  {
    id: "classic-tiramisu",
    title: "Классическое тирамису",
    category: "Десерты",
    description: "Нежный десерт с кофе, маскарпоне и какао.",
    note: "Итальянская романтика в каждом слое",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=82",
    time: 40,
    difficulty: "Средний",
    calories: 460,
    rating: 4.9,
    popularity: 98,
    moods: ["romantic", "celebration", "hearty"],
    ingredients: ["250 г маскарпоне", "3 яйца", "100 г сахара", "200 г савоярди", "150 мл эспрессо", "Какао"],
    steps: ["Разделите яйца и взбейте желтки с сахаром.", "Смешайте с маскарпоне, добавьте взбитые белки.", "Обмакните савоярди в кофе и выложите слоями с кремом.", "Охладите 30 минут и посыпьте какао."]
  },
  {
    id: "tomato-basil-soup",
    title: "Томатный суп с базиликом",
    category: "Супы",
    description: "Спелые томаты, базилик и сливочная нотка.",
    note: "Летняя свежесть в тарелке",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=82",
    time: 25,
    difficulty: "Лёгкий",
    calories: 190,
    rating: 4.7,
    popularity: 87,
    moods: ["cozy", "fresh"],
    ingredients: ["600 г томатов", "1 луковица", "2 зубчика чеснока", "400 мл овощного бульона", "Горсть базилика", "50 мл сливок"],
    steps: ["Обжарьте лук и чеснок, добавьте нарезанные томаты.", "Влейте бульон и варите 15 минут.", "Измельчите суп с базиликом блендером.", "Добавьте сливки, прогрейте и подавайте."]
  }
];

const icons = {
  heart: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 22c4 0 7-2.8 7-6.5 0-3.2-2-5.7-4.5-8.5.2 2-1 3.5-2 4.5.2-3.8-2-6.5-4-8.5.3 4-3.5 6.5-3.5 11.5C5 18.7 8 22 12 22Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

const state = {
  mood: "all",
  query: "",
  sort: "popular",
  favoritesOnly: false
};

const moodList = document.getElementById("mood-list");
const recipeGrid = document.getElementById("recipe-grid");
const resultsCount = document.getElementById("results-count");
const recipesTitle = document.getElementById("recipes-title");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const favoritesFilter = document.getElementById("favorites-filter");
const favoritesCount = document.getElementById("favorites-count");
const recipeDialog = document.getElementById("recipe-dialog");
const modalContent = document.getElementById("recipe-modal-content");
const toast = document.getElementById("toast");
let currentRecipeId = null;
let toastTimer;
let favorites = loadFavorites();

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("mood-kitchen-favorites") || "[]");
    if (!Array.isArray(saved)) return new Set();
    return new Set(saved.filter(id => recipes.some(recipe => recipe.id === id)));
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem("mood-kitchen-favorites", JSON.stringify([...favorites]));
  } catch {}
}

function normalize(value) {
  return value.toLowerCase().replaceAll("ё", "е");
}

function plural(number, forms) {
  const n = Math.abs(number) % 100;
  const n1 = n % 10;
  if (n > 10 && n < 20) return forms[2];
  if (n1 > 1 && n1 < 5) return forms[1];
  if (n1 === 1) return forms[0];
  return forms[2];
}

function getFilteredRecipes() {
  const query = normalize(state.query.trim());
  const filtered = recipes.filter(recipe => {
    const matchesMood = state.mood === "all" || recipe.moods.includes(state.mood);
    const matchesFavorites = !state.favoritesOnly || favorites.has(recipe.id);
    const searchable = normalize([recipe.title, recipe.description, recipe.category, ...recipe.ingredients].join(" "));
    const matchesQuery = !query || searchable.includes(query);
    return matchesMood && matchesFavorites && matchesQuery;
  });

  return filtered.sort((a, b) => {
    if (state.sort === "quick") return a.time - b.time;
    if (state.sort === "calories") return a.calories - b.calories;
    return b.popularity - a.popularity;
  });
}

function renderMoods() {
  moodList.innerHTML = moods.map(mood => {
    const count = mood.id === "all" ? recipes.length : recipes.filter(recipe => recipe.moods.includes(mood.id)).length;
    const active = state.mood === mood.id;
    return `
      <button class="mood-card${active ? " active" : ""}" type="button" data-mood="${mood.id}" aria-pressed="${active}" style="--mood-soft:${mood.soft};--mood-color:${mood.color}">
        <span class="mood-check">${icons.check}</span>
        <span class="mood-emoji" aria-hidden="true">${mood.emoji}</span>
        <span><strong>${mood.label}</strong><small>${count} ${plural(count, ["рецепт", "рецепта", "рецептов"])}</small></span>
      </button>`;
  }).join("");
}

function favoriteButton(recipe, extraClass = "") {
  const active = favorites.has(recipe.id);
  return `<button class="favorite-button${active ? " active" : ""}${extraClass ? ` ${extraClass}` : ""}" type="button" data-favorite="${recipe.id}" aria-label="${active ? "Убрать из избранного" : "Добавить в избранное"}: ${recipe.title}" aria-pressed="${active}">${icons.heart}</button>`;
}

function recipeCard(recipe) {
  return `
    <article class="recipe-card" data-id="${recipe.id}" tabindex="0" aria-label="Открыть рецепт: ${recipe.title}">
      <div class="recipe-image-wrap">
        <img class="recipe-image" src="${recipe.image}" alt="${recipe.title}" loading="lazy" />
        <span class="recipe-time">${icons.clock}${recipe.time} мин</span>
        ${favoriteButton(recipe)}
      </div>
      <div class="recipe-content">
        <div class="recipe-meta-top">
          <span class="recipe-category">${recipe.category}</span>
          <span class="recipe-rating"><span>★</span>${recipe.rating.toFixed(1)}</span>
        </div>
        <h3>${recipe.title}</h3>
        <p class="recipe-description">${recipe.description}</p>
        <div class="recipe-meta-bottom">
          <div class="recipe-details">
            <span>${icons.flame}${recipe.calories} ккал</span>
            <span>${icons.chart}${recipe.difficulty}</span>
          </div>
          <span class="recipe-open">${icons.arrow}</span>
        </div>
      </div>
    </article>`;
}

function renderRecipes() {
  const filtered = getFilteredRecipes();
  const activeMood = moods.find(mood => mood.id === state.mood);
  resultsCount.textContent = `${filtered.length} ${plural(filtered.length, ["рецепт", "рецепта", "рецептов"])}`;
  recipesTitle.textContent = state.favoritesOnly ? "Ваше избранное" : state.mood === "all" ? "Рецепты для вашего момента" : `Настроение: ${activeMood.label.toLowerCase()}`;
  recipeGrid.innerHTML = filtered.map(recipeCard).join("");
  emptyState.hidden = filtered.length !== 0;
  favoritesFilter.setAttribute("aria-pressed", String(state.favoritesOnly));
}

function updateFavoritesCount() {
  favoritesCount.textContent = favorites.size;
  document.getElementById("favorites-nav").setAttribute("aria-label", `Показать избранные рецепты, сохранено: ${favorites.size}`);
}

function syncModalFavorite() {
  const button = document.getElementById("modal-favorite");
  if (!button || !currentRecipeId) return;
  const active = favorites.has(currentRecipeId);
  button.classList.toggle("button-primary", active);
  button.classList.toggle("button-ghost", !active);
  button.setAttribute("aria-pressed", String(active));
  button.querySelector("span").textContent = active ? "В избранном" : "В избранное";
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
}

function toggleFavorite(id) {
  const recipe = recipes.find(item => item.id === id);
  if (!recipe) return;
  const adding = !favorites.has(id);
  if (adding) favorites.add(id);
  else favorites.delete(id);
  saveFavorites();
  updateFavoritesCount();
  renderRecipes();
  syncModalFavorite();
  showToast(adding ? `«${recipe.title}» в избранном` : `«${recipe.title}» удалён из избранного`);
}

function openRecipe(id) {
  const recipe = recipes.find(item => item.id === id);
  if (!recipe) return;
  currentRecipeId = id;
  const active = favorites.has(id);
  modalContent.innerHTML = `
    <div class="modal-layout">
      <div class="modal-image-panel">
        <img class="modal-image" src="${recipe.image}" alt="${recipe.title}" />
        <div class="modal-image-caption"><span>Mood Kitchen</span><p>${recipe.note}</p></div>
      </div>
      <div class="modal-content">
        <span class="recipe-category">${recipe.category}</span>
        <h2>${recipe.title}</h2>
        <p class="modal-description">${recipe.description}</p>
        <div class="modal-stats">
          <div class="modal-stat"><strong>${recipe.time} мин</strong><span>Время</span></div>
          <div class="modal-stat"><strong>${recipe.calories} ккал</strong><span>Порция</span></div>
          <div class="modal-stat"><strong>${recipe.difficulty}</strong><span>Сложность</span></div>
        </div>
        <div class="modal-actions">
          <button class="button ${active ? "button-primary" : "button-ghost"}" id="modal-favorite" type="button" data-favorite="${recipe.id}" aria-pressed="${active}">${icons.heart}<span>${active ? "В избранном" : "В избранное"}</span></button>
          <button class="button button-ghost" id="modal-random" type="button">Ещё идея</button>
        </div>
        <section class="modal-section">
          <h3>Ингредиенты</h3>
          <ul class="ingredient-list">${recipe.ingredients.map(ingredient => `<li><label><input type="checkbox" /><span>${ingredient}</span></label></li>`).join("")}</ul>
        </section>
        <section class="modal-section">
          <h3>Приготовление</h3>
          <ol class="step-list">${recipe.steps.map(step => `<li>${step}</li>`).join("")}</ol>
        </section>
      </div>
    </div>`;
  if (!recipeDialog.open) recipeDialog.showModal();
  document.body.style.overflow = "hidden";
  recipeDialog.scrollTop = 0;
}

function openRandomRecipe() {
  const pool = getFilteredRecipes();
  const available = pool.length ? pool : recipes;
  const recipe = available[Math.floor(Math.random() * available.length)];
  openRecipe(recipe.id);
}

function resetFilters() {
  state.mood = "all";
  state.query = "";
  state.sort = "popular";
  state.favoritesOnly = false;
  searchInput.value = "";
  sortSelect.value = "popular";
  renderMoods();
  renderRecipes();
}

moodList.addEventListener("click", event => {
  const button = event.target.closest("[data-mood]");
  if (!button) return;
  const nextMood = button.dataset.mood;
  state.mood = state.mood === nextMood && nextMood !== "all" ? "all" : nextMood;
  state.favoritesOnly = false;
  renderMoods();
  renderRecipes();
  document.getElementById("recipes").scrollIntoView({ behavior: "smooth", block: "start" });
});

recipeGrid.addEventListener("click", event => {
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) {
    event.stopPropagation();
    toggleFavorite(favorite.dataset.favorite);
    return;
  }
  const card = event.target.closest(".recipe-card");
  if (card) openRecipe(card.dataset.id);
});

recipeGrid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.classList.contains("recipe-card")) {
    event.preventDefault();
    openRecipe(event.target.dataset.id);
  }
});

searchInput.addEventListener("input", event => {
  state.query = event.target.value;
  renderRecipes();
});

sortSelect.addEventListener("change", event => {
  state.sort = event.target.value;
  renderRecipes();
});

favoritesFilter.addEventListener("click", () => {
  state.favoritesOnly = !state.favoritesOnly;
  renderRecipes();
});

document.getElementById("favorites-nav").addEventListener("click", () => {
  state.favoritesOnly = true;
  state.mood = "all";
  state.query = "";
  searchInput.value = "";
  renderMoods();
  renderRecipes();
  document.getElementById("recipes").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("random-recipe").addEventListener("click", openRandomRecipe);
document.getElementById("reset-filters").addEventListener("click", resetFilters);
document.getElementById("close-dialog").addEventListener("click", () => recipeDialog.close());

recipeDialog.addEventListener("click", event => {
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) {
    toggleFavorite(favorite.dataset.favorite);
    return;
  }
  if (event.target.closest("#modal-random")) {
    openRandomRecipe();
    return;
  }
  if (event.target === recipeDialog) {
    const rect = recipeDialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) recipeDialog.close();
  }
});

recipeDialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  currentRecipeId = null;
});

document.getElementById("current-year").textContent = new Date().getFullYear();
renderMoods();
renderRecipes();
updateFavoritesCount();
