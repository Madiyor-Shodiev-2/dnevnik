import de from './content/de';
import es from './content/es';
import fr from './content/fr';
import pt from './content/pt';
import tr from './content/tr';

/** Translations of game content for languages that are not written inline (keyed by text key). */
export const TABLES: Partial<Record<string, Record<string, string>>> = { es, pt, de, tr, fr };
