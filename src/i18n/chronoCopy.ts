import type { SupportedLocale } from './locales';
import type { ChronoKind } from '../utils/chronology';

/** Testi delle modalita' Chrono (le lingue sono nell'ordine it, en, es, fr, de). */
type L = Record<SupportedLocale, string>;
const l = (it: string, en: string, es: string, fr: string, de: string): L => ({ it, en, es, fr, de });

/** Per ogni tipo di round: la domanda, l'invito a toccare le carte e i nomi dei due estremi (carta minore, carta maggiore). */
export const CHRONO_KIND: Record<ChronoKind, { question: L; hint: L; first: L; last: L }> = {
  city: {
    question: l('Ordina le città da nord a sud', 'Sort the cities from north to south', 'Ordena las ciudades de norte a sur', 'Classe les villes du nord au sud', 'Sortiere die Städte von Nord nach Süd'),
    hint: l('Tocca le città dalla più a nord alla più a sud', 'Tap the cities from the most northern to the most southern', 'Toca las ciudades de la más al norte a la más al sur', 'Touche les villes de la plus au nord à la plus au sud', 'Tippe die Städte von der nördlichsten zur südlichsten an'),
    first: l('PIÙ A NORD', 'MOST NORTHERN', 'MÁS AL NORTE', 'PLUS AU NORD', 'AM WEITESTEN NÖRDLICH'),
    last: l('PIÙ A SUD', 'MOST SOUTHERN', 'MÁS AL SUR', 'PLUS AU SUD', 'AM WEITESTEN SÜDLICH'),
  },
  height: {
    question: l('Ordina montagne e vulcani per altezza', 'Sort the mountains and volcanoes by height', 'Ordena montañas y volcanes por altura', 'Classe les montagnes et volcans par hauteur', 'Sortiere Berge und Vulkane nach Höhe'),
    hint: l('Tocca montagne e vulcani dal meno alto al più alto', 'Tap the mountains and volcanoes from the lowest to the highest', 'Toca montañas y volcanes del más bajo al más alto', 'Touche les montagnes et volcans du plus bas au plus haut', 'Tippe Berge und Vulkane vom niedrigsten zum höchsten an'),
    first: l('MENO ALTO', 'LOWEST', 'MÁS BAJO', 'PLUS BAS', 'NIEDRIGSTER'),
    last: l('PIÙ ALTO', 'HIGHEST', 'MÁS ALTO', 'PLUS HAUT', 'HÖCHSTER'),
  },
  length: {
    question: l('Ordina i fiumi per lunghezza', 'Sort the rivers by length', 'Ordena los ríos por longitud', 'Classe les fleuves par longueur', 'Sortiere die Flüsse nach Länge'),
    hint: l('Tocca i fiumi dal più corto al più lungo', 'Tap the rivers from the shortest to the longest', 'Toca los ríos del más corto al más largo', 'Touche les fleuves du plus court au plus long', 'Tippe die Flüsse vom kürzesten zum längsten an'),
    first: l('PIÙ CORTO', 'SHORTEST', 'MÁS CORTO', 'PLUS COURT', 'KÜRZESTER'),
    last: l('PIÙ LUNGO', 'LONGEST', 'MÁS LARGO', 'PLUS LONG', 'LÄNGSTER'),
  },
  area: {
    question: l('Ordina i laghi per superficie', 'Sort the lakes by surface area', 'Ordena los lagos por superficie', 'Classe les lacs par superficie', 'Sortiere die Seen nach Fläche'),
    hint: l('Tocca i laghi dal più piccolo al più grande', 'Tap the lakes from the smallest to the largest', 'Toca los lagos del más pequeño al más grande', 'Touche les lacs du plus petit au plus grand', 'Tippe die Seen vom kleinsten zum größten an'),
    first: l('PIÙ PICCOLO', 'SMALLEST', 'MÁS PEQUEÑO', 'PLUS PETIT', 'KLEINSTER'),
    last: l('PIÙ GRANDE', 'LARGEST', 'MÁS GRANDE', 'PLUS GRAND', 'GRÖSSTER'),
  },
};

export const CHRONO_TEXT = {
  attempt: l('Tentativo', 'Attempt', 'Intento', 'Essai', 'Versuch'),
  confirm: l('CONFERMA', 'CONFIRM', 'CONFIRMAR', 'CONFIRMER', 'BESTÄTIGEN'),
  inPlace: l('al posto giusto', 'in the right place', 'en su sitio', 'à la bonne place', 'an der richtigen Stelle'),
  solved: l('ORDINE GIUSTO!', 'RIGHT ORDER!', '¡ORDEN CORRECTO!', 'BON ORDRE !', 'RICHTIGE REIHENFOLGE!'),
  failed: l('TENTATIVI FINITI!', 'OUT OF ATTEMPTS!', '¡SIN INTENTOS!', 'PLUS D’ESSAIS !', 'KEINE VERSUCHE MEHR!'),
  failedDetail: l('Ecco l’ordine giusto', 'Here is the right order', 'Este es el orden correcto', 'Voici le bon ordre', 'So ist es richtig'),
  loading: l('Preparo i dati…', 'Getting the data ready…', 'Preparando los datos…', 'Préparation des données…', 'Daten werden vorbereitet …'),
  unavailable: l('Dati non ancora disponibili: apri l’app con la connessione attiva e riprova.', 'Data not available yet: open the app with a connection and try again.', 'Datos aún no disponibles: abre la app con conexión e inténtalo de nuevo.', 'Données pas encore disponibles : ouvre l’app avec une connexion et réessaie.', 'Daten noch nicht verfügbar: Öffne die App mit Internetverbindung und versuche es erneut.'),
} as const;

export const CHRONO_LEVEL = {
  veryEasy: l('FACILISSIMO', 'VERY EASY', 'MUY FÁCIL', 'TRÈS FACILE', 'SEHR LEICHT'),
  easy: l('FACILE', 'EASY', 'FÁCIL', 'FACILE', 'LEICHT'),
  medium: l('MEDIO', 'MEDIUM', 'MEDIO', 'MOYEN', 'MITTEL'),
  hard: l('DIFFICILE', 'HARD', 'DIFÍCIL', 'DIFFICILE', 'SCHWER'),
} as const;
