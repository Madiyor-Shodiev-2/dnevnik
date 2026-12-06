import type { L } from '../i18n/lang';
import type { WearSlot } from '../engine/types';

export interface SlotSpec {
  /** Number of slots this piece of clothing adds. */
  count: number;
  /** Largest item size that fits (1 tiny .. 4 large). */
  maxSize: number;
}

export interface ItemDef {
  id: string;
  name: L;
  /** 1 tiny (key, ring) · 2 small (phone, wallet) · 3 medium (book, bottle) · 4 large (guitar) — large needs both hands. */
  size: 1 | 2 | 3 | 4;
  icon: string;
  wear?: WearSlot;
  provides?: SlotSpec;
  /** Illegal things get you arrested in a search. */
  illegal?: boolean;
  value?: number;
}

const l = (en: string, ru: string, uz: string): L => ({ en, ru, uz });

const list: ItemDef[] = [
  // Clothing that adds space
  { id: 'jeans', name: l('Jeans', 'Джинсы', 'Jinsi shim'), size: 3, icon: '👖', wear: 'legs', provides: { count: 4, maxSize: 2 }, value: 40 },
  { id: 'trousers', name: l('Suit trousers', 'Брюки', 'Klassik shim'), size: 3, icon: '👖', wear: 'legs', provides: { count: 4, maxSize: 2 }, value: 80 },
  { id: 'shorts', name: l('Shorts', 'Шорты', 'Shortik'), size: 2, icon: '🩳', wear: 'legs', provides: { count: 2, maxSize: 2 }, value: 15 },
  { id: 'prison_uniform', name: l('Prison uniform', 'Тюремная роба', 'Qamoqxona kiyimi'), size: 3, icon: '🦺', wear: 'legs', provides: { count: 2, maxSize: 1 }, value: 0 },
  { id: 'tshirt', name: l('T-shirt', 'Футболка', 'Futbolka'), size: 2, icon: '👕', wear: 'torso', value: 10 },
  { id: 'shirt', name: l('Shirt', 'Рубашка', "Ko'ylak"), size: 2, icon: '👔', wear: 'torso', provides: { count: 1, maxSize: 1 }, value: 30 },
  { id: 'belt', name: l('Belt with pouches', 'Ремень с подсумками', 'Xaltachali kamar'), size: 2, icon: '🎗️', wear: 'waist', provides: { count: 2, maxSize: 1 }, value: 25 },
  { id: 'jacket', name: l('Jacket', 'Куртка', 'Kurtka'), size: 3, icon: '🧥', wear: 'outer', provides: { count: 4, maxSize: 2 }, value: 90 },
  { id: 'coat', name: l('Long coat', 'Пальто', 'Palto'), size: 3, icon: '🧥', wear: 'outer', provides: { count: 6, maxSize: 2 }, value: 200 },
  { id: 'shoulder_bag', name: l('Shoulder bag', 'Сумка через плечо', 'Yelkaga osiladigan sumka'), size: 3, icon: '👜', wear: 'shoulder', provides: { count: 5, maxSize: 3 }, value: 60 },
  { id: 'school_bag', name: l('School backpack', 'Школьный рюкзак', 'Maktab ryukzagi'), size: 3, icon: '🎒', wear: 'back', provides: { count: 6, maxSize: 3 }, value: 30 },
  { id: 'backpack', name: l('Backpack', 'Рюкзак', 'Ryukzak'), size: 4, icon: '🎒', wear: 'back', provides: { count: 10, maxSize: 4 }, value: 70 },

  // Things
  { id: 'rattle', name: l('Rattle', 'Погремушка', 'Shaqildoq'), size: 1, icon: '🪇' },
  { id: 'teddy', name: l('Teddy bear', 'Плюшевый мишка', "Ayiqcha o'yinchoq"), size: 2, icon: '🧸' },
  { id: 'ball', name: l('Football', 'Футбольный мяч', "Futbol to'pi"), size: 3, icon: '⚽', value: 20 },
  { id: 'book', name: l('Book', 'Книга', 'Kitob'), size: 3, icon: '📕', value: 10 },
  { id: 'diary', name: l('Diary', 'Дневник', 'Kundalik'), size: 2, icon: '📓' },
  { id: 'phone', name: l('Phone', 'Телефон', 'Telefon'), size: 2, icon: '📱', value: 300 },
  { id: 'wallet', name: l('Wallet', 'Кошелёк', 'Hamyon'), size: 2, icon: '👛', value: 20 },
  { id: 'keys', name: l('Home keys', 'Ключи от дома', 'Uy kalitlari'), size: 1, icon: '🔑' },
  { id: 'car_keys', name: l('Car keys', 'Ключи от машины', 'Mashina kaliti'), size: 1, icon: '🚗' },
  { id: 'ring', name: l('Wedding ring', 'Обручальное кольцо', 'Nikoh uzugi'), size: 1, icon: '💍', value: 500 },
  { id: 'gold_watch', name: l('Gold watch', 'Золотые часы', 'Oltin soat'), size: 1, icon: '⌚', value: 5000 },
  { id: 'photo', name: l('Old photo', 'Старая фотография', 'Eski surat'), size: 1, icon: '🖼️' },
  { id: 'love_letter', name: l('Love letter', 'Любовное письмо', 'Sevgi maktubi'), size: 1, icon: '💌' },
  { id: 'flowers', name: l('Flowers', 'Цветы', 'Gullar'), size: 3, icon: '💐', value: 15 },
  { id: 'condom', name: l('Condom', 'Презерватив', 'Prezervativ'), size: 1, icon: '🎈' },
  { id: 'cigarettes', name: l('Cigarettes', 'Сигареты', 'Sigaret'), size: 2, icon: '🚬', value: 3 },
  { id: 'lighter', name: l('Lighter', 'Зажигалка', 'Zajigalka'), size: 1, icon: '🔥' },
  { id: 'vodka', name: l('Bottle of vodka', 'Бутылка водки', 'Bir shisha aroq'), size: 3, icon: '🍾', value: 10 },
  { id: 'medicine', name: l('Medicine', 'Лекарства', 'Dori'), size: 1, icon: '💊', value: 20 },
  { id: 'knife', name: l('Knife', 'Нож', 'Pichoq'), size: 2, icon: '🔪', illegal: true },
  { id: 'gun', name: l('Pistol', 'Пистолет', "To'pponcha"), size: 3, icon: '🔫', illegal: true, value: 800 },
  { id: 'lockpick', name: l('Lockpicks', 'Отмычки', 'Shovqinsiz ochqich'), size: 1, icon: '🗝️', illegal: true },
  { id: 'drugs', name: l('Bag of drugs', 'Пакетик с наркотиками', 'Bir paket giyohvand modda'), size: 1, icon: '🧪', illegal: true },
  { id: 'shiv', name: l('Shiv', 'Заточка', 'Charxlangan temir'), size: 1, icon: '🗡️', illegal: true },
  { id: 'cash', name: l('Bundle of cash', 'Пачка денег', 'Bir dasta pul'), size: 2, icon: '💵', value: 10000 },
  { id: 'laptop', name: l('Laptop', 'Ноутбук', 'Noutbuk'), size: 3, icon: '💻', value: 1000 },
  { id: 'guitar', name: l('Guitar', 'Гитара', 'Gitara'), size: 4, icon: '🎸', value: 400 },
  { id: 'diploma', name: l('Diploma', 'Диплом', 'Diplom'), size: 3, icon: '📜' },
  { id: 'passport', name: l('Passport', 'Паспорт', 'Pasport'), size: 2, icon: '🛂' },
  { id: 'medal', name: l('Medal', 'Медаль', 'Medal'), size: 1, icon: '🎖️' },
];

for (const i of list) i.name.k = `item.${i.id}`;

export const ITEMS: Record<string, ItemDef> = Object.fromEntries(list.map((i) => [i.id, i]));

export function item(id: string): ItemDef {
  const d = ITEMS[id];
  if (!d) throw new Error(`Unknown item: ${id}`);
  return d;
}
