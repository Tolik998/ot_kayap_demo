/**
 * DEMO menu for "Ot Kauap" — invented for the client presentation. Realistic
 * positions/prices for a Karaganda shashlik takeaway. Surfaced in the UI with
 * an explicit "demo menu" banner. Names stay in canonical Russian; UI is
 * bilingual via next-intl messages. Unsplash photo URLs are validated post-build.
 */

export interface MenuItem {
  name: string;
  price: number;
  note?: string;
  premium?: boolean;
  image?: string;
}

export interface MenuCategory {
  id: string;
  labelKey: string;
  image: string;
  items: MenuItem[];
}

// Curated Unsplash photography (validated after build).
export const IMG = {
  hero: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=1920&q=80',
  flame:
    'https://images.unsplash.com/photo-1544025162-d76694265947?w=1400&q=80',
  lamb:
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80',
  beef:
    'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1200&q=80',
  chicken:
    'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=1200&q=80',
  sausages:
    'https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?w=1200&q=80',
  lyulya:
    'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=1200&q=80',
  raw: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=1200&q=80',
  steaks:
    'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=1200&q=80',
  assorti:
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80',
  sides:
    'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=1200&q=80',
  sauces:
    'https://images.unsplash.com/photo-1607330289024-1535c6b4e1c1?w=1200&q=80',
  drinks:
    'https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=1200&q=80',
} as const;

export const menu: MenuCategory[] = [
  {
    id: 'lamb',
    labelKey: 'lamb',
    image: IMG.lamb,
    items: [
      { name: 'Курдюк', price: 1800 },
      { name: 'Баранина классическая', price: 2500, premium: true, image: IMG.lamb },
      { name: 'Бараньи рёбра', price: 2800 },
      { name: 'Антрекот из баранины', price: 2900 },
    ],
  },
  {
    id: 'beef',
    labelKey: 'beef',
    image: IMG.beef,
    items: [
      { name: 'Говядина классическая', price: 2300 },
      { name: 'Говяжий стейк на шпажке', price: 2700 },
    ],
  },
  {
    id: 'chicken',
    labelKey: 'chicken',
    image: IMG.chicken,
    items: [
      { name: 'Куриная печень', price: 1300 },
      { name: 'Куриные крылышки', price: 1400 },
      { name: 'Куриное филе', price: 1500 },
      { name: 'Куриные окорочка', price: 1500 },
    ],
  },
  {
    id: 'sausages',
    labelKey: 'sausages',
    image: IMG.lyulya,
    items: [
      { name: 'Колбаски куриные', price: 1700 },
      { name: 'Колбаски из баранины', price: 1900 },
      { name: 'Колбаски из говядины', price: 1900 },
    ],
  },
  {
    id: 'lyulya',
    labelKey: 'lyulya',
    image: IMG.lyulya,
    items: [
      { name: 'Кофте (котлеты на углях)', price: 1500 },
      { name: 'Люля-кебаб из говядины', price: 1600 },
      { name: 'Люля-кебаб из баранины', price: 1700, premium: true, image: IMG.lyulya },
    ],
  },
  {
    id: 'raw',
    labelKey: 'raw',
    image: IMG.raw,
    items: [
      { name: 'Шашлык из курицы замаринованный', price: 4200, note: '1 кг · сырой навынос' },
      { name: 'Люля-кебаб сырой', price: 5200, note: '1 кг · навынос' },
      { name: 'Шашлык из говядины замаринованный', price: 6000, note: '1 кг · сырой навынос' },
      { name: 'Шашлык из баранины замаринованный', price: 6500, note: '1 кг · сырой навынос' },
    ],
  },
  {
    id: 'steaks',
    labelKey: 'steaks',
    image: IMG.steaks,
    items: [
      { name: 'Стейк из говяжьей вырезки', price: 5500 },
      { name: 'Стейк Рибай на углях', price: 5900, premium: true, image: IMG.steaks },
    ],
  },
  {
    id: 'assorti',
    labelKey: 'assorti',
    image: IMG.assorti,
    items: [
      { name: 'Ассорти мини', price: 9900, note: 'на 2–3 человек' },
      { name: 'Ассорти Ot Kauap', price: 18900, premium: true, note: 'баранина, говядина, курица, колбаски, овощи гриль', image: IMG.assorti },
    ],
  },
  {
    id: 'sides',
    labelKey: 'sides',
    image: IMG.sides,
    items: [
      { name: 'Зелень / лук', price: 350 },
      { name: 'Лепёшка', price: 400 },
      { name: 'Рис плов', price: 1000 },
      { name: 'Картофель по-деревенски', price: 1100 },
      { name: 'Овощи гриль', price: 1200 },
    ],
  },
  {
    id: 'sauces',
    labelKey: 'sauces',
    image: IMG.sauces,
    items: [
      { name: 'Кетчуп', price: 350 },
      { name: 'Барбекю', price: 350 },
      { name: 'Чесночный', price: 350 },
      { name: 'Острый', price: 350 },
    ],
  },
  {
    id: 'drinks',
    labelKey: 'drinks',
    image: IMG.drinks,
    items: [
      { name: 'Вода 0,5 л', price: 350 },
      { name: 'Чай чёрный / зелёный', price: 400 },
      { name: 'Лимонад в ассортименте 0,5 л', price: 600 },
      { name: 'Морс домашний', price: 600 },
    ],
  },
];

// ─────────────────────────── SIGNATURE ───────────────────────────

export interface Signature {
  name: string;
  price: number;
  descKey: string;
  image: string;
  premium?: boolean;
  note?: string;
}

export const signatureDishes: Signature[] = [
  { name: 'Шашлык из баранины', price: 2500, descKey: 'lamb', image: IMG.lamb, premium: true },
  { name: 'Люля-кебаб', price: 1700, descKey: 'lyulya', image: IMG.lyulya },
  { name: 'Ассорти Ot Kauap', price: 18900, descKey: 'assorti', image: IMG.assorti, premium: true },
  { name: 'Стейк Рибай на углях', price: 5900, descKey: 'steak', image: IMG.steaks, premium: true },
];
