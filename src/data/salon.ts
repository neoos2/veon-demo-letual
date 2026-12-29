// Salon facts for the homepage. Source: veon/client.json (contacts, C-102…C-113, C-125). Prices are quoted from C-108…C-110 only.
export const salon = {
  name: "L'etual",
  address: "м. Львів, вул. І. Франка, 50",
  street: "вул. І. Франка, 50",
  city: "Львів",
  hoursDays: "пн–сб",
  hoursTime: "10:00–20:00",
  dayOff: "нд — вихідний",
  phones: [
    { href: "tel:+380984410434", label: "(098) 441 04 34", e164: "+380984410434" },
    { href: "tel:+380322257141", label: "(032) 225-71-41", e164: "+380322257141" },
  ],
  email: "letualsalon@gmail.com",
  instagram: "https://www.instagram.com/letualsalon/",
  direct: "https://ig.me/m/letualsalon",
  facebook: "https://www.facebook.com/letualsalon/",
  booking: "https://beautyprosoftware.com/b/425883",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, вулиця Івана Франка, 50"),
} as const;

export const mainPhone = salon.phones[0];

export interface PriceRow { name: string; price: string; }
export interface PriceTab { id: string; title: string; rows: PriceRow[]; }

export const priceTabs: PriceTab[] = [
  {
    id: "hair",
    title: "Волосся",
    rows: [
      { name: "Стрижка модельна жіноча з укладкою", price: "1200–3000 грн" },
      { name: "Фарбування коренів фарбами L'Oréal", price: "від 2500 грн" },
      { name: "Мелірування", price: "4500–13000 грн" },
      { name: "Укладка L'Oréal", price: "800–1400 грн" },
      { name: "Зачіска вечірня / весільна", price: "від 1500 / 2500 грн" },
    ],
  },
  {
    id: "face",
    title: "Обличчя й макіяж",
    rows: [
      { name: "Макіяж денний", price: "1300 грн" },
      { name: "Чистка обличчя", price: "від 1300 грн" },
    ],
  },
  {
    id: "nails",
    title: "Нігті",
    rows: [
      { name: "Манікюр гігієнічний", price: "600 грн" },
      { name: "Педикюр апаратний", price: "800 грн" },
      { name: "Гель-лак Shellac", price: "500 грн" },
    ],
  },
  {
    id: "massage",
    title: "Масаж",
    rows: [{ name: "Масаж класичний", price: "900 грн" }],
  },
  {
    id: "men-kids",
    title: "Чоловікам і дітям",
    rows: [
      { name: "Чоловіча стрижка під машинку", price: "700 грн" },
      { name: "Чоловіча стрижка модельна", price: "850–1100 грн" },
      { name: "Дитяча стрижка до 5 років", price: "500–600 грн" },
    ],
  },
];

export const brands = [
  "L'Oréal Professionnel", "Kerastase", "Olaplex", "ORising", "Lanza", "CND",
  "Gehwol", "MAC", "Artistic", "Masura", "Physio-Therm", "Suda", "Carita",
];

export const futurePages = ["Послуги", "Ціни", "Команда", "Акції", "Сертифікати"];
export const FUTURE_NOTE = "Розділ у розробці";

/** Tone scale: section id, colourist level, tone name, section name. */
export const tones = [
  { id: "hero", level: 3, tone: "темний шатен", section: "Початок" },
  { id: "prices", level: 5, tone: "світлий шатен", section: "Ціни" },
  { id: "expertise", level: 7, tone: "русявий", section: "Експертиза" },
  { id: "offers", level: 9, tone: "дуже світлий блонд", section: "Сертифікати й акції" },
  { id: "visit", level: 10, tone: "найсвітліший блонд", section: "Контакти" },
] as const;
