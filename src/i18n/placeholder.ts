import sk from './sk';

// Pomocník pre jazyky bez hotového prekladu: každá stránka dostane len nadpis a zástupný text.
// Keď budeš prekladať, skopíruj štruktúru zo sk.ts a tento pomocník už nepoužívaj.
export function placeholderLanguage(text: string, titles: Record<string, string>, ui: Record<string, any>) {
  const pages: Record<string, any> = {};
  for (const key of Object.keys(sk.pages)) pages[key] = { title: titles[key] ?? key, lead: text, sections: [] };
  return { ui: { nav: sk.ui.nav, ph: text, ...ui }, pages };
}
