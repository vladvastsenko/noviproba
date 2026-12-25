"use strict";
// Keep the catalogue states in one place. Add public store listing URLs only once
// the corresponding app is released. Never put internal-testing invitation links here.
const releases = {
  cloud:      { state: "available", android: "https://play.google.com/store/apps/details?id=fi.vladi.tarkastuscloud", ios: null },
  pro:        { state: "available", android: "https://play.google.com/store/apps/details?id=fi.vladi.tarkastuspro", ios: null },
  site:       { state: "available", android: "https://play.google.com/store/apps/details?id=fi.vladi.tarkastussite", ios: null },
  mynest:     { state: "available", android: "https://play.google.com/store/apps/details?id=fi.vladi.mynest", ios: null },
  renovateit: { state: "available", android: "https://play.google.com/store/apps/details?id=fi.vladi.renovateit", ios: null },
  makeit:     { state: "available", android: "https://play.google.com/store/apps/details?id=fi.vladi.makeit", ios: null }
};
const keys = "skip apps support language heading1 heading2 intro browse suite suiteLink cloudCat cloudDesc proCat proDesc siteCat siteDesc life nestCat nestDesc renoCat renoDesc makeCat makeDesc details testing preparation unannounced available company".split(" ");
const raw = {
en: "Skip to apps|Apps|Support|Language|Tools for work.|Apps for life.|Discover practical apps for construction, home organization, renovation and creativity.|Explore the apps|Three independent apps for inspections, quality control and construction site management.|Explore the suite|Inspections & reports|Capture observations, add photos and floor plans, and create clear PDF reports.|Professional quality control|Specialist waterproofing, firestop and moisture reports, plus flexible documentation.|Construction management|Plan work, manage site diaries, time tracking, safety, materials and costs.|Home, renovation & creativity|Home organization|Shopping, receipts, expenses, inventory, important documents and reminders in one place.|Renovation planning|Room plans, material layouts, quantity and cost calculations, and shopping lists.|Creative workshop|Create coloring-by-number pictures, patterns and printable craft projects from your ideas.|App details|Android · Internal testing|Android · In preparation|Release not announced|Available|Company information",
fi: "Siirry sovelluksiin|Sovellukset|Tuki|Kieli|Työkaluja työhön.|Sovelluksia arkeen.|Tutustu rakentamisen, kodin järjestämisen, remontoinnin ja luovuuden käytännöllisiin sovelluksiin.|Tutustu sovelluksiin|Kolme erillistä sovellusta tarkastuksiin, laadunvalvontaan ja työmaan hallintaan.|Tutustu kokonaisuuteen|Tarkastukset ja raportit|Kirjaa havainnot, lisää kuvia ja pohjapiirroksia sekä luo selkeitä PDF-raportteja.|Ammattimainen laadunvalvonta|Vedeneristyksen, palokatkojen ja kosteuden raportit sekä vapaamuotoinen dokumentointi.|Työmaan hallinta|Suunnittele töitä ja hallitse työmaapäiväkirjaa, työaikaa, turvallisuutta, materiaaleja ja kustannuksia.|Koti, remontointi ja luovuus|Kodin järjestäminen|Ostokset, kuitit, menot, varastot, tärkeät asiakirjat ja muistutukset yhdessä paikassa.|Remontin suunnittelu|Huonesuunnitelmat, materiaalien asettelu, määrä- ja kustannuslaskenta sekä ostoslistat.|Luova työpaja|Luo ideoistasi numeroituja värityskuvia, kaavoja ja tulostettavia askarteluprojekteja.|Sovelluksen tiedot|Android · Sisäinen testaus|Android · Valmisteilla|Julkaisua ei ole ilmoitettu|Saatavilla|Yritystiedot",
ru: "Перейти к приложениям|Приложения|Поддержка|Язык|Инструменты для работы.|Приложения для жизни.|Практичные приложения для строительства, домашнего хозяйства, ремонта и творчества.|Выбрать приложение|Три самостоятельных приложения для проверок, контроля качества и управления стройкой.|О линейке Tarkastus|Проверки и отчёты|Фиксируйте наблюдения, добавляйте фотографии и планы помещений, создавайте PDF-отчёты.|Профессиональный контроль качества|Отчёты по гидроизоляции, противопожарным проходкам, влажности и свободная документация.|Управление строительством|Планируйте работы, ведите дневник, учёт времени, безопасность, материалы и расходы.|Дом, ремонт и творчество|Организация домашнего хозяйства|Покупки, чеки, расходы, запасы, важные документы и напоминания в одном месте.|Планирование ремонта|Планы помещений, раскладка материалов, расчёт количества и стоимости, списки покупок.|Творческая мастерская|Создавайте раскраски по номерам, выкройки и шаблоны для печати по своим идеям.|Подробнее|Android · Внутреннее тестирование|Android · Подготовка к выпуску|Дата выпуска не объявлена|Доступно|Реквизиты компании",
et: "Liigu rakenduste juurde|Rakendused|Tugi|Keel|Tööriistad tööks.|Rakendused igapäevaeluks.|Praktilised rakendused ehituseks, kodu korrastamiseks, remondiks ja loovuseks.|Tutvu rakendustega|Kolm iseseisvat rakendust kontrollideks, kvaliteedikontrolliks ja ehitusplatsi juhtimiseks.|Tutvu komplektiga|Kontrollid ja aruanded|Salvesta tähelepanekud, lisa fotosid ja ruumiplaane ning loo selgeid PDF-aruandeid.|Professionaalne kvaliteedikontroll|Hüdroisolatsiooni, tuletõkkeläbiviikude ja niiskuse aruanded ning vabas vormis dokumendid.|Ehitusplatsi juhtimine|Planeeri töid, halda päevikut, tööaega, ohutust, materjale ja kulusid.|Kodu, remont ja loovus|Kodu korrastamine|Ostud, tšekid, kulud, varud, olulised dokumendid ja meeldetuletused ühes kohas.|Remondi planeerimine|Ruumiplaanid, materjalide paigutus, koguste ja kulude arvutused ning ostunimekirjad.|Loov töötuba|Loo oma ideedest numbritega värvipilte, lõikeid ja prinditavaid meisterdamisprojekte.|Rakenduse teave|Android · Sisetestimine|Android · Ettevalmistamisel|Avaldamist pole välja kuulutatud|Saadaval|Ettevõtte andmed",
sv: "Gå till apparna|Appar|Support|Språk|Verktyg för jobbet.|Appar för vardagen.|Upptäck praktiska appar för bygg, hem, renovering och kreativitet.|Utforska apparna|Tre fristående appar för inspektioner, kvalitetskontroll och byggplatsledning.|Utforska sviten|Inspektioner och rapporter|Dokumentera observationer, lägg till foton och ritningar och skapa tydliga PDF-rapporter.|Professionell kvalitetskontroll|Specialiserade rapporter för tätskikt, brandtätning och fukt samt flexibel dokumentation.|Byggplatsledning|Planera arbeten och hantera dagbok, tid, säkerhet, material och kostnader.|Hem, renovering och kreativitet|Ordning i hemmet|Inköp, kvitton, utgifter, lager, viktiga dokument och påminnelser på ett ställe.|Renoveringsplanering|Rumsplaner, materiallayouter, mängd- och kostnadsberäkningar samt inköpslistor.|Kreativ verkstad|Skapa måla-efter-nummer-bilder, mönster och utskrivbara pyssel från dina idéer.|Om appen|Android · Internt test|Android · Förbereds|Lansering ej meddelad|Tillgänglig|Företagsinformation",
nb: "Gå til appene|Apper|Støtte|Språk|Verktøy for jobb.|Apper for hverdagen.|Oppdag praktiske apper for bygg, hjem, oppussing og kreativitet.|Utforsk appene|Tre selvstendige apper for inspeksjoner, kvalitetskontroll og byggeplassledelse.|Utforsk pakken|Inspeksjoner og rapporter|Registrer observasjoner, legg til bilder og plantegninger og lag tydelige PDF-rapporter.|Profesjonell kvalitetskontroll|Spesialrapporter for membran, branntetting og fukt samt fleksibel dokumentasjon.|Byggeplassledelse|Planlegg arbeid og håndter dagbok, arbeidstid, sikkerhet, materialer og kostnader.|Hjem, oppussing og kreativitet|Organisering av hjemmet|Innkjøp, kvitteringer, utgifter, lager, viktige dokumenter og påminnelser på ett sted.|Oppussingsplanlegging|Romplaner, materialoppsett, mengde- og kostnadsberegninger og handlelister.|Kreativt verksted|Lag fargelegg-etter-nummer-bilder, mønstre og utskrivbare hobbyprosjekter fra dine ideer.|Om appen|Android · Intern testing|Android · Under klargjøring|Lansering ikke annonsert|Tilgjengelig|Bedriftsinformasjon",
da: "Gå til apps|Apps|Support|Sprog|Værktøjer til arbejdet.|Apps til hverdagen.|Oplev praktiske apps til byggeri, hjem, renovering og kreativitet.|Udforsk apps|Tre selvstændige apps til tilsyn, kvalitetskontrol og byggepladsstyring.|Udforsk pakken|Tilsyn og rapporter|Registrér observationer, tilføj fotos og plantegninger, og opret tydelige PDF-rapporter.|Professionel kvalitetskontrol|Specialrapporter for vådrumsmembraner, brandtætning og fugt samt fleksibel dokumentation.|Byggepladsstyring|Planlæg arbejdet, og administrér dagbog, arbejdstid, sikkerhed, materialer og omkostninger.|Hjem, renovering og kreativitet|Organisering af hjemmet|Indkøb, kvitteringer, udgifter, beholdning, vigtige dokumenter og påmindelser ét sted.|Renoveringsplanlægning|Rumplaner, materialelayout, mængde- og prisberegninger samt indkøbslister.|Kreativt værksted|Lav mal-efter-tal-billeder, mønstre og printbare hobbyprojekter ud fra dine idéer.|Om appen|Android · Intern test|Android · Under forberedelse|Udgivelse ikke annonceret|Tilgængelig|Virksomhedsoplysninger",
de: "Zu den Apps|Apps|Support|Sprache|Werkzeuge für die Arbeit.|Apps für den Alltag.|Praktische Apps für Bau, Haushaltsorganisation, Renovierung und Kreativität.|Apps entdecken|Drei eigenständige Apps für Prüfungen, Qualitätskontrolle und Baustellenmanagement.|Suite entdecken|Prüfungen und Berichte|Erfassen Sie Beobachtungen, ergänzen Sie Fotos und Grundrisse und erstellen Sie klare PDF-Berichte.|Professionelle Qualitätskontrolle|Fachberichte zu Abdichtung, Brandschutzabschottungen und Feuchtigkeit sowie flexible Dokumentation.|Baustellenmanagement|Planen Sie Arbeiten und verwalten Sie Bautagebuch, Arbeitszeit, Sicherheit, Material und Kosten.|Haushalt, Renovierung und Kreativität|Haushaltsorganisation|Einkäufe, Belege, Ausgaben, Vorräte, wichtige Dokumente und Erinnerungen an einem Ort.|Renovierungsplanung|Raumpläne, Materialverlegung, Mengen- und Kostenberechnung sowie Einkaufslisten.|Kreativwerkstatt|Erstellen Sie Malen-nach-Zahlen-Bilder, Vorlagen und druckbare Bastelprojekte aus eigenen Ideen.|App-Details|Android · Interner Test|Android · In Vorbereitung|Veröffentlichung nicht angekündigt|Verfügbar|Unternehmensinformationen",
fr: "Aller aux applications|Applications|Assistance|Langue|Des outils pour le travail.|Des applis pour le quotidien.|Découvrez des applications pratiques pour le bâtiment, la maison, la rénovation et la créativité.|Découvrir les applications|Trois applications indépendantes pour les inspections, le contrôle qualité et la gestion de chantier.|Découvrir la suite|Inspections et rapports|Consignez vos observations, ajoutez des photos et des plans, et créez des rapports PDF clairs.|Contrôle qualité professionnel|Rapports spécialisés en étanchéité, calfeutrement coupe-feu et humidité, et documentation flexible.|Gestion de chantier|Planifiez les travaux et gérez le journal, les heures, la sécurité, les matériaux et les coûts.|Maison, rénovation et créativité|Organisation du foyer|Achats, reçus, dépenses, stocks, documents importants et rappels au même endroit.|Planification de rénovation|Plans de pièces, calepinage, calculs de quantités et de coûts, listes d'achats.|Atelier créatif|Créez des coloriages par numéros, des patrons et des projets imprimables à partir de vos idées.|Détails de l'appli|Android · Test interne|Android · En préparation|Sortie non annoncée|Disponible|Informations sur l'entreprise",
es: "Ir a las aplicaciones|Aplicaciones|Soporte|Idioma|Herramientas para el trabajo.|Apps para el día a día.|Descubre aplicaciones prácticas para construcción, organización del hogar, reformas y creatividad.|Explorar aplicaciones|Tres aplicaciones independientes para inspecciones, control de calidad y gestión de obras.|Explorar la suite|Inspecciones e informes|Registra observaciones, añade fotos y planos y crea informes PDF claros.|Control de calidad profesional|Informes especializados de impermeabilización, sellado cortafuegos y humedad, y documentación flexible.|Gestión de obras|Planifica trabajos y gestiona el diario de obra, horas, seguridad, materiales y costes.|Hogar, reformas y creatividad|Organización del hogar|Compras, recibos, gastos, existencias, documentos importantes y recordatorios en un lugar.|Planificación de reformas|Planos de habitaciones, distribución de materiales, cálculos de cantidades y costes y listas de compras.|Taller creativo|Crea imágenes para colorear por números, patrones y manualidades imprimibles a partir de tus ideas.|Detalles de la app|Android · Pruebas internas|Android · En preparación|Lanzamiento sin anunciar|Disponible|Información de la empresa",
it: "Vai alle app|App|Assistenza|Lingua|Strumenti per il lavoro.|App per la vita quotidiana.|Scopri app pratiche per edilizia, organizzazione della casa, ristrutturazione e creatività.|Esplora le app|Tre app indipendenti per ispezioni, controllo qualità e gestione dei cantieri.|Esplora la suite|Ispezioni e rapporti|Registra osservazioni, aggiungi foto e planimetrie e crea chiari rapporti PDF.|Controllo qualità professionale|Rapporti specialistici su impermeabilizzazione, sigillature antincendio e umidità, con documentazione flessibile.|Gestione del cantiere|Pianifica i lavori e gestisci diario, orari, sicurezza, materiali e costi.|Casa, ristrutturazione e creatività|Organizzazione della casa|Acquisti, ricevute, spese, scorte, documenti importanti e promemoria in un unico luogo.|Pianificazione di ristrutturazioni|Planimetrie, posa dei materiali, calcoli di quantità e costi e liste della spesa.|Laboratorio creativo|Crea immagini da colorare con i numeri, modelli e progetti stampabili dalle tue idee.|Dettagli dell'app|Android · Test interno|Android · In preparazione|Uscita non annunciata|Disponibile|Informazioni aziendali",
pt: "Ir para as aplicações|Aplicações|Apoio|Idioma|Ferramentas para o trabalho.|Apps para o dia a dia.|Descubra aplicações práticas para construção, organização da casa, renovação e criatividade.|Explorar aplicações|Três aplicações independentes para inspeções, controlo de qualidade e gestão de obras.|Explorar a suite|Inspeções e relatórios|Registe observações, adicione fotos e plantas e crie relatórios PDF claros.|Controlo de qualidade profissional|Relatórios especializados de impermeabilização, selagem corta-fogo e humidade, e documentação flexível.|Gestão de obras|Planeie trabalhos e gira o diário de obra, horas, segurança, materiais e custos.|Casa, renovação e criatividade|Organização doméstica|Compras, recibos, despesas, stocks, documentos importantes e lembretes num só lugar.|Planeamento de renovação|Plantas, disposição de materiais, cálculos de quantidades e custos e listas de compras.|Oficina criativa|Crie imagens para colorir por números, moldes e projetos imprimíveis a partir das suas ideias.|Detalhes da app|Android · Testes internos|Android · Em preparação|Lançamento não anunciado|Disponível|Informações da empresa",
nl: "Naar de apps|Apps|Ondersteuning|Taal|Tools voor het werk.|Apps voor elke dag.|Ontdek praktische apps voor bouw, huishouden, renovatie en creativiteit.|Ontdek de apps|Drie zelfstandige apps voor inspecties, kwaliteitscontrole en bouwplaatsbeheer.|Ontdek de suite|Inspecties en rapporten|Leg bevindingen vast, voeg foto's en plattegronden toe en maak heldere PDF-rapporten.|Professionele kwaliteitscontrole|Specialistische rapporten voor waterdichting, brandwerende afdichting en vocht, plus flexibele documentatie.|Bouwplaatsbeheer|Plan werkzaamheden en beheer het dagboek, uren, veiligheid, materialen en kosten.|Thuis, renovatie en creativiteit|Huishoudelijke organisatie|Boodschappen, bonnen, uitgaven, voorraad, belangrijke documenten en herinneringen op één plek.|Renovatieplanning|Plattegronden, materiaalindeling, hoeveelheids- en kostenberekeningen en boodschappenlijsten.|Creatieve werkplaats|Maak kleur-op-nummer-afbeeldingen, patronen en printbare knutselprojecten van je ideeën.|App-details|Android · Interne test|Android · In voorbereiding|Release niet aangekondigd|Beschikbaar|Bedrijfsinformatie",
pl: "Przejdź do aplikacji|Aplikacje|Pomoc|Język|Narzędzia do pracy.|Aplikacje na co dzień.|Odkryj praktyczne aplikacje do budownictwa, organizacji domu, remontu i kreatywności.|Poznaj aplikacje|Trzy niezależne aplikacje do inspekcji, kontroli jakości i zarządzania budową.|Poznaj pakiet|Kontrole i raporty|Zapisuj obserwacje, dodawaj zdjęcia i rzuty oraz twórz czytelne raporty PDF.|Profesjonalna kontrola jakości|Specjalistyczne raporty dotyczące hydroizolacji, uszczelnień przeciwpożarowych i wilgoci oraz elastyczna dokumentacja.|Zarządzanie budową|Planuj prace i zarządzaj dziennikiem, czasem pracy, bezpieczeństwem, materiałami i kosztami.|Dom, remont i kreatywność|Organizacja domu|Zakupy, paragony, wydatki, zapasy, ważne dokumenty i przypomnienia w jednym miejscu.|Planowanie remontu|Plany pomieszczeń, układ materiałów, obliczenia ilości i kosztów oraz listy zakupów.|Kreatywny warsztat|Twórz kolorowanki według numerów, szablony i projekty do druku na podstawie swoich pomysłów.|Szczegóły aplikacji|Android · Testy wewnętrzne|Android · W przygotowaniu|Premiera nieogłoszona|Dostępna|Informacje o firmie",
lt: "Pereiti prie programėlių|Programėlės|Pagalba|Kalba|Įrankiai darbui.|Programėlės kasdienybei.|Atraskite praktiškas programėles statybai, namų tvarkymui, renovacijai ir kūrybai.|Atrasti programėles|Trys savarankiškos programėlės patikroms, kokybės kontrolei ir statybvietės valdymui.|Atrasti rinkinį|Patikros ir ataskaitos|Fiksuokite pastabas, pridėkite nuotraukų ir planų, kurkite aiškias PDF ataskaitas.|Profesionali kokybės kontrolė|Specializuotos hidroizoliacijos, priešgaisrinio sandarinimo ir drėgmės ataskaitos bei lanksti dokumentacija.|Statybvietės valdymas|Planuokite darbus, tvarkykite žurnalą, darbo laiką, saugą, medžiagas ir išlaidas.|Namai, renovacija ir kūryba|Namų organizavimas|Pirkiniai, čekiai, išlaidos, atsargos, svarbūs dokumentai ir priminimai vienoje vietoje.|Renovacijos planavimas|Patalpų planai, medžiagų išdėstymas, kiekių ir išlaidų skaičiavimas bei pirkinių sąrašai.|Kūrybinės dirbtuvės|Kurkite spalvinimo pagal skaičius paveikslus, šablonus ir spausdinamus projektus pagal savo idėjas.|Apie programėlę|Android · Vidinis testavimas|Android · Rengiama|Išleidimas nepaskelbtas|Pasiekiama|Įmonės informacija",
lv: "Doties uz lietotnēm|Lietotnes|Atbalsts|Valoda|Rīki darbam.|Lietotnes ikdienai.|Atklājiet praktiskas lietotnes būvniecībai, mājas organizēšanai, remontam un radošumam.|Iepazīt lietotnes|Trīs neatkarīgas lietotnes pārbaudēm, kvalitātes kontrolei un būvlaukuma pārvaldībai.|Iepazīt komplektu|Pārbaudes un pārskati|Fiksējiet novērojumus, pievienojiet fotoattēlus un plānus un veidojiet skaidrus PDF pārskatus.|Profesionāla kvalitātes kontrole|Specializēti hidroizolācijas, ugunsdrošā blīvējuma un mitruma pārskati, elastīga dokumentācija.|Būvlaukuma pārvaldība|Plānojiet darbus un pārvaldiet dienasgrāmatu, darba laiku, drošību, materiālus un izmaksas.|Māja, remonts un radošums|Mājsaimniecības organizēšana|Pirkumi, čeki, izdevumi, krājumi, svarīgi dokumenti un atgādinājumi vienuviet.|Remonta plānošana|Telpu plāni, materiālu izkārtojums, daudzumu un izmaksu aprēķini un iepirkumu saraksti.|Radošā darbnīca|Veidojiet krāsojamus attēlus pēc numuriem, veidnes un drukājamus projektus no savām idejām.|Par lietotni|Android · Iekšējā testēšana|Android · Sagatavošanā|Izlaide nav izziņota|Pieejama|Uzņēmuma informācija",
cs: "Přejít na aplikace|Aplikace|Podpora|Jazyk|Nástroje pro práci.|Aplikace pro každý den.|Objevte praktické aplikace pro stavbu, domácnost, rekonstrukci a kreativitu.|Prozkoumat aplikace|Tři samostatné aplikace pro inspekce, kontrolu kvality a řízení stavby.|Prozkoumat sadu|Kontroly a zprávy|Zaznamenávejte zjištění, přidávejte fotografie a půdorysy a vytvářejte přehledné zprávy PDF.|Profesionální kontrola kvality|Specializované zprávy o hydroizolaci, požárních ucpávkách a vlhkosti a flexibilní dokumentace.|Řízení stavby|Plánujte práce a spravujte deník, pracovní čas, bezpečnost, materiály a náklady.|Domácnost, rekonstrukce a kreativita|Organizace domácnosti|Nákupy, účtenky, výdaje, zásoby, důležité dokumenty a připomínky na jednom místě.|Plánování rekonstrukce|Plány místností, rozvržení materiálů, výpočty množství a nákladů a nákupní seznamy.|Kreativní dílna|Vytvářejte omalovánky podle čísel, šablony a tisknutelné projekty ze svých nápadů.|Podrobnosti|Android · Interní testování|Android · V přípravě|Vydání neoznámeno|Dostupné|Informace o společnosti",
sk: "Prejsť na aplikácie|Aplikácie|Podpora|Jazyk|Nástroje na prácu.|Aplikácie na každý deň.|Objavte praktické aplikácie pre stavbu, domácnosť, rekonštrukciu a kreativitu.|Preskúmať aplikácie|Tri samostatné aplikácie na kontroly, kontrolu kvality a riadenie stavby.|Preskúmať súpravu|Kontroly a správy|Zaznamenávajte zistenia, pridávajte fotografie a pôdorysy a vytvárajte prehľadné správy PDF.|Profesionálna kontrola kvality|Špecializované správy o hydroizolácii, požiarnych upchávkach a vlhkosti a flexibilná dokumentácia.|Riadenie stavby|Plánujte práce a spravujte denník, pracovný čas, bezpečnosť, materiály a náklady.|Domácnosť, rekonštrukcia a kreativita|Organizácia domácnosti|Nákupy, účtenky, výdavky, zásoby, dôležité dokumenty a pripomienky na jednom mieste.|Plánovanie rekonštrukcie|Plány miestností, rozloženie materiálov, výpočty množstiev a nákladov a nákupné zoznamy.|Kreatívna dielňa|Vytvárajte maľovanky podľa čísel, šablóny a tlačiteľné projekty zo svojich nápadov.|Podrobnosti|Android · Interné testovanie|Android · V príprave|Vydanie neoznámené|Dostupné|Informácie o spoločnosti",
hu: "Ugrás az alkalmazásokhoz|Alkalmazások|Támogatás|Nyelv|Eszközök a munkához.|Appok a mindennapokra.|Fedezze fel az építkezéshez, háztartáshoz, felújításhoz és kreativitáshoz készült alkalmazásokat.|Alkalmazások felfedezése|Három önálló alkalmazás ellenőrzéshez, minőség-ellenőrzéshez és építési munkaterület irányításához.|A csomag felfedezése|Ellenőrzések és jelentések|Rögzítse az észrevételeket, adjon hozzá fényképeket és alaprajzokat, készítsen PDF-jelentéseket.|Professzionális minőség-ellenőrzés|Vízszigetelési, tűzgátló tömítési és nedvességi szakjelentések, rugalmas dokumentáció.|Építési munkaterület irányítása|Tervezze meg a munkát, kezelje a naplót, munkaidőt, biztonságot, anyagokat és költségeket.|Otthon, felújítás és kreativitás|Háztartás rendszerezése|Vásárlások, bizonylatok, kiadások, készletek, fontos dokumentumok és emlékeztetők egy helyen.|Felújítás tervezése|Helyiségtervek, anyagkiosztás, mennyiség- és költségszámítás, bevásárlólisták.|Kreatív műhely|Készítsen számozott színezőket, sablonokat és nyomtatható kézműves projekteket ötleteiből.|Részletek|Android · Belső tesztelés|Android · Előkészítés alatt|Megjelenés nem bejelentett|Elérhető|Céginformáció",
ro: "Mergi la aplicații|Aplicații|Asistență|Limbă|Instrumente pentru muncă.|Aplicații pentru viața de zi cu zi.|Descoperă aplicații practice pentru construcții, organizarea casei, renovare și creativitate.|Descoperă aplicațiile|Trei aplicații independente pentru inspecții, controlul calității și gestionarea șantierului.|Descoperă suita|Inspecții și rapoarte|Înregistrează observații, adaugă fotografii și planuri și creează rapoarte PDF clare.|Control profesional al calității|Rapoarte specializate pentru hidroizolații, etanșări antifoc și umiditate, plus documentație flexibilă.|Gestionarea șantierului|Planifică lucrările, gestionează jurnalul, timpul de lucru, siguranța, materialele și costurile.|Casă, renovare și creativitate|Organizarea casei|Cumpărături, bonuri, cheltuieli, stocuri, documente importante și mementouri într-un singur loc.|Planificarea renovării|Planuri de camere, aranjarea materialelor, calcule de cantități și costuri și liste de cumpărături.|Atelier creativ|Creează imagini de colorat după numere, șabloane și proiecte imprimabile din ideile tale.|Detaliile aplicației|Android · Testare internă|Android · În pregătire|Lansare neanunțată|Disponibil|Informații despre companie",
bg: "Към приложенията|Приложения|Поддръжка|Език|Инструменти за работа.|Приложения за всеки ден.|Открийте практични приложения за строителство, домакинство, ремонт и творчество.|Разгледайте приложенията|Три самостоятелни приложения за проверки, контрол на качеството и управление на строителния обект.|Разгледайте пакета|Проверки и отчети|Записвайте наблюдения, добавяйте снимки и планове и създавайте ясни PDF отчети.|Професионален контрол на качеството|Специализирани отчети за хидроизолация, противопожарни уплътнения и влага и гъвкава документация.|Управление на строителен обект|Планирайте работа, управлявайте дневник, работно време, безопасност, материали и разходи.|Дом, ремонт и творчество|Организация на дома|Покупки, касови бележки, разходи, запаси, важни документи и напомняния на едно място.|Планиране на ремонт|Планове на помещения, разпределение на материали, изчисления на количества и разходи и списъци за пазаруване.|Творческа работилница|Създавайте картини за оцветяване по номера, шаблони и проекти за печат от своите идеи.|За приложението|Android · Вътрешно тестване|Android · В подготовка|Пускането не е обявено|Налично|Информация за фирмата",
hr: "Idi na aplikacije|Aplikacije|Podrška|Jezik|Alati za posao.|Aplikacije za svakodnevicu.|Otkrijte praktične aplikacije za gradnju, organizaciju doma, obnovu i kreativnost.|Istražite aplikacije|Tri samostalne aplikacije za preglede, kontrolu kvalitete i upravljanje gradilištem.|Istražite paket|Pregledi i izvješća|Bilježite zapažanja, dodajte fotografije i tlocrte te izradite jasna PDF izvješća.|Profesionalna kontrola kvalitete|Specijalizirana izvješća o hidroizolaciji, protupožarnom brtvljenju i vlazi te fleksibilna dokumentacija.|Upravljanje gradilištem|Planirajte radove i upravljajte dnevnikom, radnim vremenom, sigurnošću, materijalima i troškovima.|Dom, obnova i kreativnost|Organizacija doma|Kupovina, računi, troškovi, zalihe, važni dokumenti i podsjetnici na jednom mjestu.|Planiranje obnove|Tlocrti, raspored materijala, izračuni količina i troškova te popisi za kupovinu.|Kreativna radionica|Izradite slike za bojanje po brojevima, predloške i projekte za ispis prema svojim idejama.|Pojedinosti aplikacije|Android · Interno testiranje|Android · U pripremi|Objava nije najavljena|Dostupno|Podaci o tvrtki",
sl: "Pojdi na aplikacije|Aplikacije|Podpora|Jezik|Orodja za delo.|Aplikacije za vsakdan.|Odkrijte praktične aplikacije za gradnjo, organizacijo doma, prenovo in ustvarjalnost.|Raziščite aplikacije|Tri samostojne aplikacije za preglede, nadzor kakovosti in vodenje gradbišča.|Raziščite zbirko|Pregledi in poročila|Zabeležite opažanja, dodajte fotografije in tlorise ter pripravite jasna poročila PDF.|Strokovni nadzor kakovosti|Specializirana poročila o hidroizolaciji, požarnih tesnitvah in vlagi ter prilagodljiva dokumentacija.|Vodenje gradbišča|Načrtujte delo in upravljajte dnevnik, delovni čas, varnost, materiale in stroške.|Dom, prenova in ustvarjalnost|Organizacija doma|Nakupi, računi, izdatki, zaloge, pomembni dokumenti in opomniki na enem mestu.|Načrtovanje prenove|Tlorisi prostorov, razporeditve materialov, izračuni količin in stroškov ter nakupovalni seznami.|Ustvarjalna delavnica|Ustvarite pobarvanke po številkah, predloge in projekte za tisk iz svojih zamisli.|Podrobnosti aplikacije|Android · Interno testiranje|Android · V pripravi|Izid ni napovedan|Na voljo|Podatki o podjetju",
el: "Μετάβαση στις εφαρμογές|Εφαρμογές|Υποστήριξη|Γλώσσα|Εργαλεία για την εργασία.|Εφαρμογές για κάθε μέρα.|Ανακαλύψτε πρακτικές εφαρμογές για κατασκευές, οργάνωση σπιτιού, ανακαίνιση και δημιουργικότητα.|Δείτε τις εφαρμογές|Τρεις ανεξάρτητες εφαρμογές για επιθεωρήσεις, έλεγχο ποιότητας και διαχείριση εργοταξίου.|Δείτε τη σουίτα|Επιθεωρήσεις και αναφορές|Καταγράψτε παρατηρήσεις, προσθέστε φωτογραφίες και κατόψεις και δημιουργήστε σαφείς αναφορές PDF.|Επαγγελματικός έλεγχος ποιότητας|Εξειδικευμένες αναφορές στεγανοποίησης, πυροφραγών και υγρασίας, καθώς και ευέλικτη τεκμηρίωση.|Διαχείριση εργοταξίου|Προγραμματίστε εργασίες και διαχειριστείτε ημερολόγιο, χρόνο εργασίας, ασφάλεια, υλικά και κόστος.|Σπίτι, ανακαίνιση και δημιουργικότητα|Οργάνωση σπιτιού|Αγορές, αποδείξεις, έξοδα, αποθέματα, σημαντικά έγγραφα και υπενθυμίσεις σε ένα μέρος.|Σχεδιασμός ανακαίνισης|Κατόψεις, διατάξεις υλικών, υπολογισμοί ποσοτήτων και κόστους και λίστες αγορών.|Δημιουργικό εργαστήριο|Δημιουργήστε εικόνες ζωγραφικής με αριθμούς, πρότυπα και εκτυπώσιμες κατασκευές από τις ιδέες σας.|Λεπτομέρειες εφαρμογής|Android · Εσωτερική δοκιμή|Android · Σε προετοιμασία|Δεν έχει ανακοινωθεί κυκλοφορία|Διαθέσιμο|Στοιχεία εταιρείας",
uk: "Перейти до застосунків|Застосунки|Підтримка|Мова|Інструменти для роботи.|Застосунки для життя.|Практичні застосунки для будівництва, організації дому, ремонту та творчості.|Переглянути застосунки|Три самостійні застосунки для перевірок, контролю якості та управління будівництвом.|Переглянути лінійку|Перевірки та звіти|Фіксуйте спостереження, додавайте фото й плани та створюйте зрозумілі PDF-звіти.|Професійний контроль якості|Спеціалізовані звіти з гідроізоляції, вогнезахисного ущільнення й вологості та гнучка документація.|Управління будівництвом|Плануйте роботи та ведіть щоденник, облік робочого часу, безпеку, матеріали й витрати.|Дім, ремонт і творчість|Організація домашнього господарства|Покупки, чеки, витрати, запаси, важливі документи та нагадування в одному місці.|Планування ремонту|Плани приміщень, розкладка матеріалів, розрахунки кількості й вартості та списки покупок.|Творча майстерня|Створюйте розмальовки за номерами, шаблони та проєкти для друку зі своїх ідей.|Докладніше|Android · Внутрішнє тестування|Android · У підготовці|Випуск не оголошено|Доступно|Інформація про компанію"
};
const translations = {};
Object.entries(raw).forEach(([lang, value]) => {
  const values = value.split("|");
  if (values.length !== keys.length) throw new Error("Incomplete translation: " + lang);
  translations[lang] = Object.fromEntries(keys.map((key,i) => [key, values[i]]));
});
const select = document.getElementById("language");
// Store only an explicit user preference, never an automatically detected language.
// The previous key could contain an automatic guess, so use a separate key.
const storageKey = "vladi-home-language-manual";
const automaticLabels = {
  en:"Auto",fi:"Auto",ru:"Авто",et:"Auto",sv:"Auto",nb:"Auto",da:"Auto",de:"Auto",fr:"Auto",
  es:"Auto",it:"Auto",pt:"Auto",nl:"Auto",pl:"Auto",lt:"Auto",lv:"Auto",cs:"Auto",sk:"Auto",
  hu:"Auto",ro:"Auto",bg:"Авто",hr:"Auto",sl:"Auto",el:"Αυτόμ.",uk:"Авто"
};
const autoOption = document.createElement("option");
autoOption.value = "auto";
select.prepend(autoOption);
const normalized = (s) => {
  const k = String(s || "").trim().toLowerCase().split(/[-_]/)[0];
  return k === "no" || k === "nn" ? "nb" : k;
};
const choose = (s) => Object.hasOwn(translations, normalized(s)) ? normalized(s) : null;
const supportedSuite = new Set(["en","fi","sv","nb","da","et","lv","lt","ru","fr","es","it","de","pl"]);
function readStorage(){try{return localStorage.getItem(storageKey)}catch{return null}}
function storeLang(lang){try{localStorage.setItem(storageKey,lang)}catch{}}
function clearLang(){try{localStorage.removeItem(storageKey)}catch{}}
function browserLanguage(){
  const preferences = Array.from(navigator.languages || []);
  if (navigator.language) preferences.push(navigator.language);
  return preferences.map(choose).find(Boolean) || "en";
}
function updateLanguageUrl(lang){
  const url = new URL(location.href);
  if (lang) url.searchParams.set("lang", lang);
  else url.searchParams.delete("lang");
  history.replaceState(null, "", url);
}
function isPublicStore(url){
  if (!url) return false;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && ((u.hostname === "play.google.com" && u.pathname === "/store/apps/details" && u.searchParams.has("id")) || (u.hostname === "apps.apple.com" && u.pathname.includes("/app/")));
  } catch {return false}
}
function apply(lang, automatic = false) {
  lang = choose(lang) || "en";
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.title = "Vladi MobileTools&Vision";
  document.querySelectorAll("[data-t]").forEach(el => { const key = el.dataset.t; if (t[key]) el.textContent = t[key]; });
  document.querySelector('meta[name="description"]').setAttribute("content", t.intro);
  const languageOption = Array.from(select.options).find(option => option.value === lang);
  const automaticLabel = automaticLabels[lang] || automaticLabels.en;
  autoOption.textContent = automatic && languageOption
    ? languageOption.textContent + " · " + automaticLabel
    : "🌐 " + automaticLabel;
  select.value = automatic ? "auto" : lang;
  select.setAttribute("aria-label",t.language);
  const suiteLang = supportedSuite.has(lang) ? lang : "en";
  const suiteQueryLang = suiteLang === "nb" ? "no" : suiteLang;
  document.querySelectorAll("[data-mynest-link]").forEach(a => { a.href = automatic ? "/mynest/" : "/mynest/?lang=" + encodeURIComponent(lang); });
  document.querySelectorAll("[data-suite-link]").forEach(a => {
    a.href = "/tarkastus/?lang=" + encodeURIComponent(suiteQueryLang) + (a.dataset.fragment ? "#" + a.dataset.fragment : "");
  });
  document.querySelectorAll("[data-app]").forEach(card => {
    const r = releases[card.dataset.app];
    const stores = card.querySelector("[data-stores]");
    const status = card.querySelector("[data-release]");
    const valid = [["Google Play",r.android],["App Store",r.ios]].filter(([,url]) => isPublicStore(url));
    stores.replaceChildren();
    for (const [label,url] of valid) {
      const a = document.createElement("a");
      a.href = url;
      a.setAttribute("aria-label",card.querySelector("h3").textContent + " — " + label);
      if (label === "Google Play") {
        // Use Google's unmodified, localized download badge (with its own clear space).
        const base = "https://play.google.com/intl/en_us/badges/static/images/badges/";
        const badgeLang = lang === "nb" ? "no" : lang === "uk" ? "en" : lang;
        const img = document.createElement("img");
        img.alt = "Google Play";
        img.width = 164;
        img.height = 63;
        img.style.cssText = "display:block;width:164px;max-width:100%;height:auto";
        img.referrerPolicy = "no-referrer";
        a.style.cssText = "display:inline-flex;max-width:100%;align-items:center";
        img.addEventListener("error", () => {
          if (img.src !== base + "en_badge_web_generic.png") {
            img.src = base + "en_badge_web_generic.png";
          } else {
            a.className = "store-button";
            a.textContent = label;
          }
        });
        img.src = base + badgeLang + "_badge_web_generic.png";
        a.append(img);
      } else {
        a.className = "store-button";
        a.textContent = label;
      }
      stores.append(a);
    }
    stores.hidden = valid.length === 0;
    status.textContent = valid.length ? t.available : t[r.state];
    card.querySelector(".release").classList.toggle("available",valid.length>0);
  });
}
// Explicit valid links override a saved preference. Otherwise use the manual
// choice, the first supported browser language, or English as the final fallback.
const requested = new URL(location.href).searchParams.get("lang");
const manual = requested === "auto" ? null : choose(requested) || choose(readStorage());
apply(manual || browserLanguage(), !manual);
select.addEventListener("change", () => {
  if (select.value === "auto") {
    clearLang();
    updateLanguageUrl(null);
    apply(browserLanguage(), true);
  } else {
    const chosen = choose(select.value);
    if (!chosen) return;
    storeLang(chosen);
    updateLanguageUrl(chosen);
    apply(chosen);
  }
});
window.addEventListener("languagechange", () => {
  if (select.value === "auto") apply(browserLanguage(), true);
});

// Scroll-linked overlap: cards remain normal flow elements and the next card
// covers the previous one. Only the already-covered card shrinks slightly.
// No external animation library, no scroll lock, and no animation for reduced motion.
(function initScrollStack(){
  if (!("requestAnimationFrame" in window) || !("matchMedia" in window)) return;
  const main = document.querySelector("main");
  const hero = main && main.querySelector(".hero");
  const heroInner = hero && hero.querySelector(".hero-inner");
  const catalog = main && main.querySelector(".catalog");
  if (!main || !hero || !heroInner || !catalog) return;
  const groups = Array.from(catalog.querySelectorAll(".app-grid")).map(grid => ({
    grid, cards: Array.from(grid.querySelectorAll(".app-card"))
  }));
  const mobile = window.matchMedia("(prefers-reduced-motion:no-preference) and (max-width:520px) and (min-height:500px)");
  const wide = window.matchMedia("(prefers-reduced-motion:no-preference) and (min-width:521px) and (min-height:580px)");
  const clamp = value => Math.max(0, Math.min(1, value));
  let frame = 0;
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  function update(){
    frame = 0;
    // Keep sticky cards disabled if large text, a short viewport or added store
    // controls would make their content taller than the available reading area.
    const vh = window.innerHeight;
    for (const {grid,cards} of groups){
      const enabled = mobile.matches && cards.length>1 &&
        cards.every((card,i) => card.offsetHeight + 76 + i*13 + 28 <= vh);
      grid.toggleAttribute("data-stack",enabled);
    }
    const heroEnabled = wide.matches && hero.offsetHeight + 88 + 28 <= vh;
    main.toggleAttribute("data-hero-stack",heroEnabled);
    // Read positions before mutating animated styles in this animation frame.
    const measurements = groups.map(({grid,cards}) => ({
      cards, enabled:grid.hasAttribute("data-stack"),
      rects:cards.map(card=>card.getBoundingClientRect())
    }));
    const heroRect = hero.getBoundingClientRect();
    const catalogRect = catalog.getBoundingClientRect();
    const heroCover = heroEnabled
      ? clamp((heroRect.bottom - catalogRect.top) / Math.max(heroRect.height-28,1))
      : 0;
    heroInner.style.setProperty("--stack-cover",heroCover.toFixed(3));
    for (const {cards,enabled,rects} of measurements){
      cards.forEach((card,i) => {
        const rect=rects[i], next=rects[i+1];
        const cover=enabled && next
          ? clamp((rect.bottom-next.top)/Math.max(rect.height-28,1))
          : 0;
        card.style.setProperty("--stack-cover",cover.toFixed(3));
      });
    }
  }
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule,{passive:true});
  for (const query of [mobile,wide]) {
    if (query.addEventListener) query.addEventListener("change",schedule);
    else if(query.addListener) query.addListener(schedule);
  }
  if ("ResizeObserver" in window){
    const resizeObserver=new ResizeObserver(schedule);
    resizeObserver.observe(hero);
    resizeObserver.observe(catalog);
  }
  schedule();
})();
