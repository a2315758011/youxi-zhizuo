import assert from 'node:assert/strict';
import { planChain } from '../agent-skills/game-combat/build-elemental-spells/assets/plan-chain.mjs';

const vector = (x, y = 0, z = 0) => ({
  x, y, z,
  distanceToSquared(other) {
    return (x - other.x) ** 2 + (y - other.y) ** 2 + (z - other.z) ** 2;
  },
});
const first = { id: 'a', position: vector(0) };
const nearB = { id: 'b', position: vector(1) };
const nearC = { id: 'c', position: vector(-1) };
const far = { id: 'd', position: vector(3) };

assert.deepEqual(
  planChain(first, [nearB, nearC, far], { radius: 2, maxTargets: 3, canSee: () => true }).map(x => x.id),
  ['a', 'b', 'c'],
);
assert.deepEqual(
  planChain(first, [nearB, nearC], { radius: 2, maxTargets: 3, canSee: (_from, to) => to.id !== 'b' }).map(x => x.id),
  ['a', 'c'],
);
assert.deepEqual(
  planChain(first, [nearB, nearC], { radius: 2, maxTargets: 1, canSee: () => true }).map(x => x.id),
  ['a'],
);
assert.deepEqual(planChain(null, [nearB], { radius: 2, maxTargets: 3, canSee: () => true }), []);
assert.deepEqual(
  planChain(first, [nearB], { radius: 0, maxTargets: 3, canSee: () => true }).map(x => x.id),
  ['a'],
);
assert.throws(() => planChain(first, [nearB], { radius: -1, maxTargets: 3, canSee: () => true }), RangeError);
assert.throws(() => planChain(first, [nearB], { radius: Infinity, maxTargets: 3, canSee: () => true }), RangeError);
assert.throws(() => planChain(first, [nearB], { radius: 1, maxTargets: 1.5, canSee: () => true }), RangeError);

console.log('PASS 8 isolated planChain assertions');
