# Weyaak public directory Remote MCP

The existing Next.js application serves Streamable HTTP at `/mcp` through its current OpenNext Cloudflare Worker. Set `WEYAAK_PUBLIC_MCP_ENABLED=true` on the intended runtime only after release approval. The route returns 404 while the flag is unset. The existing preview-host restriction on POST still applies to `*.workers.dev`; use localhost for development and the existing `bietalreef.ae` HTTPS hostname for acceptance. The existing Worker uses a native Cloudflare rate-limit binding for this route. No separate Worker, database, or job is provisioned.

## Publication rules

| Tool | Source and eligibility |
| --- | --- |
| `search_providers` | The existing published provider cards, which require a verified profile, published landing page and active provider account. |
| `search_services` | Current `platform_content_cards` approved for the public platform channel, using the same publication and URL logic as the site. A market-only `provider_services.is_published` record does not authorize a service in this tool. |
| `search_products` | The existing app-published products of verified, active merchants with an approved app channel. The company landing-page approval is independent; this tool never supplies an unapproved provider link. Product URLs are on the public marketplace. Prices are shown for public, fixed and starting-from modes. Quote-only items omit amounts, units and free-form descriptions. The hidden amount and explicit price clauses are removed from bilingual labels and search terms. Legitimate numbers and canonical routes remain; if a route itself contains the hidden amount, its link is omitted and details remain accessible using the returned opaque ID. Stock states are reported as stored, with unrecognized values reported as unknown. |
| `get_public_details` | The same publication rules and projection as search. Uses the type and ID returned by search. Unpublished and unknown results both return `result: null`. |

The search filters accept Arabic or English names or known slugs for emirates, cities and districts. Geography uses the existing active coverage records and matching rules. A product's provider coverage is informational and does not confirm delivery. The response projects public text, public source URLs and selected published fields. It omits account identifiers, phones, arbitrary product specifications and internal links.

The server reads the site's existing Supabase URL and publishable/anonymous key from Cloudflare runtime bindings. The account read uses only the columns granted to anon (id, profile association and status). The MCP read path rejects privileged keys before issuing a request. It issues only GET requests and checks for withdrawal on subsequent calls without using the website's cross-request cache. Search limits are 1–20 results. Source reads page through 200 records at a time, with a maximum of 4,000 rows per collection per tool call. An upstream read failure returns a generic tool error. Cloudflare applies approximately 60 requests per minute per connecting IP at each location. Public requests fail closed if Cloudflare client metadata or the binding is unavailable. Confirm HTTPS latency and published catalog sizes before enabling anonymous access.

## Local checks

Run `corepack pnpm install --frozen-lockfile`, then `node --test scripts/weyaak-public-mcp.test.mjs`. The suite runs a local Next server and uses the official MCP client against the actual route with an isolated HTTP fixture for Supabase. It does not send traffic to the production database. After building OpenNext locally, repeat with `WEYAAK_MCP_TEST_RUNTIME=worker node --test scripts/weyaak-public-mcp.test.mjs` to run the same checks against the generated Worker through Wrangler.

Examples for the publication review:

- Search providers by Arabic name and display the results in English.
- Search providers using an emirate, city, district and specialty.
- Search current platform-published services and follow the cited URL.
- Search products by specialty and compare a starting-from price against the public product page.
- Fetch product or service details using an ID from a preceding search.
- Attempt to look up a withdrawn or unapproved listing. It should return no result.
- Look up a quote-only product. The amount and unit should be absent.
- Attempt an unregistered write tool or a traversal ID. Both should be rejected before a source read.

## After release approval

Verify the endpoint via the intended public HTTPS hostname, using the production public dataset and the four tools. Check that links resolve to public pages, geography agrees with the listing, and no unpublished or private records appear. Review the actual data returned before proceeding.

Use the original Weyaak package as the base for an independent Skills + Remote MCP submission. Include its original skills and public identity, declare the verified HTTPS URL in the initial package's `mcp.json`, and choose the authentication mode that the deployed endpoint actually uses. The route in this change provides public read-only access and does not request user authentication. Do not include database keys in the package. Complete the OpenAI domain challenge, tool scan, required review cases and video walkthrough. Keep the existing Skills-only draft.
