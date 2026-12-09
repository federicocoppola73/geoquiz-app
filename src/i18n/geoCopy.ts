import type { SupportedLocale } from './locales';

/** Testi del quiz di geografia (le lingue sono nell'ordine it, en, es, fr, de). */
type L = Record<SupportedLocale, string>;
const l = (it: string, en: string, es: string, fr: string, de: string): L => ({ it, en, es, fr, de });

export const GEO_QUESTION = {
  city: l('Di quale città si tratta?', 'Which city is it?', '¿De qué ciudad se trata?', 'De quelle ville s’agit-il ?', 'Um welche Stadt geht es?'),
  monument: l('Di quale monumento si tratta?', 'Which monument is it?', '¿De qué monumento se trata?', 'De quel monument s’agit-il ?', 'Um welches Bauwerk geht es?'),
  region: l('Di quale regione si tratta?', 'Which region is it?', '¿De qué región se trata?', 'De quelle région s’agit-il ?', 'Um welche Region geht es?'),
} as const;

export const GEO_LOADING = l('Preparo le domande…', 'Preparing the questions…', 'Preparando las preguntas…', 'Préparation des questions…', 'Fragen werden vorbereitet…');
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
