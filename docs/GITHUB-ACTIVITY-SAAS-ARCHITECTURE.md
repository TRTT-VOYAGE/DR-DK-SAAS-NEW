# GitHub Activity & PR Ledger — SaaS tenant architecture

## First tenant

- Tenant ID: **trtt-voyage**
- Display name: TRTT Voyage
- GitHub identity: TRTT-VOYAGE
- Initial visibility: public GitHub data only
- Cache target: 15 minutes per tenant and resource

The first increment is a static, read-only tenant view. It reads the public GitHub profile, the public events feed and account-authored public pull-request search totals. The public events API is a limited recent feed; it is not a complete contribution history. Search totals describe public PRs returned by GitHub search, not all private work.

## Boundary: not yet a production multi-user SaaS

This increment deliberately does not implement sign-in, server-side OAuth, a database, private contribution access, billing, team seats, or production hosting. No GitHub token is embedded in browser code. A 12-month contribution calendar and private contribution counts remain blocked until an authorized server-side GitHub App or OAuth integration is designed and tested.

## Multi-tenant target

Browser → authenticated application API → tenant resolver (verified session membership) → tenant-scoped service → GitHub provider adapter → encrypted credential vault / GitHub App installation; tenant-scoped cache and database; audit events.

Future records must carry a server-assigned tenant_id. Every read/write query, cache key, background job, export and audit event must be scoped to the authenticated tenant. Tenant identity comes from a verified session and membership lookup, not a URL parameter or request body. Cross-tenant negative tests are release blockers.

## Data and security rules

1. Request the minimum GitHub permissions needed; public-only access is the default.
2. Keep OAuth client secrets and installation tokens server-side; encrypt credentials at rest and rotate/revoke them.
3. Never log access tokens, authorization headers, private repository names or private contribution data.
4. Enforce tenant membership on every server route and background job; deny by default.
5. Isolate cache entries by tenant, GitHub account, permission scope and resource.
6. Honor GitHub rate limits and Retry-After; use bounded retries and stale-cache fallback with a visible freshness timestamp.
7. Provide disconnect, credential revocation, data export and tenant deletion workflows before onboarding external customers.
8. Add retention limits, audit history, privacy disclosures and incident response before production.

## Delivery stages

| Stage | Scope | Exit evidence |
|---|---|---|
| 1 — Founding tenant view | Public profile, public events, public PR ledger, 15-minute tenant-scoped cache | Unit tests, API error handling, manual browser check |
| 2 — Server foundation | Auth, verified tenant membership, database schema, provider adapter | Auth tests, tenant isolation and cross-tenant denial tests |
| 3 — Authorized GitHub data | GitHub App/OAuth, encrypted token storage, GraphQL contribution calendar | Permission review, token redaction, integration tests |
| 4 — SaaS operations | Billing adapter, plans, usage limits, audit, monitoring, backups | End-to-end subscription, restore and operational tests |
| 5 — Customer onboarding | Self-service connect/disconnect and tenant lifecycle | External security/privacy review and production journey tests |

## Truth status

- Public tenant dashboard source: implemented in this PR.
- Multi-user authentication and tenant isolation: TODO.
- Server-side GitHub OAuth / private data: TODO; not requested or enabled.
- Twelve-month contribution calendar: TODO; not represented by the recent-events feed.
- Billing, deployment and production readiness: NOT TESTED.
