/** Adds translations to src/i18n/content/<lang>.ts: `npx tsx scripts/i18n-apply.ts <lang> missing.tsv lines.txt` (one line per key, same order). */
import { readFileSync, writeFileSync } from 'fs';
import { TABLES } from '../src/i18n/tables';
const [lang, keysFile, linesFile] = process.argv.slice(2);
const keys = readFileSync(keysFile, 'utf8').trim().split('\n').map((l) => l.split('\t')[0]);
const lines = readFileSync(linesFile, 'utf8').replace(/\n$/, '').split('\n');
if (keys.length !== lines.length) throw new Error(`${lang}: ${lines.length} lines for ${keys.length} keys`);
const table = { ...TABLES[lang] };
keys.forEach((k, i) => (table[k] = lines[i].replace(/\\n/g, '\n')));
const body = Object.entries(table).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n');
writeFileSync(`src/i18n/content/${lang}.ts`, `// Keys match i18n-source (npm run i18n:extract). [m|f] = form for male|female hero.\nconst t: Record<string, string> = {\n${body}\n};\nexport default t;\n`);
console.log(lang, keys.length, 'added');
