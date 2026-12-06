/** Lists texts missing from a translation table: `npx tsx scripts/i18n-missing.ts es > missing.tsv` (key<TAB>en, "*" = has a feminine Russian form). */
import { allTexts } from '../src/i18n/registry';
import { TABLES } from '../src/i18n/tables';
const lang = process.argv[2] ?? 'es';
const table = TABLES[lang] ?? {};
for (const t of allTexts()) if (t.k && !table[t.k]) console.log(`${t.k}\t${t.ruF ? '*' : ''}${t.en}`);
