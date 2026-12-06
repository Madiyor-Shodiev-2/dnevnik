// Writes every content text with its key to i18n-source.json (for translators) and prints counts.
import { writeFileSync } from 'node:fs';
import { allTexts } from '../src/i18n/registry';
import { TABLES } from '../src/i18n/tables';

const all = allTexts();
const src: Record<string, { en: string; ru: string; uz: string; ruF?: string }> = {};
for (const t of all) src[t.k!] = { en: t.en, ru: t.ru, uz: t.uz, ...(t.ruF ? { ruF: t.ruF } : {}) };
writeFileSync(process.argv[2] ?? 'i18n-source.json', JSON.stringify(src, null, 1));
const chars = all.reduce((n, t) => n + t.en.length, 0);
console.log(`texts: ${all.length}, english chars: ${chars}`);
for (const [lang, table] of Object.entries(TABLES)) {
  const missing = all.filter((t) => !table?.[t.k!]).length;
  console.log(`${lang}: ${all.length - missing}/${all.length} translated`);
}
