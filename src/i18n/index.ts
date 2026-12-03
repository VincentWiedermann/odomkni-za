import { languages } from '../config';
import sk from './sk';
import en from './en';
import uk from './uk';

// Nový jazyk: pridaj súbor <code>.ts, importuj ho tu a doplň do zoznamu v src/config.ts
export const dict: Record<string, any> = { sk, en, uk };
export const defaultLang = languages[0].code;

// Predpona webu: '/' na vlastnej doméne, '/odomkni-za/' na GitHub Pages (nastaví sa pri builde cez --base).
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

// Cesta stránky v danom jazyku BEZ predpony webu (len pre vytváranie stránok): route('en', 'mapa') -> /en/mapa/
export const route = (lang: string, path = '') => {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return (lang === defaultLang ? '' : '/' + lang) + '/' + (clean ? clean + '/' : '');
};

// Odkaz na stránku, vždy s lomkou na konci: href('en', 'mapa') -> /en/mapa/ (na GitHub Pages /odomkni-za/en/mapa/)
export const href = (lang: string, path = '') => base + route(lang, path).slice(1);

// Odkaz na súbor z priečinka public/: asset('logo.png') -> /logo.png (na GitHub Pages /odomkni-za/logo.png)
export const asset = (file: string) => base + file.replace(/^\/+/, '');
