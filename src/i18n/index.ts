import { languages } from '../config';
import sk from './sk';
import en from './en';
import uk from './uk';

// Nový jazyk: pridaj súbor <code>.ts, importuj ho tu a doplň do zoznamu v src/config.ts
export const dict: Record<string, any> = { sk, en, uk };
export const defaultLang = languages[0].code;

// Adresa stránky v danom jazyku, vždy s lomkou na konci: href('en', 'mapa') -> /en/mapa/
export const href = (lang: string, path = '') => {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return (lang === defaultLang ? '' : '/' + lang) + '/' + (clean ? clean + '/' : '');
};
