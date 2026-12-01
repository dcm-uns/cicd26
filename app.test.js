const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('./app');

test('GET / devuelve el saludo y la fecha actual', async () => {
  const before = Date.now();
  const response = await request(app)
    .get('/')
    .expect('Content-Type', /json/)
    .expect(200);
  const after = Date.now();

  assert.equal(response.body.message, 'hola mundo');
  assert.equal(typeof response.body.datetime, 'string');
  const datetime = new Date(response.body.datetime);
  assert.ok(Number.isFinite(datetime.getTime()));
  assert.equal(datetime.toISOString(), response.body.datetime);
  assert.ok(datetime.getTime() >= before && datetime.getTime() <= after);
});

test('GET /health devuelve el estado del servicio', async () => {
  const response = await request(app)
    .get('/health')
    .expect('Content-Type', /json/)
    .expect(200);

  assert.deepEqual(response.body, { status: 'roto2' });
});
