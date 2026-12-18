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
  {
    id: 'rosetta-1799', category: 'world', eventDate: '1799-07-15',
    title: 'Trovata la stele di Rosetta', titleEn: 'The Rosetta Stone is found',
    description: 'Nel luglio 1799 i soldati di Napoleone trovano a Rashid, in Egitto, la stele di Rosetta: lo stesso testo in tre scritture permetterà di decifrare i geroglifici.',
    descriptionEn: 'In July 1799 Napoleon’s soldiers find the Rosetta Stone at Rashid in Egypt: the same text in three scripts will make it possible to decipher hieroglyphs.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Rosetta_Stone',
  },
  {
    id: 'lewis-clark-1804', category: 'exploration', eventDate: '1804-05-14',
    title: 'Lewis e Clark partono', titleEn: 'Lewis and Clark set out',
    description: 'Il 14 maggio 1804 la spedizione di Lewis e Clark parte da Saint Louis per risalire il Missouri ed esplorare l’Ovest americano fino all’oceano Pacifico.',
    descriptionEn: 'On 14 May 1804 the Lewis and Clark expedition leaves St. Louis to travel up the Missouri River and explore the American West as far as the Pacific Ocean.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Lewis_and_Clark_Expedition',
  },
  {
    id: 'antarctica-1820', category: 'exploration', eventDate: '1820-01-27',
    title: 'Avvistata l’Antartide', titleEn: 'Antarctica is sighted',
    description: 'Il 27 gennaio 1820 la spedizione russa di Bellingshausen avvista la terraferma antartica: è tra i primi avvistamenti del continente.',
    descriptionEn: 'On 27 January 1820 the Russian expedition of Bellingshausen sights the Antarctic mainland, one of the first sightings of the continent.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Fabian_Gottlieb_von_Bellingshausen',
  },
  {
    id: 'alaska-1867', category: 'world', eventDate: '1867-03-30',
    title: 'Gli Stati Uniti comprano l’Alaska', titleEn: 'The United States buys Alaska',
    description: 'Il 30 marzo 1867 gli Stati Uniti firmano l’acquisto dell’Alaska dalla Russia per 7,2 milioni di dollari, circa due centesimi per acro.',
    descriptionEn: 'On 30 March 1867 the United States agrees to buy Alaska from Russia for $7.2 million, about two cents an acre.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Alaska_Purchase',
  },
  {
    id: 'transcontinental-1869', category: 'world', eventDate: '1869-05-10',
    title: 'La ferrovia da costa a costa', titleEn: 'The railroad from coast to coast',
    description: 'Il 10 maggio 1869 a Promontory Summit, nello Utah, si uniscono le due linee della prima ferrovia transcontinentale americana: attraversare gli Stati Uniti richiede giorni invece di mesi.',
    descriptionEn: 'On 10 May 1869 at Promontory Summit, Utah, the two lines of the first American transcontinental railroad are joined: crossing the United States takes days instead of months.',
    sourceUrl: 'https://en.wikipedia.org/wiki/First_transcontinental_railroad',
  },
  {
    id: 'statue-liberty-1886', category: 'monument', eventDate: '1886-10-28',
    title: 'Inaugurata la Statua della Libertà', titleEn: 'The Statue of Liberty is dedicated',
    description: 'Il 28 ottobre 1886 viene inaugurata a New York la Statua della Libertà, dono della Francia agli Stati Uniti.',
    descriptionEn: 'On 28 October 1886 the Statue of Liberty is dedicated in New York, a gift from France to the United States.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Statue_of_Liberty',
  },
  {
    id: 'cristo-redentor-1931', category: 'monument', eventDate: '1931-10-12',
    title: 'Il Cristo Redentore di Rio', titleEn: 'Christ the Redeemer in Rio',
    description: 'Il 12 ottobre 1931 viene inaugurato in cima al monte Corcovado, a Rio de Janeiro, il Cristo Redentore: la statua è alta 30 metri, più il basamento.',
    descriptionEn: 'On 12 October 1931 Christ the Redeemer is inaugurated on top of Corcovado mountain in Rio de Janeiro: the statue is 30 metres tall, plus its pedestal.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Christ_the_Redeemer_(statue)',
  },
  {
    id: 'golden-gate-1937', category: 'monument', eventDate: '1937-05-27',
    title: 'Apre il Golden Gate', titleEn: 'The Golden Gate opens',
    description: 'Il 27 maggio 1937 apre al traffico il Golden Gate Bridge di San Francisco: per quasi trent’anni è il ponte sospeso più lungo del mondo.',
    descriptionEn: 'On 27 May 1937 San Francisco’s Golden Gate Bridge opens to traffic: for almost thirty years it is the longest suspension bridge in the world.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Golden_Gate_Bridge',
  },
  {
    id: 'india-1947', category: 'world', eventDate: '1947-08-15',
    title: 'L’India diventa indipendente', titleEn: 'India becomes independent',
    description: 'Il 15 agosto 1947 l’India ottiene l’indipendenza dal Regno Unito. Nello stesso momento nasce il Pakistan, e il subcontinente viene diviso.',
    descriptionEn: 'On 15 August 1947 India gains independence from the United Kingdom. At the same time Pakistan is created, and the subcontinent is partitioned.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Indian_Independence_Act_1947',
  },
  {
    id: 'gagarin-1961', category: 'exploration', eventDate: '1961-04-12',
    title: 'Gagarin nello spazio', titleEn: 'Gagarin in space',
    description: 'Il 12 aprile 1961 Jurij Gagarin diventa il primo essere umano nello spazio: compie un’orbita attorno alla Terra in 108 minuti.',
    descriptionEn: 'On 12 April 1961 Yuri Gagarin becomes the first human in space, completing one orbit of the Earth in 108 minutes.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Yuri_Gagarin',
  },
  {
    id: 'apollo11-1969', category: 'exploration', eventDate: '1969-07-20',
    title: 'Sulla Luna', titleEn: 'On the Moon',
    description: 'Il 20 luglio 1969 Neil Armstrong e Buzz Aldrin, della missione Apollo 11, sono i primi esseri umani a camminare sulla Luna.',
    descriptionEn: 'On 20 July 1969 Neil Armstrong and Buzz Aldrin of the Apollo 11 mission become the first humans to walk on the Moon.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Apollo_11',
  },
  {
    id: 'sydney-opera-1973', category: 'monument', eventDate: '1973-10-20',
    title: 'Inaugurato il teatro dell’Opera di Sydney', titleEn: 'The Sydney Opera House opens',
    description: 'Il 20 ottobre 1973 la regina Elisabetta II inaugura l’Opera House di Sydney, progettata dall’architetto danese Jørn Utzon.',
    descriptionEn: 'On 20 October 1973 Queen Elizabeth II opens the Sydney Opera House, designed by the Danish architect Jørn Utzon.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Sydney_Opera_House',
  },
  {
    id: 'maastricht-1993', category: 'world', eventDate: '1993-11-01',
    title: 'Nasce l’Unione europea', titleEn: 'The European Union is born',
    description: 'Il 1° novembre 1993 entra in vigore il Trattato di Maastricht e nasce ufficialmente l’Unione europea.',
    descriptionEn: 'On 1 November 1993 the Maastricht Treaty comes into force and the European Union is officially born.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Maastricht_Treaty',
  },
  {
    id: 'magellan-1519', category: 'exploration', eventDate: '1519-09-20',
    title: 'Magellano parte da Sanlúcar', titleEn: 'Magellan sails from Sanlúcar',
    description: 'Il 20 settembre 1519 cinque navi al comando di Ferdinando Magellano lasciano Sanlúcar de Barrameda: è l’inizio del viaggio che porterà al primo giro del mondo.',
    descriptionEn: 'On 20 September 1519 five ships under Ferdinand Magellan leave Sanlúcar de Barrameda, starting the voyage that will lead to the first circumnavigation of the globe.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Ferdinand_Magellan',
  },
  {
    id: 'cook-botany-1770', category: 'exploration', eventDate: '1770-04-29',
    title: 'Cook a Botany Bay', titleEn: 'Cook at Botany Bay',
    description: 'Il 29 aprile 1770 James Cook getta l’ancora a Botany Bay, sulla costa orientale dell’Australia: è il primo approdo britannico sul continente.',
    descriptionEn: 'On 29 April 1770 James Cook anchors at Botany Bay on the east coast of Australia: the first British landing on the continent.',
    sourceUrl: 'https://en.wikipedia.org/wiki/James_Cook',
  },
];
