import { site } from '../config';
// Anglický preklad podľa sk.ts – pri zmene slovenského textu uprav aj tento súbor.
const card = `player passport (${site.card})`;
export default {
  ui: {
    nav: ['how', 'rules', 'map', 'institutions', 'faq'],
    register: 'Join', prof: 'Prof.', back: 'Back to institutions',
    mapLink: 'Open in maps', webLink: 'Institution website',
    partnersH: 'In cooperation with',
    ph: 'Coming soon.', menu: 'Menu', langs: 'Language',
    notFound: { title: 'Page not found', lead: 'The address is wrong or the page no longer exists.', home: 'Back to home' },
    // Ceny (úvod a Ako to funguje): places = 1.–3. miesto, all = darčeky pre všetkých
    prizes: {
      h: 'What you can win',
      places: [
        {
          place: '1st place',
          title: 'Golden Key to Žilina',
          items: [
            '2 theatre tickets',
            'guided tour of Rosenfeldov palác',
            'dinner voucher for Izakaya',
            'laundry perfume',
            'socks',
            'beanie',
            'balm',
            'hip flask',
            'thermos',
            'sweets'
          ]
        },
        {
          place: '2nd place',
          items: [
            '2 theatre tickets',
            'dinner voucher for Streetfoodie',
            'sweets',
            'laundry perfume',
            'bookmark',
            'socks'
          ]
        },
        {
          place: '3rd place',
          items: [
            '2 theatre tickets',
            'sweets',
            'laundry perfume',
            'bookmark',
            'socks'
          ]
        }
      ],
      all: {
        h: 'Gifts for all participants',
        items: [
          'bookmark',
          'sweets'
        ]
      }
    },
    footer: 'A project of the Institute of Mediamatics and Cultural Heritage, University of Žilina.'
  },
  pages: {
    home: {
      title: site.name,
      lead: 'A city game for first-year students: visit cultural venues in Žilina, complete tasks and collect stickers.',
      stepsH: 'How it works', stepsMore: 'All the steps in detail',
      steps: [
        { h: 'Join', p: `Pick up your ${card} to collect your stickers in.` },
        { h: 'Visit the stations', p: 'Cultural institutions and landmarks in Žilina.' },
        { h: 'Complete the task', p: 'A question or a puzzle is waiting for you at every station.' },
        { h: 'Collect stickers', p: 'For every completed task you get a sticker for your passport.' }
      ]
    },
    about: { title: 'About', lead: `${site.name} (Unlock Žilina) helps first-year students find their way around Žilina and discover its cultural heritage through a game.`,
      sections: [
        { h: 'Why a game', p: 'Getting to know culture and history doesn’t have to be passive. A game turns it into an experience and a chance to meet new people.' },
        { h: 'Who is behind it', p: 'Students of the Institute of Mediamatics and Cultural Heritage, University of Žilina, together with the city’s cultural institutions.' }] },
    how: { title: 'How it works', lead: 'From picking up your passport to the main prize – the whole game in six steps.',
      journey: [
        { h: 'Pick up your passport', p: 'You pick up your player passport in person. {How to do it|register}' },
        { h: 'Visit the stations', p: 'Five cultural institutions in the centre of Žilina are waiting for you. You choose the order, just come during their opening hours. You’ll find them all on the {map|map}.' },
        { h: 'Complete the task', p: 'At each station there’s a question, a puzzle or a detail to find. Keep your phone in your pocket, you can’t use it while solving tasks. If you get it wrong, you can try again.' },
        { h: 'Collect stickers', p: 'For a correct answer you get the station’s sticker to put in your passport. Your goal is to collect all five.', stickers: true },
        { h: 'Hand in your passport', p: 'Once you have all the stickers, hand your passport in to the organisers. The time is recorded to the minute.' },
        { h: 'Win', p: 'The first three people to hand in a complete passport win prizes, and the winner also gets the Golden Key to Žilina. Everyone who finishes the game gets a certificate, and we’ll give your passport back as a souvenir once the results are in.', prize: true }
      ],
      tipsH: 'Good to know',
      tips: [
        'You can visit the stations with friends, but everyone needs their own passport.',
        'If a station charges admission, you get a discount when you show your passport.',
        'Follow each institution’s visitor rules and the instructions of its staff.',
        'You’ll find all the details on the {Rules|rules} page.'
      ],
      sections: [] },
    rules: { title: 'Rules', lead: `Rules of the ${site.name} competition.`,
      sections: [
        { h: '1. Organisers and purpose of the competition', items: [
          'The Odomkni Žilinu (Unlock Žilina) competition (the “competition”) is organised by students of the Institute of Mediamatics and Cultural Heritage, University of Žilina [names or team name] (the “organisers”).',
          'The competition is a city game. Its aim is to help students get to know the cultural institutions and cultural heritage of Žilina.',
          'The competition is held in cooperation with the following institutions (the “stations”): Nová synagóga, Považská galéria, Rosenfeldov palác, Mestské divadlo and Dom umenia Fatra.',
          'By picking up a player passport, participants confirm that they have read and agree to these rules.'] },
        { h: '2. Dates and venue', items: [
          'The competition runs from [start date and time] to [end date and time].',
          'The stations are in Žilina. Their addresses, opening hours and a map are published on the project website.',
          'A station’s task can only be completed during that institution’s opening hours [or while a member of the organising team is at the station].',
          'For serious reasons, the organisers may postpone or extend the competition. Any change will be announced on the project website and social media.'] },
        { h: '3. Who can take part', items: [
          'The competition is for first-year students of the Institute of Mediamatics and Cultural Heritage, University of Žilina [and possibly other University of Žilina students].',
          'Participation is free of charge.',
          'Participants compete individually. Stations may be visited in a group, but each participant must have their own passport and complete each task on their own.'] },
        { h: '4. The player passport and how to get it', items: [
          'Participants join the competition by picking up a player passport (the “passport”) in person.',
          'Passports can be picked up at [place, e.g. an ÚMKD room] on [dates and times].',
          'Each passport has a unique number and is non-transferable. Only the person it was issued to may compete with it.',
          'Each participant may have only one passport. A passport cannot be picked up on behalf of someone else.',
          'There are [number] passports. They are issued in the order participants come to pick them up, while stocks last.'] },
        { h: '5. How the game works', items: [
          'At each of the 5 stations a task awaits the participant, for example a question, a puzzle or finding a detail.',
          'Participants choose the order of the stations themselves.',
          'Participants show their solution to [a member of the organising team or an authorised member of the institution’s staff] at the station.',
          'For a correct solution, the participant gets the station’s sticker and sticks it in the marked place in the passport.',
          'After a wrong answer, the participant may try the task again after 10 minutes / at most 3 times.',
          'Mobile phones and the internet may not be used while solving tasks.',
          'If a task is in an exhibition with an admission fee, participants get reduced admission on showing their passport.',
          'Participants must follow the institution’s visitor rules and the instructions of its staff.'] },
        { h: '6. Handing in the passport and timing', items: [
          'Participants finish the game when their passport has stickers from all 5 stations and they hand it in to the organisers at [place] no later than [end date and time of the competition].',
          'The competition starts at the same time for all participants, so the ranking is decided by the time a complete passport is handed in.',
          'The organisers record the hand-in time, to the minute, in the passport and in the list of participants.',
          'A participant who picks up their passport later competes with the same start time as everyone else.',
          'Once the results are decided, participants get their passport back as a souvenir of the game.'] },
        { h: '7. Prizes and results', items: [
          'Prizes go to the first three participants to hand in a complete passport. You’ll find the list of prizes on the {How it works|how#ceny} page.',
          'Every participant who hands in a complete passport before the end of the competition receives a certificate. The gifts for all participants are listed on the {How it works|how#ceny} page.',
          'If two or more participants hand in their passports in the same minute, a tie-break question decides. If that does not settle it, lots are drawn.',
          'The organisers will publish the results on the project website and social media by [date]. The winner’s name will only be published with their consent.',
          'The organisers will contact the winner by email. If the prize is not claimed within [14 days], it passes to the next participant in the ranking.',
          'The prize cannot be exchanged for another.'] },
        { h: '8. Lost passports and unforeseen situations', items: [
          'If a passport is lost or destroyed, the participant may ask for a new one. Stickers from the original passport are not replaced and must be earned again.',
          'If a station is unexpectedly closed, the organisers will announce an alternative on the project website and social media so that no participant is disadvantaged.',
          'Situations not covered by these rules are decided by the organisers. Their decision is final.'] },
        { h: '9. Disqualification', p: 'The organisers will disqualify any participant who:', list: [
          'gets a sticker without completing the task, or forges a sticker,',
          'competes with another person’s passport or has more than one passport,',
          'publishes task solutions during the competition, for example on social media,',
          'breaks the institution’s visitor rules or behaves inappropriately towards its staff or the organisers.'],
          after: 'A disqualified participant is not entitled to a prize or a certificate.' },
        { h: '10. Personal data protection', items: [
          'The controller of personal data is the Institute of Mediamatics and Cultural Heritage, University of Žilina.',
          'The organisers process only the following data: first name, surname, university email, passport number and the time it was handed in.',
          'The data are used only to keep a record of participants, decide the results, hand over prizes and contact the winners.',
          'The data are kept for no longer than [3 months] after the end of the competition and are then destroyed.',
          'The winner’s name and photos from the prize-giving will only be published with the consent of the person concerned.',
          'Participants have the right to access, correct and erase their data. Contact: [email].'] },
        { h: '11. Final provisions', items: [
          'The organisers may change these rules or cancel the competition. Any change will be announced on the project website and social media.',
          'There is no legal entitlement to take part in the competition or to a prize.',
          'Questions about the competition: [organisers’ email].',
          'These rules apply from [date].'] }
      ] },
    map: { title: 'Map', lead: 'All stations in one place.', sections: [] },
    institutions: { title: 'Institutions', lead: 'The cultural institutions taking part in the game.', sections: [] },
    register: { title: 'How to join', lead: 'To take part, you’ll need a player passport. Pick it up in person from one of these teachers:',
      note: 'Send them an email to arrange when to pick up your passport.', sections: [] },
    partners: { title: 'Partners', lead: 'Thank you to the institutions supporting the game.', sections: [] },
    results: { title: 'Results', lead: 'Winners will be announced after the game ends.', sections: [] },
    faq: { title: 'FAQ', lead: '', sections: [
      { h: 'Who can take part?', p: 'The game is for first-year students of the Institute of Mediamatics and Cultural Heritage, University of Žilina.' },
      { h: 'When does the game take place?', p: 'From [start date and time] to [end date and time]. You’ll find the details on the {Rules|rules} page.' },
      { h: 'Where do I pick up the player passport?', p: 'In person from Prof. Dudáš or Prof. Pitoňáková. Their contacts are on the {How to join|register} page.' },
      { h: 'Do I have to pay admission?', p: 'It depends on the institution. If you need to pay admission to complete a task, you get a discount as a participant.' },
      { h: 'Can I play with friends?', p: 'Yes, you can visit the stations together. But everyone needs their own passport and solves the tasks on their own.' },
      { h: 'Do I have to visit the stations in a set order?', p: 'No, you choose the order yourself. You’ll find all the stations on the {map|map}.' },
      { h: 'Can I use my phone during the tasks?', p: 'No. Mobile phones and the internet may not be used while solving tasks.' },
      { h: 'What if I lose my passport?', p: 'You can ask for a new passport in person. More information on the {Rules|rules} page.' }] },
    contact: { title: 'Contact', lead: `Write to us: ${site.email}`, sections: [] },
    privacy: { title: 'Privacy', lead: 'Information on how we process personal data will be added.', sections: [] }
  }
};
