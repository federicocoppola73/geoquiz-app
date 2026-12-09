/** Raccolte di figurine di TerraHound: stati del mondo, stati USA e geografia fisica. */
export type Rarity = 'common' | 'rare' | 'legendary';
export type AlbumId = 'mondo' | 'usa' | 'natura';
export type Card = { id: string; number: number; name: string; rarity: Rarity; image: number; albumId: AlbumId };
export type Album = { id: AlbumId; cards: Card[] };

export const DUPLICATE_XP: Record<Rarity, number> = { common: 5, rare: 10, legendary: 25 };
export const DROP_WEIGHT: Record<Rarity, number> = { common: 10, rare: 6, legendary: 3 };
/** Dopo questo numero di doppioni di fila, la figurina successiva è sicuramente nuova. */
export const MAX_DUPLICATES_IN_A_ROW = 3;

const make = (albumId: AlbumId, prefix: string, rows: [string, Rarity, number][]): Card[] =>
  rows.map(([name, rarity, image], index) => ({ id: `${prefix}${String(index + 1).padStart(2, '0')}`, number: index + 1, name, rarity, image, albumId }));

const mondo = make('mondo', 'm', [
  ["Italia", 'common', require('../../assets/cards/m01.jpg')],
  ["Francia", 'common', require('../../assets/cards/m02.jpg')],
  ["Giappone", 'legendary', require('../../assets/cards/m03.jpg')],
  ["Brasile", 'rare', require('../../assets/cards/m04.jpg')],
  ["India", 'rare', require('../../assets/cards/m05.jpg')],
  ["Canada", 'common', require('../../assets/cards/m06.jpg')],
  ["Cina", 'common', require('../../assets/cards/m07.jpg')],
  ["Grecia", 'common', require('../../assets/cards/m08.jpg')],
  ["Sudafrica", 'rare', require('../../assets/cards/m09.jpg')],
  ["Australia", 'legendary', require('../../assets/cards/m10.jpg')],
]);

const usa = make('usa', 'u', [
  ["California", 'rare', require('../../assets/cards/u01.jpg')],
  ["New York", 'common', require('../../assets/cards/u02.jpg')],
  ["Texas", 'common', require('../../assets/cards/u03.jpg')],
  ["Florida", 'common', require('../../assets/cards/u04.jpg')],
  ["Alaska", 'legendary', require('../../assets/cards/u05.jpg')],
  ["Hawaii", 'legendary', require('../../assets/cards/u06.jpg')],
  ["Arizona", 'rare', require('../../assets/cards/u07.jpg')],
  ["Nevada", 'common', require('../../assets/cards/u08.jpg')],
  ["Washington", 'common', require('../../assets/cards/u09.jpg')],
  ["Colorado", 'rare', require('../../assets/cards/u10.jpg')],
]);

const natura = make('natura', 'n', [
  ["Montagna", 'common', require('../../assets/cards/n01.jpg')],
  ["Lago", 'common', require('../../assets/cards/n02.jpg')],
  ["Vulcano", 'legendary', require('../../assets/cards/n03.jpg')],
  ["Deserto", 'common', require('../../assets/cards/n04.jpg')],
  ["Ghiacciaio", 'rare', require('../../assets/cards/n05.jpg')],
  ["Fiume", 'common', require('../../assets/cards/n06.jpg')],
  ["Isola", 'rare', require('../../assets/cards/n07.jpg')],
  ["Foresta pluviale", 'rare', require('../../assets/cards/n08.jpg')],
  ["Canyon", 'rare', require('../../assets/cards/n09.jpg')],
  ["Cascata", 'legendary', require('../../assets/cards/n10.jpg')],
]);

/** Gli album entrano nell'estrazione giornaliera solo se elencati qui. */
export const ALBUMS: Album[] = [
  { id: 'mondo', cards: mondo },
  { id: 'usa', cards: usa },
  { id: 'natura', cards: natura },
];
export const TOTAL_CARDS = ALBUMS.reduce((sum, album) => sum + album.cards.length, 0);
export const getAlbum = (id: AlbumId): Album => ALBUMS.find((album) => album.id === id) ?? ALBUMS[0];

/** Avatar del profilo: uno per ogni album completato. 'none' = iniziale del nickname. */
export type AvatarChoice = 'none' | AlbumId;
export const AVATAR_IMAGES: Record<AlbumId, number> = {
  mondo: require('../../assets/cards/avatar-mondo.png'),
  usa: require('../../assets/cards/avatar-usa.png'),
  natura: require('../../assets/cards/avatar-natura.png'),
};
