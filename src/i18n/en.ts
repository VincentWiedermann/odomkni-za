import { site } from '../config';
import { placeholderLanguage } from './placeholder';

export default placeholderLanguage(
  'When the Slovak site is finished, put the English translation here.',
  { home: site.name, about: 'About', how: 'How it works', rules: 'Rules', map: 'Map', institutions: 'Institutions',
    register: 'Register', partners: 'Partners', results: 'Results', faq: 'FAQ', contact: 'Contact', privacy: 'Privacy' },
  { register: 'Register', formBtn: 'Open registration form', back: 'Back to institutions',
    mapLink: 'Open in maps', webLink: 'Institution website', menu: 'Menu', langs: 'Language',
    footer: 'Project of the Institute of Media Studies and Cultural Heritage, University of Žilina.' }
);
