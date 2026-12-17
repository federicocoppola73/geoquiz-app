import type { SupportedLocale } from './locales';
import { badgeById, badgeGoal, badgeTier, type BadgeId, type BadgeTier } from '../data/badges';

type Copy = {
  back: string;
  title: string;
  subtitle: string;
  open: string;
  share: string;
  close: string;
  unlockedTitle: string;
  locked: string;
  unlockedBy: string;
  challenge: string;
  invite: string;
  shareMessage: string;
  error: string;
  tiers: Record<BadgeTier, string>;
  badges: Record<BadgeId, { name: string; description: string }>;
};

const it: Copy = {
  back: 'INDIETRO', title: 'I TUOI BADGE', subtitle: 'Sblocca, mostra, condividi.', open: 'I MIEI BADGE', share: 'CONDIVIDI', close: 'CONTINUA',
  unlockedTitle: 'NUOVO BADGE!', locked: 'DA SBLOCCARE', unlockedBy: '{name} ha sbloccato', challenge: 'Riesci a fare meglio?',
  invite: 'Sfida i tuoi amici su TerraHound. Scarica l’app e batti il mio punteggio.',
  shareMessage: 'Ho sbloccato il badge {badge} su TerraHound! {link}',
  error: 'Impossibile caricare i badge. Riprova più tardi.',
  tiers: { bronze: 'Bronzo', silver: 'Argento', gold: 'Oro' },
  badges: {
    kickoff: { name: 'Primo viaggio', description: 'Completa il tuo primo quiz.' },
    streak7: { name: 'Serie di 7', description: 'Gioca 7 giorni di fila.' },
    sharpshooter: { name: 'Cecchino', description: 'Round da 10 su 10: {n}.' },
    duelist: { name: 'Duellante', description: 'Duelli head to head vinti: {n}.' },
    collector: { name: 'Collezionista', description: 'Album di figurine completati: {n}.' },
    explorer: { name: 'Esploratore urbano', description: 'Round di City ID completati: {n}.' },
    landmark: { name: 'Cacciatore di monumenti', description: 'Round di Landmark ID completati: {n}.' },
    cartographer: { name: 'Cartografo', description: 'Round di Region ID completati: {n}.' },
    naturalist: { name: 'Naturalista', description: 'Round di Nature ID completati: {n}.' },
    navigator: { name: 'Navigatore', description: 'Round di Chrono North-South completati: {n}.' },
    surveyor: { name: 'Geometra', description: 'Round di Chrono Measures completati: {n}.' },
    weekendpodium: { name: 'Podio del weekend', description: 'Tornei del weekend chiusi nei primi 3 posti: {n}.' },
    weekpodium: { name: 'Podio della settimana', description: 'Tornei settimanali chiusi nei primi 3 posti: {n}.' },
  },
};

const en: Copy = {
  back: 'BACK', title: 'YOUR BADGES', subtitle: 'Unlock, show off, share.', open: 'MY BADGES', share: 'SHARE', close: 'CONTINUE',
  unlockedTitle: 'NEW BADGE!', locked: 'LOCKED', unlockedBy: '{name} unlocked', challenge: 'Can you beat that?',
  invite: 'Challenge your friends on TerraHound. Download the app and beat my score.',
  shareMessage: 'I unlocked the {badge} badge on TerraHound! {link}',
  error: 'Unable to load your badges. Try again later.',
  tiers: { bronze: 'Bronze', silver: 'Silver', gold: 'Gold' },
  badges: {
    kickoff: { name: 'First Journey', description: 'Complete your first quiz.' },
    streak7: { name: '7-Day Streak', description: 'Play 7 days in a row.' },
    sharpshooter: { name: 'Sharpshooter', description: 'Perfect 10/10 rounds: {n}.' },
    duelist: { name: 'Duelist', description: 'Head-to-head duels won: {n}.' },
    collector: { name: 'Collector', description: 'Sticker albums completed: {n}.' },
    explorer: { name: 'City Explorer', description: 'City ID rounds completed: {n}.' },
    landmark: { name: 'Landmark Hunter', description: 'Landmark ID rounds completed: {n}.' },
    cartographer: { name: 'Cartographer', description: 'Region ID rounds completed: {n}.' },
    naturalist: { name: 'Naturalist', description: 'Nature ID rounds completed: {n}.' },
    navigator: { name: 'Navigator', description: 'Chrono North-South rounds completed: {n}.' },
    surveyor: { name: 'Surveyor', description: 'Chrono Measures rounds completed: {n}.' },
    weekendpodium: { name: 'Weekend Podium', description: 'Weekend tournaments finished in the top 3: {n}.' },
    weekpodium: { name: 'Weekly Podium', description: 'Weekly tournaments finished in the top 3: {n}.' },
  },
};

const es: Copy = {
  back: 'VOLVER', title: 'TUS INSIGNIAS', subtitle: 'Desbloquea, presume, comparte.', open: 'MIS INSIGNIAS', share: 'COMPARTIR', close: 'CONTINUAR',
  unlockedTitle: '¡NUEVA INSIGNIA!', locked: 'BLOQUEADA', unlockedBy: '{name} ha desbloqueado', challenge: '¿Puedes superarlo?',
  invite: 'Reta a tus amigos en TerraHound. Descarga la app y supera mi puntuación.',
  shareMessage: '¡He desbloqueado la insignia {badge} en TerraHound! {link}',
  error: 'No se pudieron cargar las insignias. Inténtalo más tarde.',
  tiers: { bronze: 'Bronce', silver: 'Plata', gold: 'Oro' },
  badges: {
    kickoff: { name: 'Primer viaje', description: 'Completa tu primer quiz.' },
    streak7: { name: 'Racha de 7', description: 'Juega 7 días seguidos.' },
    sharpshooter: { name: 'Francotirador', description: 'Rondas de 10 de 10: {n}.' },
    duelist: { name: 'Duelista', description: 'Duelos cara a cara ganados: {n}.' },
    collector: { name: 'Coleccionista', description: 'Álbumes de cromos completados: {n}.' },
    explorer: { name: 'Explorador urbano', description: 'Rondas de City ID completadas: {n}.' },
    landmark: { name: 'Cazamonumentos', description: 'Rondas de Landmark ID completadas: {n}.' },
    cartographer: { name: 'Cartógrafo', description: 'Rondas de Region ID completadas: {n}.' },
    naturalist: { name: 'Naturalista', description: 'Rondas de Nature ID completadas: {n}.' },
    navigator: { name: 'Navegante', description: 'Rondas de Chrono North-South completadas: {n}.' },
    surveyor: { name: 'Agrimensor', description: 'Rondas de Chrono Measures completadas: {n}.' },
    weekendpodium: { name: 'Podio del finde', description: 'Torneos de fin de semana terminados en el top 3: {n}.' },
    weekpodium: { name: 'Podio semanal', description: 'Torneos semanales terminados en el top 3: {n}.' },
  },
};

const fr: Copy = {
  back: 'RETOUR', title: 'TES BADGES', subtitle: 'Débloque, montre, partage.', open: 'MES BADGES', share: 'PARTAGER', close: 'CONTINUER',
  unlockedTitle: 'NOUVEAU BADGE !', locked: 'VERROUILLÉ', unlockedBy: '{name} a débloqué', challenge: 'Fais-tu mieux ?',
  invite: 'Défie tes amis sur TerraHound. Télécharge l’app et bats mon score.',
  shareMessage: 'J’ai débloqué le badge {badge} sur TerraHound ! {link}',
  error: 'Impossible de charger les badges. Réessaie plus tard.',
  tiers: { bronze: 'Bronze', silver: 'Argent', gold: 'Or' },
  badges: {
    kickoff: { name: 'Premier voyage', description: 'Termine ton premier quiz.' },
    streak7: { name: 'Série de 7', description: 'Joue 7 jours d’affilée.' },
    sharpshooter: { name: 'Tireur d’élite', description: 'Manches à 10 sur 10 : {n}.' },
    duelist: { name: 'Duelliste', description: 'Duels en face à face gagnés : {n}.' },
    collector: { name: 'Collectionneur', description: 'Albums de vignettes complétés : {n}.' },
    explorer: { name: 'Explorateur urbain', description: 'Manches de City ID terminées : {n}.' },
    landmark: { name: 'Chasseur de monuments', description: 'Manches de Landmark ID terminées : {n}.' },
    cartographer: { name: 'Cartographe', description: 'Manches de Region ID terminées : {n}.' },
    naturalist: { name: 'Naturaliste', description: 'Manches de Nature ID terminées : {n}.' },
    navigator: { name: 'Navigateur', description: 'Manches de Chrono North-South terminées : {n}.' },
    surveyor: { name: 'Géomètre', description: 'Manches de Chrono Measures terminées : {n}.' },
    weekendpodium: { name: 'Podium du week-end', description: 'Tournois du week-end terminés dans le top 3 : {n}.' },
    weekpodium: { name: 'Podium de la semaine', description: 'Tournois de la semaine terminés dans le top 3 : {n}.' },
  },
};

const de: Copy = {
  back: 'ZURÜCK', title: 'DEINE ABZEICHEN', subtitle: 'Freischalten, zeigen, teilen.', open: 'MEINE ABZEICHEN', share: 'TEILEN', close: 'WEITER',
  unlockedTitle: 'NEUES ABZEICHEN!', locked: 'GESPERRT', unlockedBy: '{name} hat freigeschaltet', challenge: 'Schaffst du das besser?',
  invite: 'Fordere deine Freunde auf TerraHound heraus. Lade die App herunter und schlag meinen Punktestand.',
  shareMessage: 'Ich habe das Abzeichen {badge} auf TerraHound freigeschaltet! {link}',
  error: 'Abzeichen konnten nicht geladen werden. Bitte später erneut versuchen.',
  tiers: { bronze: 'Bronze', silver: 'Silber', gold: 'Gold' },
  badges: {
    kickoff: { name: 'Erste Reise', description: 'Schließe dein erstes Quiz ab.' },
    streak7: { name: '7er-Serie', description: 'Spiele 7 Tage in Folge.' },
    sharpshooter: { name: 'Scharfschütze', description: 'Runden mit 10 von 10: {n}.' },
    duelist: { name: 'Duellant', description: 'Gewonnene Direktduelle: {n}.' },
    collector: { name: 'Sammler', description: 'Vervollständigte Sammelalben: {n}.' },
    explorer: { name: 'Stadtentdecker', description: 'Abgeschlossene City-ID-Runden: {n}.' },
    landmark: { name: 'Wahrzeichenjäger', description: 'Abgeschlossene Landmark-ID-Runden: {n}.' },
    cartographer: { name: 'Kartograf', description: 'Abgeschlossene Region-ID-Runden: {n}.' },
    naturalist: { name: 'Naturforscher', description: 'Abgeschlossene Nature-ID-Runden: {n}.' },
    navigator: { name: 'Navigator', description: 'Abgeschlossene Chrono-North-South-Runden: {n}.' },
    surveyor: { name: 'Landvermesser', description: 'Abgeschlossene Chrono-Measures-Runden: {n}.' },
    weekendpodium: { name: 'Wochenend-Podium', description: 'Wochenendturniere in den Top 3 beendet: {n}.' },
    weekpodium: { name: 'Wochen-Podium', description: 'Wochenturniere in den Top 3 beendet: {n}.' },
  },
};

const copies = { it, en, es, fr, de };

export const badgesCopy = (locale: SupportedLocale) => copies[locale];

/** Testo del traguardo: per i badge a livelli il {n} diventa il numero del livello indicato. */
export const badgeDescription = (locale: SupportedLocale, id: BadgeId, level: number): string => {
  const goal = badgeGoal(badgeById(id), level);
  return copies[locale].badges[id].description.replace('{n}', goal === null ? '' : String(goal));
};

/** Scritta del livello (Bronzo/Argento/Oro), oppure null per i badge singoli. */
export const badgeTierLabel = (locale: SupportedLocale, id: BadgeId, level: number): string | null => {
  const tier = badgeTier(badgeById(id), level);
  return tier ? copies[locale].tiers[tier] : null;
};
