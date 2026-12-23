# Diamond King Pocket — Product Mother Blueprint

**Status:** PROPOSED — implementation is staged through child pull requests.  
**Product owner:** Abu Taher, TRTT VOYAGE.  
**Product/factory execution:** Diamond King AI collaborator, within repository permissions and review controls.  
**Repository:** `TRTT-VOYAGE/DR-DK-SAAS-NEW`  
**Principle:** Useful before famous. Truth before hype. Free-first.

## 1. Product intent

Diamond King Pocket is a simple, mobile-first front door to practical digital assistance for ordinary people. It should reduce friction in everyday tasks rather than ask people to understand an AI platform, agent network, or repository architecture.

The first experience should be understandable on a phone, usable without an account for local/non-sensitive tasks, and honest about which capabilities are available, unavailable, or not yet connected.

The public-facing Diamond King identity is optional. Product usefulness, accessibility, privacy, and truthful capability status take priority over branding or promotional identity work.

## 2. Initial audience and jobs to be done

Start with a broad public audience, with particular attention to people who prefer simple mobile workflows and multilingual support.

Initial jobs:
- Understand, rewrite, or translate everyday text.
- Prepare a simple invoice or quotation using the existing Invoice & Quote Studio where appropriate.
- Organize a travel idea or checklist without presenting unverified prices, schedules, or availability as facts.
- Understand a document or form, with clear limits for legal, medical, financial, and other high-stakes topics.
- Find the right existing TRTT tool without navigating the repository structure.

The first release is not a replacement for professional services, a universal autonomous agent, or a promise that every listed workflow is already connected.

## 3. Experience principles

1. **Mobile first:** responsive layouts, readable type, large touch targets, low cognitive load, and graceful behavior on modest devices.
2. **Language access:** Bengali and English are initial priorities; Italian is an additional planned interface language. Translation quality must be tested before it is represented as production-ready.
3. **Progressive disclosure:** show a small number of useful actions first; keep advanced settings out of the primary path.
4. **No forced account:** do not add sign-in merely for appearance. Add accounts only when a verified feature genuinely requires identity or cross-device persistence.
5. **Accessible by default:** semantic HTML, keyboard support, visible focus, sufficient contrast, labels, and reduced-motion respect.
6. **Honest status:** every capability is labelled as available, limited, planned, disconnected, or not tested as appropriate.
7. **Free-first:** use existing repository assets and no-cost approaches by default. No paid API, subscription, purchase, or usage commitment without separate Owner approval.

## 4. MVP boundary

The first child implementation should create a working, static mobile-web shell that:
- Has a clear home screen and a small set of everyday task entry points.
- Offers a language selector for the interface, initially Bengali and English, with Italian added only when its strings are reviewed.
- Links to existing tools using verified local paths.
- Explains what happens to user-entered data before any network submission.
- Works without authentication and without sending user content to an external service.
- Includes clear unavailable/not-connected states for AI-backed actions that do not yet have a verified provider integration.
- Includes a concise privacy and limitations view.

The MVP must not:
- Claim that an AI model is connected when no successful integration test proves it.
- collect or transmit invoice contents, personal documents, or other sensitive information by default.
- store secrets, API keys, or credentials in browser code or the repository.
- silently create accounts, analytics tracking, payment flows, or external publication.
- claim production hosting, cross-device memory, or multi-user SaaS behavior without end-to-end evidence.

## 5. Capability status vocabulary

Use these labels consistently in UI, documentation, and release notes:

| Status | Meaning |
|---|---|
| AVAILABLE | The feature works in the current build and has a named verification record. |
| LIMITED | The feature works only within a stated boundary. |
| PLANNED | Designed but not implemented. |
| NOT CONNECTED | The UI exists or is proposed, but the required external service/model is not connected. |
| NOT TESTED | No relevant test has been run. |
| BLOCKED | A named dependency, permission, or policy prevents progress. |

A mock, static screen, link, or workflow definition is not proof of a live integration.

## 6. Proposed architecture

Keep the first release deliberately small and separable:

- **Presentation layer:** static, responsive HTML/CSS/JavaScript in this repository.
- **Task catalogue:** explicit metadata describing each task, required inputs, data sensitivity, and current status.
- **Existing tool handoff:** verified links to the repository's existing standalone tools; do not duplicate them without a product reason.
- **AI adapter boundary (future):** a server-side integration boundary with provider selection, request validation, rate limits, privacy disclosures, error handling, and secret management outside client-side assets.
- **Optional persistence (future):** add only after a concrete user need, threat model, retention policy, export/delete path, and Owner approval are documented.
- **Observability (future):** privacy-preserving operational diagnostics only after disclosure and data-minimization review.

No provider, database, authentication system, billing system, or production hosting is selected or claimed by this blueprint.

## 7. Data protection and trust requirements

Before any feature sends user content outside the browser:
- Identify the exact data fields and purpose.
- Explain the destination, retention, and relevant provider processing in plain language.
- Minimize or redact unnecessary personal data.
- Never send secrets, credentials, recovery codes, or private repository content.
- Define error handling and avoid logging raw user content by default.
- Add a documented security and privacy review to the feature's acceptance criteria.

For any future memory feature:
- Make it opt-in and user-visible.
- Store only information needed for a clear user benefit.
- Provide review, export, correction, and deletion pathways.
- Keep personal memory separate from public Spider Web repository records.
- Never treat generated summaries as verified facts without provenance.

## 8. Delivery sequence

Each child PR must have one meaningful, reviewable task, its own evidence, and a narrow diff. Do not open placeholder PRs or split work artificially.

| Stage | Child task | Exit evidence |
|---|---|---|
| 1 | Build the responsive static Pocket shell and navigation | Build/validation checks, keyboard and viewport checks, changed-file read-back |
| 2 | Add reviewed Bengali and English interface strings; add Italian only after review | Locale completeness check and language-switch tests |
| 3 | Connect verified existing tools through a task catalogue | Link-target validation and per-tool capability labels |
| 4 | Add a provider-neutral AI adapter design and local test harness | Contract tests; no secrets or live-provider claim |
| 5 | Integrate a provider only after separate Owner approval | Server-side secret handling, privacy review, rate-limit/error tests, successful end-to-end evidence |
| 6 | Pilot with consenting users and improve from feedback | Documented feedback, issue triage, accessibility and privacy regression checks |

The sequence may change when evidence or user feedback justifies it. Record why a stage is reordered.

## 9. Spider Web relationship

Spider Web is the governed repository coordination and evidence network; it is not the Pocket user interface and does not automatically grant cross-repository write access.

The product may link to or consume approved, public, non-sensitive catalogue metadata from the Spider Web network through a future explicit interface. Until such an interface is implemented and tested:
- No live synchronization is claimed.
- No repository fan-out is assumed.
- Each repository remains independently governed.
- Each promotion should give an admitted repository one meaningful, scoped task, with a feature branch, PR, exact-head checks, review requirements, and post-merge read-back.
- The intended inventory of 104 public repositories remains a target supplied by the Owner; full inventory and onboarding coverage are NOT VERIFIED by this blueprint.

## 10. Repository and delivery governance

- Read this repository's `AGENTS.md`, `docs/OWNER-MEMORY-AND-GITHUB-RULES.md`, TheRules, and relevant feature/security specifications before each implementation.
- Work on scoped feature branches; never push directly to the default branch.
- Inspect existing code and open PRs before creating a new PR; avoid duplicate or placeholder work.
- Preserve existing files, history, and user data. Prefer additive changes.
- Run relevant tests and report exact outcomes as PASS, FAIL, NOT TESTED, NOT VERIFIED, BLOCKED, or TODO.
- Read back every changed file and inspect the complete diff.
- Do not merge, release, deploy, publish, change permissions, or alter production settings unless the applicable repository and platform authorization explicitly permits that exact action.
- The Owner retains product ownership and decisions that require human approval.

## 11. Definition of ready for a public pilot

A pilot can be proposed only when all applicable items are evidenced:
- Core flows work on supported mobile and desktop viewports.
- Keyboard navigation, focus visibility, labels, contrast, and basic screen-reader semantics are checked.
- Language switching does not leave untranslated or broken controls.
- All displayed tools and destinations resolve to verified paths.
- Unavailable AI features are clearly marked NOT CONNECTED.
- No user content is transmitted unexpectedly.
- Privacy notice, data handling, limitations, and feedback path are visible.
- Relevant automated checks pass and manual checks are recorded.
- No unresolved critical security, privacy, or accessibility issue remains.

A pilot is not the same as a production launch. Production readiness requires a separate deployment, security, privacy, support, and operational review.

## 12. Decision log

- **2026-12-23:** Owner approved proceeding with a Mother PR for Diamond King Pocket in `DR-DK-SAAS-NEW`.
- **2026-12-23:** Product delivery is prioritized over optional public-facing Diamond King identity/branding work.
- **2026-12-23:** Initial direction selected: general-public audience, mobile-first web experience, Bengali/English first with Italian planned, free-first.
- **2026-12-23:** First deliverable is a static, privacy-preserving web shell; live AI/provider integration is a later gated stage.

---

**Truth statement:** This document is a product blueprint. It does not claim that Diamond King Pocket is implemented, connected to an AI provider, hosted for public use, or integrated with the Spider Web at runtime.
