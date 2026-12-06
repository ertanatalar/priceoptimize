const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const { webcrypto, createHash } = require('node:crypto');
const root = path.resolve(__dirname, '..');
function load(file, mocks = {}, env = {}) {
  const source = ts.transpileModule(fs.readFileSync(path.join(root, file), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const module = { exports: {} };
  vm.runInNewContext(source, { module, exports: module.exports, require: (name) => { if (name in mocks) return mocks[name]; if (name === '@/lib/i18n-server') return { localeJson: (request,body,init) => Response.json(body,init) }; if (name.endsWith('shared/i18n.mjs')) return require(path.resolve(path.dirname(path.join(root,file)),name)); throw Error(`Unexpected import ${name}`); }, process: { env }, Response, Request, Headers, URL, Date, JSON, crypto: webcrypto, TextEncoder, TextDecoder, Uint8Array, atob, btoa, console });
  return module.exports;
}
function authHarness(env = {}) {
  const values = new Map();
  const headers = new Headers({ 'oai-authenticated-user-id': 'forged-subject', 'oai-authenticated-user-email': 'owner@example.com' });
  const auth = load('app/chatgpt-auth.ts', { 'next/headers': { cookies: async () => ({ get: (name) => values.has(name) ? { value: values.get(name) } : undefined }), headers: async () => headers }, 'next/navigation': { redirect: () => { throw Error('redirect'); } } }, env);
  return { auth, values, headers };
}
const user = { userId: 'subject', identityProvider: 'auth0', email: 'person@example.com', emailVerified: true };
const account = { userId: 'user-1', organizationId: 'org-1', scope: 'organization', role: 'owner', subscriptionState: 'active', trialEndsAt: '2099-01-01' };
const hash = async (v) => createHash('sha256').update(v).digest('hex');

function dashboardHarness({ identity = user, context = account } = {}) {
  const calls = [];
  const records = [
    { id: 1, organizationId: 'org-1', name: 'Client A' },
    { id: 2, organizationId: 'org-1', name: 'Client B' },
    { id: 3, organizationId: 'org-2', name: 'Client C' },
  ];
  const clientId = context?.scope === 'client' ? context.clientId : null;
  const mocks = {
    '@/app/chatgpt-auth': { getChatGPTUser: async () => identity },
    '@/lib/account': { getAccount: async () => context },
    '@/lib/billing': { paddleConfigured: () => false },
    '@/lib/plans': { STARTER_PLAN: { name: 'Test plan' }, sourceLimitForState: () => 50 },
    '@/db/mysql': {
      mysqlConfigured: () => true,
      query: async (sql, params) => {
        calls.push({ sql, params });
        const sources = sql.includes('FROM competitor_sources s');
        assert.deepEqual(Array.from(params), sources
          ? [context.organizationId, context.organizationId, context.organizationId, clientId, clientId]
          : [context.organizationId, clientId, clientId]);
        assert.match(sql, /WHERE [cps]\.organization_id=\? AND \(\? IS NULL OR c\.id=\?\)/);
        const clients = records.filter(row => row.organizationId === context.organizationId && (clientId === null || row.id === clientId));
        if (sql.includes('FROM clients c')) return clients;
        if (sql.includes('FROM products p JOIN clients c')) return clients.map(row => ({ id: row.id * 10, clientId: row.id, name: row.name + ' product' }));
        return clients.map(row => ({ id: row.id * 100, productId: row.id * 10, clientName: row.name, merchant: 'Test merchant', price: 100, error: null, inStock: 1, isPriceAnomaly: 0 }));
      },
    },
  };
  return { calls, route: load('app/api/dashboard/route.ts', mocks), mocks };
}

test('anonymous dashboard and export requests cannot read client data, including with forged identity headers', async () => {
  const h = dashboardHarness({ identity: null });
  for (const file of ['app/api/dashboard/route.ts', 'app/api/data-export/route.ts']) {
    const route = load(file, h.mocks);
    const response = await route.GET(new Request('https://app.test/api/dashboard?organizationId=org-2&clientId=3', {
      headers: { 'oai-authenticated-user-id': 'forged', 'oai-authenticated-user-email': 'owner@example.invalid' },
    }));
    assert.equal(response.status, 401);
    assert.deepEqual(Object.keys(await response.json()), ['error']);
  }
  assert.equal(h.calls.length, 0);
});

test('organization clients are selected from authenticated membership rather than caller-supplied organization and client IDs', async () => {
  const h = dashboardHarness();
  const response = await h.route.GET(new Request('https://app.test/api/dashboard?organizationId=org-2&clientId=3'));
  assert.equal(response.status, 200);
  assert.deepEqual((await response.json()).clients.map(row => row.name), ['Client A', 'Client B']);
  assert.equal(h.calls.length, 3);
  const other = dashboardHarness({ context: { ...account, organizationId: 'org-2', userId: 'user-2' } });
  const data = await (await other.route.GET(new Request('https://app.test/api/dashboard?organizationId=org-1'))).json();
  assert.deepEqual(data.clients.map(row => row.name), ['Client C']);
});

test('a client portal cannot retrieve another client through dashboard query parameters or related product/source lists', async () => {
  const h = dashboardHarness({ context: { ...account, scope: 'client', role: 'viewer', clientId: 1 } });
  const response = await h.route.GET(new Request('https://app.test/api/dashboard?clientId=2&organizationId=org-2'));
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.deepEqual(data.clients.map(row => row.name), ['Client A']);
  assert.deepEqual(data.products.map(row => row.clientId), [1]);
  assert.deepEqual(data.sources.map(row => row.clientName), ['Client A']);
  assert.equal(data.account.scope, 'client');
  assert.equal(data.account.clientId, 1);
});

test('a newly signed-in account without membership receives onboarding without a client listing', async () => {
  const h = dashboardHarness({ context: null });
  const response = await h.route.GET(new Request('https://app.test/api/dashboard'));
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.equal(data.needsOnboarding, true);
  assert.equal(Object.hasOwn(data, 'clients'), false);
  assert.equal(h.calls.length, 0);
});

test('checkout CSP permits official Paddle endpoints and isolates live from sandbox', async () => {
  for (const environment of ['sandbox', 'production']) {
    const config = load('next.config.ts', {}, { PADDLE_ENVIRONMENT: environment }).default;
    const headers = await config.headers();
    const policy = headers[0].headers.find((header) => header.key === 'Content-Security-Policy').value;
    assert.match(policy, /script-src 'self' https:\/\/cdn\.paddle\.com;/);
    assert.match(policy, /frame-ancestors 'none'/);
    assert.doesNotMatch(policy, /unsafe-eval|https:\/\/\*/);
    if (environment === 'production') {
      assert.doesNotMatch(policy, /sandbox-/);
      assert.match(policy, /frame-src https:\/\/buy\.paddle\.com https:\/\/create-checkout\.paddle\.com;/);
    } else assert.match(policy, /https:\/\/sandbox-buy\.paddle\.com/);
  }
});

test('Render and partial Auth0 configuration never accept client platform identity headers', async () => {
  for (const env of [{ RENDER: 'true' }, { AUTH_PROVIDER: 'auth0' }, { AUTH0_DOMAIN: 'example.auth0.com' }, { AUTH0_CLIENT_ID: 'client' }]) {
    assert.equal(await authHarness(env).auth.getChatGPTUser(), null);
  }
});
test('Sites deployment retains trusted platform identity integration', async () => {
  const h = authHarness();
  assert.equal((await h.auth.getChatGPTUser()).userId, 'forged-subject');
});
test('encrypted Auth0 sessions require verified email, valid expiry and authentic ciphertext', async () => {
  const h = authHarness({ AUTH0_DOMAIN: 'example.auth0.com', AUTH0_CLIENT_ID: 'client', AUTH0_CLIENT_SECRET: 'secret', AUTH0_SECRET: 'a-strong-random-test-secret-of-32-or-more-characters' });
  const session = { sub: 'real-subject', email: 'real@example.com', email_verified: true, exp: Math.floor(Date.now()/1000)+3600 };
  const token = await h.auth.encryptAuth0Session(session);
  h.values.set('po_session', token);
  assert.equal((await h.auth.getChatGPTUser()).userId, 'real-subject');
  for (const bad of [token + '.extra', token.slice(0, -10) + 'AAAAAAAAAA', await h.auth.encryptAuth0Session({ ...session, email_verified: false }), await h.auth.encryptAuth0Session({ ...session, exp: 1 })]) {
    h.values.set('po_session', bad);
    assert.equal(await h.auth.getChatGPTUser(), null);
  }
});
test('OAuth return paths cannot redirect to another origin', () => {
  const { auth } = authHarness();
  for (const url of ['https://evil.test', '//evil.test', '/\\evil.test', '/signin-with-chatgpt', '/callback']) assert.equal(auth.safeRelativeReturnPath(url), '/');
  assert.equal(auth.safeRelativeReturnPath('/capture?source=12'), '/capture?source=12');
});
function accountHarness(results) {
  const calls = [], writes = [];
  const lib = load('lib/account.ts', { '@/db/mysql': { query: async (sql, params) => { calls.push({ sql, params }); return results.shift() || []; }, execute: async (sql, params) => writes.push({ sql, params }) }, '@/lib/security': { sha256: hash } });
  return { lib, calls, writes };
}
test('email alone never grants organization ownership; only one verified portal invitation is accepted', async () => {
  const portal = { ...account, userId: null, scope: 'client', role: 'viewer', clientId: 3, notificationVerified: 1 };
  const h = accountHarness([[], [portal]]);
  assert.equal((await h.lib.getAccount(user)).scope, 'client');
  assert.equal(h.calls.length, 2);
  assert.match(h.calls[1].sql, /FROM clients/);
  assert.doesNotMatch(h.calls[1].sql, /FROM users/);
});
test('unverified portal email and ambiguous multi-tenant invitations fail closed', async () => {
  const unverified = accountHarness([[]]);
  assert.equal(await unverified.lib.getAccount({ ...user, emailVerified: false }), null);
  assert.equal(unverified.calls.length, 1);
  assert.equal(unverified.writes.length, 0);
  const ambiguous = accountHarness([[], [{ ...account, scope: 'client', clientId: 1 }, { ...account, scope: 'client', clientId: 2 }]]);
  assert.equal(await ambiguous.lib.getAccount(user), null);
  assert.equal(ambiguous.writes.length, 0);
});
test('all cross-origin browser mutation signals are rejected', () => {
  const { rejectCrossOriginMutation } = load('lib/request-security.ts');
  for (const headers of [{ origin: 'https://evil.test' }, { 'sec-fetch-site': 'cross-site' }, { origin: 'null' }]) {
    assert.equal(rejectCrossOriginMutation(new Request('https://app.test/api/clients', { method: 'POST', headers })).status, 403);
  }
  assert.equal(rejectCrossOriginMutation(new Request('https://app.test/api/clients', { method: 'POST', headers: { origin: 'https://app.test' } })), null);
});
test('foreign client deletion cannot write; portal viewer cannot modify clients', async () => {
  const policy = load('lib/account.ts', { '@/db/mysql': {}, '@/lib/security': {} });
  let context = account;
  let writes = 0;
  const route = load('app/api/clients/route.ts', {
    '@/lib/request-security': load('lib/request-security.ts'),
    '@/app/chatgpt-auth': { getChatGPTUser: async () => user },
    '@/db/mysql': { mysqlConfigured: () => true, query: async (sql, params) => { assert.equal(params[1], 'org-1'); assert.match(sql, /organization_id=\?/); return []; }, execute: async () => { writes++; }, transaction: async () => { writes++; } },
    '@/lib/account': { ...policy, getAccount: async () => context },
  });
  const request = () => new Request('https://app.test/api/clients', { method: 'DELETE', headers: { origin: 'https://app.test', 'content-type': 'application/json' }, body: JSON.stringify({ id: 999 }) });
  assert.equal((await route.DELETE(request())).status, 404);
  context = { ...account, role: 'viewer', scope: 'client' };
  assert.equal((await route.DELETE(request())).status, 403);
  assert.equal(writes, 0);
});

test('public origin works behind a proxy without trusting forged host headers', () => {
  const { rejectCrossOriginMutation } = load('lib/request-security.ts', {}, { PUBLIC_BASE_URL: 'https://www.priceoptimize.ai/' });
  const request = (headers) => new Request('http://localhost:3000/api/browser-observations', { method: 'POST', headers });
  assert.equal(rejectCrossOriginMutation(request({ origin: 'https://www.priceoptimize.ai', 'sec-fetch-site': 'same-origin' })), null);
  for (const headers of [
    { origin: 'https://evil.test', 'x-forwarded-host': 'evil.test', 'x-forwarded-proto': 'https' },
    { origin: 'http://localhost:3000' },
    { origin: 'https://priceoptimize.ai' },
    { origin: 'null' },
    { origin: 'https://www.priceoptimize.ai', 'sec-fetch-site': 'cross-site' },
  ]) assert.equal(rejectCrossOriginMutation(request(headers)).status, 403);
});
test('invalid configured public origins fail closed', () => {
  for (const PUBLIC_BASE_URL of ['invalid-url', 'file:///tmp/app', 'https://user:password@app.test']) {
    const { rejectCrossOriginMutation } = load('lib/request-security.ts', {}, { PUBLIC_BASE_URL });
    assert.equal(rejectCrossOriginMutation(new Request('https://app.test/api/browser-observations', { method: 'POST', headers: { origin: 'https://app.test' } })).status, 403);
  }
});
