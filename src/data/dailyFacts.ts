export type DailyFact = {
  id: string;
  category: 'exploration' | 'world' | 'monument';
  eventDate: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  sourceUrl: string;
  imageUrl?: string;
};

// Fatti di geografia e storia mostrati con il premio giornaliero; ognuno rimanda a una fonte (Wikipedia).
export const DAILY_FACTS: DailyFact[] = [
  {
    id: 'everest-1953', category: 'exploration', eventDate: '1953-05-29',
    title: 'Hillary e Tenzing in vetta all’Everest', titleEn: 'Hillary and Tenzing reach the summit of Everest',
    description: 'Il 29 maggio 1953 Edmund Hillary e Tenzing Norgay raggiunsero la vetta dell’Everest, la montagna più alta del mondo.',
    descriptionEn: 'On 29 May 1953 Edmund Hillary and Tenzing Norgay reached the summit of Everest, the highest mountain in the world.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Mount_Everest',
  },
  {
    id: 'suez-1869', category: 'world', eventDate: '1869-11-17',
    title: 'Si inaugura il canale di Suez', titleEn: 'The Suez Canal opens',
    description: 'Il 17 novembre 1869 fu inaugurato il canale di Suez, che collega il Mediterraneo al Mar Rosso.',
    descriptionEn: 'On 17 November 1869 the Suez Canal opened, linking the Mediterranean Sea to the Red Sea.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Suez_Canal',
  },
  {
    id: 'panama-1914', category: 'world', eventDate: '1914-08-15',
    title: 'Si apre il canale di Panama', titleEn: 'The Panama Canal opens',
    description: 'Il 15 agosto 1914 il canale di Panama aprì alla navigazione, unendo l’Atlantico e il Pacifico.',
    descriptionEn: 'On 15 August 1914 the Panama Canal opened to shipping, joining the Atlantic and the Pacific.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Panama_Canal',
  },
  {
    id: 'south-pole-1911', category: 'exploration', eventDate: '1911-12-14',
    title: 'Amundsen raggiunge il Polo Sud', titleEn: 'Amundsen reaches the South Pole',
    description: 'Il 14 dicembre 1911 Roald Amundsen e la sua squadra furono i primi a raggiungere il Polo Sud.',
    descriptionEn: 'On 14 December 1911 Roald Amundsen and his team became the first to reach the South Pole.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Roald_Amundsen',
  },
  {
    id: 'circumnavigation-1522', category: 'exploration', eventDate: '1522-09-06',
    title: 'Il primo giro del mondo si conclude', titleEn: 'The first circumnavigation ends',
    description: 'Il 6 settembre 1522 la nave Victoria, guidata da Juan Sebastián Elcano, tornò in Spagna dopo aver circumnavigato il globo.',
    descriptionEn: 'On 6 September 1522 the ship Victoria, led by Juan Sebastián Elcano, returned to Spain after sailing around the globe.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Magellan%E2%80%93Elcano_circumnavigation',
  },
  {
    id: 'machu-picchu-1911', category: 'monument', eventDate: '1911-07-24',
    title: 'Bingham a Machu Picchu', titleEn: 'Bingham at Machu Picchu',
    description: 'Il 24 luglio 1911 Hiram Bingham raggiunse Machu Picchu e portò la città inca all’attenzione del mondo.',
    descriptionEn: 'On 24 July 1911 Hiram Bingham reached Machu Picchu and brought the Inca city to the world’s attention.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Machu_Picchu',
  },
  {
    id: 'colosseum-80', category: 'monument', eventDate: '0080-06-01',
    title: 'Il Colosseo viene inaugurato', titleEn: 'The Colosseum is inaugurated',
    description: 'Nell’80 d.C. l’imperatore Tito inaugurò a Roma l’Anfiteatro Flavio, il Colosseo.',
    descriptionEn: 'In AD 80 the emperor Titus inaugurated the Flavian Amphitheatre in Rome, the Colosseum.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Colosseum',
  },
];
