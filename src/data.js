// Svi sadržaji stranice na jednom mjestu. Zamijeni tekstove svojima.

export const linkovi = [
  { naziv: "Početna", to: "/#pocetna", sekcija: "pocetna" },
  { naziv: "Postupak", to: "/#postupak", sekcija: "postupak" },
  { naziv: "Blog", to: "/#blog", sekcija: "blog" },
  { naziv: "O nama", to: "/#o-nama", sekcija: "o-nama" },
  { naziv: "Kontaktirajte nas", to: "/#kontakt", sekcija: "kontakt" },
  // Privremeno skriveno iz izbornika (stranice /login i /novi-korisnik i dalje postoje). Odkomentiraj za povratak:
  // { naziv: "Prijava", to: "/login" },
  // { naziv: "Novi korisnik", to: "/novi-korisnik" },
];

// Stranica "Slike". Svaka slika: src (npr. "/images/slika-1.jpg", iz public/images),
// alt (opis slike), opis (tekst ispod slike) i po želji link (naziv = ključna riječ, to = kamo vodi).
// Dok nema "src", prikazuje se prazan okvir. Zamijeni primjere svojima.
export const slike = [
  { naslov: "Primjer slike 1", src: "", alt: "", opis: "Kratki opis uz sliku.", link: { naziv: "Postupak", to: "/postupak" } },
  { naslov: "Primjer slike 2", src: "", alt: "", opis: "Kratki opis uz sliku." },
];

// Stranica "O nama". Primjer tekstova, zamijeni svojima.
export const oNama = {
  uvod: "Geodetski ured s dugogodišnjim iskustvom. Naš cilj je da vam složen postupak objasnimo jednostavno, riješimo ga brzo i točno te da vam olakšamo rješavanje imovinskopravnih predmeta.",
  vrijednosti: [
    { naslov: "Stručnost", opis: "Ovlašteni inženjeri geodezije i suradnici s višegodišnjim iskustvom." },
    { naslov: "Jasna komunikacija", opis: "Unaprijed objašnjavamo korake, rokove i troškove te stojimo na raspolaganju za dodatne dogovore i promjene." },
    { naslov: "Točnost i rokovi", opis: "Mjerenja i geodetski elaborati izrađuju se pažljivo, odgovorno i u dogovorenom roku." },
  ],
};

// Primjer podataka, zamijeni svojima
export const kontakt = {
  tel: "+385 52 123 456",
  mob: "+385 91 234 5678",
  email: "info@geopiket.hr",
  adresa: "Ulica primjera 1, 52000 Pazin",
  oib: "00000000000 (primjer)", // izmišljeni broj za školski projekt
};

// Kartice u carouselu na stranici Usluge. "to" je adresa stranice na koju kartica vodi
// (za sada prazna stranica "Sadržaj uskoro", vidi Info.js).
export const carouselKartice = [
  { naslov: "Gradite kuću? Evo što vam je potrebno prije građevinskih radova.", to: "/info/gradevinska-dozvola" },
  { naslov: "Želite znati gdje su točno vaše međe ili ih želite ponovno označiti?", to: "/info/mede" },
  { naslov: "Imate postojeću kuću, zgradu ili pomoćni objekt koji nije ucrtan ili samo želite ažurirati podatke?", to: "/info/neucrtani-objekti" },
];

// Svaka opcija: [naziv, čemu služi, što je potrebno (odvojeno sa "; ")]
export const usluge = [
  {
    naslov: "Evidentiranje stvarnog stanja, parcelacija/spajanje čestica i drugo",
    opis: "Usklađivanje podataka u katastru i zemljišnoj knjizi sa stanjem na terenu.",
    slika: "/images/main-1-web.jpg", // smanjena kopija (1200px) originala main-1.jpg
    slikaAlt: "Granični biljeg: kameni stup s natpisom Grenzpunkt i crveno-plava obojana cijev u jesenskom lišću",
    izvor: "Izvor slike: Pixabay (pixabay.com)",
    opcije: [
      ["Elaborat evidentiranja stvarnog stanja/položaja",],
      ["Parcelacijski elaborat",],
      ["Iskolčenje međa",],
      ],
  },
  {
    naslov: "Evidentiranje podataka o zgradama / ucrtavanje zgrada na katastarskim česticama",
    opis: "Imate neucrtanu kuću, zgradu ili pomoćni objekt ili želite ažurirati podatke o svojoj zgradi?",
    slika: "/images/main-2-web.jpg", // smanjena kopija (900px) originala main-2.jpg
    slikaAlt: "Dječji crtež kuće drvenim bojicama: plavi krov, ljubičasti zidovi, žuti prozori i zelena vrata",
    izvor: "Izvor slike: Pixabay (pixabay.com)",
    opcije: [
      ["Ucrtavanje nove/postojeće zgrade",],
      ["Upisivanje akta o legalnosti zgrade",],
      ["Izmjena podataka o korištenju zgrade",],
      ["Etažni elaborat",],
    ],
  },
  {
    naslov: "Posebne geodetske podloge",
    slika: "/images/main-3-web.jpg", // smanjena kopija (1200px) originala main-3.jpg
    slikaAlt: "Hrpa starih papirnatih zemljovida i planova gradova razbacanih po tamnoj podlozi",
    izvor: "Izvor slike: Pixabay (pixabay.com)",
    opcije: [
      ["Geodetska situacija stvarnog stanja",],
      ["Geodetska situacija građevne čestice",],
      ["Geodetski snimak za legalizaciju",],
      ["Geodetska podloga za zahvat u prostoru",],
      ["Geodetski snimak izvedenog stanja",],
      ["Posebne podloge za razne svrhe",],
    ],
  },
  {
    naslov: "Ostale usluge",
    opis: "Razne geodetske usluge koje nisu navedene u prethodnim kategorijama.",
    slika: "/images/main-4-web.jpg", // smanjena kopija (1200px) originala main-4.jpg
    slikaAlt: "Dron s kamerom na popločenoj površini ispred živice",
    izvor: "Izvor slike: Pixabay (pixabay.com)",
    opcije: [
      ["Analiza i obrada podataka",],
      ["Snimanje terena dronom i izrada DOF-a",],
      ["Savjetovanje i konzultacije",],
    ],
  },
];

// Koraci postupka, od upita do predaje dokumentacije
export const koraci = [
  // "to" = stranica na koju vodi naslov kartice (bez "to" naslov nije klikabilan)
  { naslov: "Upit i ponuda", opis: "Opišite nam što vam treba i kako vam možemo pomoći. Ponudu šaljemo u roku od tjedan dana od dogovora.", to: "/#o-nama" },
  { naslov: "Teren i obrada podataka", opis: "Geodet dolazi na vašu česticu i obavlja izmjeru. Obrađujemo izmjerene podatke i radimo analizu s dostupnim arhivskim podacima katastra." },
  { naslov: "Elaborat/Podloga", opis: "Izrada elaborata ili posebnih podloga.", to: "/#blog" },
  { naslov: "Ovjera i provedba", opis: "Elaborat ovjerava nadležni katastarski ured. Nakon podnošenja zahtjeva za provedbu, katastar mijenja podatke u katastarskom operatu prema podacima iz elaborata." },
  { naslov: "Gotov proizvod", opis: "Gotovu dokumentaciju predajemo vama osobno.", to: "/#blog" },
];

// Najnoviji članak ide prvi. Datum je GGGG-MM-DD.
// Ako je slika preuzeta s tuđe stranice, dodaj članku polje izvor, npr.
//   izvor: "Izvor slike: nazivstranice.hr",
// i ono se prikaže sitno ispod gumba (isto vrijedi za kartice u "slike" niže).
export const clanci = [
  {
    naslov: "Što je to geodezija i tko su geodeti/geometri?",
    datum: "2026-01-03",
    slika: "/images/blog-1.svg",
    slikaAlt: "Ilustracija uz članak",
    izvor: "Izvor slike: Pixabay (pixabay.com)",
    sazetak: "Geodezija je znanost o mjerenju i prikazivanju Zemljine površine, a geodeti (čitaj: čarobnjaci) su stručnjaci koji se tim poslom bave.",
    tekst: [
      "Budući da je geodezija znanost, nije tek tako izraditi geodetski elaborat ili posebnu geodetsku podlogu.",
      "Geodezija je jako staro zanimanje (zemljomjerstvo) koje su prije nekoliko tisuća godina koristile drevne civilizacije Mezopotamije i Egipta. Zamislite to… Prije modernog doba, prije aviona, prije industrijske revolucije… Možda su i Rimljani davno prije izmjerili koliki teritorij mogu obuhvatiti, pa tek onda krenuli u svoje ratne pohode?",
      "Sa sigurnošću znam podatak koji sam čuo još u srednjoj školi: Egipćani su mjerili zemlju oko rijeke Nila prije i nakon što bi rijeka nabujala od oborina, da bi znali gdje se što nalazilo prije nego što je voda odnijela sve pred sobom, tko je što obrađivao u blizini, te da bi mogli izračunati nastalu štetu i tko zna što sve još…",
      "Kao što je na slici navedeno, geodet je čarobnjak koji iščitava podatke koji nisu nikome jasni, analizira navedene podatke i u stanju je sve to prenijeti strankama, a da ga one ne gledaju blijedo…",
      "U našem poslu, kao i u većini poslova, nema „samo”. To „samo” uvijek za sobom povlači puno više posla nego što se može pojmiti.",
      "Naš je posao da svim uključenim strankama, bio to investitor koji je naručio izradu elaborata ili nositelj prava na susjednim katastarskim česticama (čitaj: susjed), zaštitimo njihovo vlasništvo i posjed.",
      "Ne kažu bez veze da je dobrosusjedski odnos jedan od čimbenika sretnog života. Ne, nije ovo šala. Zamislite da ste u svađi sa susjedom oko međe… Vi tvrdite da je međa „ovdje”, a susjed s druge strane govori da nije, da je „tamo”. Nema razloga da gutate knedle kada se približavate toj međi, u nadi da se nećete opet posvađati sa susjedom zato što je, eto, kamen sa zida pao na njegovo zemljište…",
      "Kada se zna gdje su međe, kada su geodetskim elaboratom definirane, tada vam nitko ne može tvrditi drukčije samo zato što je geodet utvrdio vašu među i katastar je proveo. Napetosti su uvijek moguće i nakon toga, ali s ovjerenim elaboratom imate dokaz da je tako kako piše u njemu.",
      "Geodeti su tu da vam pomognu pročitati i shvatiti probleme i njihova rješenja vezana uz vašu česticu/parcelu. Bilo da se radi o vašoj čestici/parceli ili o susjedovoj, neovisno o tome koja je predmet radnje.",
    ],
  },

  {
    naslov: "Kada vam je potreban geodet?",
    datum: "2026-01-10",
    slika: "/images/blog-2-web.jpg", // smanjena kopija originala blog-2.jpg
    slikaAlt: "Muškarac u sivoj košulji gleda na ručni sat",
    izvor: "Izvor slike: Pixabay (pixabay.com)",
    sazetak: "Kupnja zemljišta, gradnja, dioba čestice: kratki pregled situacija.",
    tekst: [
      "Geodet je potreban kad se mijenja nešto na čestici ili u njezinim podacima: kod diobe ili spajanja čestica, gradnje i upisa zgrade.",
      "Prije kupnje zemljišta korisno je provjeriti odgovaraju li položaj, oblik i površina onima upisanima u katastru i zemljišnoj knjizi.",
      "Ucrtavate novu kuću ili imate neucrtanu postojeću kuću, zgradu ili građevinu, a želite je upisati da bude vidljiva u katastru i zemljišnoj knjizi.",
      "Želite prenamijeniti postojeću zgradu (recimo, iz garaže u stambeni prostor ili obrnuto).",
      "Naslijedili ste zemlju s kućom ili bez nje, ili kuću/zgradu bez zemlje. Geodet vam može provjeriti sve podatke vezane uz to i po zahtjevu ih ažurirati geodetskim elaboratom.",
      "Želite prenamjenu površine zemljišta (promjenu kulture korištenja), recimo iz pašnjaka u oranicu ili iz oranice u maslinik.",
      "Ima i drugih razloga zbog kojih vam je potreban geodet.",
      "Nažalost, toga postanemo svjesni tek kada postane hitno. A sve se to može riješiti na vrijeme, a da ne nastanu problemi. Ne košta malo, ali ne košta ni previše da biste imali čiste papire te se samim time lakše nosili s mogućim problemima s međama i susjedima.",
    ],
  },

  {
    naslov: "Što je to geodetski elaborat?",
    datum: "2026-02-01",
    slika: "/images/blog-3-web.webp", // smanjena kopija originala blog-3.png (WebP zbog prozirnosti)
    slikaAlt: "Žuta sjajna kugla s natpisom What (Što)",
    izvor: "Izvor slike: Pixabay (pixabay.com)",
    sazetak: "Geodetski elaborat je dokument koji sadrži geodetske mjere i podatke o položaju i obliku zemljišta ili građevine.",
    tekst: [
      "Geodetski elaborat je akt, odnosno dokument, koji mora potpisati ovlaštenik (inženjer) geodetske struke te ovjeriti nadležni katastarski ured.",
      "Ovlaštenik svojim potpisom jamči za sve podatke u elaboratu te može pravno odgovarati za eventualne štete nastale zbog netočnih podataka.",
      "Isto tako, katastarski ured svojim pečatom na elaboratu potvrđuje da je elaborat tehnički ispravan i da su podaci provjereni prema svim dostupnim arhivskim podacima katastra.",
      "Bitno je napomenuti da je geodetski plan sklon promjenama, ali geodetski elaborat je trajan dokument koji dokazuje da je neka promjena provedena s razlogom i mora se uzeti u obzir pri izradi drugih geodetskih elaborata koji obuhvaćaju okolinu tog elaborata.",
      "Evo jednog jednostavnog primjera: vaša čestica evidentirana je geodetskim elaboratom prije, recimo, pet godina. U međuvremenu je susjed odlučio evidentirati svoju česticu/parcelu geodetskim elaboratom. Budući da je vaša čestica ranije evidentirana i njezine su lomne točke službeno zabilježene u katastru, bilo koji elaborat koji dotiče vašu među mora zadržati već utvrđeni tok međe. Ako bi se međa iz nekog razloga mijenjala, vi to morate prihvatiti svojim potpisom. Inače bi se susjed (a i ovlaštenik koji je izradio taj elaborat) izložio pravnoj odgovornosti za mijenjanje službenih podataka u katastru bez vašeg pristanka.",
      "Možda zvuči nerealno, ali tako to ide s aktima/dokumentima. Od 2007. godine, kada je katastar prešao na digitalni sustav, svi su elaborati trajno pohranjeni u digitalnom obliku i dostupni su svima koji imaju pristup katastru. Samo je dio ranijih elaborata (negdje veći, negdje manji) prenesen u digitalni oblik. Posao je geodeta da sve te podatke iz prijašnjih elaborata sažme u cjelinu koja će u konačnici prikazati realno stanje čestice/parcele kroz povijest, od njezina nastanka do danas.",
      "Naravno, geodet ne zna i nema sve podatke koje biste vi mogli tražiti, ali zna gdje ih se može pronaći pa i koga pitati za potrebne informacije. Geodet je tu da vam pomogne pročitati i shvatiti probleme i njihova rješenja vezana uz vašu česticu/parcelu. Bilo da se radi o vašoj čestici/parceli ili o susjedovoj, neovisno o tome koja je predmet radnje.",
      "Ako želite saznati više o geodetskim elaboratima, slobodno na internetu pronađite vama najbliži geodetski ured i raspitajte se o svojoj nekretnini.",
      "Izrada geodetskog elaborata nije posao od samo jednog ili dva dana. Iza jednog elaborata, pa i najlakšeg mogućeg, stoji dovoljno posla da opravda svoj trošak.",
      "Nažalost, u tom poslu nema „samo”. Još u srednjoj školi nas uče da je 1 mm na planu otprilike 1 m na terenu, ovisno o mjerilu prikazivanja tih podataka.",
      "Ali nije sve tako crno, ili sivo. Geodet je tu da vam pomogne u području nekretnina kao što vam doktor pomaže s vašim zdravljem.",
      "Bilo da se radi o diobi čestice, evidentiranju stvarnog položaja ili izradi podloge za gradnju kuće, jedino to smije raditi geodet.",
    ],
  },

  {
    naslov: "Koliko traje izrada geodetskog elaborata?",
    datum: "2026-02-15",
    slika: "/images/blog-4.svg",
    slikaAlt: "Ilustracija uz članak",
    izvor: "Izvor slike: Pixabay (pixabay.com)",
    sazetak: "Ovisi o vrsti posla, količini izmjerenih podataka, vremenskim uvjetima i, naposljetku, brzini katastarskog ureda u kontroli tehničke ispravnosti elaborata.",
    tekst: [
      "Sve počinje ugovaranjem posla, nastavlja se terenskom izmjerom vaše nekretnine, obradom podataka i analizom, a privodi se kraju slaganjem elemenata elaborata. Ali to nije kraj.",
      "Jedna od obveznih radnji je terenski uviđaj, koji je definiran pravilnikom struke. Geodet je dužan pozvati sve nositelje prava na česticama koje su predmet elaborata (čitaj: susjede) na pokazivanje predloženih međa i prikupiti suglasnosti svih susjeda o tome slažu li se s prikazanim međama. Tek kad se to odradi, elaborat može ići u završnu realizaciju i biti složen do kraja. Još samo nedostaju vaša kontrola i potpisi na potrebnim potpisnim listama, pa je elaborat spreman za slanje u katastar.",
      "E, tu može doći do najvećeg zastoja. U pravilu katastar ima 30 dana da ovjeri vaš elaborat, ali to može potrajati i dulje (u pravilu je i dulje…). Kada se katastar smiluje i naš predmet ode na red, ako je elaborat tehnički ispravan, vaš će vas geodet kontaktirati da potpišete još jedan papir, a taj je papir najvažniji od svega dosad. Taj je papir zahtjev za upravni postupak za provedbu tog elaborata u katastarskom operatu. Bez toga je elaborat samo prošao provjeru tehničke ispravnosti, a svi ti podaci nisu preneseni u bazu zemljišnih podataka niti na vlasnički list i katastarski plan. Tek kad se elaborat provede, ti će podaci biti vidljivi.",
      "Znači, ako imate sreće, elaborat će biti gotov u roku od mjesec do mjesec i pol. Ako nemate sreće, bit će gotov u roku od tri mjeseca. Ako pak nemate nikakve sreće, e, tada se može čekati čak šest mjeseci i više… ali za to u pravilu nije kriv geodet, a u većini slučajeva upravo geodet prima sve kritike…",
      "Zato vas molim, nemojte biti previše ljuti na geodeta. On radi svoj posao kao i svatko drugi…",
    ],
  },

  {
    naslov: "Što je to terenski uviđaj?",
    datum: "2026-03-02",
    slika: "/images/blog-5-web.jpg", // smanjena kopija originala blog-5.png
    slikaAlt: "Crtani prikaz dvojice susjeda koji razgovaraju sjedeći u sklopivim stolicama ispred kuće",
    izvor: "Izvor slike: Pixabay (pixabay.com)",
    sazetak: "Terenski uviđaj je događaj na kojem upoznajete susjede za koje niste znali da su vam susjedi, kao i one za koje ste znali.",
    tekst: [
      "Terenski uviđaj je postupak kojim se pozivaju svi nositelji prava na predmetnim i susjednim katastarskim česticama da im se pokaže predložena međa koju je geodet rekonstruirao nakon mjerenja i analize podataka.",
      "Pozive na terenski uviđaj potrebno je slati poštom na adrese nositelja prava radi potvrde o slanju i primitku pošiljke. To znači da geodet mora sastaviti poziv za terenski uviđaj, staviti ga u omotnicu i poslati preko Hrvatske pošte. Pozivi se ne moraju slati samo ako osobno poznajete sve svoje susjede i možete od njih dobiti potpis da su suglasni s prikazanim međama. Inače, ako geodet nema potvrdu o slanju poziva, elaborat ne može biti ovjeren.",
      "Ako nema međususjedskih tenzija, terenski uviđaj u načelu prolazi glatko. Geodet označi predložene međe, susjedi pogledaju kako to izgleda i iznose svoje mišljenje, bilo to slaganje ili neslaganje.",
      "Ako se susjedi slože, onda fantastično. Međa je potvrđena i može se tako prikazati.",
      "Ako se susjedi ne slože, a ni vi se ne slažete s njihovom tvrdnjom o tome gdje bi trebala biti međa, tu uskače geodet koji će obrazložiti zašto je predložena međa tamo gdje ju je označio. Svi se argumenti saslušaju i uvaže, s obje strane. Tek kad se dođe do realnog rješenja i, po potrebi, kompromisa, međa se može smatrati definiranom. Malo tko želi pokrenuti sudski spor oko međe zato što misli da je negdje tu međa. Sudski spor košta, i to ne malo novaca.",
      "Kada se sakupe potpisi svih prisutnih i kada nitko više nema primjedbi na međe, terenski uviđaj se može smatrati gotovim i elaborat može nastaviti svojim tokom.",
    ],
  },

  {
    naslov: "Elaborat evidentiranja stvarnog stanja/položaja",
    bezSlike: true,
    sazetak: "Baza za sve što se radi u prostoru/na terenu",
    tekst: [
      "Pod stvarnim položajem katastarske čestice misli se na njezin stvarni položaj u prostoru. To ovisi o konfiguraciji terena i istančanim obilježjima na terenu (zidovi, ograde, pokosi, linije obrade tla, živice i slično), koja su bitan dio analize kojom se utvrđuje stvarni oblik čestice. Naravno, velik dio čine i prijašnji ili arhivski elaborati kojima je čestica ranije definirana i smještena u prostoru. Geodet mora uzeti u obzir sve dostupne podatke da utvrdi činjenično stanje posjeda i to vam predstavlja kao prvu verziju izgleda vaše čestice (skica izmjere). Nakon što geodet s vama utvrdi sadržaj skice i nacrta prvi nacrt međa, potrebno je pozvati sve nositelje prava na susjednim k.č. na terenski uviđaj radi utvrđivanja stvarne međe. Ako imate sreće i međa je već definirana geodetskim elaboratom, taj podatak moraju uvažiti i susjedi i katastar te međa može biti utvrđena iz tog elaborata. Arhivski elaborati od 2007. godine nadalje izrađeni su u novom koordinatnom sustavu HTRS te se smatra da su takve međe prave međe, za razliku od ranijih godina kada se koristio drukčiji koordinatni sustav, pa je za takve elaborate nužno ponoviti izmjeru i analizu zbog eventualne greške u transformaciji podataka u noviji koordinatni sustav. Nakon što se međe definitivno utvrde nakon terenskog uviđaja, elaborat evidentiranja stvarnog stanja može biti složen do kraja te predan u katastar na završnu provjeru tehničke ispravnosti te u konačnici proveden u katastarskom operatu, što u konačnici znači da je vaša čestica sada pravilno smještena u prostoru.",
      "Napominjem da je to prvi korak za bilo kakve zahvate u prostoru, kao što su izrada projektne dokumentacije za gradnju, sigurna prodaja/kupnja čestice i slično.",
    ],
  },
  {
    naslov: "Parcelacijski elaborat",
    bezSlike: true,
    sazetak: "Elaborat za diobu ili spajanje katastarskih čestica",
    tekst: [
      "Kad god bi se trebalo ili željelo dijeliti/spajati katastarske čestice, to zovemo parcelacijom. Da bi se čestice mogle parcelirati, one se prvo MORAJU nalaziti u građevinskom dijelu prostornog plana nadležne lokalne samouprave - bez toga nije moguće dijeliti/spajati čestice osim u iznimnim slučajevima kao što su sudske presude ili neki drugi akt slične pravne težine.",
      "Da bi se čestica mogla parcelirati, prvi korak bilo bi Uvjerenje o statusu čestice - dokument koji izdaje odjel za prostorno uređenje koji potvrđuje da je predmetna čestica u građevinskom dijelu prostornog plana. Sve svoje želje prenesete svojem geodetu i on će napraviti parcelacijski elaborat.",
      "Parcelacijski elaborat može se izraditi da bi se smanjila velika čestica ili da bi se više manjih spojilo u jednu veću česticu.",
      "Dodatno, postoji i opcija da se čestica/e dijele/spajaju prema drugim aktima kao što su građevinska dozvola ili Rješenje o formiranju građevne čestice, pa slobodno upitajte svojeg odabranog geodeta da vam objasni razliku.",
    ],
  },
  {
    naslov: "Iskolčenje međa",
    bezSlike: true,
    sazetak: "Takozvana obnova međa",
    tekst: [
      "Iskolčenje međa je uračunata faza pri izradi elaborata jer kada se međe definiraju, one trebaju biti iskolčene na terenu da bi vlasnik vidio gdje se te međe nalaze i kako bi ih po svojoj procjeni mogao dodatno (jasnije) obilježiti.",
      "Naravno, pri održavanju terenskog uviđaja, međe se preliminarno iskolče da bi svi vidjeli predložene međe, i ako su konačne međe ostale iste kao i na terenskom uviđaju, tada nije potrebno ponovno iskolčiti međe.",
      "Samo iskolčenje međa moguće je kada je čestica prethodno evidentirana i njezin je položaj u prostoru uređen i stvaran, inače bilo kakvo iskolčenje bez definirane međe nije mjerodavno i može doći do neugodnosti sa susjedima (a to nitko ne želi…). Dodatna opcija je da se prije iskolčenja napravi analiza područja kako bi se moglo preliminarno utvrditi gdje bi međe mogle biti i tek tada se može međa iskolčiti u najrealnijem mogućem položaju.",
    ],
  },
  {
    naslov: "Ucrtavanje nove/postojeće zgrade",
    bezSlike: true,
    sazetak: "Ucrtavanje kuće/zgrade, prenamjena zgrade ili promjena podataka o zgradi",
    tekst: [
      "Ucrtavanje kuće/zgrade, promjena namjene zgrade ili promjena podataka o zgradi odnosi se na postojeće zgrade na predmetnoj k.č.",
      "Kada zgrada postoji na terenu, ona se pri izradi svih vrsta elaborata mora evidentirati, bez obzira na to je li ucrtana na planu ili ne. Tada se građevina ucrtava u trenutnom/zatečenom stanju i super je ako ona ima uporabnu dozvolu ili Rješenje o izvedenom stanju (legalizacija) i ako je ostala u istom obliku kao kada je prvotno sagrađena/ucrtana. Ako zgrada nema jedan od ta dva dokumenta, onda se ona smatra nelegalnom u prostoru i mora biti prijavljena kao takva, što stvara potencijalne probleme u budućnosti.",
      "Svaka promjena na građevini, bilo da je novoizgrađena ili nadograđena, ruši postojeći akt o toj zgradi (ako je postojao) te je potrebno ishoditi novi akt. Sve se to upisuje preko prijavnog lista za katastar koji je jedini način kako se mijenjaju podaci o terenu i svemu na tom terenu.",
    ],
  },
  {
    naslov: "Upisivanje akta o legalnosti zgrade",
    bezSlike: true,
    sazetak: "Uporabna dozvola ili Rješenje o izvedenom stanju",
    tekst: [
      "Upisivanje akta o legalnosti zgrade/građevine moguće je na dva načina:",
      "1) kroz geodetski elaborat",
      "2) izravno u katastru.",
      "Ako je građevina tek sagrađena, tada je potrebno novim elaboratom ucrtavanja zgrade potvrditi njezin položaj u prostoru sukladno ishođenoj građevinskoj dozvoli. Tada se tim elaboratom paralelno može ishoditi Uporabna dozvola za tu građevinu te ako dođe do slučaja da je elaborat ucrtavanja bude potvrđen prije nego što se izda uporabna dozvola, tada nju samo donesete u katastarski ured, gdje upišu u katastarski operat da je vaša građevina legalna te prilože uporabnu dozvolu geodetskom elaboratu kao temeljni akt izrade tog elaborata.",
      "Ako je zgrada postojeća, moguće je da ona nema upisan akt o legalnosti jer možda, tada kada je bila sagrađena nije bilo potrebno ishoditi akt za uporabu zgrade, ali u današnje je doba taj akt neophodan.",
      "Možda je građevina dovoljno stara da se vidi na Digitalnom ortofoto snimku (DOF 68) pa se za nju može ishoditi uporabna dozvola za zgrade sagrađene prije 15. veljače 1968. godine. Ako je zgrada novijeg doba, možda za nju i nije potrebna uporabna dozvola, već je dovoljna samo građevinska dozvola. Možda je zgrada iz još novijeg doba pa je iz nelegalne postala legalna (legalizacija), ALI samo do 2011. godine, jer ako zgrada nije vidljiva na DOF 2011, tada se za nju ne može ishoditi Rješenje o izvedenom stanju, koje nadomješta uporabnu dozvolu…",
      "Sve novije zgrade modernog doba (nakon 2011. godine) MORAJU imati uporabnu dozvolu ili se smatraju nelegalnima u prostoru te ne mogu biti legalizirane. Dodatni spas za sada je izrada projekta za gradnju pri čemu bi se morala ishoditi dokumentacija kao da zgrada ne postoji, platiti sva potrebna davanja i dokumentaciju te nastaviti prema uporabnoj dozvoli za zgradu. Sve to govorimo u najboljem slučaju, što nije uvijek slučaj za svaki predmet. Geodet će vam najlakše to objasniti kada ga uputite u svoj slučaj…",
    ],
  },
  {
    naslov: "Izmjena podataka o korištenju zgrade",
    bezSlike: true,
    sazetak: "Iz kuće u poslovni prostor i slično",
    tekst: [
      "Za izmjenu načina korištenja zgrade potrebna je odgovarajuća dokumentacija. Zašto? Zato što je namjena zgrade evidentirana u katastarskom operatu te za promjenu podataka mora postojati odgovarajući akt.",
      "Bilo da se radi o prenamjeni garaže ili pomoćne zgrade u stambenu zgradu, bilo da ste od garaže napravili poslovni prostor, dokumentacija mora to potkrijepiti.",
      "Nakon pribavljanja dokumentacije, potrebno je izraditi geodetski elaborat manjeg obujma od ucrtavanja zgrade jer se mijenja samo jedan podatak o zgradi te je procedura oko izrade elaborata znatno kraća.",
    ],
  },
  {
    naslov: "Etažni elaborat",
    bezSlike: true,
    sazetak: "Elaborat za uspostavu vlasništva posebnog dijela nekretnine i njegov upis u zemljišne knjige",
    tekst: [
      "Ovaj se elaborat izrađuje za višestambene zgrade, zgrade mješovite uporabe i slično gdje je to izričito potrebno ili kada klijent to zatraži.",
      "U etažni elaborat upisuju se sve kvadrature svih prostorija, način korištenja svake prostorije, mogući udjeli u suvlasništvu na pojedinu prostoriju ili skup prostorija i slično.",
      "Etažni elaborat je pravi prikaz katastra nekretnina u punoj snazi, gdje su prikazani svi detalji o zgradi i zemljištu.",
    ],
  },
  {
    naslov: "Geodetska situacija stvarnog stanja",
    bezSlike: true,
    sazetak: "Posebna podloga koja prikazuje stvarno stanje terena",
    tekst: [
      "Geodetska situacija stvarnog stanja služi kao baza za projektiranje koju projektant mora dobiti kako bi mogao napraviti projekt za vaš zahvat u prostoru. Bilo da se gradi kuća/zgrada, ili se planira put/cesta ili neki veći zahvat u prostoru.",
      "Na Geodetskoj situaciji prikazuju se međe, detalj na terenu, uporabe/kulture na terenu, stabla, gromače, pokosi i slično - ukratko: konfiguracija terena.",
    ],
  },
  {
    naslov: "Geodetska situacija građevne čestice",
    bezSlike: true,
    sazetak: "Posebna podloga nakon projektiranja",
    tekst: [
      "Geodetska situacija građevne čestice izrađuje se nakon završenog projekta kako bi se taj projekt smjestio u prostor na njegov pravi položaj prema projektu.",
      "Možda izgleda kao korak previše, ali nažalost nije. To je nužan korak jer to traži Ured za prostorno uređenje kako bi dobio GML podatke zahvata koje kasnije uspoređuje s izvedenim stanjem nakon gradnje.",
      "Bez GML-a nema građevinske dozvole, a bez nje nema gradnje, osim ako se riskira paprena kazna i rušenje svega izgrađenog bez nje.",
    ],
  },
  {
    naslov: "Geodetski snimak za legalizaciju",
    bezSlike: true,
    sazetak: "Samo ako je zgrada/građevina vidljiva na DOF-u 2011",
    tekst: [
      "Geodetski snimak za legalizaciju izrađuje se za zgrade koje su vidljive na DOF-u 2011 i ranije, a koje nemaju uporabnu dozvolu.",
      "Zašto legalizacija ako moja zgrada ima uporabnu dozvolu? Možda zato što ste nadozidali kat, prostoriju, nadstrešnicu i slično, a mislili ste da vam nije potrebna dokumentacija za to?",
      "Svi znamo da država voli imati evidenciju o svemu i ako nije sve po P.S.-u, tada slijede kazne. Kao i kada dobijemo kaznu jer se nismo vezali sigurnosnim pojasom…",
      "Legalizacija je tu kao slamka spasa za one koji su gradili bez dokumentacije mislivši da ona nije bila potrebna, za one koji su odstupili od projekta više od dopuštenog maksimuma i slično, a sve dok je bila na snazi blaža verzija trenutnog zakona o gradnji. Današnji zakon o gradnji ne oprašta nikome, zato pazite da vas mala nadstrešnica ili pomoćni objekt ne koštaju dvostruko više (kazna + rušenje).",
    ],
  },
  {
    naslov: "Geodetska podloga za zahvat u prostoru",
    bezSlike: true,
    sazetak: "Posebna geodetska podloga za projekte koji obuhvaćaju više katastarskih čestica s više vlasnika",
    tekst: [
      "Geodetska situacija za zahvat u prostoru, kao što sažetak kaže, izrađuje se za veće zahvate u prostoru, kao što su ceste, veliki projekti poput stadiona, velike zgrade i slično.",
      "U suštini, ona je slična Geodetskoj situaciji građevne čestice, ali razlika je u vlasništvu predmetnih k.č. Kada je jedan vlasnik k.č. u cijelom zahvatu, radimo Geodetsku situaciju građevne čestice, a kada je više vlasnika k.č. u cijelom zahvatu, tada radimo Geodetsku situaciju za zahvat u prostoru.",
      "Npr. Vodovi (voda, struja, telefon i slično), ceste, odvodnja i slično.",
    ],
  },

  {
    naslov: "Analiza i obrada podataka",
    bezSlike: true,
    sazetak: "Analiza i obrada podataka",
    tekst: [
      "Analiza i obrada podataka",
    ],
  },
  {
    naslov: "Snimanje terena dronom i izrada DOF-a",
    bezSlike: true,
    sazetak: "Zračna slika vaše katastarske čestice",
    tekst: [
      "Snimanje terena dronom jedna je od metoda izrade geodetskog elaborata većeg područja. Dron može prikupiti više podataka u kraćem vremenu od klasične izmjere.",
      "Snimanje dronom omogućava i izradu Digitalne ortofoto snimke tog dijela koji dron snima te je moguće izraditi aerofotogrametrijsku kartu vaše čestice - sve dok teren to dopušta. Drveće otežava precizno snimanje terena, a vegetacija zaklanja pogled na sam teren.",
    ],
  },
  {
    naslov: "Savjetovanje i konzultacije",
    bezSlike: true,
    sazetak: "Pitajte, ne grizemo",
    tekst: [
      "Kao i svaki posao, osobi koja ne radi u poslovima vezanima uz geodeziju sve ovo zvuči kao znanstvena fantastika ili kao nešto iz bajke. Tu smo da vam olakšamo interpretaciju tih podataka.",
      "Stojimo na raspolaganju i kao konzultanti i kao izvođači geodetskih poslova, vi odlučujete.",
      "Možda ste dobili poziv za terenski uviđaj i ne znate što točno piše?",
      "Možda želite saznati što vas očekuje ako želite graditi novu kuću/zgradu?",
      "Možda ne znate gdje je katastarska čestica koju ste naslijedili?",
      "Javite se svojem geodetu od povjerenja i on će vam sve stručno objasniti."
    ],
  },
];
