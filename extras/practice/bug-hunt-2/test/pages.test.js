import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Cache } from '../src/cache.js';
import { createCatalogue } from '../src/catalogue.js';
import { categoryPage, salePage } from '../src/pages.js';
import { createSupplier } from '../src/supplier.js';

const SHOES = [
  { name: 'Runner', discount: 5 },
  { name: 'Loafer', discount: 40 },
  { name: 'Sandal', discount: 20 },
];

// `answers` holds one status per call. When it runs out, the API is healthy.
function shop(answers = []) {
  const state = { calls: 0, time: 0 };
  const request = async () => {
    state.calls += 1;
    return { status: answers.shift() ?? 200, body: SHOES.map((p) => ({ ...p })) };
  };
  const cache = new Cache(() => state.time);
  return { state, catalogue: createCatalogue(createSupplier(request), cache) };
}

test('the category page keeps the supplier order', async () => {
  const { catalogue } = shop();
  const page = await categoryPage(catalogue, 'shoes');
  assert.deepEqual(page.names, ['Runner', 'Loafer', 'Sandal']);
});

test('100 visitors at once cause one supplier call', async () => {
  const { catalogue, state } = shop();
  await Promise.all(Array.from({ length: 100 }, () => categoryPage(catalogue, 'shoes')));
  assert.equal(state.calls, 1);
});

test('the list is loaded again after one minute', async () => {
  const { catalogue, state } = shop();
  await categoryPage(catalogue, 'shoes');
  state.time = 60_001;
  await categoryPage(catalogue, 'shoes');
  assert.equal(state.calls, 2);
});

test('the sale page shows the two biggest discounts', async () => {
  const { catalogue } = shop();
  const page = await salePage(catalogue, 'shoes');
  assert.deepEqual(page.names, ['Loafer', 'Sandal']);
});

test('the page works again as soon as the supplier is back', async () => {
  const { catalogue, state } = shop([500]);
  assert.equal((await categoryPage(catalogue, 'shoes')).status, 503);
  state.time = 1_000;
  assert.equal((await categoryPage(catalogue, 'shoes')).status, 200);
});
