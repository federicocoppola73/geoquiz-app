// File generato da tools/dati/incorpora_dati.py: non modificarlo a mano.
import type { DataManifest } from '../services/downloadedData';

/** Dati inclusi nell'app per il primo avvio (caricati solo quando servono). */
export type BundledSet = { manifest: DataManifest; files: Record<string, () => unknown> };

export const BUNDLED: Record<string, BundledSet> = {
  'wikidata-geografia': {
    manifest: require('../../assets/data/wikidata-geografia/manifest.json') as DataManifest,
    files: {
      'citta.json': () => require('../../assets/data/wikidata-geografia/citta.json'),
      'monumenti.json': () => require('../../assets/data/wikidata-geografia/monumenti.json'),
      'regioni.json': () => require('../../assets/data/wikidata-geografia/regioni.json'),
      'montagne.json': () => require('../../assets/data/wikidata-geografia/montagne.json'),
      'vulcani.json': () => require('../../assets/data/wikidata-geografia/vulcani.json'),
      'laghi.json': () => require('../../assets/data/wikidata-geografia/laghi.json'),
      'fiumi.json': () => require('../../assets/data/wikidata-geografia/fiumi.json'),
      'isole.json': () => require('../../assets/data/wikidata-geografia/isole.json'),
      'deserti.json': () => require('../../assets/data/wikidata-geografia/deserti.json'),
      'cascate.json': () => require('../../assets/data/wikidata-geografia/cascate.json'),
      'nomi.json': () => require('../../assets/data/wikidata-geografia/nomi.json'),
    },
  },
};
