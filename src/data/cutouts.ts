// Transparent (background-removed) player portraits used by the squad showcase.
// Players without an entry here fall back to a gold silhouette until a real photo is added:
// drop a transparent .webp/.png into /public/assets/cutouts and add its id below.
export const PLAYER_CUTOUTS: Record<string, string> = {
  'p-dion': `${import.meta.env.BASE_URL}assets/cutouts/p-dion.webp`,
  'p-elias': `${import.meta.env.BASE_URL}assets/cutouts/p-elias.webp`,
  'p-kingdom': `${import.meta.env.BASE_URL}assets/cutouts/p-kingdom.webp`,
  'p-prince': `${import.meta.env.BASE_URL}assets/cutouts/p-prince.webp`,
  'p-mcnicosamuel': `${import.meta.env.BASE_URL}assets/cutouts/p-mcnicosamuel.webp`,
  'p-tafadzwa': `${import.meta.env.BASE_URL}assets/cutouts/p-tafadzwa.webp`,
  'p-willard': `${import.meta.env.BASE_URL}assets/cutouts/p-willard.webp`,
  'p-michael': `${import.meta.env.BASE_URL}assets/cutouts/p-michael.webp`,
  'p-stewart': `${import.meta.env.BASE_URL}assets/cutouts/p-stewart.webp`,
  'p-moses': `${import.meta.env.BASE_URL}assets/cutouts/p-moses.webp`,
};
