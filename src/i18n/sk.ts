import { site } from '../config';
export default {
  ui: {
    nav: ['how', 'rules', 'map', 'institutions', 'faq'],
    register: 'Zapojiť sa', prof: 'prof.', back: 'Späť na inštitúcie',
    mapLink: 'Otvoriť na mape', webLink: 'Webstránka inštitúcie',
    partnersH: 'V spolupráci s',
    ph: 'Doplníme.', menu: 'Menu', langs: 'Jazyk',
    notFound: { title: 'Stránka sa nenašla', lead: 'Adresa je nesprávna alebo stránka už neexistuje.', home: 'Späť na úvod' },
    // Ceny (úvod a Ako to funguje): places = 1.–3. miesto, all = darčeky pre všetkých
    prizes: {
      h: 'Čo môžeš vyhrať',
      places: [
        {
          place: '1. miesto',
          title: 'Zlatý kľúč k Žiline',
          items: [
            '2 vstupenky do divadla',
            'komentovaná prehliadka v Rosenfeldovom paláci',
            'voucher na večeru do Izakaya',
            'parfém na pranie',
            'ponožky',
            'čiapka',
            'balzam',
            'ploskačka',
            'termoska',
            'sladkosti'
          ]
        },
        {
          place: '2. miesto',
          items: [
            '2 vstupenky do divadla',
            'voucher na večeru do Streetfoodie',
            'sladkosti',
            'parfém na pranie',
            'záložka',
            'ponožky'
          ]
        },
        {
          place: '3. miesto',
          items: [
            '2 vstupenky do divadla',
            'sladkosti',
            'parfém na pranie',
            'záložka',
            'ponožky'
          ]
        }
      ],
      all: {
        h: 'Darčeky pre všetkých účastníkov',
        items: [
          'záložka',
          'sladkosti'
        ]
      }
    },
    footer: 'Projekt Ústavu mediamatiky a kultúrneho dedičstva, Žilinská univerzita v Žiline.'
  },
  pages: {
    home: {
      title: site.name,
      lead: 'Mestská hra pre prvákov: navštív kultúrne miesta v Žiline, splň úlohy a zbieraj nálepky.',
      stepsH: 'Ako to funguje', stepsMore: 'Všetky kroky podrobne',
      steps: [
        { h: 'Zapoj sa', p: 'Vyzdvihni si súťažnícky pas, do ktorého budeš zbierať nálepky.' },
        { h: 'Navštív stanovištia', p: 'Kultúrne inštitúcie a pamiatky v Žiline.' },
        { h: 'Splň úlohu', p: 'Na každom stanovišti čaká otázka alebo hádanka.' },
        { h: 'Zbieraj nálepky', p: 'Za každú splnenú úlohu dostaneš nálepku do pasu.' }
      ]
    },
    about: { title: 'O projekte', lead: `${site.name} pomáha prvákom zorientovať sa v Žiline a objaviť jej kultúrne dedičstvo cez hru.`,
      sections: [
        { h: 'Prečo hra', p: 'Spoznávanie kultúry a histórie nemusí byť pasívne. Hra z nej robí zážitok a príležitosť spoznať nových ľudí.' },
        { h: 'Kto za tým stojí', p: 'Študenti Ústavu mediamatiky a kultúrneho dedičstva ŽU v spolupráci s kultúrnymi inštitúciami mesta.' }] },
    // Ako to funguje: journey = kroky hry (stickers: true = ukáže nálepky, prize: true = zvýraznený krok), tips = „Dobré vedieť“
    how: { title: 'Ako to funguje', lead: 'Od vyzdvihnutia pasu až po hlavnú cenu – celá hra v šiestich krokoch.',
      journey: [
        { h: 'Vyzdvihni si pas', p: 'Súťažnícky pas si vyzdvihneš osobne. {Ako na to|register}' },
        { h: 'Navštív stanovištia', p: 'Čaká ťa 5 kultúrnych inštitúcií v centre Žiliny. Poradie si zvolíš sám, len prídi počas ich otváracích hodín. Všetky nájdeš na {mape|map}.' },
        { h: 'Splň úlohu', p: 'Na každom stanovišti ťa čaká otázka, hádanka alebo hľadanie detailu. Mobil nechaj vo vrecku, pri riešení ho nemôžeš používať. Ak sa pomýliš, môžeš to skúsiť znova.' },
        { h: 'Zbieraj nálepky', p: 'Za správne riešenie dostaneš nálepku stanovišťa a nalepíš si ju do pasu. Tvojím cieľom je mať všetkých päť.', stickers: true },
        { h: 'Odovzdaj pas', p: 'Keď máš všetky nálepky, odovzdaj pas organizátorom. Čas odovzdania sa zapíše s presnosťou na minútu.' },
        { h: 'Vyhraj', p: 'Prví traja, ktorí odovzdajú kompletný pas, získajú ceny a víťaz aj Zlatý kľúč k Žiline. Každý, kto hru dokončí, dostane certifikát a pas mu po vyhodnotení vrátime na pamiatku.', prize: true }
      ],
      tipsH: 'Dobré vedieť',
      tips: [
        'Na stanovištia môžeš ísť s kamarátmi, každý však potrebuje vlastný pas.',
        'Ak sa na stanovišti platí vstupné, po ukázaní pasu máš zľavu.',
        'Dodržiavaj návštevný poriadok inštitúcií a pokyny ich zamestnancov.',
        'Všetky podrobnosti nájdeš na stránke {Pravidlá|rules}.'
      ],
      sections: [] },
    // Pravidlá: items = číslovaný zoznam, list = odrážky, p/after = odsek pred/za zoznamom.
    // Text v [hranatých zátvorkách] je nedoplnený údaj a na stránke sa zvýrazní.
    rules: { title: 'Pravidlá', lead: `Pravidlá súťaže ${site.name}.`,
      sections: [
        { h: '1. Organizátor a účel súťaže', items: [
          'Súťaž Odomkni Žilinu (ďalej „súťaž“) organizujú študenti Ústavu mediamatiky a kultúrneho dedičstva Žilinskej univerzity v Žiline [mená alebo názov tímu] (ďalej „organizátori“).',
          'Súťaž je mestská hra. Jej cieľom je pomôcť študentom spoznať kultúrne inštitúcie a kultúrne dedičstvo Žiliny.',
          'Súťaž prebieha v spolupráci s týmito inštitúciami (ďalej „stanovištia“): Nová synagóga, Považská galéria, Rosenfeldov palác, Mestské divadlo a Dom umenia Fatra.',
          'Vyzdvihnutím súťažníckeho pasu účastník potvrdzuje, že sa s pravidlami oboznámil a súhlasí s nimi.'] },
        { h: '2. Termín a miesto konania', items: [
          'Súťaž sa koná od [dátum a čas začiatku] do [dátum a čas konca].',
          'Stanovištia sú v Žiline. Ich adresy, otváracie hodiny a mapa sú zverejnené na webe projektu.',
          'Úlohu na stanovišti je možné splniť len počas otváracích hodín danej inštitúcie [alebo v čase, keď je na stanovišti člen organizačného tímu].',
          'Zo závažných dôvodov môžu organizátori termín posunúť alebo predĺžiť. Zmenu oznámia na webe a sociálnych sieťach projektu.'] },
        { h: '3. Kto sa môže zapojiť', items: [
          'Súťaž je určená študentom 1. ročníka Ústavu mediamatiky a kultúrneho dedičstva Žilinskej univerzity v Žiline [prípadne aj ďalším študentom ŽU].',
          'Účasť je bezplatná.',
          'Súťaží sa jednotlivo. Stanovištia je možné navštevovať aj v skupine, každý účastník však musí mať vlastný pas a úlohu splniť sám.'] },
        { h: '4. Súťažnícky pas a jeho vyzdvihnutie', items: [
          'Do súťaže sa účastník zapojí osobným vyzdvihnutím súťažníckeho pasu (ďalej „pas“).',
          'Pas je možné vyzdvihnúť v [miesto, napr. miestnosť ÚMKD] v termíne [dátumy a časy].',
          'Každý pas má jedinečné číslo a je neprenosný. Súťažiť s ním môže len osoba, ktorej bol vydaný.',
          'Každý účastník môže mať len jeden pas. Pas nie je možné vyzdvihnúť za inú osobu.',
          'Počet pasov je [počet] kusov. Vydávajú sa v poradí, v akom si ich účastníci prídu vyzdvihnúť, až do vyčerpania.'] },
        { h: '5. Priebeh hry', items: [
          'Na každom z 5 stanovíšť čaká na účastníka úloha, napríklad otázka, hádanka alebo hľadanie detailu.',
          'Poradie stanovíšť si účastník volí sám.',
          'Riešenie úlohy účastník ukáže [členovi organizačného tímu alebo poverenému zamestnancovi inštitúcie] na stanovišti.',
          'Za správne riešenie dostane nálepku stanovišťa. Nálepku nalepí do pasu na označené miesto.',
          'Pri nesprávnej odpovedi môže účastník skúsiť úlohu znova po 10 minútach / najviac 3-krát.',
          'Pri riešení nie je povolené používať mobilný telefón a internet.',
          'Ak je úloha v expozícii so vstupným, účastník má po predložení pasu zvýhodnený vstup.',
          'Účastník dodržiava návštevný poriadok inštitúcie a pokyny jej zamestnancov.'] },
        { h: '6. Odovzdanie pasu a meranie času', items: [
          'Hru dokončí účastník, ktorý má v pase nálepky zo všetkých 5 stanovíšť a odovzdá ho organizátorom v [miesto] najneskôr do [dátum a čas konca súťaže].',
          'Pre všetkých účastníkov platí rovnaký začiatok súťaže. O poradí preto rozhoduje čas odovzdania kompletného pasu.',
          'Čas odovzdania zapíšu organizátori do pasu aj do zoznamu účastníkov s presnosťou na minútu.',
          'Účastník, ktorý si pas vyzdvihne neskôr, súťaží s rovnakým časom začiatku ako ostatní.',
          'Po vyhodnotení dostane účastník pas späť ako spomienku na hru.'] },
        { h: '7. Výhry a vyhodnotenie', items: [
          'Ceny získajú traja účastníci, ktorí ako prví odovzdajú kompletný pas. Prehľad cien nájdeš na stránke {Ako to funguje|how#ceny}.',
          'Každý účastník, ktorý odovzdá kompletný pas do konca súťaže, dostane certifikát. Darčeky pre všetkých účastníkov sú uvedené na stránke {Ako to funguje|how#ceny}.',
          'Ak dvaja alebo viacerí účastníci odovzdajú pas v rovnakej minúte, rozhodne doplňujúca otázka. Ak ani tá nerozhodne, rozhodne žreb.',
          'Výsledky organizátori zverejnia na webe a sociálnych sieťach projektu do [dátum]. Meno víťaza zverejnia len s jeho súhlasom.',
          'Víťaza organizátori kontaktujú e-mailom. Ak si cenu neprevezme do [14 dní], cena pripadne ďalšiemu účastníkovi v poradí.',
          'Cenu nie je možné vymeniť za inú.'] },
        { h: '8. Strata pasu a nepredvídané situácie', items: [
          'Pri strate alebo zničení pasu môže účastník požiadať o nový pas. Nálepky z pôvodného pasu sa nenahrádzajú a musí ich získať znova.',
          'Ak je stanovište nečakane zatvorené, organizátori oznámia náhradné riešenie na webe a sociálnych sieťach projektu tak, aby nebol znevýhodnený žiadny účastník.',
          'O situáciách, ktoré tieto pravidlá neupravujú, rozhodujú organizátori. Ich rozhodnutie je konečné.'] },
        { h: '9. Vylúčenie zo súťaže', p: 'Organizátori vylúčia účastníka, ktorý:', list: [
          'získa nálepku bez splnenia úlohy alebo nálepku napodobní,',
          'súťaží s pasom inej osoby alebo má viac ako jeden pas,',
          'počas súťaže zverejní riešenia úloh, napríklad na sociálnych sieťach,',
          'poruší návštevný poriadok inštitúcie alebo sa nevhodne správa k jej zamestnancom či organizátorom.'],
          after: 'Vylúčený účastník nemá nárok na cenu ani certifikát.' },
        { h: '10. Ochrana osobných údajov', items: [
          'Prevádzkovateľom osobných údajov je Ústav mediamatiky a kultúrneho dedičstva Žilinskej univerzity v Žiline.',
          'Organizátori spracúvajú len tieto údaje: meno, priezvisko, univerzitný e-mail, číslo pasu a čas jeho odovzdania.',
          'Údaje slúžia len na evidenciu účastníkov, vyhodnotenie súťaže, odovzdanie cien a kontaktovanie víťazov.',
          'Údaje sa uchovávajú najdlhšie [3 mesiace] po skončení súťaže, potom sa zlikvidujú.',
          'Meno víťaza a fotografie z odovzdávania cien sa zverejnia len so súhlasom dotknutej osoby.',
          'Účastník má právo na prístup k svojim údajom, ich opravu a vymazanie. Kontakt: [e-mail].'] },
        { h: '11. Záverečné ustanovenia', items: [
          'Organizátori môžu pravidlá zmeniť alebo súťaž zrušiť. Zmenu oznámia na webe a sociálnych sieťach projektu.',
          'Na účasť v súťaži ani na cenu nie je právny nárok.',
          'Otázky k súťaži: [e-mail organizátorov].',
          'Pravidlá platia od [dátum].'] }
      ] },
    map: { title: 'Mapa', lead: 'Všetky stanovištia na jednom mieste.', sections: [] },
    institutions: { title: 'Inštitúcie', lead: 'Kultúrne inštitúcie, ktoré sa do hry zapojili.', sections: [] },
    register: { title: 'Ako sa zapojiť', lead: 'Pre zapojenie do aktivity budeš potrebovať súťažnícky pas. Vyzdvihni si ho osobne u jedného z vyučujúcich:',
      note: 'Napíš im e-mail a dohodnite sa, kedy si pas vyzdvihneš.', sections: [] },
    partners: { title: 'Partneri', lead: 'Ďakujeme inštitúciám, ktoré hru podporujú.', sections: [] },
    results: { title: 'Výsledky', lead: 'Víťazov zverejníme po skončení hry.', sections: [] },
    faq: { title: 'Časté otázky', lead: '', sections: [
      { h: 'Kto sa môže zapojiť?', p: 'Hra je určená prvákom ÚMKD.' },
      { h: 'Kedy sa hra koná?', p: 'Od [dátum a čas začiatku] do [dátum a čas konca]. Podrobnosti nájdeš na stránke {Pravidlá|rules}.' },
      { h: 'Kde si vyzdvihnem súťažnícky pas?', p: 'Osobne u prof. Dudáša alebo prof. Pitoňákovej. Kontakty nájdeš na stránke {Ako sa zapojiť|register}.' },
      { h: 'Musím platiť vstupné?', p: 'Závisí od inštitúcie. Ak je pre splnenie úlohy potrebné platiť vstupné, dostaneš ako účastník súťaže zľavu.' },
      { h: 'Môžem hrať s kamarátmi?', p: 'Áno, stanovištia môžete navštevovať spolu. Každý však potrebuje vlastný pas a úlohy rieši sám.' },
      { h: 'Musím ísť na stanovištia v určenom poradí?', p: 'Nie, poradie si zvolíš sám. Všetky stanovištia nájdeš na {mape|map}.' },
      { h: 'Môžem pri úlohách používať mobil?', p: 'Nie. Pri riešení úloh nie je povolené používať mobilný telefón ani internet.' },
      { h: 'Čo ak stratím pas?', p: 'Máš možnosť požiadať o nový pas osobne. Viac info na stránke {Pravidlá|rules}.' }] },
    contact: { title: 'Kontakt', lead: `Napíš nám: ${site.email}`, sections: [] },
    privacy: { title: 'Ochrana údajov', lead: 'Informácie o spracovaní osobných údajov doplníme.', sections: [] }
  }
};
