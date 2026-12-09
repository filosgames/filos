/*!
 * Filòs — © 2026 i titolari del progetto Filòs. Tutti i diritti riservati.
 * Codice e contenuti sono opere protette dalla legge sul diritto d'autore (L. 633/1941).
 * È vietata qualsiasi copia, riproduzione, modifica o ridistribuzione senza autorizzazione scritta.
 */
// ══════════════════════════════════════════
// DI STAGIONE — la categoria che cambia con le feste.
// Si cambia a mano: basta modificare SEASON qui sotto (id, nomi, colori) e i giochi in GAMES.stagione.
// Dicembre 2026: NATALE. Fatti e classifiche verificati a dicembre 2026 (fonti scritte accanto).
// ══════════════════════════════════════════
var SEASON={
 id:"natale",
 label:{it:"Giochi di stagione",en:"Seasonal games",es:"Juegos de temporada"},
 name:{it:"Natale",en:"Christmas",es:"Navidad"},
 sub:{it:"Giochi a tema Natale",en:"Christmas-themed games",es:"Juegos de Navidad"},
 color:"#E0483E",   // colore della festa (riquadro in home)
 pastel:"#E4685F"   // sfondo della pagina e testata dei giochi
};

// La categoria (non compare nella griglia: in home è il riquadro largo sopra le categorie)
if(typeof CATS!=="undefined")CATS.push({id:"stagione",icon:"",name:"DI STAGIONE",sub:"",min:1,cls:"c-stagione",bg:SEASON.color,season:true});
if(typeof CAT_PASTEL!=="undefined")CAT_PASTEL.stagione=SEASON.pastel;
function seasonL(o){var L=(typeof LANG!=="undefined"&&(LANG==="en"||LANG==="es"))?LANG:"it";return o[L]||o.it;}

// ── Mr. White: parole di Natale ──
var NATALE_MW={
 it:[
  {secret:"Panettone",similar:"Pandoro"},{secret:"Presepe",similar:"Albero di Natale"},{secret:"Renna",similar:"Alce"},
  {secret:"Babbo Natale",similar:"Befana"},{secret:"Vischio",similar:"Agrifoglio"},{secret:"Slitta",similar:"Carrozza"},
  {secret:"Regalo",similar:"Sorpresa"},{secret:"Calza della Befana",similar:"Sacco di Babbo Natale"},{secret:"Stella cometa",similar:"Luna"},
  {secret:"Tombola",similar:"Bingo"},{secret:"Cenone della vigilia",similar:"Pranzo di Natale"},{secret:"Neve",similar:"Grandine"},
  {secret:"Pupazzo di neve",similar:"Igloo"},{secret:"Torrone",similar:"Croccante"},{secret:"Elfo",similar:"Folletto"},
  {secret:"Camino",similar:"Stufa"},{secret:"Lucine",similar:"Candele"},{secret:"Pallina di Natale",similar:"Fiocco"},
  {secret:"Carbone",similar:"Cenere"},{secret:"Letterina a Babbo Natale",similar:"Cartolina"},{secret:"Zampogna",similar:"Fisarmonica"},
  {secret:"Spumante",similar:"Champagne"},{secret:"Lenticchie",similar:"Fagioli"},{secret:"Cotechino",similar:"Zampone"},
  {secret:"Maglione di Natale",similar:"Sciarpa"},{secret:"Grinch",similar:"Scrooge"},{secret:"Mercatino di Natale",similar:"Fiera"},
  {secret:"Calendario dell'Avvento",similar:"Agenda"},{secret:"Re Magi",similar:"Pastori"},{secret:"Bue",similar:"Asinello"},
  {secret:"Pattinaggio sul ghiaccio",similar:"Sci"},{secret:"Biscotti allo zenzero",similar:"Biscotti al burro"},{secret:"Vin brulé",similar:"Cioccolata calda"}
 ],
 en:[
  {secret:"Christmas pudding",similar:"Mince pie"},{secret:"Nativity scene",similar:"Christmas tree"},{secret:"Reindeer",similar:"Moose"},
  {secret:"Santa Claus",similar:"Easter Bunny"},{secret:"Mistletoe",similar:"Holly"},{secret:"Sleigh",similar:"Carriage"},
  {secret:"Present",similar:"Surprise"},{secret:"Christmas stocking",similar:"Santa's sack"},{secret:"Star on the tree",similar:"Angel on the tree"},
  {secret:"Christmas dinner",similar:"Thanksgiving dinner"},{secret:"Snow",similar:"Hail"},{secret:"Snowman",similar:"Igloo"},
  {secret:"Gingerbread man",similar:"Shortbread"},{secret:"Elf",similar:"Fairy"},{secret:"Fireplace",similar:"Stove"},
  {secret:"Fairy lights",similar:"Candles"},{secret:"Bauble",similar:"Ribbon bow"},{secret:"Lump of coal",similar:"Ash"},
  {secret:"Letter to Santa",similar:"Christmas card"},{secret:"Carol singers",similar:"Choir"},{secret:"Champagne",similar:"Prosecco"},
  {secret:"Turkey",similar:"Roast chicken"},{secret:"Christmas jumper",similar:"Scarf"},{secret:"Grinch",similar:"Scrooge"},
  {secret:"Christmas market",similar:"Fair"},{secret:"Advent calendar",similar:"Diary"},{secret:"Three Wise Men",similar:"Shepherds"},
  {secret:"Ox",similar:"Donkey"},{secret:"Ice skating",similar:"Skiing"},{secret:"Eggnog",similar:"Hot chocolate"},
  {secret:"Sleigh bells",similar:"Church bells"},{secret:"Panettone",similar:"Fruitcake"},{secret:"Christmas cracker",similar:"Party popper"}
 ],
 es:[
  {secret:"Turrón",similar:"Polvorón"},{secret:"Belén",similar:"Árbol de Navidad"},{secret:"Reno",similar:"Alce"},
  {secret:"Papá Noel",similar:"Rey Mago"},{secret:"Muérdago",similar:"Acebo"},{secret:"Trineo",similar:"Carroza"},
  {secret:"Regalo",similar:"Sorpresa"},{secret:"Calcetín de Navidad",similar:"Saco de Papá Noel"},{secret:"Estrella de Belén",similar:"Luna"},
  {secret:"Lotería de Navidad",similar:"Bingo"},{secret:"Cena de Nochebuena",similar:"Comida de Navidad"},{secret:"Nieve",similar:"Granizo"},
  {secret:"Muñeco de nieve",similar:"Iglú"},{secret:"Mazapán",similar:"Bombón"},{secret:"Duende",similar:"Hada"},
  {secret:"Chimenea",similar:"Estufa"},{secret:"Luces de Navidad",similar:"Velas"},{secret:"Bola de Navidad",similar:"Lazo"},
  {secret:"Carbón",similar:"Ceniza"},{secret:"Carta a los Reyes",similar:"Postal"},{secret:"Villancico",similar:"Himno"},
  {secret:"Cava",similar:"Champán"},{secret:"Uvas de la suerte",similar:"Aceitunas"},{secret:"Roscón de Reyes",similar:"Panettone"},
  {secret:"Jersey navideño",similar:"Bufanda"},{secret:"Grinch",similar:"Scrooge"},{secret:"Mercadillo navideño",similar:"Feria"},
  {secret:"Calendario de Adviento",similar:"Agenda"},{secret:"Pastorcillo",similar:"Ángel"},{secret:"Buey",similar:"Burro"},
  {secret:"Patinaje sobre hielo",similar:"Esquí"},{secret:"Chocolate caliente",similar:"Café con leche"},{secret:"Zambomba",similar:"Pandereta"}
 ]
};

// ── Anno giusto di Natale (stesso ordine in tutte le lingue) ──
var NATALE_AG_IT=[
{q:"Prima esecuzione di «Astro del ciel» (Stille Nacht) a Oberndorf, in Austria",risposta:1818,curiosita:"Il testo è di Joseph Mohr e la musica di Franz Xaver Gruber. Oggi è cantata in tutto il mondo, in centinaia di lingue."},
{q:"Il primo biglietto di auguri di Natale stampato, a Londra",risposta:1843,curiosita:"Lo fece stampare Henry Cole. Lo stesso anno uscì anche «Canto di Natale» di Dickens."},
{q:"Esce «Canto di Natale» di Charles Dickens",risposta:1843,curiosita:"Dickens lo scrisse in circa sei settimane. Uscì il 19 dicembre e la prima tiratura finì prima della vigilia."},
{q:"Prima del balletto «Lo Schiaccianoci» di Čajkovskij a San Pietroburgo",risposta:1892,curiosita:"Al debutto non piacque molto: diventò il balletto di Natale per eccellenza solo decenni dopo."},
{q:"Esce «Jingle Bells», che allora si chiamava «One Horse Open Sleigh»",risposta:1857,curiosita:"L'ha scritta James Lord Pierpont. Nel testo la parola Natale non compare mai."},
{q:"Domenico Melegatti brevetta il pandoro a Verona",risposta:1894,curiosita:"Il brevetto è del 14 ottobre 1894: comprendeva il nome, la ricetta e la forma a stella a otto punte."},
{q:"Angelo Motta apre il suo laboratorio a Milano e inizia a fare il panettone alto",risposta:1919,curiosita:"Per farlo crescere in altezza gli mise intorno una fascia di carta: da lì nasce la forma a cupola."},
{q:"Nasce Rudolph, la renna dal naso rosso",risposta:1939,curiosita:"La inventò Robert L. May per un libretto regalato ai clienti dei grandi magazzini americani Montgomery Ward."},
{q:"Le prime pubblicità Coca-Cola con il Babbo Natale disegnato da Haddon Sundblom",risposta:1931,curiosita:"Babbo Natale vestito di rosso esisteva già, ma queste pubblicità lo resero famoso in tutto il mondo."},
{q:"Il primo albero di Natale al Rockefeller Center di New York",risposta:1931,curiosita:"Lo addobbarono gli operai del cantiere, con decorazioni fatte a mano."},
{q:"Esce «White Christmas» cantata da Bing Crosby",risposta:1942,curiosita:"Secondo il Guinness dei primati è il singolo più venduto di tutti i tempi."},
{q:"Il primo albero di Natale in Piazza San Pietro",risposta:1982,curiosita:"Lo volle papa Giovanni Paolo II. Da allora ogni anno arriva da una regione o da un paese diverso."},
{q:"San Francesco allestisce il primo presepe a Greccio",risposta:1223,curiosita:"Secondo la tradizione fu un presepe vivente, con un bue e un asino veri."},
{q:"La «tregua di Natale» tra soldati inglesi e tedeschi nelle trincee",risposta:1914,curiosita:"Durante la Prima guerra mondiale, in alcuni tratti del fronte i soldati smisero di combattere e si scambiarono auguri e piccoli regali."},
{q:"Esce «Last Christmas» degli Wham!",risposta:1984,curiosita:"Arrivò al primo posto in Regno Unito solo nel 2021, 36 anni dopo."},
{q:"Esce «All I Want for Christmas Is You» di Mariah Carey",risposta:1994,curiosita:"Arrivò al primo posto della classifica americana solo nel 2019, 25 anni dopo."},
{q:"Esce al cinema «Mamma, ho perso l'aereo»",risposta:1990,curiosita:"Macaulay Culkin, il piccolo Kevin, aveva 10 anni."},
{q:"Nasce il servizio NORAD che «segue» Babbo Natale sul radar",risposta:1955,curiosita:"Tutto iniziò con una pubblicità che riportava per errore il numero di telefono di un comando militare americano."},
{q:"Esce la poesia «A Visit from St. Nicholas» (La notte prima di Natale)",risposta:1823,curiosita:"È la poesia che diede i nomi alle otto renne di Babbo Natale."},
{q:"Esce il libro «Il Grinch» del Dr. Seuss",risposta:1957,curiosita:"Il titolo originale è «How the Grinch Stole Christmas!», cioè «Come il Grinch rubò il Natale»."},
{q:"Esce «Feliz Navidad» di José Feliciano",risposta:1970,curiosita:"Metà in spagnolo e metà in inglese: è una delle canzoni di Natale più ascoltate al mondo."},
{q:"Le prime luci elettriche su un albero di Natale, a New York",risposta:1882,curiosita:"Le accese Edward H. Johnson, socio di Thomas Edison, con lampadine rosse, bianche e blu."},
{q:"Il Natale diventa festa nazionale negli Stati Uniti",risposta:1870,curiosita:"La legge la firmò il presidente Ulysses S. Grant."},
{q:"Esce al cinema «Una poltrona per due»",risposta:1983,curiosita:"In Italia è diventato una tradizione: da fine anni Novanta va in TV quasi ogni vigilia di Natale."}
];
var NATALE_AG_EN=[
{q:"First performance of «Silent Night» (Stille Nacht) in Oberndorf, Austria",risposta:1818,curiosita:"The words are by Joseph Mohr and the music by Franz Xaver Gruber. Today it is sung all over the world, in hundreds of languages."},
{q:"The first printed Christmas card, in London",risposta:1843,curiosita:"Henry Cole had it printed. Dickens' «A Christmas Carol» came out the same year."},
{q:"Charles Dickens' «A Christmas Carol» is published",risposta:1843,curiosita:"Dickens wrote it in about six weeks. It came out on 19 December and the first print run sold out before Christmas Eve."},
{q:"Premiere of Tchaikovsky's ballet «The Nutcracker» in Saint Petersburg",risposta:1892,curiosita:"It wasn't much liked at first: it only became THE Christmas ballet decades later."},
{q:"«Jingle Bells» is published, then called «One Horse Open Sleigh»",risposta:1857,curiosita:"It was written by James Lord Pierpont. The word Christmas never appears in the lyrics."},
{q:"Domenico Melegatti patents pandoro in Verona",risposta:1894,curiosita:"The patent is dated 14 October 1894: it covered the name, the recipe and the eight-pointed star shape."},
{q:"Angelo Motta opens his bakery in Milan and starts making tall panettone",risposta:1919,curiosita:"To make it rise upwards he wrapped a band of paper around the dough: that's where the dome shape comes from."},
{q:"Rudolph the Red-Nosed Reindeer is born",risposta:1939,curiosita:"Robert L. May created him for a booklet given to customers of the American department store Montgomery Ward."},
{q:"The first Coca-Cola ads with Santa drawn by Haddon Sundblom",risposta:1931,curiosita:"A red-suited Santa already existed, but these ads made him famous all over the world."},
{q:"The first Christmas tree at Rockefeller Center in New York",risposta:1931,curiosita:"The construction workers decorated it themselves, with handmade decorations."},
{q:"«White Christmas» sung by Bing Crosby is released",risposta:1942,curiosita:"According to Guinness World Records it is the best-selling single of all time."},
{q:"The first Christmas tree in St Peter's Square",risposta:1982,curiosita:"Pope John Paul II wanted it. Since then it has come from a different region or country every year."},
{q:"Saint Francis sets up the first nativity scene in Greccio",risposta:1223,curiosita:"According to tradition it was a living nativity, with a real ox and donkey."},
{q:"The «Christmas truce» between British and German soldiers in the trenches",risposta:1914,curiosita:"During the First World War, along parts of the front, soldiers stopped fighting and exchanged greetings and small gifts."},
{q:"Wham!'s «Last Christmas» is released",risposta:1984,curiosita:"It only reached number one in the UK in 2021, 36 years later."},
{q:"Mariah Carey's «All I Want for Christmas Is You» is released",risposta:1994,curiosita:"It only reached number one on the US chart in 2019, 25 years later."},
{q:"«Home Alone» comes out in cinemas",risposta:1990,curiosita:"Macaulay Culkin, little Kevin, was 10 years old."},
{q:"The NORAD service that «tracks» Santa on radar begins",risposta:1955,curiosita:"It all started with an ad that printed the phone number of a US military command by mistake."},
{q:"The poem «A Visit from St. Nicholas» (The Night Before Christmas) is published",risposta:1823,curiosita:"It's the poem that gave names to Santa's eight reindeer."},
{q:"Dr. Seuss' book «How the Grinch Stole Christmas!» is published",risposta:1957,curiosita:"The Grinch's dog is called Max."},
{q:"José Feliciano's «Feliz Navidad» is released",risposta:1970,curiosita:"Half in Spanish and half in English: it's one of the most played Christmas songs in the world."},
{q:"The first electric lights on a Christmas tree, in New York",risposta:1882,curiosita:"Edward H. Johnson, a partner of Thomas Edison, lit it with red, white and blue bulbs."},
{q:"Christmas becomes a federal holiday in the United States",risposta:1870,curiosita:"The law was signed by President Ulysses S. Grant."},
{q:"«Trading Places» comes out in cinemas",risposta:1983,curiosita:"In Italy it has become a tradition: since the late Nineties it has been on TV almost every Christmas Eve."}
];
var NATALE_AG_ES=[
{q:"Primera interpretación de «Noche de paz» (Stille Nacht) en Oberndorf, Austria",risposta:1818,curiosita:"La letra es de Joseph Mohr y la música de Franz Xaver Gruber. Hoy se canta en todo el mundo, en cientos de idiomas."},
{q:"La primera tarjeta de Navidad impresa, en Londres",risposta:1843,curiosita:"La mandó imprimir Henry Cole. Ese mismo año salió «Cuento de Navidad» de Dickens."},
{q:"Se publica «Cuento de Navidad» de Charles Dickens",risposta:1843,curiosita:"Dickens lo escribió en unas seis semanas. Salió el 19 de diciembre y la primera tirada se agotó antes de Nochebuena."},
{q:"Estreno del ballet «El cascanueces» de Chaikovski en San Petersburgo",risposta:1892,curiosita:"Al principio no gustó mucho: se convirtió en EL ballet de Navidad décadas después."},
{q:"Se publica «Jingle Bells», que entonces se llamaba «One Horse Open Sleigh»",risposta:1857,curiosita:"La escribió James Lord Pierpont. En la letra nunca aparece la palabra Navidad."},
{q:"Domenico Melegatti patenta el pandoro en Verona",risposta:1894,curiosita:"La patente es del 14 de octubre de 1894: incluía el nombre, la receta y la forma de estrella de ocho puntas."},
{q:"Angelo Motta abre su obrador en Milán y empieza a hacer el panettone alto",risposta:1919,curiosita:"Para que creciera hacia arriba le puso alrededor una banda de papel: de ahí nace la forma de cúpula."},
{q:"Nace Rudolph, el reno de la nariz roja",risposta:1939,curiosita:"Lo inventó Robert L. May para un librito que se regalaba a los clientes de los grandes almacenes estadounidenses Montgomery Ward."},
{q:"Los primeros anuncios de Coca-Cola con el Papá Noel dibujado por Haddon Sundblom",risposta:1931,curiosita:"Papá Noel vestido de rojo ya existía, pero estos anuncios lo hicieron famoso en todo el mundo."},
{q:"El primer árbol de Navidad del Rockefeller Center de Nueva York",risposta:1931,curiosita:"Lo decoraron los obreros de la obra, con adornos hechos a mano."},
{q:"Sale «White Christmas» cantada por Bing Crosby",risposta:1942,curiosita:"Según el Guinness de los récords es el sencillo más vendido de todos los tiempos."},
{q:"El primer árbol de Navidad en la plaza de San Pedro",risposta:1982,curiosita:"Lo quiso el papa Juan Pablo II. Desde entonces cada año llega de una región o de un país distinto."},
{q:"San Francisco monta el primer belén en Greccio",risposta:1223,curiosita:"Según la tradición fue un belén viviente, con un buey y un burro de verdad."},
{q:"La «tregua de Navidad» entre soldados británicos y alemanes en las trincheras",risposta:1914,curiosita:"Durante la Primera Guerra Mundial, en algunos tramos del frente los soldados dejaron de combatir e intercambiaron felicitaciones y pequeños regalos."},
{q:"Sale «Last Christmas» de Wham!",risposta:1984,curiosita:"Llegó al número uno en el Reino Unido solo en 2021, 36 años después."},
{q:"Sale «All I Want for Christmas Is You» de Mariah Carey",risposta:1994,curiosita:"Llegó al número uno de la lista estadounidense solo en 2019, 25 años después."},
{q:"Se estrena en cines «Solo en casa»",risposta:1990,curiosita:"Macaulay Culkin, el pequeño Kevin, tenía 10 años."},
{q:"Nace el servicio NORAD que «sigue» a Papá Noel en el radar",risposta:1955,curiosita:"Todo empezó con un anuncio que publicó por error el número de teléfono de un mando militar estadounidense."},
{q:"Se publica el poema «A Visit from St. Nicholas» (La noche antes de Navidad)",risposta:1823,curiosita:"Es el poema que dio nombre a los ocho renos de Papá Noel."},
{q:"Se publica el libro «El Grinch» del Dr. Seuss",risposta:1957,curiosita:"El título original es «How the Grinch Stole Christmas!», es decir, «Cómo el Grinch robó la Navidad»."},
{q:"Sale «Feliz Navidad» de José Feliciano",risposta:1970,curiosita:"Mitad en español y mitad en inglés: es una de las canciones navideñas más escuchadas del mundo."},
{q:"Las primeras luces eléctricas en un árbol de Navidad, en Nueva York",risposta:1882,curiosita:"Las encendió Edward H. Johnson, socio de Thomas Edison, con bombillas rojas, blancas y azules."},
{q:"La Navidad se convierte en fiesta nacional en Estados Unidos",risposta:1870,curiosita:"La ley la firmó el presidente Ulysses S. Grant."},
{q:"Se estrena en cines «Entre pillos anda el juego» (Trading Places)",risposta:1983,curiosita:"En Italia se ha convertido en una tradición: desde finales de los noventa se emite casi cada Nochebuena."}
];

// ── Vero o falso di Natale: 39 domande, dalle più facili alle più difficili (tre livelli da 13) ──
var NATALE_VF_IT=[
{q:"In Australia il Natale cade in piena estate.",a:"VERO",extra:"Nell'emisfero sud dicembre è estate: c'è chi festeggia in spiaggia."},
{q:"Rudolph, la renna di Babbo Natale, ha il naso blu.",a:"FALSO",extra:"Ha il naso rosso e luminoso, che illumina la strada nella nebbia."},
{q:"Il pandoro è un dolce tipico di Verona.",a:"VERO",extra:"Lo brevettò il pasticciere veronese Domenico Melegatti nel 1894."},
{q:"Il panettone è nato a Napoli.",a:"FALSO",extra:"È il dolce di Natale di Milano."},
{q:"I Vangeli dicono che Gesù è nato il 25 dicembre.",a:"FALSO",extra:"I Vangeli non indicano il giorno: la data del 25 dicembre si affermò a Roma nel IV secolo."},
{q:"«Astro del ciel» è nata in Austria.",a:"VERO",extra:"È «Stille Nacht», cantata per la prima volta a Oberndorf, vicino a Salisburgo, nel 1818."},
{q:"Nella tradizione la Befana porta il carbone ai bambini che non sono stati buoni.",a:"VERO",extra:"Oggi spesso è carbone di zucchero: nero, ma dolce."},
{q:"La stella di Natale, la pianta con le foglie rosse, viene dal Messico.",a:"VERO",extra:"Si chiama poinsettia da Joel Poinsett, ambasciatore americano in Messico che la portò negli Stati Uniti."},
{q:"«Mamma, ho perso l'aereo» è ambientato a Roma.",a:"FALSO",extra:"È ambientato vicino a Chicago, negli Stati Uniti."},
{q:"Babbo Natale vestito di rosso l'ha inventato la Coca-Cola.",a:"FALSO",extra:"Era già disegnato in rosso prima: le pubblicità Coca-Cola del 1931 lo resero famosissimo."},
{q:"In Russia il Natale ortodosso si festeggia il 7 gennaio.",a:"VERO",extra:"La Chiesa ortodossa russa segue il calendario giuliano, 13 giorni indietro rispetto al nostro."},
{q:"Le bacche del vischio si possono mangiare tranquillamente.",a:"FALSO",extra:"Sono tossiche: meglio tenerle lontane da bambini e animali."},
{q:"La canzone «Jingle Bells» parla del Natale.",a:"FALSO",extra:"Racconta una corsa in slitta sulla neve: la parola Natale non c'è mai."},
{q:"Il primo biglietto di auguri di Natale fu stampato in Inghilterra nel 1843.",a:"VERO",extra:"Lo fece stampare Henry Cole, a Londra."},
{q:"In Giappone molte famiglie a Natale mangiano il pollo fritto di KFC.",a:"VERO",extra:"Tutto nacque nel 1974 con la campagna pubblicitaria «Kentucky per Natale!»."},
{q:"In Islanda i «Babbi Natale» sono 13.",a:"VERO",extra:"Sono gli Jólasveinar: arrivano uno per notte nei 13 giorni prima di Natale."},
{q:"Il nome Santa Claus viene da San Nicola.",a:"VERO",extra:"Viene dall'olandese Sinterklaas, cioè San Nicola."},
{q:"San Nicola era vescovo di Myra, nell'attuale Turchia.",a:"VERO",extra:"Visse nel IV secolo ed era famoso per i doni fatti in segreto ai poveri."},
{q:"Le reliquie di San Nicola si trovano soprattutto a Bari.",a:"VERO",extra:"Le portarono a Bari dei marinai baresi nel 1087."},
{q:"«White Christmas» cantata da Bing Crosby è il singolo più venduto di sempre.",a:"VERO",extra:"Lo dice il Guinness dei primati."},
{q:"In Catalogna c'è un tronco di legno che «fa» i regali ai bambini.",a:"VERO",extra:"È il Caga Tió: lo si «nutre» per giorni e a Natale lo si colpisce con un bastone cantando, finché non «tira fuori» i dolci."},
{q:"Charles Dickens impiegò due anni a scrivere «Canto di Natale».",a:"FALSO",extra:"Lo scrisse in circa sei settimane, nell'autunno del 1843."},
{q:"La renna Rudolph è stata inventata per dei grandi magazzini.",a:"VERO",extra:"Nacque nel 1939 in un libretto regalato ai clienti di Montgomery Ward."},
{q:"In Canada Babbo Natale ha un codice postale: H0H 0H0.",a:"VERO",extra:"Le Poste canadesi rispondono ogni anno alle letterine dei bambini."},
{q:"«Lo Schiaccianoci» di Čajkovskij fu un grande successo fin dalla prima.",a:"FALSO",extra:"Al debutto, nel 1892, fu accolto freddamente: diventò un classico di Natale molti anni dopo."},
{q:"In Messico le feste prima di Natale si chiamano «Posadas».",a:"VERO",extra:"Dal 16 al 24 dicembre si ricorda il viaggio di Maria e Giuseppe in cerca di un alloggio."},
{q:"Il primo presepe della storia lo fece San Francesco a Greccio, nel 1223.",a:"VERO",extra:"Secondo la tradizione era un presepe vivente, con un bue e un asino veri."},
{q:"Nel Seicento in Massachusetts festeggiare il Natale era vietato per legge.",a:"VERO",extra:"Dal 1659 al 1681 chi festeggiava pagava una multa di cinque scellini."},
{q:"Anche in Inghilterra, nel Seicento, il Parlamento vietò il Natale.",a:"VERO",extra:"Successe nel 1647, durante il governo dei puritani: il divieto finì con il ritorno del re."},
{q:"La famosa «tregua di Natale» nelle trincee avvenne durante la Seconda guerra mondiale.",a:"FALSO",extra:"Fu nel 1914, durante la Prima guerra mondiale."},
{q:"«Jingle Bells» è stata la prima canzone suonata nello spazio.",a:"VERO",extra:"Nel dicembre 1965 gli astronauti della Gemini 6 la suonarono con un'armonica e dei campanelli portati di nascosto."},
{q:"Le renne maschio perdono le corna all'inizio dell'inverno.",a:"VERO",extra:"Le femmine invece le tengono fino a primavera: per questo si dice che le renne di Babbo Natale siano femmine."},
{q:"«All I Want for Christmas Is You» arrivò subito al primo posto in America, nel 1994.",a:"FALSO",extra:"Ci arrivò solo nel 2019, 25 anni dopo l'uscita."},
{q:"Il primo albero di Natale in Piazza San Pietro risale al 1982.",a:"VERO",extra:"Lo volle papa Giovanni Paolo II."},
{q:"Il primo albero illuminato con lampadine elettriche fu acceso nel 1882.",a:"VERO",extra:"A New York, da Edward H. Johnson, socio di Thomas Edison."},
{q:"Le stelle di Natale sono mortali per i gatti.",a:"FALSO",extra:"Sono solo leggermente tossiche: possono dare fastidio allo stomaco, ma non sono mortali."},
{q:"Il Natale è festa nazionale negli Stati Uniti dal 1870.",a:"VERO",extra:"La legge la firmò il presidente Ulysses S. Grant."},
{q:"Le prime pubblicità Coca-Cola con il Babbo Natale disegnato da Haddon Sundblom sono del 1931.",a:"VERO",extra:"Sundblom continuò a disegnarlo per la Coca-Cola per più di trent'anni."},
{q:"In Norvegia, la vigilia di Natale, c'è chi nasconde le scope.",a:"VERO",extra:"Secondo un'antica credenza streghe e spiriti uscivano proprio quella notte a cercare scope per volare."}
];
var NATALE_VF_EN=[
{q:"In Australia, Christmas falls in the middle of summer.",a:"TRUE",extra:"In the southern hemisphere December is summer: some people celebrate on the beach."},
{q:"Rudolph, Santa's reindeer, has a blue nose.",a:"FALSE",extra:"He has a shiny red nose that lights the way through the fog."},
{q:"Pandoro is a typical cake from Verona.",a:"TRUE",extra:"It was patented by the Verona pastry chef Domenico Melegatti in 1894."},
{q:"Panettone was born in Naples.",a:"FALSE",extra:"It's the Christmas cake of Milan."},
{q:"The Gospels say Jesus was born on 25 December.",a:"FALSE",extra:"The Gospels don't give the day: the date of 25 December took hold in Rome in the 4th century."},
{q:"«Silent Night» was born in Austria.",a:"TRUE",extra:"It's «Stille Nacht», first sung in Oberndorf, near Salzburg, in 1818."},
{q:"In Italian tradition, the Befana brings coal to children who haven't been good.",a:"TRUE",extra:"Today it's often sugar coal: black, but sweet."},
{q:"The poinsettia, the plant with red leaves, comes from Mexico.",a:"TRUE",extra:"It's named after Joel Poinsett, the US ambassador to Mexico who brought it to the United States."},
{q:"«Home Alone» is set in Rome.",a:"FALSE",extra:"It's set near Chicago, in the United States."},
{q:"Coca-Cola invented Santa's red suit.",a:"FALSE",extra:"He was already drawn in red before: the 1931 Coca-Cola ads made him hugely famous."},
{q:"In Russia, Orthodox Christmas is celebrated on 7 January.",a:"TRUE",extra:"The Russian Orthodox Church follows the Julian calendar, 13 days behind ours."},
{q:"Mistletoe berries are safe to eat.",a:"FALSE",extra:"They are toxic: keep them away from children and pets."},
{q:"The song «Jingle Bells» is about Christmas.",a:"FALSE",extra:"It's about a sleigh ride in the snow: the word Christmas never appears."},
{q:"The first Christmas card was printed in England in 1843.",a:"TRUE",extra:"Henry Cole had it printed in London."},
{q:"In Japan, many families eat KFC fried chicken at Christmas.",a:"TRUE",extra:"It all started in 1974 with the «Kentucky for Christmas!» ad campaign."},
{q:"In Iceland there are 13 «Santas».",a:"TRUE",extra:"They're the Yule Lads (Jólasveinar): one arrives each night in the 13 days before Christmas."},
{q:"The name Santa Claus comes from Saint Nicholas.",a:"TRUE",extra:"It comes from the Dutch Sinterklaas, meaning Saint Nicholas."},
{q:"Saint Nicholas was bishop of Myra, in today's Turkey.",a:"TRUE",extra:"He lived in the 4th century and was famous for giving secret gifts to the poor."},
{q:"Saint Nicholas' relics are mostly in Bari, Italy.",a:"TRUE",extra:"Sailors from Bari brought them there in 1087."},
{q:"«White Christmas» sung by Bing Crosby is the best-selling single ever.",a:"TRUE",extra:"So says Guinness World Records."},
{q:"In Catalonia there's a wooden log that «gives» presents to children.",a:"TRUE",extra:"It's the Caga Tió: it's «fed» for days and at Christmas it's hit with a stick while singing, until it «drops» the sweets."},
{q:"Charles Dickens took two years to write «A Christmas Carol».",a:"FALSE",extra:"He wrote it in about six weeks, in autumn 1843."},
{q:"Rudolph the reindeer was invented for a department store.",a:"TRUE",extra:"He was born in 1939 in a booklet given to Montgomery Ward customers."},
{q:"In Canada, Santa has a postcode: H0H 0H0.",a:"TRUE",extra:"Canada Post answers children's letters to Santa every year."},
{q:"Tchaikovsky's «The Nutcracker» was a big hit from its premiere.",a:"FALSE",extra:"At its debut in 1892 it got a cool reception: it became a Christmas classic many years later."},
{q:"In Mexico, the celebrations before Christmas are called «Posadas».",a:"TRUE",extra:"From 16 to 24 December they recall Mary and Joseph's search for a place to stay."},
{q:"The first nativity scene in history was made by Saint Francis in Greccio, in 1223.",a:"TRUE",extra:"According to tradition it was a living nativity, with a real ox and donkey."},
{q:"In the 1600s, celebrating Christmas was illegal in Massachusetts.",a:"TRUE",extra:"From 1659 to 1681 anyone who celebrated paid a five-shilling fine."},
{q:"In England too, in the 1600s, Parliament banned Christmas.",a:"TRUE",extra:"It happened in 1647, under the Puritans: the ban ended when the king returned."},
{q:"The famous «Christmas truce» in the trenches happened during the Second World War.",a:"FALSE",extra:"It was in 1914, during the First World War."},
{q:"«Jingle Bells» was the first song played in space.",a:"TRUE",extra:"In December 1965 the Gemini 6 astronauts played it on a smuggled harmonica and bells."},
{q:"Male reindeer lose their antlers at the start of winter.",a:"TRUE",extra:"Females keep theirs until spring: that's why people say Santa's reindeer are female."},
{q:"«All I Want for Christmas Is You» went straight to number one in America in 1994.",a:"FALSE",extra:"It only got there in 2019, 25 years after its release."},
{q:"The first Christmas tree in St Peter's Square dates back to 1982.",a:"TRUE",extra:"Pope John Paul II wanted it."},
{q:"The first tree lit with electric bulbs was switched on in 1882.",a:"TRUE",extra:"In New York, by Edward H. Johnson, a partner of Thomas Edison."},
{q:"Poinsettias are deadly for cats.",a:"FALSE",extra:"They're only mildly toxic: they can upset the stomach, but they're not deadly."},
{q:"Christmas has been a federal holiday in the United States since 1870.",a:"TRUE",extra:"The law was signed by President Ulysses S. Grant."},
{q:"The first Coca-Cola ads with Haddon Sundblom's Santa date from 1931.",a:"TRUE",extra:"Sundblom kept drawing him for Coca-Cola for more than thirty years."},
{q:"In Norway, on Christmas Eve, some people hide their brooms.",a:"TRUE",extra:"An old belief says witches and spirits came out that very night looking for brooms to fly on."}
];
var NATALE_VF_ES=[
{q:"En Australia la Navidad cae en pleno verano.",a:"VERDADERO",extra:"En el hemisferio sur diciembre es verano: hay quien lo celebra en la playa."},
{q:"Rudolph, el reno de Papá Noel, tiene la nariz azul.",a:"FALSO",extra:"Tiene la nariz roja y brillante, que ilumina el camino en la niebla."},
{q:"El pandoro es un dulce típico de Verona.",a:"VERDADERO",extra:"Lo patentó el pastelero veronés Domenico Melegatti en 1894."},
{q:"El panettone nació en Nápoles.",a:"FALSO",extra:"Es el dulce navideño de Milán."},
{q:"Los Evangelios dicen que Jesús nació el 25 de diciembre.",a:"FALSO",extra:"Los Evangelios no indican el día: la fecha del 25 de diciembre se impuso en Roma en el siglo IV."},
{q:"«Noche de paz» nació en Austria.",a:"VERDADERO",extra:"Es «Stille Nacht», cantada por primera vez en Oberndorf, cerca de Salzburgo, en 1818."},
{q:"En la tradición italiana, la Befana trae carbón a los niños que no se han portado bien.",a:"VERDADERO",extra:"Hoy suele ser carbón de azúcar: negro, pero dulce."},
{q:"La flor de Pascua, la planta de hojas rojas, viene de México.",a:"VERDADERO",extra:"En inglés se llama poinsettia por Joel Poinsett, embajador de EE. UU. en México que la llevó a Estados Unidos."},
{q:"«Solo en casa» transcurre en Roma.",a:"FALSO",extra:"Transcurre cerca de Chicago, en Estados Unidos."},
{q:"Papá Noel vestido de rojo lo inventó Coca-Cola.",a:"FALSO",extra:"Ya se dibujaba de rojo antes: los anuncios de Coca-Cola de 1931 lo hicieron famosísimo."},
{q:"En Rusia la Navidad ortodoxa se celebra el 7 de enero.",a:"VERDADERO",extra:"La Iglesia ortodoxa rusa sigue el calendario juliano, 13 días por detrás del nuestro."},
{q:"Las bayas del muérdago se pueden comer sin problema.",a:"FALSO",extra:"Son tóxicas: mejor tenerlas lejos de niños y animales."},
{q:"La canción «Jingle Bells» habla de la Navidad.",a:"FALSO",extra:"Cuenta un paseo en trineo por la nieve: la palabra Navidad no aparece nunca."},
{q:"La primera tarjeta de Navidad se imprimió en Inglaterra en 1843.",a:"VERDADERO",extra:"La mandó imprimir Henry Cole, en Londres."},
{q:"En Japón muchas familias comen pollo frito de KFC en Navidad.",a:"VERDADERO",extra:"Todo empezó en 1974 con la campaña publicitaria «¡Kentucky para Navidad!»."},
{q:"En Islandia hay 13 «Papás Noel».",a:"VERDADERO",extra:"Son los Jólasveinar: llega uno cada noche durante los 13 días antes de Navidad."},
{q:"El nombre Santa Claus viene de San Nicolás.",a:"VERDADERO",extra:"Viene del neerlandés Sinterklaas, es decir, San Nicolás."},
{q:"San Nicolás era obispo de Mira, en la actual Turquía.",a:"VERDADERO",extra:"Vivió en el siglo IV y era famoso por hacer regalos en secreto a los pobres."},
{q:"Las reliquias de San Nicolás están sobre todo en Bari, Italia.",a:"VERDADERO",extra:"Las llevaron a Bari unos marineros de la ciudad en 1087."},
{q:"«White Christmas» cantada por Bing Crosby es el sencillo más vendido de la historia.",a:"VERDADERO",extra:"Lo dice el Guinness de los récords."},
{q:"En Cataluña hay un tronco de madera que «da» regalos a los niños.",a:"VERDADERO",extra:"Es el Caga Tió: se le «alimenta» durante días y en Navidad se le golpea con un palo cantando, hasta que «suelta» los dulces."},
{q:"Charles Dickens tardó dos años en escribir «Cuento de Navidad».",a:"FALSO",extra:"Lo escribió en unas seis semanas, en el otoño de 1843."},
{q:"El reno Rudolph se inventó para unos grandes almacenes.",a:"VERDADERO",extra:"Nació en 1939 en un librito que se regalaba a los clientes de Montgomery Ward."},
{q:"En Canadá, Papá Noel tiene código postal: H0H 0H0.",a:"VERDADERO",extra:"Correos de Canadá responde cada año a las cartas de los niños."},
{q:"«El cascanueces» de Chaikovski fue un gran éxito desde el estreno.",a:"FALSO",extra:"En su estreno, en 1892, tuvo una acogida fría: se convirtió en un clásico navideño muchos años después."},
{q:"En México las fiestas antes de Navidad se llaman «Posadas».",a:"VERDADERO",extra:"Del 16 al 24 de diciembre se recuerda el viaje de María y José buscando alojamiento."},
{q:"El primer belén de la historia lo hizo San Francisco en Greccio, en 1223.",a:"VERDADERO",extra:"Según la tradición era un belén viviente, con un buey y un burro de verdad."},
{q:"En el siglo XVII celebrar la Navidad estaba prohibido por ley en Massachusetts.",a:"VERDADERO",extra:"De 1659 a 1681 quien lo celebraba pagaba una multa de cinco chelines."},
{q:"También en Inglaterra, en el siglo XVII, el Parlamento prohibió la Navidad.",a:"VERDADERO",extra:"Ocurrió en 1647, con los puritanos: la prohibición terminó con la vuelta del rey."},
{q:"La famosa «tregua de Navidad» en las trincheras ocurrió durante la Segunda Guerra Mundial.",a:"FALSO",extra:"Fue en 1914, durante la Primera Guerra Mundial."},
{q:"«Jingle Bells» fue la primera canción que sonó en el espacio.",a:"VERDADERO",extra:"En diciembre de 1965 los astronautas de la Gemini 6 la tocaron con una armónica y unos cascabeles llevados a escondidas."},
{q:"Los renos macho pierden la cornamenta al principio del invierno.",a:"VERDADERO",extra:"Las hembras la conservan hasta la primavera: por eso se dice que los renos de Papá Noel son hembras."},
{q:"«All I Want for Christmas Is You» llegó enseguida al número uno en Estados Unidos, en 1994.",a:"FALSO",extra:"Llegó solo en 2019, 25 años después de su lanzamiento."},
{q:"El primer árbol de Navidad de la plaza de San Pedro es de 1982.",a:"VERDADERO",extra:"Lo quiso el papa Juan Pablo II."},
{q:"El primer árbol iluminado con bombillas eléctricas se encendió en 1882.",a:"VERDADERO",extra:"En Nueva York, por Edward H. Johnson, socio de Thomas Edison."},
{q:"Las flores de Pascua son mortales para los gatos.",a:"FALSO",extra:"Son solo un poco tóxicas: pueden sentar mal al estómago, pero no son mortales."},
{q:"La Navidad es fiesta nacional en Estados Unidos desde 1870.",a:"VERDADERO",extra:"La ley la firmó el presidente Ulysses S. Grant."},
{q:"Los primeros anuncios de Coca-Cola con el Papá Noel de Haddon Sundblom son de 1931.",a:"VERDADERO",extra:"Sundblom siguió dibujándolo para Coca-Cola durante más de treinta años."},
{q:"En Noruega, en Nochebuena, hay quien esconde las escobas.",a:"VERDADERO",extra:"Según una antigua creencia, brujas y espíritus salían justo esa noche a buscar escobas para volar."}
];

// ── TOP 10 di Natale (si giocano solo nel gioco di Natale) ──
var NATALE_T10=[
{deck:"natale",
 s:{it:"Spotify, dati di novembre 2026 (via Hot 100.9)",en:"Spotify, November 2026 data (via Hot 100.9)",es:"Spotify, datos de noviembre de 2026 (vía Hot 100.9)"},
 t:{it:"Le 10 canzoni di Natale più ascoltate di sempre su Spotify",en:"The 10 most-streamed Christmas songs ever on Spotify",es:"Las 10 canciones navideñas más escuchadas de siempre en Spotify"},
 l:["All I Want for Christmas Is You (Mariah Carey)","Last Christmas (Wham!)","Santa Tell Me (Ariana Grande)","Snowman (Sia)","Jingle Bell Rock (Bobby Helms)","Rockin' Around the Christmas Tree (Brenda Lee)","It's Beginning to Look a Lot Like Christmas (Michael Bublé)","It's the Most Wonderful Time of the Year (Andy Williams)","Mistletoe (Justin Bieber)","Underneath the Tree (Kelly Clarkson)"],
 a:{0:["Mariah Carey","~mariah","All I want for Christmas"],1:["Wham","~wham","George Michael"],2:["Ariana Grande","~ariana"],3:["Sia"],4:["Bobby Helms","~helms"],5:["Brenda Lee","Rocking around the Christmas tree","~brenda"],6:["Michael Buble","~buble","It's beginning to look like Christmas"],7:["Andy Williams","Most wonderful time of the year","~andy williams"],8:["Justin Bieber","~bieber"],9:["Kelly Clarkson","~clarkson"]}},
{deck:"natale",
 s:{it:"Box Office Mojo (via Wikipedia, dicembre 2026)",en:"Box Office Mojo (via Wikipedia, December 2026)",es:"Box Office Mojo (vía Wikipedia, diciembre de 2026)"},
 t:{it:"I 10 film di Natale che hanno incassato di più nel mondo",en:"The 10 highest-grossing Christmas films worldwide",es:"Las 10 películas navideñas más taquilleras del mundo"},
 l:{it:["Il Grinch (2018, animazione)","Mamma, ho perso l'aereo (1990)","Mamma, ho riperso l'aereo: mi sono smarrito a New York (1992)","Il Grinch (2000, con Jim Carrey)","A Christmas Carol (2009)","Polar Express (2004)","Batman - Il ritorno (1992)","Love Actually - L'amore davvero (2003)","58 minuti per morire - Die Harder (1990)","Elf (2003)"],
    en:["The Grinch (2018, animated)","Home Alone (1990)","Home Alone 2: Lost in New York (1992)","How the Grinch Stole Christmas (2000, with Jim Carrey)","A Christmas Carol (2009)","The Polar Express (2004)","Batman Returns (1992)","Love Actually (2003)","Die Hard 2 (1990)","Elf (2003)"],
    es:["El Grinch (2018, animación)","Solo en casa (1990)","Solo en casa 2: Perdido en Nueva York (1992)","El Grinch (2000, con Jim Carrey)","Cuento de Navidad (2009)","Polar Express (2004)","Batman vuelve (1992)","Love Actually (2003)","La jungla 2: Alerta roja (1990)","Elf (2003)"]},
 a:{1:["Mamma ho perso l'aereo","Home Alone","Solo en casa","Mi pobre angelito"],2:["Mamma ho riperso l'aereo","Home Alone 2","Solo en casa 2","Mi pobre angelito 2","~riperso"],3:["Il Grinch con Jim Carrey","~jim carrey","~carrey","Grinch 2000"],4:["Canto di Natale","Christmas Carol","Cuento de Navidad"],5:["Polar Express","Polar"],6:["Batman Returns","Batman il ritorno","Batman vuelve","~batman"],7:["Love Actually","L'amore davvero"],8:["Die Hard 2","Die Harder","58 minuti per morire","La jungla 2","Duro de matar 2","~die hard"],9:["Elf","Elfo"]}},
{deck:"natale",
 s:{it:"Official Charts Company, dicembre 2024",en:"Official Charts Company, December 2024",es:"Official Charts Company, diciembre de 2024"},
 t:{it:"Le 10 canzoni di Natale più ascoltate di sempre nel Regno Unito",en:"The 10 most-streamed Christmas songs ever in the UK",es:"Las 10 canciones navideñas más escuchadas de siempre en el Reino Unido"},
 l:["All I Want for Christmas Is You (Mariah Carey)","Last Christmas (Wham!)","Fairytale of New York (The Pogues)","Merry Christmas Everyone (Shakin' Stevens)","Rockin' Around the Christmas Tree (Brenda Lee)","It's Beginning to Look a Lot Like Christmas (Michael Bublé)","Do They Know It's Christmas? (Band Aid)","Santa Tell Me (Ariana Grande)","Step Into Christmas (Elton John)","I Wish It Could Be Christmas Everyday (Wizzard)"],
 a:{0:["Mariah Carey","~mariah","All I want for Christmas"],1:["Wham","~wham","George Michael"],2:["Pogues","~pogues","Fairytale"],3:["Shakin Stevens","~shakin"],4:["Brenda Lee","Rocking around the Christmas tree","~brenda"],5:["Michael Buble","~buble","It's beginning to look like Christmas"],6:["Band Aid","~band aid","Do they know it's Christmas"],7:["Ariana Grande","~ariana"],8:["Elton John","~elton","Elton John Christmas EP"],9:["Wizzard","I wish it could be Christmas every day"]}},
{deck:"natale",
 s:{it:"Official Charts Company, dicembre 2023 (vendite e ascolti)",en:"Official Charts Company, December 2023 (sales and streams)",es:"Official Charts Company, diciembre de 2023 (ventas y escuchas)"},
 t:{it:"Le 10 canzoni numero 1 a Natale nel Regno Unito con più successo di sempre",en:"The 10 biggest UK Christmas Number 1s of all time",es:"Los 10 números 1 de Navidad del Reino Unido con más éxito de la historia"},
 l:["Do They Know It's Christmas? (Band Aid, 1984)","Perfect (Ed Sheeran)","Bohemian Rhapsody (Queen)","Merry Christmas Everyone (Shakin' Stevens)","Don't You Want Me (The Human League)","Merry Xmas Everybody (Slade)","Mary's Boy Child / Oh My Lord (Boney M)","I Will Always Love You (Whitney Houston)","Rockabye (Clean Bandit)","I Want to Hold Your Hand (The Beatles)"],
 a:{0:["Band Aid","~band aid","Do they know it's Christmas"],1:["Ed Sheeran","~sheeran"],2:["Queen","~bohemian"],3:["Shakin Stevens","~shakin"],4:["Human League","~human league"],5:["Slade","Merry Christmas Everybody"],6:["Boney M","Mary's Boy Child","~boney"],7:["Whitney Houston","~whitney"],8:["Clean Bandit","~rockabye","Sean Paul"],9:["Beatles","~beatles","I wanna hold your hand"]}},
{deck:"natale",
 s:{it:"Billboard, classifica Holiday 100 dal 2011 al 2018",en:"Billboard, Holiday 100 chart from 2011 to 2018",es:"Billboard, lista Holiday 100 de 2011 a 2018"},
 t:{it:"Le 10 canzoni di Natale con più successo nella classifica natalizia americana di Billboard",en:"The 10 most successful songs on Billboard's US holiday chart",es:"Las 10 canciones con más éxito en la lista navideña estadounidense de Billboard"},
 l:["All I Want for Christmas Is You (Mariah Carey)","Rockin' Around the Christmas Tree (Brenda Lee)","The Christmas Song (Nat King Cole)","Jingle Bell Rock (Bobby Helms)","Feliz Navidad (José Feliciano)","A Holly Jolly Christmas (Burl Ives)","It's the Most Wonderful Time of the Year (Andy Williams)","Christmas Eve / Sarajevo 12/24 (Trans-Siberian Orchestra)","White Christmas (Bing Crosby)","Last Christmas (Wham!)"],
 a:{0:["Mariah Carey","~mariah","All I want for Christmas"],1:["Brenda Lee","Rocking around the Christmas tree","~brenda"],2:["Nat King Cole","~nat king cole","Merry Christmas to you","Chestnuts roasting"],3:["Bobby Helms","~helms"],4:["Jose Feliciano","~feliciano"],5:["Burl Ives","Holly Jolly","~burl ives"],6:["Andy Williams","Most wonderful time of the year","~andy williams"],7:["Trans Siberian Orchestra","Christmas Eve Sarajevo","~sarajevo","~trans siberian"],8:["Bing Crosby","~crosby","Bianco Natale","Blanca Navidad"],9:["Wham","~wham","George Michael"]}}
];
if(typeof TOP10!=="undefined"){NATALE_T10.forEach(function(c){TOP10.push(c);});}

// ── Vero o falso di Natale come quiz (chiave: nome italiano del gioco) ──
var NATALE_VF_KEY="VERO O FALSO DI NATALE";
(function(){
 function add(tbl,hint,qs){if(typeof tbl!=="undefined"&&tbl)tbl[NATALE_VF_KEY]={bg:SEASON.color,hint:hint,questions:qs};}
 if(typeof QUIZ_DATA!=="undefined")add(QUIZ_DATA,"Questo fatto sul Natale è VERO o FALSO?",NATALE_VF_IT);
 if(typeof QUIZ_DATA_EN!=="undefined")add(QUIZ_DATA_EN,"Is this Christmas fact TRUE or FALSE?",NATALE_VF_EN);
 if(typeof QUIZ_DATA_ES!=="undefined")add(QUIZ_DATA_ES,"¿Este dato sobre la Navidad es VERDADERO o FALSO?",NATALE_VF_ES);
})();

// ── I giochi della categoria «Di stagione» ──
// Si installano all'avvio (index.html), subito dopo la tabella GAMES e prima delle regole.
function nataleInstall(){
 if(typeof FL_COL!=="undefined")FL_COL.stagione=SEASON.pastel;
 if(typeof CAT_PASTEL!=="undefined")CAT_PASTEL.stagione=SEASON.pastel;
 // Nomi con lettere maiuscole da tenere (il tema scrive i titoli in minuscolo)
 window.FL_KEEP=window.FL_KEEP||[];
 [["MR. WHITE DI NATALE","Mr. White di Natale"],["ANNO GIUSTO DI NATALE","Anno giusto di Natale"],["VERO O FALSO DI NATALE","Vero o falso di Natale"],["TOP 10 DI NATALE","Top 10 di Natale"],
  ["CHRISTMAS MR. WHITE","Christmas Mr. White"],["CHRISTMAS RIGHT YEAR","Christmas right year"],["CHRISTMAS TRUE OR FALSE","Christmas true or false"],["CHRISTMAS TOP 10","Christmas Top 10"],
  ["MR. WHITE DE NAVIDAD","Mr. White de Navidad"],["AÑO EXACTO DE NAVIDAD","Año exacto de Navidad"],["VERDADERO O FALSO DE NAVIDAD","Verdadero o falso de Navidad"],["TOP 10 DE NAVIDAD","Top 10 de Navidad"]].forEach(function(k){
  window.FL_KEEP.push([new RegExp("^"+k[0].replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"$"),k[1]]);});
 var G={
  it:[
   {name:"MR. WHITE DI NATALE",_it:"MR. WHITE DI NATALE",players:"3+",time:"20 min",isnew:true,mrwhite:true,words:NATALE_MW.it,
    rules:"Come Mr. White, ma con le parole di Natale. L'app sceglie una parola segreta e la assegna a tutti tranne a Mr. White, sorteggiato a caso. A turno ognuno passa il telefono a un giocatore che tocca il suo pulsante per vedere la parola, oppure scoprire di essere Mr. White. Poi si danno indizi a turno e si vota chi è Mr. White. Se lo scoprono, ha un'ultima possibilità: se indovina la parola, vince lui.",
    tip:"Con le parole di Natale gli indizi sembrano tutti uguali: ascoltate bene!"},
   {name:"ANNO GIUSTO DI NATALE",_it:"ANNO GIUSTO DI NATALE",players:"1-20",time:"15 min",isnew:true,annogiusto:true,deck:"natale",
    rules:"Come Anno giusto, ma con la storia del Natale: canzoni, film, dolci e tradizioni. A turno ognuno sceglie l'anno sul righello senza farlo vedere agli altri. Chi si avvicina di più prende un punto. Dieci domande, vince chi ha più punti.",
    tip:"Il Natale è più antico di quanto pensi: certe tradizioni hanno quasi mille anni."},
   {name:"VERO O FALSO DI NATALE",_it:NATALE_VF_KEY,players:"1+",time:"15 min",isnew:true,
    rules:"L'app mostra una curiosità sul Natale. Ognuno dice se secondo lui è vera o falsa, poi si scopre la risposta con la spiegazione.",
    tip:"Le curiosità più strane sono spesso vere."},
   {name:"TOP 10 DI NATALE",_it:"TOP 10 DI NATALE",players:"2+",time:"20 min",isnew:true,top10:true,deck:"natale",
    rules:"Come TOP 10, ma con classifiche vere di Natale: canzoni e film. Si gioca a squadre e si risponde una volta a testa. Risposta giusta: punti (2 per il primo posto, 1 per gli altri). Risposta sbagliata: una vita in meno, e ogni squadra ha 3 vite per classifica. Una partita è fatta di 3 classifiche.",
    tip:"Basta il titolo della canzone o il nome del cantante."}
  ],
  en:[
   {name:"CHRISTMAS MR. WHITE",_it:"MR. WHITE DI NATALE",players:"3+",time:"20 min",isnew:true,mrwhite:true,words:NATALE_MW.en,
    rules:"Like Mr. White, but with Christmas words. The app picks a secret word and gives it to everyone except Mr. White, drawn at random. In turn, each player passes the phone to another who taps their button to see the word, or find out they are Mr. White. Then everyone gives clues in turn and votes for who Mr. White is. If caught, Mr. White gets one last chance: guess the word and win.",
    tip:"With Christmas words all the clues sound alike: listen carefully!"},
   {name:"CHRISTMAS RIGHT YEAR",_it:"ANNO GIUSTO DI NATALE",players:"1-20",time:"15 min",isnew:true,annogiusto:true,deck:"natale",
    rules:"Like Right Year, but with the history of Christmas: songs, films, sweets and traditions. In turn, each player picks the year on the ruler without showing the others. Whoever gets closest scores a point. Ten questions, most points wins.",
    tip:"Christmas is older than you think: some traditions are almost a thousand years old."},
   {name:"CHRISTMAS TRUE OR FALSE",_it:NATALE_VF_KEY,players:"1+",time:"15 min",isnew:true,
    rules:"The app shows a Christmas fact. Everyone says whether they think it's true or false, then the answer is revealed with the explanation.",
    tip:"The strangest facts are often true."},
   {name:"CHRISTMAS TOP 10",_it:"TOP 10 DI NATALE",players:"2+",time:"20 min",isnew:true,top10:true,deck:"natale",
    rules:"Like TOP 10, but with real Christmas rankings: songs and films. Play in teams, one answer each. Right answer: points (2 for first place, 1 for the others). Wrong answer: one life less, and each team has 3 lives per ranking. A game is made of 3 rankings.",
    tip:"The song title or the singer's name is enough."}
  ],
  es:[
   {name:"MR. WHITE DE NAVIDAD",_it:"MR. WHITE DI NATALE",players:"3+",time:"20 min",isnew:true,mrwhite:true,words:NATALE_MW.es,
    rules:"Como Mr. White, pero con palabras de Navidad. La app elige una palabra secreta y se la da a todos menos a Mr. White, elegido al azar. Por turnos, cada uno pasa el móvil a otro jugador que toca su botón para ver la palabra, o descubrir que es Mr. White. Luego se dan pistas por turnos y se vota quién es Mr. White. Si lo descubren, tiene una última oportunidad: si adivina la palabra, gana él.",
    tip:"Con las palabras de Navidad todas las pistas se parecen: ¡escuchad bien!"},
   {name:"AÑO EXACTO DE NAVIDAD",_it:"ANNO GIUSTO DI NATALE",players:"1-20",time:"15 min",isnew:true,annogiusto:true,deck:"natale",
    rules:"Como Año exacto, pero con la historia de la Navidad: canciones, películas, dulces y tradiciones. Por turnos, cada uno elige el año en la regla sin enseñarlo a los demás. Quien más se acerca gana un punto. Diez preguntas, gana quien tenga más puntos.",
    tip:"La Navidad es más antigua de lo que crees: algunas tradiciones tienen casi mil años."},
   {name:"VERDADERO O FALSO DE NAVIDAD",_it:NATALE_VF_KEY,players:"1+",time:"15 min",isnew:true,
    rules:"La app muestra una curiosidad sobre la Navidad. Cada uno dice si cree que es verdadera o falsa, y luego se descubre la respuesta con la explicación.",
    tip:"Las curiosidades más raras suelen ser verdad."},
   {name:"TOP 10 DE NAVIDAD",_it:"TOP 10 DI NATALE",players:"2+",time:"20 min",isnew:true,top10:true,deck:"natale",
    rules:"Como TOP 10, pero con clasificaciones reales de Navidad: canciones y películas. Se juega por equipos, una respuesta cada uno. Acierto: puntos (2 por el primer puesto, 1 por los demás). Fallo: una vida menos, y cada equipo tiene 3 vidas por clasificación. Una partida tiene 3 clasificaciones.",
    tip:"Basta con el título de la canción o el nombre del cantante."}
  ]
 };
 if(typeof GAMES!=="undefined")GAMES.stagione=G.it;
 if(typeof GAMES_EN!=="undefined")GAMES_EN.stagione=G.en;
 if(typeof GAMES_ES!=="undefined")GAMES_ES.stagione=G.es;
}
// Regole numerate, come negli altri giochi
if(typeof REGOLE!=="undefined"){
 REGOLE["stagione|MR. WHITE DI NATALE"]={p:"3+",
  it:["1. Scrivete i nomi dei giocatori.\n2. A turno passate il telefono: ognuno tocca il suo nome e vede la parola di Natale. Chi non vede nessuna parola è Mr. White.\n3. A turno ognuno dice un indizio sulla parola, senza dirla.\n4. Votate chi secondo voi è Mr. White.\n5. Se lo scoprite, ha un'ultima possibilità: se indovina la parola, vince lui.","Con le parole di Natale gli indizi sembrano tutti uguali: ascoltate bene!"],
  en:["1. Write the players' names.\n2. Pass the phone around: each player taps their name and sees the Christmas word. Whoever sees no word is Mr. White.\n3. In turn, everyone gives a clue about the word, without saying it.\n4. Vote for who you think Mr. White is.\n5. If you catch them, they get one last chance: guess the word and win.","With Christmas words all the clues sound alike: listen carefully!"],
  es:["1. Escribid los nombres de los jugadores.\n2. Pasaos el móvil: cada uno toca su nombre y ve la palabra de Navidad. Quien no ve ninguna palabra es Mr. White.\n3. Por turnos, cada uno da una pista sobre la palabra, sin decirla.\n4. Votad quién creéis que es Mr. White.\n5. Si lo descubrís, tiene una última oportunidad: si adivina la palabra, gana él.","Con las palabras de Navidad todas las pistas se parecen: ¡escuchad bien!"]};
 REGOLE["stagione|ANNO GIUSTO DI NATALE"]={p:"1-20",
  it:["1. Scrivete i nomi dei giocatori.\n2. L'app mostra un fatto della storia del Natale: una canzone, un film, un dolce, una tradizione.\n3. A turno ognuno sceglie l'anno sul righello, senza farlo vedere agli altri.\n4. Chi si avvicina di più prende un punto.\n5. Dopo 10 domande vince chi ha più punti.","Il Natale è più antico di quanto pensi: certe tradizioni hanno quasi mille anni."],
  en:["1. Write the players' names.\n2. The app shows a moment in Christmas history: a song, a film, a sweet, a tradition.\n3. In turn, each player picks the year on the ruler, without showing the others.\n4. Whoever gets closest scores a point.\n5. After 10 questions, most points wins.","Christmas is older than you think: some traditions are almost a thousand years old."],
  es:["1. Escribid los nombres de los jugadores.\n2. La app muestra un momento de la historia de la Navidad: una canción, una película, un dulce, una tradición.\n3. Por turnos, cada uno elige el año en la regla, sin enseñarlo a los demás.\n4. Quien más se acerca gana un punto.\n5. Tras 10 preguntas gana quien tenga más puntos.","La Navidad es más antigua de lo que crees: algunas tradiciones tienen casi mil años."]};
 REGOLE["stagione|"+NATALE_VF_KEY]={p:"1+",
  it:["1. Scrivete i nomi dei giocatori e scegliete il livello.\n2. L'app mostra una curiosità sul Natale.\n3. Ognuno dice se secondo lui è vera o falsa.\n4. Scoprite la risposta e la spiegazione: chi ha indovinato prende un punto.","Le curiosità più strane sono spesso vere."],
  en:["1. Write the players' names and choose the level.\n2. The app shows a Christmas fact.\n3. Everyone says whether they think it's true or false.\n4. Reveal the answer and the explanation: whoever got it right scores a point.","The strangest facts are often true."],
  es:["1. Escribid los nombres de los jugadores y elegid el nivel.\n2. La app muestra una curiosidad sobre la Navidad.\n3. Cada uno dice si cree que es verdadera o falsa.\n4. Descubrid la respuesta y la explicación: quien acierta gana un punto.","Las curiosidades más raras suelen ser verdad."]};
 REGOLE["stagione|TOP 10 DI NATALE"]={f:"top10",p:"2+",
  it:["1. Fate da 2 a 4 squadre. Una partita è fatta di 3 classifiche.\n2. L'app mostra una classifica vera (di Natale: canzoni o film).\n3. Si risponde una volta a testa: la squadra di turno scrive una voce e tocca «Rispondi», poi tocca alla squadra dopo.\n4. Giusta: 1 punto (il 1° posto vale 2). Sbagliata: la squadra perde una vita. Ogni squadra ha 3 vite per classifica: chi le finisce è fuori da quella classifica.\n5. La classifica finisce quando resta una sola squadra, quando escono tutte e 10 le voci o con «Mostra le mancanti».\nDopo 3 classifiche vince chi ha più punti.","Basta il titolo della canzone o il nome del cantante."],
  en:["1. Make 2 to 4 teams. A game is made of 3 rankings.\n2. The app shows a real Christmas ranking (songs or films).\n3. One answer each: the team whose turn it is types an entry and taps \"Answer\", then it's the next team's turn.\n4. Right: 1 point (1st place is worth 2). Wrong: the team loses a life. Each team has 3 lives per ranking: whoever runs out is out of that ranking.\n5. The ranking ends when only one team is left, when all 10 are out or with \"Show the missing ones\".\nAfter 3 rankings, most points wins.","The song title or the singer's name is enough."],
  es:["1. Haced de 2 a 4 equipos. Una partida tiene 3 clasificaciones.\n2. La app muestra una clasificación real de Navidad (canciones o películas).\n3. Una respuesta cada uno: el equipo al que le toca escribe una respuesta y toca «Responder», y luego le toca al siguiente equipo.\n4. Acierto: 1 punto (el 1.º vale 2). Fallo: el equipo pierde una vida. Cada equipo tiene 3 vidas por clasificación: quien se queda sin vidas queda fuera de esa clasificación.\n5. La clasificación termina cuando queda un solo equipo, cuando salen las 10 o con «Mostrar los que faltan».\nTras 3 clasificaciones gana quien tenga más puntos.","Basta con el título de la canción o el nombre del cantante."]};
}
// Domande di Anno giusto di Natale nella lingua attiva
function agNataleData(){return (LANG==="en")?NATALE_AG_EN:(LANG==="es")?NATALE_AG_ES:NATALE_AG_IT;}
