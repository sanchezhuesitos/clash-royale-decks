import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCards, fetchCards } from '../src/api/royaleApi.js';
import { CARDS_API } from '../src/api/cardsData.js';
const sample = CARDS_API.map(c => ({key:c.image.split('/').pop().replace('.png',''), name:c.name, elixir:c.elixir, rarity:'Common', type:'Troop'}));
test('preserva los 24 IDs locales y usa los datos externos', () => {
  const data = normalizeCards(sample);
  assert.equal(data.length,24); assert.equal(data[0].id,1); assert.equal(data[0].source,'RoyaleAPI');
  assert.equal(normalizeCards([{...sample[0],elixir:5}])[0].elixir,5);
});
test('rechaza formatos inválidos', () => { assert.throws(()=>normalizeCards({})); assert.throws(()=>normalizeCards([])); });
test('fetch usa el catálogo completo', async () => {
  const old = globalThis.fetch; globalThis.fetch = async () => ({ok:true,json:async()=>sample});
  try { assert.equal((await fetchCards()).length,24); } finally { globalThis.fetch=old; }
});
test('detecta error HTTP y catálogo incompleto', async () => {
  const old=globalThis.fetch; try {
    globalThis.fetch=async()=>({ok:false,status:403}); await assert.rejects(fetchCards(),/403/);
    globalThis.fetch=async()=>({ok:true,json:async()=>sample.slice(0,1)}); await assert.rejects(fetchCards(),/incompleto/);
  } finally {globalThis.fetch=old;}
});
