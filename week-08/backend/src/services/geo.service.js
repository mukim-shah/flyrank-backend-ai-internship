const fetch = global.fetch;

async function providerA(ip) {
  if (process.env.GEO_PROVIDER_A_MODE === 'down') throw new Error('Provider A forced down');
  if (process.env.GEO_PROVIDER_A_MODE === 'mock') return { country: 'Mockland', city: 'Mock City', provider: 'provider-a-mock' };
  if (!ip || ip === '::1' || ip.startsWith('127.') || ip.startsWith('192.168.') || ip.startsWith('10.')) {
    return { country: null, city: null, provider: 'local-skip' };
  }
  const response = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, { signal: AbortSignal.timeout(2500) });
  if (!response.ok) throw new Error('Provider A HTTP error');
  const data = await response.json();
  if (data.success === false) throw new Error('Provider A lookup failed');
  return { country: data.country || null, city: data.city || null, provider: 'ipwho.is' };
}

async function providerB(ip) {
  if (process.env.GEO_PROVIDER_B_MODE === 'down') throw new Error('Provider B forced down');
  if (process.env.GEO_PROVIDER_B_MODE === 'mock') return { country: 'Fallbackland', city: 'Fallback City', provider: 'provider-b-mock' };
  if (!ip || ip === '::1' || ip.startsWith('127.') || ip.startsWith('192.168.') || ip.startsWith('10.')) {
    return { country: null, city: null, provider: 'local-skip' };
  }
  const response = await fetch(`http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,country,city`, { signal: AbortSignal.timeout(2500) });
  if (!response.ok) throw new Error('Provider B HTTP error');
  const data = await response.json();
  if (data.status !== 'success') throw new Error('Provider B lookup failed');
  return { country: data.country || null, city: data.city || null, provider: 'ip-api.com' };
}

async function enrichIp(ip) {
  try { return await providerA(ip); } catch (errorA) {
    try { return await providerB(ip); } catch (errorB) {
      return { country: null, city: null, provider: null, errors: [errorA.message, errorB.message] };
    }
  }
}

module.exports = { providerA, providerB, enrichIp };
