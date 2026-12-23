import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { z } from 'zod';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { getPublicDirectoryDetails, searchPublicDirectory } from '../../lib/weyaakPublicDirectory';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 8192;
const PUBLIC_HOSTS = new Set(['bietalreef.ae', 'www.bietalreef.ae']);
const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

const entityType = z.enum(['provider', 'service', 'product']);
const language = z.enum(['ar', 'en']).default('ar')
  .describe('Display language. Both Arabic and English search terms are accepted.');
const place = z.string().trim().min(1).max(80).optional();
const searchInput = z.object({
  query: z.string().trim().min(1).max(120).optional().describe('Name or keywords in Arabic or English.'),
  emirate: place.describe('Emirate name or slug, for example أبوظبي or abu-dhabi.'),
  city: place.describe('City name or slug, for example العين or al-ain.'),
  area: place.describe('District name or slug within the city.'),
  specialty: place.describe('Specialty or category name or slug.'),
  language,
  limit: z.number().int().min(1).max(20).default(8),
}).strict();

const detailsInput = z.object({
  type: entityType,
  id: z.string().max(241).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?$/)
    .describe('Exact id returned by the corresponding search tool.'),
  language,
}).strict();

const annotations = Object.freeze({
  readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false,
});

const tools = [
  ['search_providers', 'Search verified, published Biet Alreef companies and providers by name, area or specialty.', 'provider'],
  ['search_services', 'Search public services approved for the Biet Alreef platform, by name, area or specialty.', 'service'],
  ['search_products', 'Search published Biet Alreef products by name, provider coverage or specialty. Stock and public pricing are reported when available.', 'product'],
];

function toolResponse(result) {
  return { structuredContent: result, content: [{ type: 'text', text: JSON.stringify(result) }] };
}

function readPublicData(callback) {
  return async (input) => {
    try {
      return toolResponse(await callback(input));
    } catch {
      // Keep operational logs free of database errors, query text and credential metadata.
      console.warn('[weyaak-public-mcp] Public directory read failed');
      return {
        isError: true,
        content: [{
          type: 'text',
          text: input.language === 'en'
            ? 'The public Biet Alreef directory is temporarily unavailable.'
            : 'دليل بيت الريف العام غير متاح مؤقتًا.',
        }],
      };
    }
  };
}

function createServer(env) {
  const server = new McpServer({ name: 'weyaak-public-directory', version: '1.0.0' });
  for (const [name, description, type] of tools) {
    server.registerTool(name, { description, inputSchema: searchInput, annotations },
      readPublicData(input => searchPublicDirectory(type, input, env)));
  }
  server.registerTool('get_public_details', {
    description: 'Get current public details for a provider, service or product using an id returned by a Weyaak search tool.',
    inputSchema: detailsInput,
    annotations,
  }, readPublicData(input => getPublicDirectoryDetails(input, env)));
  return server;
}

function runtimeBindings() {
  try { return getCloudflareContext().env; }
  catch { return process.env; } // Local Next development.
}

function endpointEnabled(env = runtimeBindings()) {
  return env.WEYAAK_PUBLIC_MCP_ENABLED === 'true';
}

function httpResponse(status, extraHeaders = {}) {
  return new Response(null, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', ...extraHeaders },
  });
}

function rpcError(status, code, message) {
  return Response.json({ jsonrpc: '2.0', id: null, error: { code, message } }, {
    status, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
}

async function readSingleMessage(request) {
  const reader = request.body?.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  try {
    if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
      return rpcError(413, -32000, 'Request body too large');
    }
    if (reader) {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > MAX_BODY_BYTES) {
          await reader.cancel();
          return rpcError(413, -32000, 'Request body too large');
        }
        text += decoder.decode(value, { stream: true });
      }
    }
    const message = JSON.parse(text + decoder.decode());
    return Array.isArray(message) ? rpcError(400, -32600, 'One JSON-RPC message is required') : { message };
  } catch {
    return rpcError(400, -32700, 'Invalid JSON');
  } finally {
    reader?.releaseLock();
  }
}

async function checkRequestRate(request, host) {
  const clientIp = request.headers.get('cf-connecting-ip');
  if (!clientIp && LOOPBACK_HOSTS.has(host)) return null;
  if (!clientIp) return httpResponse(503);

  try {
    const { env } = getCloudflareContext();
    const { success } = await env.WEYAAK_MCP_RATE_LIMITER.limit({ key: clientIp });
    return success ? null : httpResponse(429, { 'Retry-After': '60' });
  } catch {
    // Edge requests must fail closed if the limiter is misconfigured.
    return httpResponse(503, { 'Retry-After': '60' });
  }
}

export async function POST(request) {
  const env = runtimeBindings();
  if (!endpointEnabled(env)) return httpResponse(404);
  const url = new URL(request.url);
  const origin = request.headers.get('origin');
  if ((!PUBLIC_HOSTS.has(url.hostname) && !LOOPBACK_HOSTS.has(url.hostname)) ||
      (origin && origin !== url.origin && origin !== 'https://chatgpt.com')) {
    return httpResponse(403);
  }

  const rateResponse = await checkRequestRate(request, url.hostname);
  if (rateResponse) return rateResponse;

  const body = await readSingleMessage(request);
  if (body instanceof Response) return body;

  const server = createServer(env);
  const transport = new WebStandardStreamableHTTPServerTransport({ enableJsonResponse: true });
  await server.connect(transport);
  try {
    const response = await transport.handleRequest(request, { parsedBody: body.message });
    const headers = new Headers(response.headers);
    headers.set('Cache-Control', 'no-store');
    headers.set('X-Robots-Tag', 'noindex');
    return new Response(response.body, { status: response.status, headers });
  } finally {
    await server.close();
  }
}

export function GET() {
  return endpointEnabled() ? httpResponse(405, { Allow: 'POST' }) : httpResponse(404);
}
