// ZÁKLADNÉ NASTAVENIA WEBU – upravuj tu.
export const site = {
  name: 'Odomkni Žilinu',       // názov projektu
  card: 'súťažnícky pas',      // názov fyzického pasu (v EN/UK sa uvádza v zátvorke)
  prize: '200 €',               // hlavná cena (ešte nepotvrdená)
  // kto vydáva súťažnícke pasy (zobrazí sa na stránke Zapojenie; titul „prof.“ je v textoch jazyka)
  passContacts: [
    { name: 'Dudáš', email: 'milos.dudas@umkd.uniza.sk' },
    { name: 'Pitoňáková', email: 'slavka.pitonakova@umkd.uniza.sk' }
  ],
  email: 'kontakt@example.com'  // kontakt (zástupný)
};

// JAZYKY – prvý v zozname je hlavný (bez predpony v adrese), ostatné sú na /en/, /uk/ ...
// ready: false = preklad ešte nie je hotový, vyhľadávače takú verziu neindexujú.
// Ak jazyk zo zoznamu vymažeš, jeho stránky sa vôbec nevytvoria a zmizne aj z prepínača.
// Texty jazyka sú v src/i18n/<code>.ts
export const languages = [
  { code: 'sk', short: 'SK', label: 'Slovenčina', ready: true },
  { code: 'en', short: 'EN', label: 'English', ready: true },
  { code: 'uk', short: 'UK', label: 'Українська', ready: false }
];

// Kľúč stránky -> adresa (rovnaká pre všetky jazyky)
export const slugs = {
  home: '', about: 'o-projekte', how: 'ako-to-funguje', rules: 'pravidla', map: 'mapa',
  institutions: 'institucie', register: 'registracia', partners: 'partneri',
  results: 'vysledky', faq: 'faq', contact: 'kontakt', privacy: 'ochrana-udajov'
};
