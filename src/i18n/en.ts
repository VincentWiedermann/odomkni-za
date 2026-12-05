import { site } from '../config';
// Anglický preklad podľa sk.ts – pri zmene slovenského textu uprav aj tento súbor.
const card = `player passport (${site.card})`;
const todo = 'Coming once the rules are approved.';
export default {
  ui: {
    nav: ['how', 'rules', 'map', 'institutions', 'faq'],
    register: 'Join', prof: 'Prof.', back: 'Back to institutions',
    mapLink: 'Open in maps', webLink: 'Institution website',
    partnersH: 'In cooperation with',
    ph: 'Coming soon.', menu: 'Menu', langs: 'Language',
    notFound: { title: 'Page not found', lead: 'The address is wrong or the page no longer exists.', home: 'Back to home' },
    footer: 'A project of the Institute of Mediamatics and Cultural Heritage, University of Žilina.'
  },
  pages: {
    home: {
      title: site.name,
      lead: 'A city game for first-year students: visit cultural venues in Žilina, complete tasks and collect stickers.',
      stepsH: 'How it works',
      steps: [
        { h: 'Join', p: `Pick up your ${card} to collect your stickers in.` },
        { h: 'Visit the stations', p: 'Cultural institutions and landmarks in Žilina.' },
        { h: 'Complete the task', p: 'A question or a puzzle is waiting for you at every station.' },
        { h: 'Collect stickers', p: 'For every completed task you get a sticker for your passport.' }
      ],
      prize: { h: 'Main prize', p: `The first person to complete all tasks wins ${site.prize} (amount still to be confirmed). Everyone who finishes gets a certificate.` }
    },
    about: { title: 'About', lead: `${site.name} (Unlock Žilina) helps first-year students find their way around Žilina and discover its cultural heritage through a game.`,
      sections: [
        { h: 'Why a game', p: 'Getting to know culture and history doesn’t have to be passive. A game turns it into an experience and a chance to meet new people.' },
        { h: 'Who is behind it', p: 'Students of the Institute of Mediamatics and Cultural Heritage, University of Žilina, together with the city’s cultural institutions.' }] },
    how: { title: 'How it works', lead: 'Passport, stations, tasks and stickers.',
      sections: [
        { h: 'The passport', p: `Every participant gets a ${card} with spaces for stickers and a QR code linking to this website.` },
        { h: 'Stations and tasks', p: 'At each station you complete a task and get a sticker with that institution’s motif.' },
        { h: 'The winner', p: 'The winner is whoever completes all tasks in the shortest time and hands in the completed passport.' }] },
    rules: { title: 'Rules', lead: 'The full rules will be published before the game starts.',
      sections: ['Date and time', 'Registration and eligibility', 'Order of stations', 'Checking answers and timing', 'Results and tied times', 'Lost passport', 'Technical problems', 'Disqualification'].map(h => ({ h, p: todo })) },
    map: { title: 'Map', lead: 'All stations in one place.', sections: [] },
    institutions: { title: 'Institutions', lead: 'The cultural institutions taking part in the game.', sections: [] },
    register: { title: 'How to join', lead: 'To take part, you’ll need a player passport. Pick it up in person from one of these teachers:',
      note: 'Send them an email to arrange when to pick up your passport.', sections: [] },
    partners: { title: 'Partners', lead: 'Thank you to the institutions supporting the game.', sections: [] },
    results: { title: 'Results', lead: 'Winners will be announced after the game ends.', sections: [] },
    faq: { title: 'FAQ', lead: '', sections: [
      { h: 'Who can take part?', p: 'The game is mainly for first-year students of the Institute of Mediamatics and Cultural Heritage, University of Žilina. Details will follow.' },
      { h: 'Do I have to pay admission?', p: 'We are trying to arrange free or reduced admission. Details will follow.' },
      { h: 'What if I lose my passport?', p: todo }] },
    contact: { title: 'Contact', lead: `Write to us: ${site.email}`, sections: [] },
    privacy: { title: 'Privacy', lead: 'Information on how we process personal data will be added.', sections: [] }
  }
};
