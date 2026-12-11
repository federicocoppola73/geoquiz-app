import type { SupportedLocale } from './locales';

/** Testi del quiz di geografia (le lingue sono nell'ordine it, en, es, fr, de). */
type L = Record<SupportedLocale, string>;
const l = (it: string, en: string, es: string, fr: string, de: string): L => ({ it, en, es, fr, de });

export const GEO_QUESTION = {
  city: l('Di quale città si tratta?', 'Which city is it?', '¿De qué ciudad se trata?', 'De quelle ville s’agit-il ?', 'Um welche Stadt geht es?'),
  monument: l('Di quale monumento si tratta?', 'Which monument is it?', '¿De qué monumento se trata?', 'De quel monument s’agit-il ?', 'Um welches Bauwerk geht es?'),
  region: l('Di quale regione si tratta?', 'Which region is it?', '¿De qué región se trata?', 'De quelle région s’agit-il ?', 'Um welche Region geht es?'),
  nature: l('Di quale luogo naturale si tratta?', 'Which natural place is it?', '¿De qué lugar natural se trata?', 'De quel site naturel s’agit-il ?', 'Um welchen Naturort geht es?'),
} as const;

export const GEO_LOADING = l('Preparo le domande…\nLa prima volta può richiedere qualche secondo.', 'Preparing the questions…\nThe first time can take a few seconds.', 'Preparando las preguntas…\nLa primera vez puede tardar unos segundos.', 'Préparation des questions…\nLa première fois, cela peut prendre quelques secondes.', 'Fragen werden vorbereitet…\nBeim ersten Mal kann es einige Sekunden dauern.');
export const GEO_UNAVAILABLE = l(
  'I dati geografici non sono ancora disponibili. Connettiti a internet e riprova.',
  'Geography data is not available yet. Connect to the internet and try again.',
  'Los datos geográficos aún no están disponibles. Conéctate a internet e inténtalo de nuevo.',
  'Les données géographiques ne sont pas encore disponibles. Connecte-toi à internet et réessaie.',
  'Die Geodaten sind noch nicht verfügbar. Verbinde dich mit dem Internet und versuche es erneut.',
);

export const GEO_CLUE = {
  founded: l('Fondazione', 'Founded', 'Fundación', 'Fondation', 'Gegründet'),
  built: l('Costruzione', 'Built', 'Construcción', 'Construction', 'Erbaut'),
  population: l('Abitanti', 'Population', 'Habitantes', 'Habitants', 'Einwohner'),
  area: l('Superficie', 'Area', 'Superficie', 'Superficie', 'Fläche'),
  altitude: l('Altitudine', 'Altitude', 'Altitud', 'Altitude', 'Höhe über NN'),
  region: l('Regione', 'Region', 'Región', 'Région', 'Region'),
  zone: l('Area', 'Area', 'Zona', 'Zone', 'Gebiet'),
  country: l('Paese', 'Country', 'País', 'Pays', 'Land'),
  architect: l('Architetto', 'Architect', 'Arquitecto', 'Architecte', 'Architekt'),
  height: l('Altezza', 'Height', 'Altura', 'Hauteur', 'Höhe'),
  length: l('Lunghezza', 'Length', 'Longitud', 'Longueur', 'Länge'),
  place: l('Città', 'City', 'Ciudad', 'Ville', 'Stadt'),
  continent: l('Continente', 'Continent', 'Continente', 'Continent', 'Kontinent'),
  kind: l('Tipo', 'Type', 'Tipo', 'Type', 'Art'),
  capital: l('Capoluogo', 'Capital', 'Capital', 'Chef-lieu', 'Hauptort'),
  prominence: l('Prominenza', 'Prominence', 'Prominencia', 'Proéminence', 'Schartenhöhe'),
  range: l('Catena montuosa', 'Mountain range', 'Cordillera', 'Chaîne de montagnes', 'Gebirge'),
  depth: l('Profondità', 'Depth', 'Profundidad', 'Profondeur', 'Tiefe'),
  outflow: l('Emissario', 'Outflow', 'Emisario', 'Émissaire', 'Abfluss'),
  basin: l('Bacino', 'Basin', 'Cuenca', 'Bassin', 'Einzugsgebiet'),
  discharge: l('Portata', 'Discharge', 'Caudal', 'Débit', 'Wassermenge'),
  source: l('Sorgente', 'Source', 'Fuente', 'Source', 'Quelle'),
  mouth: l('Foce', 'Mouth', 'Desembocadura', 'Embouchure', 'Mündung'),
  archipelago: l('Arcipelago', 'Archipelago', 'Archipiélago', 'Archipel', 'Inselgruppe'),
  river: l('Fiume', 'River', 'Río', 'Cours d’eau', 'Fluss'),
} as const;

/** Tipo di luogo naturale (indizio "Tipo" della modalità Natura). */
export const GEO_NATURE_TYPE = {
  mountain: l('Montagna', 'Mountain', 'Montaña', 'Montagne', 'Berg'),
  volcano: l('Vulcano', 'Volcano', 'Volcán', 'Volcan', 'Vulkan'),
  lake: l('Lago', 'Lake', 'Lago', 'Lac', 'See'),
  river: l('Fiume', 'River', 'Río', 'Fleuve', 'Fluss'),
  island: l('Isola', 'Island', 'Isla', 'Île', 'Insel'),
  desert: l('Deserto', 'Desert', 'Desierto', 'Désert', 'Wüste'),
  waterfall: l('Cascata', 'Waterfall', 'Cascada', 'Cascade', 'Wasserfall'),
} as const;

export const GEO_CONTINENT: Record<string, L> = {
  AF: l('Africa', 'Africa', 'África', 'Afrique', 'Afrika'),
  EU: l('Europa', 'Europe', 'Europa', 'Europe', 'Europa'),
  AS: l('Asia', 'Asia', 'Asia', 'Asie', 'Asien'),
  NA: l('Nord America', 'North America', 'Norteamérica', 'Amérique du Nord', 'Nordamerika'),
  SA: l('Sud America', 'South America', 'Sudamérica', 'Amérique du Sud', 'Südamerika'),
  OC: l('Oceania', 'Oceania', 'Oceanía', 'Océanie', 'Ozeanien'),
  AN: l('Antartide', 'Antarctica', 'Antártida', 'Antarctique', 'Antarktis'),
};

export const GEO_BC = l('a.C.', 'BC', 'a. C.', 'av. J.-C.', 'v. Chr.');
