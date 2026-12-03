// ZAPOJENÉ INŠTITÚCIE – nová inštitúcia = nový blok.
// lat/lng = GPS súradnice (z nich sa robí aj odkaz do Google Máp), web = hlavná stránka inštitúcie.
export const institutions = [
  { slug: 'nova-synagoga', name: 'Nová synagóga', lat: 49.2248056, lng: 18.7371143,
    web: 'https://novasynagoga.sk/',
    desc: { sk: 'Synagógu z medzivojnového obdobia navrhol svetoznámy architekt Peter Behrens a patrí k najvýznamnejším stavbám svojho druhu v Európe. Od roku 2011 ju občianske združenie Truc sphérique postupne obnovuje s pomocou dobrovoľníkov a darcov. Dnes je tu centrum súčasného umenia s výstavami, podujatiami a kaviarňou.' } },
  { slug: 'povazska-galeria', name: 'Považská galéria umenia', lat: 49.2245803, lng: 18.7426047,
    web: 'https://www.pgu.sk/',
    desc: { sk: 'Galéria vznikla v roku 1976 a od 90. rokov sa zameriava najmä na súčasné umenie: inštalácie, objekty a videoumenie. Okrem dočasných výstav tu nájdeš stálu expozíciu Vincenta Hložníka v podkroví a Prvé múzeum intermédií, ocenené cenou Biela kocka.' } },
  { slug: 'rosenfeldov-palac', name: 'Rosenfeldov palác', lat: 49.2251916, lng: 18.7374392,
    web: 'https://rosenfeldovpalac.sk/',
    desc: { sk: 'Secesný palác dal v roku 1907 postaviť žilinský bankár Ignác Rosenfeld. Dodnes si zachoval pôvodné interiéry vrátane vitráží, štukovej výzdoby a mramorového schodiska. Dnes je to kultúrne centrum s výstavami, prednáškami, koncertmi a filmovými večermi a v podkroví je expozícia o histórii žilinského bábkového divadla.' } },
  { slug: 'mestske-divadlo', name: 'Mestské divadlo', lat: 49.2240731, lng: 18.7411992,
    web: 'https://divadlozilina.eu/',
    desc: { sk: 'Divadlo vzniklo v roku 1992 ako prvé neštátne profesionálne repertoárové divadlo na Slovensku. Sídli v bielej neoklasicistickej budove z roku 1941. Stály súbor hrá najmä súčasné hry, často v slovenskej premiére, ale aj netradične spracovanú klasiku.' } },
  { slug: 'dom-umenia-fatra', name: 'Dom umenia Fatra', lat: 49.2225308, lng: 18.7383912,
    web: 'https://skozilina.sk/',
    desc: { sk: 'Dom umenia Fatra je domovskou koncertnou sálou Štátneho komorného orchestra Žilina. Konajú sa tu koncerty klasickej hudby a vystúpenia komorných súborov a priestory sa prenajímajú aj na ďalšie podujatia.' } }
];
