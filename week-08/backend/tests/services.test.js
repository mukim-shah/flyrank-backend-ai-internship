const { enrichIp } = require('../src/services/geo.service');
const { notifySubmission } = require('../src/services/sideEffects.service');

afterEach(() => {
  delete process.env.GEO_PROVIDER_A_MODE;
  delete process.env.GEO_PROVIDER_B_MODE;
  delete process.env.WEBHOOK_URL;
});

test('geo provider A success is used first', async () => {
  process.env.GEO_PROVIDER_A_MODE = 'mock';
  const result = await enrichIp('8.8.8.8');
  expect(result.provider).toBe('provider-a-mock');
  expect(result.country).toBe('Mockland');
});

test('provider B is used when provider A is down', async () => {
  process.env.GEO_PROVIDER_A_MODE = 'down';
  process.env.GEO_PROVIDER_B_MODE = 'mock';
  const result = await enrichIp('8.8.8.8');
  expect(result.provider).toBe('provider-b-mock');
  expect(result.city).toBe('Fallback City');
});

test('submission enrichment degrades when both providers are down', async () => {
  process.env.GEO_PROVIDER_A_MODE = 'down';
  process.env.GEO_PROVIDER_B_MODE = 'down';
  const result = await enrichIp('8.8.8.8');
  expect(result.country).toBeNull();
  expect(result.city).toBeNull();
});

test('notification side effect never throws when webhook fails', async () => {
  process.env.WEBHOOK_URL = 'http://127.0.0.1:1/unreachable';
  const result = await notifySubmission({
    submission: { id: 'test-id', data: { name: 'Test' }, createdAt: new Date() },
    widget: { id: 'widget-id', name: 'Test widget' }
  });
  expect(result.delivered).toBe(false);
});
