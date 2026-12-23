# Weyaak public MCP — isolated review only

This adds a small public read-only MCP endpoint to the existing Biet Al Reef website, not the administrative MCP. The existing published ChatGPT plugin remains unchanged (2.3.0). No Cloudflare deployments, production configuration changes or OpenAI release updates.

Planned endpoint: `https://bietalreef.ae/api/weyaak/mcp`. This URL is **not active in production**. The public routes checked returned 404 before implementation. The endpoint requires explicit server-side `WEYAAK_PUBLIC_MCP_ENABLED=true`; without it, responds 404. Existing website conversation uses the same public directory search function (no model or account required). No calls to admin or private services.

Tools: `search_published_providers` with enumerated service/location and bounded offset, and `get_public_platform_links`. Both read-only, no account lookup, stored customer data, contact submission, booking, payment or administration. Results allowlist name + canonical public source URL; no source contact details or raw RPC results.

Local synthetic evidence: five unit tests and two HTTP test scenarios passed using a loopback Next development server and the synthetic directory fixture. Wire operations exercised: initialize, initialized notification, tools/list, tools/call, invalid origin/method/content type and forbidden admin tool. This is not a complete MCP conformance or ChatGPT host test; no actual OpenAI API request or Cloudflare Test account usage occurred.

## Planned existing-plugin configuration

Once the endpoint is approved, deployed and independently verified, include the following root `mcp.json` in a complete new package version of the existing plugin (candidate semantic version 2.3.1; preserve identity, audience, skills and artwork). Do not upload or publish it until the endpoint is reachable. Developer Portal: Upload new version / Create draft from ZIP, configure MCP, connect, verify domain if requested, scan and submit for review. No secret in manifest.

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
  "mcpServers": {
    "weyaak-public": {
      "type": "streamable-http",
      "url": "https://bietalreef.ae/api/weyaak/mcp",
      "extensions": { "com.openai": { "auth": { "type": "none" } } }
    }
  }
}
```

No-auth is appropriate only for these intentionally public read-only tools, not the protected Admin MCP. No OpenAI API key belongs in the configuration. Before activation: test genuine source filtering with isolated approved data; add shared abuse/rate controls and request timeout budget; test runtime compatibility and official MCP Inspector with current supported protocol; prove public endpoint responds from OpenAI and verify domain; test security and actual plugin/tool discovery. Do not change production until the owner authorizes deployment.

## 23 December — isolated live connection test

A separate temporary Worker `weyaak-public-mcp-test` was created at:
- MCP: https://weyaak-public-mcp-test.bietalreef.workers.dev/mcp
- Health: https://weyaak-public-mcp-test.bietalreef.workers.dev/health

It has no OpenAI API key, no database credentials or admin tools, and no custom domain/production deployment. Its service binding `PUBLIC_SITE` invokes only a fixed public geographic directory GET on the existing website Worker. The preview source adapter filters published, publicly visible providers, approved geographic coverage, and published service category before pagination; response exposes names and canonical profile links only. This HTML/Next-data source is a preview fallback; the production repository route retains its existing public directory RPC. Other search sectors/locations must still be accepted against the current public page schema. Do not submit the temporary workers.dev origin as the permanent plugin URL.

Remote health returned HTTP 200, initialization negotiated 2025-11-25, tools/list exposed two read-only tools, official links returned successfully, forbidden admin tool rejected. Initial direct network search returned DIRECTORY_UNAVAILABLE; the public-page service binding and manual redirect handling resolved the English Al Ain cleaning test, returning the two published profile links. No model or billing API invocation was attempted. Seven local unit tests passed including hidden providers and mismatched coverage. Actual ChatGPT connection still requires installing the preview connection through the user's custom MCP screen; the listed original plugin 2.3.0 remains unchanged.

Arabic live Al Ain cleaning also returned the two published providers; invalid location and admin readiness calls rejected, initialized notification returned 202.
