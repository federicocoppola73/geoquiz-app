/**
 * Dati di geografia (città, monumenti, regioni) del repository geoquiz-data: scaricati e aggiornati come gli altri gruppi di dati,
 * con una copia inclusa nell'app per il primo avvio.
 */
import { createDownloadedStore } from './downloadedData';
import { buildGeoDataset, type GeoDataset, type GeoItem, type GeoKind, type GeoNames, type RawGeo } from '../utils/geoFormat';

const store = createDownloadedStore<GeoDataset>({
  folder: 'wikidata-geografia',
  build: async (read) => {
    const [citta, monumenti, regioni, nomi] = await Promise.all([
      read<RawGeo[]>('citta.json'), read<RawGeo[]>('monumenti.json'), read<RawGeo[]>('regioni.json'), read<GeoNames>('nomi.json'),
    ]);
    if (!Array.isArray(citta) || !Array.isArray(monumenti) || !Array.isArray(regioni) || !nomi?.nomi || !nomi.paesi) return null;
    return buildGeoDataset({ citta, monumenti, regioni, nomi });
  },
});

export const prepareGeoData = () => store.prepare();
export const getGeoData = () => store.get();

/** Carica e, se serve, aggiorna i dati. */
export async function refreshGeoData(): Promise<void> {
  await store.load();
  if ((await store.sync()) === 'aggiornato') await store.load();
}

/** Una voce di un round di duello dal suo codice (null se non e' nei dati locali). */
export function findGeoItem(kind: GeoKind, id: string): GeoItem | undefined {
  return store.get()?.byId[kind].get(id);
}
