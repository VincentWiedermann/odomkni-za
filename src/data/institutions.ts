// ZAPOJENÉ INŠTITÚCIE – nová inštitúcia = nový blok.
// lat/lng = GPS súradnice (z nich sa robí aj odkaz do Google Máp), web = hlavná stránka inštitúcie.
export const institutions = [
  { slug: 'nova-synagoga', name: 'Nová synagóga', lat: 49.2248056, lng: 18.7371143,
    web: 'https://novasynagoga.sk/',
    desc: { sk: 'Synagógu z medzivojnového obdobia navrhol svetoznámy architekt Peter Behrens a patrí k najvýznamnejším stavbám svojho druhu v Európe. Od roku 2011 ju občianske združenie Truc sphérique postupne obnovuje s pomocou dobrovoľníkov a darcov. Dnes je tu centrum súčasného umenia s výstavami, podujatiami a kaviarňou.',
      en: 'This interwar synagogue was designed by the world-renowned architect Peter Behrens and is one of the most important buildings of its kind in Europe. Since 2011 the civic association Truc sphérique has been gradually restoring it with the help of volunteers and donors. Today it is a centre for contemporary art with exhibitions, events and a café.',
      uk: 'Синагогу міжвоєнного періоду спроєктував всесвітньо відомий архітектор Петер Беренс, і вона належить до найвизначніших споруд такого типу в Європі. З 2011 року громадська організація Truc sphérique поступово відновлює її за допомогою волонтерів і донорів. Сьогодні тут працює центр сучасного мистецтва з виставками, подіями та кав’ярнею.' } },
  { slug: 'povazska-galeria', name: 'Považská galéria umenia', lat: 49.2245803, lng: 18.7426047,
    web: 'https://www.pgu.sk/',
    desc: { sk: 'Galéria vznikla v roku 1976 a od 90. rokov sa zameriava najmä na súčasné umenie: inštalácie, objekty a videoumenie. Okrem dočasných výstav tu nájdeš stálu expozíciu Vincenta Hložníka v podkroví a Prvé múzeum intermédií, ocenené cenou Biela kocka.',
      en: 'The gallery was founded in 1976 and since the 1990s has focused mainly on contemporary art: installations, objects and video art. Besides temporary exhibitions, you’ll find a permanent exhibition of Vincent Hložník’s work in the attic and the First Museum of Intermedia, which won the Biela kocka (White Cube) award.',
      uk: 'Галерея виникла 1976 року і з 1990-х зосереджується передусім на сучасному мистецтві: інсталяціях, об’єктах і відеомистецтві. Крім тимчасових виставок, тут є постійна експозиція Вінцента Гложніка на горищі та Перший музей інтермедіа, відзначений премією «Білий куб» (Biela kocka).' } },
  { slug: 'rosenfeldov-palac', name: 'Rosenfeldov palác', lat: 49.2251916, lng: 18.7374392,
    web: 'https://rosenfeldovpalac.sk/',
    desc: { sk: 'Secesný palác dal v roku 1907 postaviť žilinský bankár Ignác Rosenfeld. Dodnes si zachoval pôvodné interiéry vrátane vitráží, štukovej výzdoby a mramorového schodiska. Dnes je to kultúrne centrum s výstavami, prednáškami, koncertmi a filmovými večermi a v podkroví je expozícia o histórii žilinského bábkového divadla.',
      en: 'This Art Nouveau palace was built in 1907 for the Žilina banker Ignác Rosenfeld. It has kept its original interiors, including stained glass, stucco decoration and a marble staircase. Today it is a cultural centre with exhibitions, lectures, concerts and film evenings, and the attic houses an exhibition on the history of Žilina’s puppet theatre.',
      uk: 'Палац у стилі сецесії збудували 1907 року на замовлення жилінського банкіра Ігнаца Розенфельда. Він досі зберіг оригінальні інтер’єри, зокрема вітражі, ліпнину та мармурові сходи. Сьогодні це культурний центр із виставками, лекціями, концертами та кіновечорами, а на горищі розміщена експозиція про історію жилінського лялькового театру.' } },
  { slug: 'mestske-divadlo', name: 'Mestské divadlo', lat: 49.2240731, lng: 18.7411992,
    web: 'https://divadlozilina.eu/',
    desc: { sk: 'Divadlo vzniklo v roku 1992 ako prvé neštátne profesionálne repertoárové divadlo na Slovensku. Sídli v bielej neoklasicistickej budove z roku 1941. Stály súbor hrá najmä súčasné hry, často v slovenskej premiére, ale aj netradične spracovanú klasiku.',
      en: 'The theatre was founded in 1992 as the first non-state professional repertory theatre in Slovakia. It is housed in a white neoclassical building from 1941. Its permanent ensemble mainly performs contemporary plays, often as Slovak premieres, as well as unconventional takes on the classics.',
      uk: 'Театр заснували 1992 року як перший недержавний професійний репертуарний театр у Словаччині. Він розташований у білій неокласичній будівлі 1941 року. Постійна трупа грає переважно сучасні п’єси, часто у словацькій прем’єрі, а також нетрадиційно поставлену класику.' } },
  { slug: 'dom-umenia-fatra', name: 'Dom umenia Fatra', lat: 49.2225308, lng: 18.7383912,
    web: 'https://skozilina.sk/',
    desc: { sk: 'Dom umenia Fatra je domovskou koncertnou sálou Štátneho komorného orchestra Žilina. Konajú sa tu koncerty klasickej hudby a vystúpenia komorných súborov a priestory sa prenajímajú aj na ďalšie podujatia.',
      en: 'Dom umenia Fatra (Fatra House of Arts) is the home concert hall of the State Chamber Orchestra Žilina. It hosts classical music concerts and chamber ensemble performances, and its spaces are also rented out for other events.',
      uk: 'Дім мистецтв «Фатра» (Dom umenia Fatra) — це головна концертна зала Державного камерного оркестру Жиліни. Тут відбуваються концерти класичної музики та виступи камерних ансамблів, а приміщення також здають в оренду для інших заходів.' } }
];
