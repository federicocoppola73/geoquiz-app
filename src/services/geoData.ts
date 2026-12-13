/**
 * Dati di geografia (città, monumenti, regioni) del repository geoquiz-data: scaricati e aggiornati come gli altri gruppi di dati,
 * con una copia inclusa nell'app per il primo avvio.
 */
import { createDownloadedStore } from './downloadedData';
import { buildGeoDatasetAsync, type GeoDataset, type GeoItem, type GeoKind, type GeoNames, type NatureFiles, type NatureSub, type RawGeo } from '../utils/geoFormat';

/** File della modalità Natura (facoltativi: senza, la modalità non ha voci). */
const NATURE_FILES: Record<NatureSub, string> = { mountain: 'montagne.json', volcano: 'vulcani.json', lake: 'laghi.json', river: 'fiumi.json', island: 'isole.json', desert: 'deserti.json', waterfall: 'cascate.json' };

const store = createDownloadedStore<GeoDataset>({
  folder: 'wikidata-geografia',
  build: async (read) => {
    const [citta, monumenti, regioni, nomi] = await Promise.all([
      read<RawGeo[]>('citta.json'), read<RawGeo[]>('monumenti.json'), read<RawGeo[]>('regioni.json'), read<GeoNames>('nomi.json'),
    ]);
    if (!Array.isArray(citta) || !Array.isArray(monumenti) || !Array.isArray(regioni) || !nomi?.nomi || !nomi.paesi) return null;
    const natura: NatureFiles = {};
    await Promise.all((Object.keys(NATURE_FILES) as NatureSub[]).map(async (sub) => {
      const list = await read<RawGeo[]>(NATURE_FILES[sub]);
      if (Array.isArray(list)) natura[sub] = list;
    }));
    return buildGeoDatasetAsync({ citta, monumenti, regioni, nomi, natura });
  },
});

export const prepareGeoData = () => store.prepare();
export const getGeoData = () => store.get();

/** Carica i dati gia' sul telefono (inclusi nell'app o scaricati), senza aspettare la rete. */
export const loadGeoData = () => store.load();

/** Carica e, se serve, aggiorna i dati. */
export async function refreshGeoData(): Promise<void> {
  await store.load();
  if ((await store.sync()) === 'aggiornato') await store.load();
}

/** Una voce di un round di duello dal suo codice (null se non e' nei dati locali). */
export function findGeoItem(kind: GeoKind, id: string): GeoItem | undefined {
  return store.get()?.byId[kind].get(id);
}
