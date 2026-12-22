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

## Continuation 01 — 22 December 2026 (supersedes earlier status)

Parent: `f6b7008a5cdc1fc8fa299221e9b02b649a6fb42b`, including `04094ad`, `8e72761`, `2a4d0ec`, `f6b7008`. This remains a **partial review candidate, not release-ready**. No production deployment, merge, workflow run, paid resource, or production key access.

- Clean locked installation succeeded with Node 24.24.0 / pnpm 10.28.0. The original converter's AWS 4.1.10 helper rejects Next 15 after a hard-coded two-year cutoff. AWS 4.3.1 uses the newer major-release support rule; OpenNext Cloudflare 1.21.2 depends on it and requires Next >=15.5.31 within v15 and Wrangler ^4.160.1. Pin Next 15.5.31, OpenNext 1.21.2 and Wrangler 4.160.1 together, allow only esbuild/workerd install scripts. Keep React 18.2 and Pages Router. No guard bypass.
- After fixing three obsolete assertions for the removed WhatsApp quote form, all prebuild checks passed. Local services 11/11 and local growth 10/10 with original scripts.
- No-model guide calls the existing public search RPC, sends source filters and offset before limit, distinguishes unavailable from no match, returns cards with no fabricated ratings, preserves failed offset. Five synthetic guide unit tests passed. Actual database result order at ties, service vocabulary/slug mapping and authenticated fixtures still need verification. No real provider contact occurred.
- Local-only quota adapter: 2/2 tests passed, covering concurrent final slot, idempotency, rollback, separate subjects and Dubai midnight. It is not a distributed store, not wired into production or an anonymous signed session. No quota charged by directory answers.
- Homepage preserves prior visual direction, replaces adjacent repeated image selections, restores local in-memory category search and location, passes public slug context. Unverified Workspace discount and percentage removed; the offer and local hint avoid each other. Local-only image preview strips metadata via canvas; no upload or analysis. Voice remains disabled by existing Permissions-Policy. Device, focus, media, accessibility, and transition acceptance incomplete.
- Handoff (13–15,22) remains blocked: the existing public website inquiry feeds platform support, not a specifically assigned subscriber employee. Required dependency: app-owned authenticated employee assignment and published eligibility lookup, opaque one-use short-lived transfer/consent reference, atomic redemption tied to customer/company/employee/approved payload, and reliable receipt/acknowledgement from that destination. No evidence of that integration or isolated two-customer/two-company fixtures. Do not expose unavailable options or substitute the platform agent.
- Actual clean build without isolated credentials reached compilation and failed during prerender: missing Supabase public configuration at /en/providers/specialty/cleaning-services. An isolated loopback fixture with synthetic rows was created; the first retry compiled and generated all 4533 static pages but emitted missing constitutional-card fixture (desired 7/7/4, actual 0/0/0) and >128k page-data warnings. This first build preceded some last UI refinements; it cannot certify the final tree. A richer approved fixture and exact-tree build are required.

### Reproduction (local only, never deploy)

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm prebuild
corepack pnpm test:local-services
corepack pnpm test:local-growth
node --test scripts/weyaak-local-guide.test.mjs scripts/weyaak-quota-local.test.mjs
node scripts/weyaak-review-fixture.mjs & # loopback only; synthetic
export SUPABASE_URL=http://127.0.0.1:3082 NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:3082
export SUPABASE_ANON_KEY=synthetic-local-only NEXT_PUBLIC_SUPABASE_ANON_KEY=synthetic-local-only
export SUPABASE_PUBLISHABLE_KEY=synthetic-local-only NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=synthetic-local-only
export WEYAAK_PUBLIC_MODEL_ENABLED=false NEXT_TELEMETRY_DISABLED=1
corepack pnpm build:cloudflare
corepack pnpm preview:cloudflare --port 3081 --ip 127.0.0.1
# separate terminal, same local environment:
node --test scripts/weyaak-public-order-01-http.test.mjs
```

The fixture is not a real database or a deployable preview. The 24-item matrix above remains the starting point; items 04/23 advance to successful compilation/generation with synthetic fixture only; 08 local home hint implemented but not fully accepted; 11 local RPC path implemented but actual filtering/ordering still unverified; 19 adapter tests only; 21 local image preview only. Items 12 (approved extra languages absent), 13–15, 18 (authenticated RPC/app separation), 19 (shared atomic storage/signing/abuse limits), 21 (voice, screenshots, video, LCP/CLS) and 22–24 remain blockers. Do not merge or publish.

### Concurrent update and preview outcome

While handing off changes, the branch advanced to `e8cc6c6e726da6ddbd4a481d4b656c22fcfd3e43` (new AED plans, technology strip, responsive Weyaak controls). Rebased on this existing commit, retaining the new pricing, technology, icons, and responsive chat controls. Earlier isolated OpenNext build **completed** with 4533 pages and generated `.open-next/worker.js`; it does not certify the rebased tree. Wrangler local preview failed before opening the port: `uv_interface_addresses returned Unknown system error 1`. Consequently Worker HTTP tests could not run (connection refused). No production preview or deployment was attempted.
