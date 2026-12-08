import { CARDS_API } from './cardsData.js';

export const CARDS_URL = 'https://royaleapi.github.io/cr-api-data/json/cards.json';
const rarity = { Common: 'Común', Rare: 'Especial', Epic: 'Épica', Legendary: 'Legendaria', Champion: 'Campeón' };
const types = { Troop: 'Tropa', Spell: 'Hechizo', Building: 'Estructura' };
const keyOf = card => card.image.split('/').pop().replace('.png', '');

// Keep the original 24 Spanish cards and stable IDs for the preset decks.
export function normalizeCards(data) {
  if (!Array.isArray(data)) throw new Error('Formato de catálogo inválido');
  const byKey = new Map(data.map(item => [item.key, item]));
  const matched = CARDS_API.filter(card => byKey.has(keyOf(card)));
  if (!matched.length) throw new Error('El catálogo no contiene las cartas esperadas');
  return matched.map(card => {
    const item = byKey.get(keyOf(card));
    return { ...card, elixir: Number.isFinite(item.elixir) ? item.elixir : card.elixir,
      rarity: rarity[item.rarity] || card.rarity, type: types[item.type] || card.type,
      originalName: item.name, source: 'RoyaleAPI' };
  });
}

export async function fetchCards(signal) {
  const response = await fetch(CARDS_URL, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const cards = normalizeCards(await response.json());
  if (cards.length !== CARDS_API.length) throw new Error('Catálogo externo incompleto');
  return cards;
}
