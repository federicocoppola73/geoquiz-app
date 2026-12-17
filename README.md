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

## Badge e condivisione
- 13 badge (`src/data/badges.ts`). **Singoli** (oro): Primo viaggio (primo quiz), Serie di 7 (7 giorni di fila). **A livelli** (bronzo/argento/oro): Cecchino (round 10/10: 1/5/15), Duellante (duelli vinti: 5/15/30), Collezionista (album completati: 1/2/3), uno per modalità (Esploratore urbano = City ID, Cacciatore di monumenti = Landmark ID, Cartografo = Region ID, Naturalista = Nature ID, Navigatore = North-South, Geometra = Measures: round completati 5/20/50), Podio del weekend e Podio della settimana (tornei chiusi nei primi 3 posti: 5/10/20, contati dai bonus `prize_*` scritti dalla Cloud Function dei premi).
- `checkBadges()` (`src/services/badges.ts`) controlla i traguardi dopo ogni cambio di XP/punti, dopo il premio giornaliero e a ogni cambio schermata, mai durante un quiz. Un documento `users/{uid}/badges/{id}` = `{ level, unlockedAt }`; il livello può solo salire. Controllo lato app, non a prova di barare.
- Il contatore dei badge (Profilo e schermata "I miei badge") conta i traguardi, non i badge: uno singolo vale 1, uno a livelli vale 3 (bronzo, argento, oro). Totale in `TOTAL_BADGE_LEVELS`, ottenuti con `badgeLevelsDone()` (`src/data/badges.ts`).
- Schermata "I miei badge" dal Profilo; finestra di festa allo sblocco; "Condividi" crea una scheda 1080x1920 (`BadgeShareCard`, `react-native-view-shot` + `expo-sharing`) con QR e link.
- Link: `SHARE_URL` (`https://fcdeveloperapps.github.io/terrahound/`) è una pagina di reindirizzamento (sorgente in `web/`, da pubblicare su GitHub Pages). In `web/index.html` `IOS_URL` è ancora la ricerca nell’App Store: va sostituito con il link diretto dell’app. Se cambia l'indirizzo, rigenera `assets/ui/qr_terrahound.png`.
- Icone: `python scripts/generate_badges.py` (serve `rsvg-convert`).
- **Regole Firestore da ripubblicare** (sezione `badges`) e **nuova build** (due librerie native nuove).

## North-South e Measures (ordinare)
- Due modalità nella schermata Gioca, in `src/screens/ChronoQuizScreen.tsx`, logica in `src/utils/chronology.ts`: **North-South** (città da nord a sud, per latitudine) e **Measures** (montagne e vulcani per altezza, fiumi per lunghezza, laghi per superficie; ogni round è di un solo tipo, scelto in proporzione agli elementi non ancora visti). I monumenti per anno sono rimandati (pochi dati).
- Un round = 4 carte da ordinare, 3 tentativi (100/70/45 punti), 4 nel livello difficile (100/70/45/25), 10 round a partita con livelli 2 facilissimi, 3 facili, 3 medi, 2 difficili. Distanza tra una carta e la successiva: città in gradi di latitudine (facilissimo 6-40, facile 3-6, medio 1,5-3, difficile 0,5-1,5), misure in rapporto (facilissimo da 2,5 in su, facile 1,6-2,5, medio 1,25-1,6, difficile 1,1-1,25). Notorietà minima (`l`, pagine Wikipedia) per livello in `CHRONO_SPECS`. Laghi con superficie molto variabile (Aral, Ciad, Caspio, Mar Morto, Great Salt Lake, Urmia, Poopó, Salton, Eyre) esclusi. Aiuti 50/50 (mostra due valori) e Risposta (blocca una carta).
- Dati: gli stessi dei quiz Città e Natura (`geoData`), nessun file nuovo. Carte già viste evitate (`seenItems`, modalità `chronoNorthSouth` e `chronoMeasures`); quando non bastano più si riparte da capo. Con i dati attuali: circa 150 partite per Nord-Sud e circa 37 per Misure prima di rivedere qualcosa.
- Risultato salvato come gli altri quiz con modalità `chrono-northsouth` e `chrono-measures` (XP, punti, statistiche, badge Navigatore e Geometra 5/20/50 round); **esclusi dai tornei weekend e settimanale**. **Regole Firestore da ripubblicare** (modalità dei risultati e id dei due badge) e nuova build.

## Suoni e musica

- Effetti (`assets/audio/correct.wav`, `wrong.wav`, `badge.wav`, `card.wav`): risposta giusta/sbagliata (carta di esito dei quiz), badge appena sbloccato (arpa, flauto e vento di spedizione), figurina del giorno (mappa che si apre e timbro da passaporto). Musica (`music.wav`, loop di circa 21 s, 92 BPM, re maggiore, chitarra, flauto, tamburo e shaker): in tutte le schermate tranne i quiz, con dissolvenza in entrata e in uscita; l'elenco delle schermate senza musica e' `QUIZ_SCREENS` in `App.tsx`.
- Servizio: `src/services/sound.ts` (`playSound`, `setMusicWanted`, impostazioni salvate in AsyncStorage). In Impostazioni ci sono due interruttori (effetti e musica, testi in `src/i18n/soundCopy.ts`). Con il telefono in silenzioso non si sente nulla; la musica si ferma quando l'app va in background. Qualunque errore audio viene ignorato.
- I file si rigenerano con `python3 scripts/generate_audio.py` (numpy e scipy; tutto sintetizzato, nessun campione esterno, nessuna licenza da rispettare). Dipendenza: `expo-audio`, quindi per gli store serve una build nativa nuova (in Expo Go funziona).

## Titoli di livello
- Ogni fascia di livelli ha un titolo (1-5, 6-10, 11-30, 31-50, 51-70, 71-90, oltre 90) in `src/utils/levelTitle.ts`, nelle cinque lingue. Si calcola dal livello, non si salva su Firestore. Si vede nella Home (sopra gli XP) e nel Profilo (sopra la riga del livello). Toccando la scheda degli XP nella Home si apre il riepilogo `LevelsModal` con le fasce e gli XP totali per raggiungerle (calcolati da `levelStartXp`).
