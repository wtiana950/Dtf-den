import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogHash, readCatalogFilters } from './catalog.js';

test('catalog history entries round-trip search, category and sort', () => {
  const filters = { query: 'mama + love #?', category: 'Family & love', sort: 'name' };
  const hash = catalogHash(filters);
  assert.match(hash, /^#designs\?/);
  assert.deepEqual(readCatalogFilters(hash), filters);
});

test('catalog filters serialize without URLSearchParams.size', t => {
  t.mock.getter(URLSearchParams.prototype, 'size', () => undefined);
  const filters = { query: 'sunshine', category: 'Good vibes', sort: 'name' };
  assert.deepEqual(readCatalogFilters(catalogHash(filters)), filters);
});

test('plain catalog links use defaults and invalid options fall back to them', () => {
  const defaults = { query: '', category: 'All designs', sort: 'featured' };
  assert.deepEqual(readCatalogFilters('#designs'), defaults);
  assert.deepEqual(readCatalogFilters('#designs?category=Missing&sort=other'), defaults);
  assert.equal(catalogHash(defaults), '#designs');
});
