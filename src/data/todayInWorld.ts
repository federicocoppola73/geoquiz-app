import type { Localized } from './challenges';

export type WorldFact = { year: number; title: Localized; text: Localized };

/** "Oggi nel mondo": un fatto al giorno, scelto in base al giorno dell'anno (vedi pickFactOfTheDay). */
export const WORLD_FACTS: WorldFact[] = [
  {
    year: 1953,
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
    year: 1869,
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
    year: 1914,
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
    year: 1911,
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
    year: 1522,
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
    year: 1911,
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
];

export function pickFactOfTheDay(now: Date = new Date()): WorldFact {
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
  return WORLD_FACTS[dayOfYear % WORLD_FACTS.length];
}
