import { site } from '../config';
const todo = 'Doplníme po schválení pravidiel.';
export default {
  ui: {
    nav: ['how', 'rules', 'map', 'institutions', 'faq'],
    register: 'Zapojiť sa', prof: 'prof.', back: 'Späť na inštitúcie',
    mapLink: 'Otvoriť na mape', webLink: 'Webstránka inštitúcie',
    partnersH: 'V spolupráci s',
    ph: 'Doplníme.', menu: 'Menu', langs: 'Jazyk',
    notFound: { title: 'Stránka sa nenašla', lead: 'Adresa je nesprávna alebo stránka už neexistuje.', home: 'Späť na úvod' },
    footer: 'Projekt Ústavu mediamatiky a kultúrneho dedičstva, Žilinská univerzita v Žiline.'
  },
  pages: {
    home: {
      title: site.name,
      lead: 'Mestská hra pre prvákov: navštív kultúrne miesta v Žiline, splň úlohy a zbieraj nálepky.',
      stepsH: 'Ako to funguje',
      steps: [
        { h: 'Zapoj sa', p: 'Vyzdvihni si súťažnícky pas, do ktorého budeš zbierať nálepky.' },
        { h: 'Navštív stanovištia', p: 'Kultúrne inštitúcie a pamiatky v Žiline.' },
        { h: 'Splň úlohu', p: 'Na každom stanovišti čaká otázka alebo hádanka.' },
        { h: 'Zbieraj nálepky', p: 'Za každú splnenú úlohu dostaneš nálepku do pasu.' }
      ],
      prize: { h: 'Hlavná cena', p: `Kto splní všetky úlohy ako prvý, vyhráva ${site.prize} (suma sa ešte potvrdí). Úspešní účastníci dostanú certifikát.` }
    },
    about: { title: 'O projekte', lead: `${site.name} pomáha prvákom zorientovať sa v Žiline a objaviť jej kultúrne dedičstvo cez hru.`,
      sections: [
        { h: 'Prečo hra', p: 'Spoznávanie kultúry a histórie nemusí byť pasívne. Hra z nej robí zážitok a príležitosť spoznať nových ľudí.' },
        { h: 'Kto za tým stojí', p: 'Študenti Ústavu mediamatiky a kultúrneho dedičstva ŽU v spolupráci s kultúrnymi inštitúciami mesta.' }] },
    how: { title: 'Ako to funguje', lead: 'Súťažnícky pas, stanovištia, úlohy a nálepky.',
      sections: [
        { h: 'Súťažnícky pas', p: 'Každý účastník dostane súťažnícky pas s miestami na nálepky a QR kódom na tento web.' },
        { h: 'Stanovištia a úlohy', p: 'Na každom stanovišti splníš úlohu a získaš nálepku s motívom danej inštitúcie.' },
        { h: 'Víťaz', p: 'Vyhráva ten, kto v najkratšom čase splní všetky úlohy a odovzdá vyplnený pas.' }] },
    rules: { title: 'Pravidlá', lead: 'Úplné pravidlá zverejníme pred začiatkom hry.',
      sections: ['Termín a čas', 'Registrácia a podmienky účasti', 'Poradie stanovíšť', 'Kontrola odpovedí a meranie času', 'Vyhodnotenie a rovnaký čas', 'Strata pasu', 'Technické problémy', 'Diskvalifikácia'].map(h => ({ h, p: todo })) },
    map: { title: 'Mapa', lead: 'Všetky stanovištia na jednom mieste.', sections: [] },
    institutions: { title: 'Inštitúcie', lead: 'Kultúrne inštitúcie, ktoré sa do hry zapojili.', sections: [] },
    register: { title: 'Ako sa zapojiť', lead: 'Pre zapojenie do aktivity budeš potrebovať súťažnícky pas. Vyzdvihni si ho osobne u jedného z vyučujúcich:',
      note: 'Napíš im e-mail a dohodnite sa, kedy si pas vyzdvihneš.', sections: [] },
    partners: { title: 'Partneri', lead: 'Ďakujeme inštitúciám, ktoré hru podporujú.', sections: [] },
    results: { title: 'Výsledky', lead: 'Víťazov zverejníme po skončení hry.', sections: [] },
    faq: { title: 'Časté otázky', lead: '', sections: [
      { h: 'Kto sa môže zapojiť?', p: 'Hra je určená predovšetkým prvákom ÚMKD. Podmienky upresníme.' },
      { h: 'Musím platiť vstupné?', p: 'Snažíme sa dohodnúť bezplatný alebo zvýhodnený vstup. Upresníme.' },
      { h: 'Čo ak stratím pas?', p: todo }] },
    contact: { title: 'Kontakt', lead: `Napíš nám: ${site.email}`, sections: [] },
    privacy: { title: 'Ochrana údajov', lead: 'Informácie o spracovaní osobných údajov doplníme.', sections: [] }
  }
};
