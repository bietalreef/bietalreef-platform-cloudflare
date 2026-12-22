# Weyaak public web — order 01, incomplete review candidate

**Not approved for merge or deployment.** This is a partial change set, not a release. The current Worker hosting the apex and www is production despite its staging name. No Cloudflare deployment, database mutation, external contact, admin modification or application change was made.

## Implementation and local evidence

Base: master at 6415572bc5cc76d6cffa6036454a053247fcb59c. Node 24.24.0, pnpm 10.28.0, Next 15.5.27, React 18.2, Pages Router, existing OpenNext and Wrangler.

| Acceptance item | Expected | Actual / evidence | State |
|---|---|---|---|
| 05 shared chat | draft and history remain when maximising/minimising | One globally mounted React component with a portal on the full-page routes; route rendering checked; browser continuity still needs testing | Partial |
| 06 quote entry points | one advisory path; no duplicate forms | Existing directory and service quote forms replaced with one CTA; common internal quote destinations changed; legacy bilingual GET redirects discard query; legacy POST 405 | Partial (full inventory not complete) |
| 07 context | server-validated public entity context and explicit request priority | narrow shape filtering, explicit message location precedence; source-backed identifier validation not complete | Partial |
| 08 proactive suggestions | bounded local, no automatic send | not implemented | Pending |
| 09–10 assistant behavior | public advice, no official online submission | prompt/schema updated from task requirements and available knowledge references; no inference evaluation | Partial |
| 11 published providers | only valid published cards, filtering before limit, stable pagination | existing search still uses capped data; source search RPC located, but card/pagination integration not completed | Pending |
| 12 languages | approved list independent of website | Arabic/English selectable, retained in React state; other approved languages not verified | Partial |
| 13–15 handoff | consent, correct recipient, one-time reference, actual acknowledgement | no verified employee handoff or targeted-contact acknowledgement; options intentionally not exposed; human inquiry is not a substitute | Blocked |
| 16 app-only formal requests | app link, no creation on website | existing app links maintained, website write endpoint rejected; deep-link/QR/store availability unverified | Partial |
| 17 admin | only fix demonstrated blocker | no admin edit; no isolated evidence of an admin-side failure | No change |
| 18 server guard | direct POST even fabricated confirmed rejected | local HTTP rejected all chat intake modes and quote API; authenticated direct database RPC still requires app-compatible authorization redesign | Partial / release blocker |
| 19 privacy and quota | 6 successful messages per Dubai day, atomic concurrency/idempotency cross-tabs | no analytics device identifier or persistent local conversation storage added; atomic server quota not implemented | Blocked |
| 20 cost | measured live cost and latency | inference was not exercised; no new paid resources | Pending |
| 21 responsive and media | device/browser evidence; voice/image confirmation and validation | text interface only; responsive visuals and media not accepted | Partial |
| 22 isolated two-client/two-provider acceptance | no unauthorized delivery or replay | HTTP guard and redirect tests only; no live customer or company contact | Blocked |
| 23 build and preview | isolated Cloudflare preview | frozen install passed; OpenNext rejected pinned Next version under support policy; no bypass or preview deployment | Blocked |
| 24 evidence and owner approval | tested changes, release IDs, recordings | source + reproducible local tests; no production changes or recordings | Partial |

## Commands

- `corepack pnpm install --frozen-lockfile`: succeeded (pnpm 10.28.0; dependency lifecycle scripts for esbuild/workerd were not approved).
- `corepack pnpm audit:site`: passed after updating obsolete rule that prohibited internal Weyaak links.
- `corepack pnpm test:local-services`: 11/11.
- `node scripts/directory-single-rfq-mobile.test.cjs`: passed; keeps single selector, removes quote submission.
- `corepack pnpm test:local-growth`: 8/10; the very same sitemap-count and lastmod tests fail on the unchanged baseline (78 vs 44, and lastmod fixture).
- `corepack pnpm build:cloudflare`: rejected pinned Next 15.5.27 as unsupported. Do not use the dangerous bypass in a release.
- Start `corepack pnpm dev --hostname 127.0.0.1 --port 3081` with no production credentials, then run `node --test scripts/weyaak-public-order-01-http.test.mjs`. Tests use synthetic values and disallow non-local origins. All 10 tests passed on local Next dev.

## Do not merge

Before production: resolve supported Next/OpenNext combination without breaking Pages Router/SSR/SEO; establish isolated preview credentials and fixtures; complete authoritative public search, signed anonymous functional session, atomic quota, independent abuse limits, media/privacy tests and app-bound handoff. Preserve the app's verified-customer legitimate quote RPC flow; merely checking an Origin header or client-supplied flag is not sufficient. This patch intentionally does not revoke authenticated permissions on the existing app RPC.
