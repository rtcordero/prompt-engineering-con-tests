import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dividirEnPlazos } from './plazos.js';

test('100 € en 3 plazos', () => {
  assert.deepEqual(
    dividirEnPlazos(10000, 3),
    [3334, 3333, 3333],
  );
});

test('un solo plazo', () => {
  assert.deepEqual(dividirEnPlazos(5000, 1), [5000]);
});

test('menos céntimos que plazos', () => {
  assert.deepEqual(dividirEnPlazos(2, 4), [1, 1, 0, 0]);
});

test('otro importe: 1 € en 7 plazos', () => {
  assert.deepEqual(
    dividirEnPlazos(100, 7),
    [15, 15, 14, 14, 14, 14, 14],
  );
});

test('cero plazos da error', () => {
  assert.throws(
    () => dividirEnPlazos(100, 0),
    RangeError,
  );
});

test('plazos no enteros dan error', () => {
  assert.throws(
    () => dividirEnPlazos(100, 2.5),
    RangeError,
  );
});
