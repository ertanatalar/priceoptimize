import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
process.env.NODE_ENV = 'test';
const { createApp } = await import('./server.mjs');
test('liveness survives stalled database; readiness returns 503', async () => {
  let calls = 0;
  const server = createApp({ query: () => { calls++; return new Promise(() => {}); } }, 'test-token');
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.equal((await fetch(base + '/live')).status, 200);
    assert.equal(calls, 0);
    const results = await Promise.all([fetch(base + '/health'), fetch(base + '/health')]);
    assert.deepEqual(results.map(r => r.status), [503, 503]);
    assert.equal(calls, 1);
  } finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
});
