import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { species, sheets } from '../src/species.ts'

assert.equal(new Set(species.map(item => item.id)).size, species.length)
for (const item of species) {
  const [x,y,w,h] = item.bounds
  const [width,height] = sheets[item.sheet]
  assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x+w <= width && y+h <= height, item.name)
  assert.ok(existsSync(new URL('../public/guide/' + item.sheet + '.jpg', import.meta.url)), item.sheet)
  assert.ok(item.clue && item.latin && new URL(item.source).protocol === 'https:', item.name)
}
console.log('Карточек справочника:', species.length)
