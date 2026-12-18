import type { Localized } from './challenges';
import { pickFactByDate, type AutoFacts } from './factOfDay';
import OGGI from './oggi.json';
import { getFacts } from '../services/factsData';

export type WorldFact = { year: number; md?: string; title: Localized; text: Localized };

/** "Oggi nel mondo": un fatto al giorno, scelto in base al giorno dell'anno (vedi pickFactOfTheDay). */
export const WORLD_FACTS: WorldFact[] = [
  {
    year: 1953, md: '05-29',
    title: { it: 'Prima salita sull’Everest', en: 'First ascent of Everest', es: 'Primera ascensión al Everest', fr: 'Première ascension de l’Everest', de: 'Erstbesteigung des Everest' },
    text: {
      it: 'Il 29 maggio 1953 Edmund Hillary e Tenzing Norgay raggiungono la vetta dell’Everest, la montagna più alta della Terra.',
      en: 'On 29 May 1953 Edmund Hillary and Tenzing Norgay reach the summit of Everest, the highest mountain on Earth.',
      es: 'El 29 de mayo de 1953 Edmund Hillary y Tenzing Norgay llegan a la cima del Everest, la montaña más alta de la Tierra.',
      fr: 'Le 29 mai 1953, Edmund Hillary et Tenzing Norgay atteignent le sommet de l’Everest, la plus haute montagne de la Terre.',
      de: 'Am 29. Mai 1953 erreichen Edmund Hillary und Tenzing Norgay den Gipfel des Everest, des höchsten Bergs der Erde.',
    },
  },
  {
    year: 1869, md: '11-17',
    title: { it: 'Si apre il canale di Suez', en: 'The Suez Canal opens', es: 'Se inaugura el canal de Suez', fr: 'Inauguration du canal de Suez', de: 'Der Sueskanal wird eröffnet' },
    text: {
      it: 'Il canale di Suez, in Egitto, collega il Mediterraneo al Mar Rosso e accorcia le rotte tra Europa e Asia.',
      en: 'The Suez Canal in Egypt links the Mediterranean to the Red Sea and shortens the routes between Europe and Asia.',
      es: 'El canal de Suez, en Egipto, une el Mediterráneo con el mar Rojo y acorta las rutas entre Europa y Asia.',
      fr: 'Le canal de Suez, en Égypte, relie la Méditerranée à la mer Rouge et raccourcit les routes entre l’Europe et l’Asie.',
      de: 'Der Sueskanal in Ägypten verbindet das Mittelmeer mit dem Roten Meer und verkürzt die Wege zwischen Europa und Asien.',
    },
  },
  {
    year: 1914, md: '08-15',
    title: { it: 'Si apre il canale di Panama', en: 'The Panama Canal opens', es: 'Se inaugura el canal de Panamá', fr: 'Ouverture du canal de Panama', de: 'Der Panamakanal wird eröffnet' },
    text: {
      it: 'Il canale di Panama unisce l’Atlantico al Pacifico e permette alle navi di evitare il lungo giro attorno al Sud America.',
      en: 'The Panama Canal joins the Atlantic to the Pacific and lets ships avoid the long trip around South America.',
      es: 'El canal de Panamá une el Atlántico con el Pacífico y evita a los barcos la larga vuelta por Sudamérica.',
      fr: 'Le canal de Panama relie l’Atlantique au Pacifique et évite aux navires le long détour par l’Amérique du Sud.',
      de: 'Der Panamakanal verbindet den Atlantik mit dem Pazifik und erspart den Schiffen den langen Weg um Südamerika.',
    },
  },
  {
    year: 1911, md: '12-14',
    title: { it: 'Amundsen al Polo Sud', en: 'Amundsen at the South Pole', es: 'Amundsen en el Polo Sur', fr: 'Amundsen au pôle Sud', de: 'Amundsen am Südpol' },
    text: {
      it: 'Il 14 dicembre 1911 l’esploratore norvegese Roald Amundsen è il primo a raggiungere il Polo Sud, in Antartide.',
      en: 'On 14 December 1911 the Norwegian explorer Roald Amundsen becomes the first to reach the South Pole, in Antarctica.',
      es: 'El 14 de diciembre de 1911 el explorador noruego Roald Amundsen es el primero en llegar al Polo Sur, en la Antártida.',
      fr: 'Le 14 décembre 1911, l’explorateur norvégien Roald Amundsen est le premier à atteindre le pôle Sud, en Antarctique.',
      de: 'Am 14. Dezember 1911 erreicht der norwegische Entdecker Roald Amundsen als Erster den Südpol in der Antarktis.',
    },
  },
  {
    year: 1522, md: '09-06',
    title: { it: 'Il primo giro del mondo', en: 'The first trip around the world', es: 'La primera vuelta al mundo', fr: 'Le premier tour du monde', de: 'Die erste Weltumsegelung' },
    text: {
      it: 'Il 6 settembre 1522 la nave Victoria, guidata da Juan Sebastián Elcano, rientra in Spagna: è la prima circumnavigazione del globo.',
      en: 'On 6 September 1522 the ship Victoria, led by Juan Sebastián Elcano, returns to Spain: the first circumnavigation of the globe.',
      es: 'El 6 de septiembre de 1522 la nao Victoria, al mando de Juan Sebastián Elcano, regresa a España: es la primera circunnavegación del globo.',
      fr: 'Le 6 septembre 1522, le navire Victoria, dirigé par Juan Sebastián Elcano, rentre en Espagne : c’est la première circumnavigation du globe.',
      de: 'Am 6. September 1522 kehrt die Victoria unter Juan Sebastián Elcano nach Spanien zurück: die erste Erdumsegelung.',
    },
  },
  {
    year: 1911, md: '07-24',
    title: { it: 'Machu Picchu davanti al mondo', en: 'Machu Picchu meets the world', es: 'Machu Picchu ante el mundo', fr: 'Le Machu Picchu face au monde', de: 'Machu Picchu und die Welt' },
    text: {
      it: 'Nel 1911 l’esploratore Hiram Bingham porta all’attenzione internazionale la città inca di Machu Picchu, sulle Ande del Perù.',
      en: 'In 1911 the explorer Hiram Bingham brings the Inca city of Machu Picchu, in the Peruvian Andes, to international attention.',
      es: 'En 1911 el explorador Hiram Bingham da a conocer al mundo la ciudad inca de Machu Picchu, en los Andes peruanos.',
      fr: 'En 1911, l’explorateur Hiram Bingham fait connaître au monde la cité inca du Machu Picchu, dans les Andes péruviennes.',
      de: '1911 macht der Forscher Hiram Bingham die Inkastadt Machu Picchu in den peruanischen Anden weltweit bekannt.',
    },
  },
  {
    year: 80,
    title: { it: 'Inaugurazione del Colosseo', en: 'The Colosseum is inaugurated', es: 'Se inaugura el Coliseo', fr: 'Inauguration du Colisée', de: 'Einweihung des Kolosseums' },
    text: {
      it: 'Nell’80 d.C. l’imperatore Tito inaugura a Roma l’Anfiteatro Flavio, noto come Colosseo, con giochi che durano molti giorni.',
      en: 'In AD 80 the emperor Titus inaugurates the Flavian Amphitheatre in Rome, known as the Colosseum, with games lasting many days.',
      es: 'En el año 80 el emperador Tito inaugura en Roma el Anfiteatro Flavio, conocido como Coliseo, con juegos que duran muchos días.',
      fr: 'En 80 apr. J.-C., l’empereur Titus inaugure à Rome l’amphithéâtre Flavien, le Colisée, avec des jeux qui durent plusieurs jours.',
      de: 'Im Jahr 80 n. Chr. weiht Kaiser Titus in Rom das Flavische Amphitheater, das Kolosseum, mit tagelangen Spielen ein.',
    },
  },
  {
    year: 1492, md: '10-12',
    title: { it: 'Colombo sbarca nelle Americhe', en: 'Columbus lands in the Americas', es: 'Colón llega a América', fr: 'Colomb débarque aux Amériques', de: 'Kolumbus erreicht Amerika' },
    text: {
      it: 'Il 12 ottobre 1492 Cristoforo Colombo, partito per cercare una rotta verso l’Asia, approda su un’isola delle Bahamas: per gli europei è l’inizio dei viaggi verso le Americhe.',
      en: 'On 12 October 1492 Christopher Columbus, sailing in search of a route to Asia, lands on an island in the Bahamas: for Europeans it marks the start of voyages to the Americas.',
      es: 'El 12 de octubre de 1492 Cristóbal Colón, que buscaba una ruta hacia Asia, desembarca en una isla de las Bahamas: para los europeos es el comienzo de los viajes a América.',
      fr: 'Le 12 octobre 1492, Christophe Colomb, parti chercher une route vers l’Asie, aborde une île des Bahamas : pour les Européens, c’est le début des voyages vers les Amériques.',
      de: 'Am 12. Oktober 1492 landet Christoph Kolumbus, der einen Seeweg nach Asien suchte, auf einer Insel der Bahamas: Für die Europäer beginnen damit die Fahrten nach Amerika.',
    },
  },
  {
    year: 1498, md: '05-20',
    title: { it: 'Vasco da Gama in India', en: 'Vasco da Gama reaches India', es: 'Vasco da Gama llega a la India', fr: 'Vasco de Gama en Inde', de: 'Vasco da Gama erreicht Indien' },
    text: {
      it: 'Il 20 maggio 1498 Vasco da Gama getta l’ancora a Calicut, in India, dopo aver doppiato l’Africa: è la prima rotta marittima dall’Europa all’India.',
      en: 'On 20 May 1498 Vasco da Gama anchors at Calicut, India, after sailing round Africa: it is the first sea route from Europe to India.',
      es: 'El 20 de mayo de 1498 Vasco da Gama fondea en Calicut, en la India, tras rodear África: es la primera ruta marítima de Europa a la India.',
      fr: 'Le 20 mai 1498, Vasco de Gama jette l’ancre à Calicut, en Inde, après avoir contourné l’Afrique : c’est la première route maritime de l’Europe vers l’Inde.',
      de: 'Am 20. Mai 1498 wirft Vasco da Gama nach der Umsegelung Afrikas in Kalikut in Indien Anker: Es ist der erste Seeweg von Europa nach Indien.',
    },
  },
  {
    year: 1768, md: '08-26',
    title: { it: 'Cook parte con l’Endeavour', en: 'Cook sets sail in the Endeavour', es: 'Cook zarpa con el Endeavour', fr: 'Cook appareille avec l’Endeavour', de: 'Cook sticht mit der Endeavour in See' },
    text: {
      it: 'Il 26 agosto 1768 James Cook salpa da Plymouth con l’Endeavour: il viaggio lo porterà a circumnavigare la Nuova Zelanda e a cartografare la costa orientale dell’Australia.',
      en: 'On 26 August 1768 James Cook sails from Plymouth in the Endeavour: the voyage will take him round New Zealand and along the east coast of Australia, which he charts.',
      es: 'El 26 de agosto de 1768 James Cook zarpa de Plymouth con el Endeavour: el viaje lo llevará a circunnavegar Nueva Zelanda y a cartografiar la costa oriental de Australia.',
      fr: 'Le 26 août 1768, James Cook quitte Plymouth à bord de l’Endeavour : le voyage le conduira à faire le tour de la Nouvelle-Zélande et à cartographier la côte est de l’Australie.',
      de: 'Am 26. August 1768 läuft James Cook mit der Endeavour aus Plymouth aus: Die Reise führt ihn um Neuseeland herum und entlang der Ostküste Australiens, die er kartiert.',
    },
  },
  {
    year: 1815, md: '04-10',
    title: { it: 'L’eruzione del Tambora', en: 'Tambora erupts', es: 'Erupciona el Tambora', fr: 'L’éruption du Tambora', de: 'Der Ausbruch des Tambora' },
    text: {
      it: 'Ad aprile 1815 erutta il vulcano Tambora, in Indonesia: è la più potente eruzione degli ultimi secoli. L’anno dopo, nel 1816, in Europa e in America non ci fu l’estate.',
      en: 'In April 1815 the Tambora volcano in Indonesia erupts: it is the most powerful eruption in recent centuries. The following year, 1816, is known as the year without a summer in Europe and North America.',
      es: 'En abril de 1815 entra en erupción el volcán Tambora, en Indonesia: es la erupción más potente de los últimos siglos. Al año siguiente, 1816, no hubo verano en Europa ni en América del Norte.',
      fr: 'En avril 1815, le volcan Tambora, en Indonésie, entre en éruption : c’est la plus puissante des derniers siècles. L’année suivante, 1816, il n’y eut pas d’été en Europe ni en Amérique du Nord.',
      de: 'Im April 1815 bricht in Indonesien der Vulkan Tambora aus: Es ist der stärkste Ausbruch der letzten Jahrhunderte. 1816, im Jahr darauf, fiel der Sommer in Europa und Nordamerika aus.',
    },
  },
  {
    year: 1883, md: '08-27',
    title: { it: 'Esplode il Krakatoa', en: 'Krakatoa explodes', es: 'Estalla el Krakatoa', fr: 'Explosion du Krakatoa', de: 'Der Krakatau explodiert' },
    text: {
      it: 'Il 27 agosto 1883 il vulcano Krakatoa, tra Sumatra e Giava, esplode: il boato si sente a migliaia di chilometri e le onde del maremoto causano decine di migliaia di vittime.',
      en: 'On 27 August 1883 the Krakatoa volcano, between Sumatra and Java, explodes: the blast is heard thousands of kilometres away and the tsunami kills tens of thousands.',
      es: 'El 27 de agosto de 1883 estalla el volcán Krakatoa, entre Sumatra y Java: la explosión se oye a miles de kilómetros y el maremoto causa decenas de miles de muertos.',
      fr: 'Le 27 août 1883, le volcan Krakatoa, entre Sumatra et Java, explose : la détonation s’entend à des milliers de kilomètres et le tsunami fait des dizaines de milliers de victimes.',
      de: 'Am 27. August 1883 explodiert der Vulkan Krakatau zwischen Sumatra und Java: Der Knall ist tausende Kilometer weit zu hören, der Tsunami fordert zehntausende Opfer.',
    },
  },
  {
    year: 1889, md: '03-31',
    title: { it: 'Inaugurata la Tour Eiffel', en: 'The Eiffel Tower opens', es: 'Se inaugura la Torre Eiffel', fr: 'Inauguration de la tour Eiffel', de: 'Der Eiffelturm wird eingeweiht' },
    text: {
      it: 'Il 31 marzo 1889 a Parigi viene inaugurata la Tour Eiffel, alta 300 metri: per quarant’anni sarà la struttura più alta del mondo.',
      en: 'On 31 March 1889 the 300-metre Eiffel Tower is inaugurated in Paris: for about forty years it will be the tallest structure in the world.',
      es: 'El 31 de marzo de 1889 se inaugura en París la Torre Eiffel, de 300 metros: durante cuarenta años será la estructura más alta del mundo.',
      fr: 'Le 31 mars 1889, la tour Eiffel, haute de 300 mètres, est inaugurée à Paris : elle sera pendant quarante ans la structure la plus haute du monde.',
      de: 'Am 31. März 1889 wird in Paris der 300 Meter hohe Eiffelturm eingeweiht: Vierzig Jahre lang wird er das höchste Bauwerk der Welt sein.',
    },
  },
  {
    year: 1922, md: '11-04',
    title: { it: 'La tomba di Tutankhamon', en: 'Tutankhamun’s tomb', es: 'La tumba de Tutankamón', fr: 'Le tombeau de Toutankhamon', de: 'Das Grab des Tutanchamun' },
    text: {
      it: 'Il 4 novembre 1922 la squadra dell’archeologo Howard Carter trova nella Valle dei Re il primo gradino che porta alla tomba di Tutankhamon, rimasta intatta per oltre tremila anni.',
      en: 'On 4 November 1922 archaeologist Howard Carter’s team finds the first step leading to Tutankhamun’s tomb in the Valley of the Kings, left untouched for over three thousand years.',
      es: 'El 4 de noviembre de 1922 el equipo del arqueólogo Howard Carter encuentra en el Valle de los Reyes el primer escalón que lleva a la tumba de Tutankamón, intacta durante más de tres mil años.',
      fr: 'Le 4 novembre 1922, l’équipe de l’archéologue Howard Carter découvre dans la Vallée des Rois la première marche menant au tombeau de Toutânkhamon, resté intact pendant plus de trois mille ans.',
      de: 'Am 4. November 1922 entdeckt das Team des Archäologen Howard Carter im Tal der Könige die erste Stufe zum Grab des Tutanchamun, das über dreitausend Jahre unberührt geblieben war.',
    },
  },
  {
    year: 1926, md: '05-12',
    title: { it: 'Sopra il Polo Nord', en: 'Over the North Pole', es: 'Sobre el Polo Norte', fr: 'Au-dessus du pôle Nord', de: 'Über den Nordpol' },
    text: {
      it: 'Il 12 maggio 1926 il dirigibile Norge, guidato da Amundsen e Nobile, sorvola il Polo Nord partendo dalle Svalbard e atterra in Alaska.',
      en: 'On 12 May 1926 the airship Norge, led by Amundsen and Nobile, flies over the North Pole from Svalbard and lands in Alaska.',
      es: 'El 12 de mayo de 1926 el dirigible Norge, dirigido por Amundsen y Nobile, sobrevuela el Polo Norte desde Svalbard y aterriza en Alaska.',
      fr: 'Le 12 mai 1926, le dirigeable Norge, mené par Amundsen et Nobile, survole le pôle Nord depuis le Svalbard et atterrit en Alaska.',
      de: 'Am 12. Mai 1926 überfliegt das Luftschiff Norge unter Amundsen und Nobile von Spitzbergen aus den Nordpol und landet in Alaska.',
    },
  },
  {
    year: 1959, md: '12-01',
    title: { it: 'Il Trattato Antartico', en: 'The Antarctic Treaty', es: 'El Tratado Antártico', fr: 'Le traité sur l’Antarctique', de: 'Der Antarktisvertrag' },
    text: {
      it: 'Il 1° dicembre 1959 dodici paesi firmano a Washington il Trattato Antartico: il continente è riservato alla pace e alla ricerca scientifica.',
      en: 'On 1 December 1959 twelve countries sign the Antarctic Treaty in Washington: the continent is set aside for peace and scientific research.',
      es: 'El 1 de diciembre de 1959 doce países firman en Washington el Tratado Antártico: el continente queda reservado a la paz y la investigación científica.',
      fr: 'Le 1er décembre 1959, douze pays signent à Washington le traité sur l’Antarctique : le continent est réservé à la paix et à la recherche scientifique.',
      de: 'Am 1. Dezember 1959 unterzeichnen zwölf Staaten in Washington den Antarktisvertrag: Der Kontinent bleibt dem Frieden und der Wissenschaft vorbehalten.',
    },
  },
  {
    year: 1960, md: '01-23',
    title: { it: 'Il punto più profondo del mare', en: 'The deepest point in the sea', es: 'El punto más profundo del mar', fr: 'Le point le plus profond de la mer', de: 'Der tiefste Punkt des Meeres' },
    text: {
      it: 'Il 23 gennaio 1960 Jacques Piccard e Don Walsh scendono con il batiscafo Trieste nella Fossa delle Marianne, a quasi 11.000 metri: è il punto più profondo degli oceani.',
      en: 'On 23 January 1960 Jacques Piccard and Don Walsh dive in the bathyscaphe Trieste to the bottom of the Mariana Trench, almost 11,000 metres down: the deepest point in the oceans.',
      es: 'El 23 de enero de 1960 Jacques Piccard y Don Walsh descienden con el batiscafo Trieste a la Fosa de las Marianas, a casi 11.000 metros: el punto más profundo de los océanos.',
      fr: 'Le 23 janvier 1960, Jacques Piccard et Don Walsh descendent avec le bathyscaphe Trieste au fond de la fosse des Mariannes, à près de 11 000 mètres : le point le plus profond des océans.',
      de: 'Am 23. Januar 1960 tauchen Jacques Piccard und Don Walsh mit dem Bathyscaph Trieste in den Marianengraben, fast 11.000 Meter tief: der tiefste Punkt der Ozeane.',
    },
  },
  {
    year: 1980, md: '05-18',
    title: { it: 'L’eruzione del Mount St. Helens', en: 'Mount St. Helens erupts', es: 'Erupciona el monte St. Helens', fr: 'L’éruption du mont Saint Helens', de: 'Der Mount St. Helens bricht aus' },
    text: {
      it: 'Il 18 maggio 1980 il vulcano Mount St. Helens, nello stato di Washington, erutta: il fianco della montagna crolla e la cima si abbassa di circa 400 metri.',
      en: 'On 18 May 1980 Mount St. Helens in Washington State erupts: the side of the mountain collapses and the summit drops by about 400 metres.',
      es: 'El 18 de mayo de 1980 entra en erupción el monte St. Helens, en el estado de Washington: la ladera se derrumba y la cima pierde unos 400 metros de altura.',
      fr: 'Le 18 mai 1980, le mont Saint Helens, dans l’État de Washington, entre en éruption : le flanc de la montagne s’effondre et le sommet perd environ 400 mètres.',
      de: 'Am 18. Mai 1980 bricht der Mount St. Helens im US-Bundesstaat Washington aus: Die Bergflanke stürzt ab und der Gipfel wird um etwa 400 Meter niedriger.',
    },
  },
  {
    year: 1989, md: '11-09',
    title: { it: 'Cade il Muro di Berlino', en: 'The Berlin Wall falls', es: 'Cae el Muro de Berlín', fr: 'Chute du mur de Berlin', de: 'Die Berliner Mauer fällt' },
    text: {
      it: 'Il 9 novembre 1989 il governo della Germania Est apre i confini: i berlinesi attraversano il Muro, che divideva la città da 28 anni.',
      en: 'On 9 November 1989 the East German government opens the borders: Berliners cross the Wall that had divided their city for 28 years.',
      es: 'El 9 de noviembre de 1989 el gobierno de Alemania Oriental abre las fronteras: los berlineses cruzan el Muro, que dividía la ciudad desde hacía 28 años.',
      fr: 'Le 9 novembre 1989, le gouvernement est-allemand ouvre les frontières : les Berlinois franchissent le Mur qui divisait leur ville depuis 28 ans.',
      de: 'Am 9. November 1989 öffnet die DDR-Regierung die Grenzen: Die Berliner überqueren die Mauer, die ihre Stadt 28 Jahre lang geteilt hatte.',
    },
  },
  {
    year: 1990, md: '10-03',
    title: { it: 'La Germania si riunifica', en: 'Germany is reunified', es: 'Alemania se reunifica', fr: 'La réunification de l’Allemagne', de: 'Deutschland wird wiedervereinigt' },
    text: {
      it: 'Il 3 ottobre 1990 la Germania Est e la Germania Ovest tornano a essere un solo Stato, con Berlino capitale.',
      en: 'On 3 October 1990 East and West Germany become one state again, with Berlin as its capital.',
      es: 'El 3 de octubre de 1990 Alemania Oriental y Alemania Occidental vuelven a ser un solo Estado, con Berlín como capital.',
      fr: 'Le 3 octobre 1990, l’Allemagne de l’Est et l’Allemagne de l’Ouest redeviennent un seul État, avec Berlin pour capitale.',
      de: 'Am 3. Oktober 1990 werden Ost- und Westdeutschland wieder ein einziger Staat, mit Berlin als Hauptstadt.',
    },
  },
  {
    year: 1997, md: '07-01',
    title: { it: 'Hong Kong torna alla Cina', en: 'Hong Kong returns to China', es: 'Hong Kong vuelve a China', fr: 'Hong Kong rendu à la Chine', de: 'Hongkong kehrt zu China zurück' },
    text: {
      it: 'Il 1° luglio 1997 il Regno Unito restituisce Hong Kong alla Cina dopo 156 anni di dominio britannico.',
      en: 'On 1 July 1997 the United Kingdom hands Hong Kong back to China after 156 years of British rule.',
      es: 'El 1 de julio de 1997 el Reino Unido devuelve Hong Kong a China tras 156 años de dominio británico.',
      fr: 'Le 1er juillet 1997, le Royaume-Uni rend Hong Kong à la Chine après 156 ans de domination britannique.',
      de: 'Am 1. Juli 1997 gibt das Vereinigte Königreich Hongkong nach 156 Jahren britischer Herrschaft an China zurück.',
    },
  },
  {
    year: 1999, md: '12-31',
    title: { it: 'Il Canale di Panama passa a Panama', en: 'The Panama Canal passes to Panama', es: 'El Canal de Panamá pasa a Panamá', fr: 'Le canal de Panama passe au Panama', de: 'Der Panamakanal geht an Panama' },
    text: {
      it: 'Il 31 dicembre 1999 gli Stati Uniti consegnano il controllo del Canale di Panama allo Stato di Panama, 85 anni dopo la sua apertura.',
      en: 'On 31 December 1999 the United States hands control of the Panama Canal to Panama, 85 years after it opened.',
      es: 'El 31 de diciembre de 1999 Estados Unidos entrega el control del Canal de Panamá a Panamá, 85 años después de su apertura.',
      fr: 'Le 31 décembre 1999, les États-Unis remettent le contrôle du canal de Panama à l’État panaméen, 85 ans après son ouverture.',
      de: 'Am 31. Dezember 1999 übergeben die USA die Kontrolle über den Panamakanal an Panama, 85 Jahre nach seiner Eröffnung.',
    },
  },
  {
    year: 2011, md: '07-09',
    title: { it: 'Nasce il Sudan del Sud', en: 'South Sudan is born', es: 'Nace Sudán del Sur', fr: 'Naissance du Soudan du Sud', de: 'Südsudan wird unabhängig' },
    text: {
      it: 'Il 9 luglio 2011 il Sudan del Sud proclama l’indipendenza dal Sudan: è il più recente Stato riconosciuto dalle Nazioni Unite.',
      en: 'On 9 July 2011 South Sudan declares independence from Sudan: it is the most recent state to join the United Nations.',
      es: 'El 9 de julio de 2011 Sudán del Sur proclama su independencia de Sudán: es el Estado más reciente reconocido por las Naciones Unidas.',
      fr: 'Le 9 juillet 2011, le Soudan du Sud proclame son indépendance du Soudan : c’est le plus récent État à avoir rejoint les Nations unies.',
      de: 'Am 9. Juli 2011 erklärt der Südsudan seine Unabhängigkeit vom Sudan: Er ist der jüngste Staat der Vereinten Nationen.',
    },
  },
];

export function pickFactOfTheDay(now: Date = new Date()): WorldFact {
  const f = getFacts();   // fatti scaricati, se ci sono
  return pickFactByDate((f?.hand as WorldFact[] | undefined) ?? WORLD_FACTS, f?.auto ?? (OGGI as unknown as AutoFacts), now) as WorldFact;
}
