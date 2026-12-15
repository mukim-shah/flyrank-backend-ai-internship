
const request = require('supertest');
const app = require('../src/server');

test('unknown route returns 404 JSON', async () => {
  const response = await request(app).get('/not-a-route');
  expect(response.status).toBe(404);
  expect(response.body.error).toBe('Route not found');
});

test('private widget API rejects missing authentication', async () => {
  const response = await request(app).get('/api/widgets');
  expect(response.status).toBe(401);
  expect(response.body.error).toBe('Authentication required');
});

test('public submission endpoint answers CORS preflight', async () => {
  const response = await request(app)
    .options('/api/public/submissions/public-key')
    .set('Origin', 'http://localhost:5500')
    .set('Access-Control-Request-Method', 'POST')
    .set('Access-Control-Request-Headers', 'content-type');
  expect(response.status).toBe(204);
  expect(response.headers['access-control-allow-origin']).toBe('*');
});
