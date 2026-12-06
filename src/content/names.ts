import type { Lang } from '../i18n/lang';
import type { Gender } from '../engine/types';

const NAMES: Record<Lang, Record<Gender, string[]>> = {
  en: {
    m: ['James', 'Noah', 'Liam', 'Ethan', 'Lucas', 'Oliver', 'Henry', 'Jack', 'Leo', 'Samuel', 'Daniel', 'Adam'],
    f: ['Emma', 'Olivia', 'Mia', 'Grace', 'Lily', 'Chloe', 'Ella', 'Sophie', 'Ruby', 'Alice', 'Hannah', 'Nora'],
  },
  ru: {
    m: ['Алексей', 'Дмитрий', 'Иван', 'Максим', 'Артём', 'Никита', 'Сергей', 'Михаил', 'Андрей', 'Павел', 'Егор', 'Тимур'],
    f: ['Анна', 'Мария', 'Екатерина', 'Ольга', 'Дарья', 'Алина', 'Полина', 'Виктория', 'Ксения', 'Софья', 'Вера', 'Лиза'],
  },
  uz: {
    m: ['Aziz', 'Bekzod', 'Jasur', 'Sardor', 'Otabek', 'Diyor', 'Shoxrux', 'Javohir', 'Sanjar', 'Ulug\'bek', 'Akmal', 'Rustam'],
    f: ['Madina', 'Dilnoza', 'Malika', 'Nilufar', 'Shahnoza', 'Gulnora', 'Zarina', 'Sevara', 'Kamola', 'Mohira', 'Lola', 'Feruza'],
  },
};

export function randomName(lang: Lang, gender: Gender, r: number): string {
  const pool = NAMES[lang][gender];
  return pool[Math.floor(r * pool.length) % pool.length];
}
