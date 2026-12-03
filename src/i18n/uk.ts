import { site } from '../config';
import { placeholderLanguage } from './placeholder';

// Krátke popisy (menu, tlačidlá) sú predbežne preložené – daj ich skontrolovať niekomu, kto vie po ukrajinsky.
export default placeholderLanguage(
  'When the Slovak site is finished, put the Ukrainian translation here.',
  { home: site.name, about: 'Про проєкт', how: 'Як це працює', rules: 'Правила', map: 'Мапа', institutions: 'Установи',
    register: 'Реєстрація', partners: 'Партнери', results: 'Результати', faq: 'Часті запитання', contact: 'Контакти', privacy: 'Захист даних' },
  { register: 'Зареєструватися', formBtn: 'Відкрити реєстраційну форму', back: 'Назад до установ',
    mapLink: 'Відкрити на мапі', webLink: 'Вебсайт установи', menu: 'Меню', langs: 'Мова',
    footer: 'Проєкт Інституту медіаматики та культурної спадщини Жилінського університету в Жиліні.' }
);
