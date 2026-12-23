import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { createServer as createSocket } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';
import { after, before, test } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const provider = {
  id: 'profile-a', slug: 'public-workshop', name_ar: 'ورشة النجارة', name_en: 'Cabinet Workshop',
  short_description_ar: 'تفصيل مطابخ وخزائن', short_description_en: 'Custom cabinets and kitchens',
  publication_status: 'published', app_publication_status: 'published', landing_page_status: 'published', verification_status: 'verified',
  provider_type: 'workshop', phone: 'PRIVATE-PHONE', whatsapp: 'PRIVATE-CONTACT',
  platform_priority: 10,
};
const account = { id: 'account-a', provider_public_profile_id: provider.id, provider_numeric_id: 'PRIVATE-ACCOUNT', status: 'active' };
const serviceCard = {
  id: 'card-a', platform_provider_account_id: account.id, card_type: 'service',
  title_ar: 'تركيب الخزائن', title_en: 'Cabinet Installation', description_en: 'Installation for custom cabinets.',
  content: { channel: 'platform', slug: 'cabinet-installation', taxonomy_service_id: 'tax-a' },
  status: 'published', starts_at: null, expires_at: null,
};
const product = {
  id: 'product-a', provider_id: provider.id, category_id: 'category-a', slug: 'public-cabinet',
  name_ar: 'خزانة حسب الطلب', name_en: 'Custom Cabinet', description_en: 'Custom oak cabinet.',
  price: 930, currency: 'AED', price_visibility: 'starting_from', stock_status: 'made_to_order',
  specifications: { price_unit_en: 'per metre', internal_note: 'PRIVATE-NOTE' },
  display_order: 1, is_published: true,
};
const rows = {
  provider_public_profiles: [provider,
    { ...provider, id: 'profile-draft', slug: 'draft-workshop', publication_status: 'draft' },
    { ...provider, id: 'profile-hidden', slug: 'hidden-workshop', landing_page_status: 'draft', app_publication_status: 'draft' },
    { ...provider, id: 'profile-inactive', slug: 'inactive-workshop' }],
  platform_provider_accounts: [account, ...['draft', 'hidden', 'inactive'].map(name =>
    ({ ...account, id: `account-${name}`, provider_public_profile_id: `profile-${name}`, status: name === 'inactive' ? 'inactive' : 'active' }))],
  provider_services: [{ id: 'legacy-market-service', provider_id: provider.id, is_published: true,
    title_en: 'Market-only service', title_ar: 'خدمة السوق فقط', display_order: 1 }],
  provider_products: [
    product,
    { ...product, id: 'product-hidden', slug: 'quote-cabinet', name_en: 'Quote Cabinet',
      description_en: 'Hidden price 7123 and PRIVATE-DESCRIPTION', price: 7123, price_visibility: 'hidden', stock_status: 'out_of_stock' },
    { ...product, id: 'product-unknown', slug: 'unknown-stock', name_en: 'Unknown Cabinet', price: 6543,
      price_visibility: 'unrecognized', stock_status: 'unrecognized' },
    { ...product, id: 'product-draft', slug: 'draft-cabinet', is_published: false },
    { ...product, id: 'product-hidden-owner', slug: 'hidden-owner-cabinet', provider_id: 'profile-hidden' },
  ],
  platform_content_cards: [
    serviceCard,
    { ...serviceCard, id: 'card-market', title_en: 'Market Service', content: { ...serviceCard.content, channel: 'market', slug: 'market-service' } },
    { ...serviceCard, id: 'card-expired', content: { ...serviceCard.content, slug: 'expired-service' }, expires_at: '2020-01-01T00:00:00Z' },
    { ...serviceCard, id: 'card-future', content: { ...serviceCard.content, slug: 'future-service' }, starts_at: '2099-01-01T00:00:00Z' },
    { ...serviceCard, id: 'card-draft', content: { ...serviceCard.content, slug: 'draft-service' }, status: 'draft' },
    { ...serviceCard, id: 'card-hidden-owner', content: { ...serviceCard.content, slug: 'hidden-owner-service' },
      platform_provider_account_id: 'account-hidden' },
  ],
  provider_service_locations: [
    ...['a', 'hidden', 'draft', 'inactive'].map(name => ({
      id: `loc-${name}`, provider_id: `profile-${name}`, emirate_id: 'em-a', city_id: 'ct-a', area_id: 'ar-a',
      coverage_type: 'area', is_primary: true, is_active: true,
    })),
    { id: 'loc-disabled', provider_id: provider.id, emirate_id: 'em-d', city_id: 'ct-d',
      coverage_type: 'city', is_active: false },
  ],
  platform_emirates: [
    { id: 'em-a', slug: 'abu-dhabi', name_ar: 'أبوظبي', name_en: 'Abu Dhabi', is_active: true },
    { id: 'em-d', slug: 'dubai', name_ar: 'دبي', name_en: 'Dubai', is_active: true },
  ],
  platform_cities: [
    { id: 'ct-a', slug: 'al-ain', name_ar: 'العين', name_en: 'Al Ain', emirate_id: 'em-a', is_active: true },
    { id: 'ct-d', slug: 'dubai', name_ar: 'دبي', name_en: 'Dubai', emirate_id: 'em-d', is_active: true },
  ],
  platform_areas: [
    { id: 'ar-a', slug: 'mazid', name_ar: 'مزيد', name_en: 'Mazid', city_id: 'ct-a', is_active: true },
    { id: 'ar-b', slug: 'al-jimi', name_ar: 'الجيمي', name_en: 'Al Jimi', city_id: 'ct-a', is_active: true },
  ],
  platform_categories: [{ id: 'category-a', slug: 'carpentry', name_ar: 'نجارة', name_en: 'Carpentry', is_active: true }],
  platform_specialties: [{ id: 'sp-a', category_id: 'category-a', slug: 'cabinetry', name_ar: 'نجارة الخزائن', name_en: 'Cabinetry', is_active: true }],
  platform_services: [{ id: 'tax-a', specialty_id: 'sp-a', slug: 'cabinet-installation', name_ar: 'تركيب الخزائن', name_en: 'Cabinet Installation', is_active: true }],
  provider_specialties: [{ provider_id: provider.id, specialty_id: 'sp-a' }],
  provider_categories: [{ provider_id: provider.id, category_id: 'category-a' }],
};

const fixtureKey = 'sb_publishable_weyaak_local_fixture';
const reads = [];
let fixture;
let next;
let client;
let endpoint;
let log = '';
let failTable = null;
let temporaryDirectory;

function fixtureHandler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const table = url.pathname.split('/').at(-1);
  reads.push({ table, method: req.method, key: req.headers.apikey, offset: Number(url.searchParams.get('offset')) });
  if (req.method !== 'GET' || req.headers.apikey !== fixtureKey || !rows[table] || failTable === table) {
    return res.writeHead(403).end(JSON.stringify({ error: 'PRIVATE-DATABASE-ERROR' }));
  }

  const filters = [...url.searchParams].filter(([, value]) => value.startsWith('eq.'));
  const selected = url.searchParams.get('select').split(',');
  // Match the production anon column grant rather than silently accepting a forbidden SELECT/order.
  if (table === 'platform_provider_accounts' &&
      (selected.includes('provider_numeric_id') || url.searchParams.get('order')?.includes('provider_numeric_id'))) {
    return res.writeHead(403).end(JSON.stringify({ error: 'PRIVATE-DATABASE-ERROR' }));
  }
  const offset = Number(url.searchParams.get('offset'));
  const limit = Number(url.searchParams.get('limit')) || 1000;
  const response = rows[table]
    .filter(row => filters.every(([key, value]) => String(row[key]) === value.slice(3)))
    .slice(offset, offset + limit)
    .map(row => Object.fromEntries(selected.filter(key => Object.hasOwn(row, key)).map(key => [key, row[key]])));
  res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(response));
}

async function reservePort() {
  const socket = createSocket().listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const { port } = socket.address();
  await new Promise(resolve => socket.close(resolve));
  return port;
}

async function rpc(payload, headers = {}) {
  return fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', ...headers },
    body: typeof payload === 'string' ? payload : JSON.stringify(payload),
  });
}

async function localTool(name, args) {
  return (await client.callTool({ name, arguments: args })).structuredContent;
}

before(async () => {
  fixture = createServer(fixtureHandler).listen(0, '127.0.0.1');
  await once(fixture, 'listening');
  const port = await reservePort();
  endpoint = new URL(`http://127.0.0.1:${port}/mcp`);
  const runtime = process.env.WEYAAK_MCP_TEST_RUNTIME || 'next';
  const runtimeEnv = {
    NEXT_TELEMETRY_DISABLED: '1', WEYAAK_PUBLIC_MCP_ENABLED: 'true',
    SUPABASE_URL: `http://127.0.0.1:${fixture.address().port}`, SUPABASE_PUBLISHABLE_KEY: fixtureKey,
  };
  let run = ['node_modules/next/dist/bin/next', 'dev', '--hostname', '127.0.0.1', '--port', String(port)];
  if (runtime === 'worker') {
    temporaryDirectory = await mkdtemp(join(tmpdir(), 'weyaak-mcp-'));
    const envFile = join(temporaryDirectory, 'local.env');
    await writeFile(envFile, Object.entries(runtimeEnv).map(([key, value]) => `${key}=${value}`).join('\n'), { mode: 0o600 });
    const inspectorPort = await reservePort();
    run = ['node_modules/wrangler/bin/wrangler.js', 'dev', '--local', '--ip', '127.0.0.1', '--port', String(port),
      '--inspector-port', String(inspectorPort),
      '--env-file', envFile, '--persist-to', temporaryDirectory, '--show-interactive-dev-session=false'];
  }
  next = spawn(process.execPath, run, {
    env: { ...process.env, ...runtimeEnv, WRANGLER_SEND_METRICS: 'false' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  for (const pipe of [next.stdout, next.stderr]) pipe.on('data', chunk => { log += chunk; });
  for (let attempt = 0; attempt < 120; attempt += 1) {
    if (next.exitCode !== null) throw new Error(log);
    const response = await fetch(endpoint).catch(() => null);
    if (response?.status === 405) {
      client = new Client({ name: 'local-integration-test', version: '1.0.0' });
      await client.connect(new StreamableHTTPClientTransport(endpoint));
      return;
    }
    await delay(250);
  }
  throw new Error(`Local MCP server did not start:\n${log}`);
}, { timeout: 120000 });

after(async () => {
  await client?.close();
  if (next && next.exitCode === null && next.signalCode === null) {
    const stopped = once(next, 'exit');
    next.kill('SIGTERM');
    await stopped;
  }
  fixture?.closeAllConnections();
  if (fixture) await new Promise(resolve => fixture.close(resolve));
  if (temporaryDirectory) await rm(temporaryDirectory, { recursive: true, force: true });
});

test('official MCP client negotiates and lists exactly four read-only tools', async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(item => item.name).sort(),
    ['get_public_details', 'search_products', 'search_providers', 'search_services']);
  assert.ok(tools.every(item => item.annotations.readOnlyHint && !item.annotations.destructiveHint));
  assert.ok(tools.every(item => item.inputSchema.additionalProperties === false));
  assert.equal(reads.length, 0);
});

test('provider results are bilingual, coverage-aware, and limited to approved active profiles', async () => {
  const args = { query: 'ورشة النجارة', specialty: 'نجارة الخزائن', emirate: 'أبو ظبي', city: 'Al Ain', area: 'مزيد', language: 'en' };
  const { results } = await localTool('search_providers', args);
  assert.equal(results.length, 1);
  assert.equal(results[0].name, 'Cabinet Workshop');
  assert.equal(results[0].coverage[0].area, 'Mazid');
  assert.equal(results[0].url, 'https://bietalreef.ae/en/providers/public-workshop');
  assert.deepEqual((await localTool('search_providers', { emirate: 'Dubai' })).results, []);
  assert.deepEqual((await localTool('search_providers', { city: 'Al Ain', area: 'Al Jimi' })).results, []);
  assert.deepEqual((await localTool('search_providers', { emirate: 'Dubai', area: 'Mazid' })).results, []);
  assert.deepEqual((await localTool('search_providers', { area: 'Unknown district' })).results, []);
  assert.deepEqual((await localTool('search_providers', {})).results.map(row => row.id), ['public-workshop']);
  assert.doesNotMatch(JSON.stringify(results), /PRIVATE|profile-a|account-a/);
});

test('services require a current platform-channel approval and resolve in both languages', async () => {
  const { results } = await localTool('search_services', { specialty: 'Cabinetry', city: 'العين' });
  assert.deepEqual(results.map(row => row.id), ['public-workshop/cabinet-installation']);
  assert.deepEqual((await localTool('search_services', {})).results.map(row => row.id), ['public-workshop/cabinet-installation']);
  const details = await localTool('get_public_details', { type: 'service', id: results[0].id, language: 'en' });
  assert.equal(details.result.name, 'Cabinet Installation');
  assert.equal(details.result.url, 'https://bietalreef.ae/en/providers/public-workshop/services/cabinet-installation');
  assert.equal((await localTool('get_public_details', { type: 'service', id: 'public-workshop/market-service' })).result, null);
});

test('product details preserve published price and stock, hide protected amounts and omit private fields', async () => {
  const { results, has_more } = await localTool('search_products', { specialty: 'carpentry', area: 'Mazid', language: 'en' });
  assert.equal(has_more, false);
  assert.deepEqual(results.map(row => row.id), ['public-workshop/public-cabinet', 'public-workshop/quote-cabinet', 'public-workshop/unknown-stock']);
  assert.deepEqual(results[0].pricing, { type: 'starting_from', amount: 930, currency: 'AED', unit: 'per metre' });
  assert.equal(results[0].availability, 'made_to_order');
  assert.deepEqual(results[1].pricing, { type: 'on_request' });
  assert.equal(results[1].availability, 'out_of_stock');
  assert.deepEqual(results[2].pricing, { type: 'on_request' });
  assert.equal(results[2].availability, 'unknown');
  assert.equal((await localTool('search_products', { limit: 1 })).has_more, true);
  assert.deepEqual((await localTool('search_products', { query: '7123' })).results, []);
  const detail = await localTool('get_public_details', { type: 'product', id: results[1].id, language: 'en' });
  assert.doesNotMatch(JSON.stringify([results, detail]), /7123|6543|PRIVATE|internal_note/);
  assert.equal((await localTool('get_public_details', { type: 'product', id: 'public-workshop/draft-cabinet' })).result, null);
});

test('catalogue pagination reaches records after the first public database page', async () => {
  const extra = Array.from({ length: 200 }, (_, index) => ({
    ...product, id: `filler-${index}`, slug: `filler-${index}`, display_order: index + 10,
    name_en: 'Filler Cabinet', name_ar: 'خزانة أخرى', price_visibility: 'public',
  }));
  const last = { ...product, id: 'last-product', name_en: 'Final Shelf', price: 0,
    price_visibility: 'public', slug: 'final-shelf', display_order: 500 };
  rows.provider_products.push(...extra, last);
  try {
    const { results } = await localTool('search_products', { query: 'Final Shelf', language: 'en' });
    assert.equal(results.length, 1);
    assert.equal(results[0].pricing.amount, 0);
    assert.ok(reads.some(read => read.table === 'provider_products' && read.offset === 200));
  } finally {
    rows.provider_products.splice(-(extra.length + 1));
  }
});

test('each tool rechecks publication and fails closed without disclosing upstream errors', async () => {
  product.is_published = false;
  try {
    assert.equal((await localTool('get_public_details', { type: 'product', id: 'public-workshop/public-cabinet' })).result, null);
  } finally {
    product.is_published = true;
  }
  failTable = 'provider_products';
  try {
    const error = await client.callTool({ name: 'search_products', arguments: { language: 'en' } });
    assert.equal(error.isError, true);
    assert.doesNotMatch(JSON.stringify(error), /PRIVATE|403|http:/);
  } finally {
    failTable = null;
  }
  assert.ok(reads.length > 0 && reads.every(read => read.method === 'GET' && read.key === fixtureKey));
});

test('transport rejects writes, unknown tools, invalid inputs, hostile browser origins and oversized bodies', async () => {
  const initialReads = reads.length;
  const extra = await client.callTool({ name: 'search_products', arguments: { limit: 99 } });
  assert.equal(extra.isError, true);
  const privateLookup = await client.callTool({ name: 'get_public_details', arguments: { type: 'provider', id: '../admin' } });
  assert.equal(privateLookup.isError, true);
  const unknown = await rpc({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'update_provider', arguments: {} } });
  assert.match(await unknown.text(), /not found/i);
  assert.equal((await rpc({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, { origin: 'https://untrusted.example' })).status, 403);
  assert.equal((await rpc(' '.repeat(8193))).status, 413);
  assert.equal((await rpc([{ jsonrpc: '2.0', id: 3, method: 'tools/list' }])).status, 400);
  assert.equal((await fetch(endpoint, { method: 'DELETE' })).status, 405);
  assert.equal(reads.length, initialReads);
});

test('quote-only pricing is absent from both MCP formats and the bilingual search index', async () => {
  const record = rows.provider_products[1];
  const originalProviderName = provider.name_en;
  const originalProviderSlug = provider.slug;
  const originalAreaName = rows.platform_areas[0].name_en;
  provider.name_en = 'Cabinet Workshop 42719';
  rows.platform_areas[0].name_en = 'Mazid 42719';
  try {
    for (const price_visibility of ['hidden', 'request_quote']) {
      rows.provider_products[1] = {
        ...record, price: 42719, price_visibility,
        name_ar: 'خزانة خاصة — ٤٢٬٧١٩ درهم', name_en: 'Quote Cabinet — AED 42,719.00',
        description_ar: 'سعر خاص ٤٢٧١٩', description_en: 'Private amount 42719',
        specifications: { price_unit_en: '42719', nested: { amount: 42719 } },
      };
      for (const language of ['ar', 'en']) {
        const query = language === 'ar' ? 'خزانة خاصة' : 'Quote Cabinet';
        const search = await client.callTool({ name: 'search_products', arguments: { query, language } });
        const id = 'public-workshop/quote-cabinet';
        const details = await client.callTool({ name: 'get_public_details', arguments: { type: 'product', id, language } });
        assert.equal(search.structuredContent.results[0].id, id);
        assert.deepEqual(details.structuredContent.result.pricing, { type: 'on_request' });
        for (const response of [search, details]) {
          assert.doesNotMatch(JSON.stringify(response), /42719|42,719|٤٢٬٧١٩|٤٢٧١٩|specifications/);
        }
        for (const amount of ['42719', '42,719.00', '٤٢٬٧١٩']) {
          assert.ok(!(await localTool('search_products', { query: amount, language })).results.some(item => item.id === id));
        }
      }
    }
    for (const slug of ['quote-cabinet-42719', 'quote-cabinet-42-719-00-special']) {
      rows.provider_products[1] = { ...record, name_en: 'Quote Cabinet', price: 42719, slug };
      const lookup = await localTool('get_public_details', { type: 'product', id: 'public-workshop/' + slug });
      assert.equal(lookup.result, null);
      const protectedItem = (await localTool('search_products', { query: 'Quote Cabinet', language: 'en' })).results[0];
      assert.match(protectedItem.id, /^product\/[a-f0-9]{64}$/u);
      assert.equal(protectedItem.url, null);
      assert.equal((await localTool('get_public_details', { type: 'product', id: protectedItem.id })).result.id, protectedItem.id);
    }
    provider.slug = 'public-workshop-42719';
    rows.provider_products[1] = {
      ...record, slug: 'quote-cabinet-42', price: 42719,
      name_en: 'Quote Cabinet model 42', name_ar: 'خزانة خاصة موديل ٤٢',
    };
    for (const [language, query] of [['en', 'Quote Cabinet model 42'], ['ar', 'خزانة خاصة موديل ٤٢']]) {
      const search = await client.callTool({ name: 'search_products', arguments: { query, language } });
      const item = search.structuredContent.results[0];
      assert.match(item.name, /42|٤٢/u);
      assert.match(item.id, /^product\/[a-f0-9]{64}$/u);
      assert.equal(item.url, null);
      assert.equal(item.provider_url, undefined);
      const details = await client.callTool({ name: 'get_public_details', arguments: { type: 'product', id: item.id, language } });
      assert.equal(details.structuredContent.result.id, item.id);
      assert.doesNotMatch(JSON.stringify([search, details]), /42719|42,719|٤٢٬٧١٩|٤٢٧١٩/u);
    }
  } finally {
    rows.provider_products[1] = record;
    provider.name_en = originalProviderName;
    provider.slug = originalProviderSlug;
    rows.platform_areas[0].name_en = originalAreaName;
  }
});

test('app-only products keep numeric model names and URLs, but never expose a draft provider landing page', async () => {
  const owner = rows.provider_public_profiles.find(row => row.id === 'profile-hidden');
  const added = ['kitchen', 'wardrobe', 'door'].map((kind, i) => ({
    ...product, provider_id: owner.id, id: 'arkleen-fixture-' + kind, slug: kind + '-x240',
    name_en: kind + ' X240 — AED 42,719.00', name_ar: 'موديل X240 مقاس ١٢٠ سم — ٤٢٬٧١٩ درهم',
    price: 42719, price_visibility: i === 1 ? 'hidden' : 'request_quote',
  }));
  const buyer = new Client({ name: 'app-channel-fixture-client', version: '1.0.0' });
  const options = process.env.WEYAAK_MCP_TEST_RUNTIME === 'worker' ? {
    requestInit: { headers: { 'cf-connecting-ip': '192.0.2.21' } },
  } : undefined;
  await buyer.connect(new StreamableHTTPClientTransport(endpoint, options));
  const productTool = async (name, args) =>
    (await buyer.callTool({ name, arguments: args })).structuredContent;
  owner.app_publication_status = 'published';
  rows.provider_products.push(...added);
  try {
    const providers = await productTool('search_providers', { query: 'hidden-workshop' });
    assert.equal(providers.results.length, 0);
    for (const locale of ['ar', 'en']) {
      const matches = (await productTool('search_products', { query: 'X240', language: locale })).results;
      assert.equal(matches.length, 3);
      for (const item of matches) {
        assert.match(item.name, /X240/u);
        if (locale === 'ar') assert.match(item.name, /١٢٠/u);
        assert.match(item.url, /^https:\/\/app\.bietalreef\.ae\/(?:en\/)?products\/hidden-workshop\/(?:kitchen|wardrobe|door)-x240$/u);
        assert.equal(item.provider_url, undefined);
        assert.doesNotMatch(JSON.stringify(item), /(?:42,719|42719|٤٢٬٧١٩)/u);
        const detail = await productTool('get_public_details', { type: 'product', id: item.id, language: locale });
        assert.equal(detail.result.id, item.id);
        assert.deepEqual(detail.result.pricing, { type: 'on_request' });
      }
    }
    owner.app_publication_status = 'draft';
    assert.equal((await productTool('search_products', { query: 'X240' })).results.length, 0);
  } finally {
    owner.app_publication_status = 'draft';
    rows.provider_products.splice(-added.length, added.length);
    await buyer.close();
  }
});

test('Cloudflare rate limiter rejects an over-limit client without reaching the directory', {
  skip: process.env.WEYAAK_MCP_TEST_RUNTIME !== 'worker',
}, async () => {
  const readsBefore = reads.length;
  const headers = { 'cf-connecting-ip': '192.0.2.20' };
  const payload = { jsonrpc: '2.0', id: 1, method: 'tools/list' };
  let rejected = false;
  for (let attempt = 0; attempt < 65; attempt += 1) {
    const reply = await rpc(payload, headers);
    await reply.text();
    if (reply.status === 429) {
      assert.equal(reply.headers.get('retry-after'), '60');
      rejected = true;
      break;
    }
    assert.equal(reply.status, 200);
  }
  assert.equal(rejected, true);
  assert.equal(reads.length, readsBefore);
});
