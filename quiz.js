// Невеликий демонстраційний каталог. Категорії аудиторії — редакційні добірки.
const catalog = [
  [
    "Містер Бін на відпочинку",
    90,
    0,
    0,
    2,
    "Комедія",
    "Містер Бін їде до Канн. Підійде, коли хочеться легкого гумору без довгих діалогів.",
  ],
  [
    "Паддінгтон",
    95,
    0,
    2,
    2,
    "Пригоди",
    "Ведмедик із Перу шукає дім у Лондоні. Тепла історія для спільного перегляду.",
  ],
  [
    "Історія іграшок",
    81,
    0,
    1,
    3,
    "Анімація",
    "Дві іграшки змагаються за увагу господаря. Коротка пригода про дружбу й суперництво.",
  ],
  [
    "Мій сусід Тоторо",
    86,
    0,
    2,
    0,
    "Анімація",
    "Дві сестри знайомляться з лісовим духом. Повільна розповідь для спокійного вечора.",
  ],
  [
    "Король Лев",
    88,
    0,
    1,
    2,
    "Анімація",
    "Левеня Сімба шукає власний шлях. Музична пригода, яку можна дивитися разом.",
  ],
  [
    "Рататуй",
    111,
    0,
    0,
    1,
    "Анімація",
    "Щур Ремі хоче стати кухарем у Парижі. Дотепна історія для вечері вдвох.",
  ],
  [
    "Назад у майбутнє",
    116,
    1,
    1,
    3,
    "Фантастика",
    "Марті опиняється в минулому. Динамічний сюжет із подорожами в часі для компанії.",
  ],
  [
    "Амелі",
    122,
    2,
    2,
    1,
    "Романтична комедія",
    "Парижанка вигадує маленькі сюрпризи для інших. Затишна історія для двох.",
  ],
  [
    "Шоу Трумена",
    103,
    1,
    2,
    0,
    "Драма",
    "Герой помічає дивні збіги у своєму місті. Фільм дає привід поміркувати про свободу вибору.",
  ],
  [
    "Готель «Ґранд Будапешт»",
    99,
    2,
    0,
    3,
    "Комедія",
    "Консьєрж і його помічник потрапляють у детективну історію. Для любителів іронії та симетрії.",
  ],
].map(([title, minutes, audience, mood, company, genre, description]) => ({
  title,
  minutes,
  audience,
  mood,
  company,
  genre,
  description,
}));
const form = document.querySelector("#quiz");
const heading = document.querySelector("#result-title");
const change = document.querySelector(".change");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = new FormData(form);
  const [mood, time, company, age] = ["mood", "time", "who", "age"].map((key) =>
    Number(values.get(key)),
  );
  const limit = [90, 120, Infinity, Infinity][time];
  const score = (f) =>
    Number(f.mood === mood) * 4 +
    Number(f.company === company) * 2 +
    Number(time === 2 && f.minutes > 120);
  const picks = catalog
    .filter((f) => f.minutes <= limit && f.audience <= (company === 2 ? 0 : age))
    .sort((a, b) => score(b) - score(a))
    .slice(0, 2);
  document.querySelectorAll("#results article").forEach((card, index) => {
    const film = picks[index];
    card.querySelector("h3").textContent = film.title;
    card.querySelector(".meta").textContent = film.genre + " · " + film.minutes + " хв";
    card.querySelector(".summary").textContent = film.description;
    const link = card.querySelector("a");
    link.href = "https://www.justwatch.com/ua/search?q=" + encodeURIComponent(film.title);
    link.title = "Де дивитися — " + film.title;
    link.setAttribute("aria-label", "Де дивитися — " + film.title);
  });
  heading.textContent = "Рекомендації для тебе";
  change.hidden = false;
  heading.focus({ preventScroll: true });
  document.querySelector("#results").scrollIntoView();
});
change.addEventListener("click", () => document.querySelector("#question").focus());
