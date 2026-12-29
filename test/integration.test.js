const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../src/app');

test('GET /health responds ok', async () => {
  const res = await request(app).get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'ok');
});

test('GET /add returns the result', async () => {
  const res = await request(app).get('/add?a=2&b=3');
  assert.strictEqual(res.body.result, 5);
});

test('GET /add without values returns 400', async () => {
  const res = await request(app).get('/add');
  assert.strictEqual(res.status, 400);
});
