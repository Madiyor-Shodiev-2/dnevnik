import { ui } from '../src/i18n/ui';
import { LANGS } from '../src/i18n/lang';
const o: any = {}; for (const l of LANGS) o[l] = ui(l);
require('fs').writeFileSync('/tmp/ui.json', JSON.stringify(o));
