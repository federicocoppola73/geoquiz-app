# TerraHound — App

Quiz di geografia a indizi per iPhone e Android (React Native, Expo, TypeScript), con una grafica e un motore a indizi sviluppati in origine per un altro progetto.

## Modalità

- **Città ID**: anno di fondazione, abitanti, superficie, altitudine, regione, paese.
- **Monumento ID**: anno, architetto, altezza (o lunghezza), area, paese, città.
- **Regione ID**: abitanti, superficie, continente, capoluogo, paese.

Gli indizi si svelano dal più difficile al più facile; meno indizi servono, più punti si prendono. Le voci senza un dato semplicemente non mostrano quell'indizio.

## Dati

I dati vengono dal repository `geoquiz-data` (Wikidata, CC0), cartella `generated/wikidata-geografia`. L'app ne contiene una copia per il primo avvio e poi si aggiorna da sola da GitHub (`GEO_DATA_ROOT_URL` in `src/services/downloadedData.ts`).

Per aggiornare la copia inclusa nell'app, prima di una build di rilascio:

```
python tools/dati/incorpora_dati.py ../geoquiz-data/generated
```

## Da configurare prima del lancio

- Un progetto Firebase proprio (Auth, Firestore, Functions): compilare `.env` come da `.env.example`, aggiornare `.firebaserc`, pubblicare `firestore.rules` e `functions`.
- `google-services.json` (Android) e l'URL scheme iOS di Google Sign-In in `app.json` (ora c'è un valore provvisorio `…-provvisorio`, solo per far partire l'app: va sostituito con quello vero del progetto Firebase prima di una build iOS).
- Progetto EAS (`eas init`), nome e identificatori (`com.terrahound.app` scelto, da confermare solo alla prima pubblicazione).
- Icona e splash in `assets/brand/` (quelle di TerraHound).
