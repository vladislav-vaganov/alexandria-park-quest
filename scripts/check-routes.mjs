import assert from 'node:assert/strict'
import { gates, places, getRoute } from '../src/park.ts'
import { stories } from '../src/stories.ts'

function metres(a, b) {
  const rad = Math.PI / 180
  const [lat1, lon1] = a.map(x => x * rad)
  const [lat2, lon2] = b.map(x => x * rad)
  const h = Math.sin((lat2 - lat1) / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin((lon2 - lon1) / 2) ** 2
  return 12_742_000 * Math.asin(Math.sqrt(h))
}

assert.equal(gates.length, 4)
assert.equal(new Set(gates.map(g => g.id)).size, gates.length)
assert.equal(places.length, 28)
const catalog = new Set(places.map(p => p.id))
assert.equal(catalog.size, places.length)
assert.deepEqual(new Set(Object.keys(stories)), catalog)
assert.deepEqual(new Set(gates.flatMap(g => g.stopIds)), catalog)
for (const place of places) {
  assert.ok(place.title && place.mission && place.hint && place.story.length >= 2, place.id)
  assert.ok(place.sources.length && place.sources.every(url => new URL(url).protocol === 'https:'), place.id)
}
const riddles = new Set()
const answers = new Set()
for (const gate of gates) {
  const route = getRoute(gate)
  assert.ok(typeof gate.riddle === 'string' && gate.riddle.trim(), `${gate.name}: нужна загадка`)
  assert.match(gate.answer, /^[А-ЯЁ]+$/, `${gate.name}: ответ должен состоять из заглавных русских букв`)
  assert.equal(gate.answer.length, route.length, `${gate.name}: нужна одна буква на каждую остановку`)
  const riddle = gate.riddle.trim().toLowerCase()
  assert.ok(!riddles.has(riddle), `${gate.name}: загадка повторяется`)
  assert.ok(!answers.has(gate.answer), `${gate.name}: ответ повторяется`)
  riddles.add(riddle)
  answers.add(gate.answer)
  assert.ok(route.length >= 10 && route.length <= 15, gate.name)
  assert.equal(new Set(gate.stopIds).size, route.length, gate.name)
  const radius = Math.max(...route.map(p => metres(gate.position, p.position)))
  assert.ok(radius <= 3000, gate.name)
  assert.equal(metres(gate.position, route[0].position), Math.min(...places.map(p => metres(gate.position, p.position))), gate.name)
  assert.deepEqual(gate.path[0], gate.position)
  assert.deepEqual(gate.path.at(-1), gate.position)
  const waypoints = new Map(route.map(p => [p.position.join(','), p.id]))
  const visits = gate.path.map(pt => waypoints.get(pt.join(','))).filter(Boolean)
  assert.deepEqual([...new Set(visits)], gate.stopIds, gate.name)
  const legs = gate.path.slice(1).map((pt, i) => metres(gate.path[i], pt))
  const length = legs.reduce((total, leg) => total + leg, 0)
  assert.ok(length >= 1000 && Math.max(...legs) < 250, gate.name)
  console.log(gate.name, { stops: route.length, radiusM: Math.ceil(radius), loopM: Math.round(length) })
}
