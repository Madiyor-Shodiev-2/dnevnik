import type { Lang } from '../i18n/lang';
import type { CountryId, Gender } from '../engine/types';

export interface CountryDef {
  id: CountryId;
  flag: string;
  name: Record<Lang, string>;
  /** Language suggested when this country is picked. */
  lang: Lang;
  /**
   * Money inside the engine is in "game dollars" (US price level).
   * `rate` converts it to a local amount that feels right for local prices and salaries
   * (a purchasing-power style rate, not the exchange rate).
   */
  currency: { symbol: string; rate: number; before: boolean; round: number };
  conscription: boolean;
  /** University entrance exam, as people there call it. */
  exam: string;
  names: Record<Gender, string[]>;
}

const C = (d: CountryDef) => d;

export const COUNTRY_DEFS: Record<CountryId, CountryDef> = {
  us: C({
    id: 'us', flag: '🇺🇸', lang: 'en',
    name: { en: 'USA', ru: 'США', uz: 'AQSh', es: 'EE. UU.', pt: 'EUA', de: 'USA', tr: 'ABD', fr: 'États-Unis' },
    currency: { symbol: '$', rate: 1, before: true, round: 1 },
    conscription: false,
    exam: 'SAT',
    names: {
      m: ['James', 'Noah', 'Liam', 'Ethan', 'Lucas', 'Oliver', 'Henry', 'Jack', 'Leo', 'Samuel', 'Daniel', 'Mason'],
      f: ['Emma', 'Olivia', 'Mia', 'Grace', 'Lily', 'Chloe', 'Ella', 'Sophie', 'Ruby', 'Ava', 'Hannah', 'Nora'],
    },
  }),
  ru: C({
    id: 'ru', flag: '🇷🇺', lang: 'ru',
    name: { en: 'Russia', ru: 'Россия', uz: 'Rossiya', es: 'Rusia', pt: 'Rússia', de: 'Russland', tr: 'Rusya', fr: 'Russie' },
    currency: { symbol: '₽', rate: 30, before: false, round: 10 },
    conscription: true,
    exam: 'ЕГЭ',
    names: {
      m: ['Алексей', 'Дмитрий', 'Иван', 'Максим', 'Артём', 'Никита', 'Сергей', 'Михаил', 'Андрей', 'Павел', 'Егор', 'Кирилл'],
      f: ['Анна', 'Мария', 'Екатерина', 'Ольга', 'Дарья', 'Алина', 'Полина', 'Виктория', 'Ксения', 'Софья', 'Вера', 'Лиза'],
    },
  }),
  uz: C({
    id: 'uz', flag: '🇺🇿', lang: 'uz',
    name: { en: 'Uzbekistan', ru: 'Узбекистан', uz: "O'zbekiston", es: 'Uzbekistán', pt: 'Uzbequistão', de: 'Usbekistan', tr: 'Özbekistan', fr: 'Ouzbékistan' },
    currency: { symbol: "so'm", rate: 2800, before: false, round: 1000 },
    conscription: true,
    exam: 'DTM test',
    names: {
      m: ['Aziz', 'Bekzod', 'Jasur', 'Sardor', 'Otabek', 'Diyor', 'Shoxrux', 'Javohir', 'Sanjar', "Ulug'bek", 'Akmal', 'Rustam'],
      f: ['Madina', 'Dilnoza', 'Malika', 'Nilufar', 'Shahnoza', 'Gulnora', 'Zarina', 'Sevara', 'Kamola', 'Mohira', 'Lola', 'Feruza'],
    },
  }),
  tr: C({
    id: 'tr', flag: '🇹🇷', lang: 'tr',
    name: { en: 'Turkey', ru: 'Турция', uz: 'Turkiya', es: 'Turquía', pt: 'Turquia', de: 'Türkei', tr: 'Türkiye', fr: 'Turquie' },
    currency: { symbol: '₺', rate: 25, before: false, round: 10 },
    conscription: true,
    exam: 'YKS',
    names: {
      m: ['Mehmet', 'Mustafa', 'Ahmet', 'Emre', 'Burak', 'Can', 'Yusuf', 'Kerem', 'Murat', 'Ali', 'Efe', 'Hakan'],
      f: ['Zeynep', 'Elif', 'Ayşe', 'Fatma', 'Merve', 'Esra', 'Defne', 'Ebru', 'Selin', 'Büşra', 'Ece', 'Derya'],
    },
  }),
  de: C({
    id: 'de', flag: '🇩🇪', lang: 'de',
    name: { en: 'Germany', ru: 'Германия', uz: 'Germaniya', es: 'Alemania', pt: 'Alemanha', de: 'Deutschland', tr: 'Almanya', fr: 'Allemagne' },
    currency: { symbol: '€', rate: 1.1, before: false, round: 1 },
    conscription: false,
    exam: 'Abitur',
    names: {
      m: ['Lukas', 'Leon', 'Finn', 'Jonas', 'Paul', 'Felix', 'Maximilian', 'Elias', 'Tim', 'Jan', 'Moritz', 'Niklas'],
      f: ['Mia', 'Hannah', 'Lea', 'Lena', 'Anna', 'Emilia', 'Marie', 'Laura', 'Sophie', 'Clara', 'Johanna', 'Lina'],
    },
  }),
  br: C({
    id: 'br', flag: '🇧🇷', lang: 'pt',
    name: { en: 'Brazil', ru: 'Бразилия', uz: 'Braziliya', es: 'Brasil', pt: 'Brasil', de: 'Brasilien', tr: 'Brezilya', fr: 'Brésil' },
    currency: { symbol: 'R$', rate: 2.5, before: true, round: 1 },
    conscription: false,
    exam: 'ENEM',
    names: {
      m: ['João', 'Pedro', 'Lucas', 'Gabriel', 'Mateus', 'Rafael', 'Gustavo', 'Thiago', 'Bruno', 'Felipe', 'Davi', 'Caio'],
      f: ['Maria', 'Ana', 'Júlia', 'Beatriz', 'Larissa', 'Camila', 'Fernanda', 'Gabriela', 'Letícia', 'Mariana', 'Bianca', 'Lívia'],
    },
  }),
  es: C({
    id: 'es', flag: '🇪🇸', lang: 'es',
    name: { en: 'Spain', ru: 'Испания', uz: 'Ispaniya', es: 'España', pt: 'Espanha', de: 'Spanien', tr: 'İspanya', fr: 'Espagne' },
    currency: { symbol: '€', rate: 0.9, before: false, round: 1 },
    conscription: false,
    exam: 'EBAU',
    names: {
      m: ['Hugo', 'Martín', 'Lucas', 'Pablo', 'Daniel', 'Alejandro', 'Javier', 'Diego', 'Sergio', 'Álvaro', 'Carlos', 'Mario'],
      f: ['Lucía', 'Sofía', 'Martina', 'María', 'Paula', 'Julia', 'Elena', 'Carmen', 'Laura', 'Alba', 'Noa', 'Irene'],
    },
  }),
  fr: C({
    id: 'fr', flag: '🇫🇷', lang: 'fr',
    name: { en: 'France', ru: 'Франция', uz: 'Fransiya', es: 'Francia', pt: 'França', de: 'Frankreich', tr: 'Fransa', fr: 'France' },
    currency: { symbol: '€', rate: 1, before: false, round: 1 },
    conscription: false,
    exam: 'Bac',
    names: {
      m: ['Gabriel', 'Louis', 'Raphaël', 'Jules', 'Adam', 'Lucas', 'Hugo', 'Arthur', 'Nathan', 'Théo', 'Paul', 'Tom'],
      f: ['Louise', 'Emma', 'Jade', 'Alice', 'Chloé', 'Léa', 'Manon', 'Camille', 'Inès', 'Zoé', 'Clara', 'Juliette'],
    },
  }),
};

export function country(id: CountryId | undefined): CountryDef {
  return COUNTRY_DEFS[id ?? 'us'] ?? COUNTRY_DEFS.us;
}

export function randomName(c: CountryId, gender: Gender, r: number): string {
  const pool = country(c).names[gender];
  return pool[Math.floor(r * pool.length) % pool.length];
}

/** Formats an amount of game dollars in the country's currency, e.g. "12 600 000 so'm", "$1,200". */
export function money(amount: number, c: CountryId): string {
  const cur = country(c).currency;
  const v = Math.round((amount * cur.rate) / cur.round) * cur.round;
  const abs = Math.abs(v).toLocaleString('en-US').replace(/,/g, cur.before ? ',' : ' ');
  const s = cur.before ? `${cur.symbol}${abs}` : `${abs} ${cur.symbol}`;
  return v < 0 ? `-${s}` : s;
}

/** Replaces "$1,234" written in content texts with the local currency. */
export function localizeMoney(text: string, c: CountryId): string {
  if (c === 'us') return text;
  return text.replace(/\$([\d,]+)/g, (_, n: string) => money(Number(n.replace(/,/g, '')), c));
}
