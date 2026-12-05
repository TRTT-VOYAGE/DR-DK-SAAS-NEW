# ERP & CRM — Product Notes and Decision Log

**Project:** DR-DK SOVEREIGN AI OS 👑💎 / TRTT Voyage  
**Repository:** `TRTT-VOYAGE/DR-DK-SAAS-NEW`  
**Status:** Product direction recorded; implementation not yet complete  
**Last updated:** 2026-12-05

## 1. Owner direction

- Develop ERP and CRM as two distinct SaaS products.
- Keep their product boundaries, data models, permissions and release evidence separate.
- Design for a possible future integration through documented APIs/contracts; do not make integration a prerequisite for either MVP.
- Prioritize working software, security, usability, tests and evidence over decorative dashboards or unsupported completion claims.
- Work through scoped feature branches and pull requests. Do not push directly to `main`.
- Do not publish, deploy, alter production settings or handle secrets without the required approval.

## 2. Current repository evidence

The repository README describes 30 standalone browser-based tools and identifies `invoice.html` as the Smart Invoice & Quote Studio.

The current `invoice.html` source was inspected on 2026-12-05. Evidence from that source:
- Line items calculate quantity multiplied by unit price.
- The visible VAT/Tax display is fixed at 0%; the current calculation does not calculate a configurable tax amount or add tax to the grand total.
- The current page does not implement selectable Invoice / Quotation / Receipt document modes, despite the broader README description.
- It uses inline JavaScript and constructs added rows with `innerHTML`; this deserves a safe-DOM and input-validation review.
- No hosted account system, multi-user database, cloud backup, billing integration or production runtime was verified in this inspection.

These are scoped source observations, not a full security audit or live production test.

## 3. Product A — Smart Invoice

**Role:** A standalone invoicing and quotation product; it is not the ERP or CRM itself.

### MVP scope
1. Invoice, quotation and receipt document modes with clear document numbering and status.
2. Configurable VAT/tax rate and calculation; tax-inclusive/exclusive handling must be explicit.
3. Discounts, subtotal, tax breakdown and correct grand total.
4. EUR, USD, GBP and BDT formatting, with currency handling clearly labelled.
5. Sender, customer, line items, dates, payment terms and notes.
6. Input validation, sensible empty states and safe DOM rendering (avoid unsafe HTML injection).
7. Responsive, accessible A4 print / Save as PDF output.
8. Browser-local data handling disclosure; no transmission of financial/customer data without an explicit, disclosed feature.

### Acceptance evidence
- Unit tests for decimal arithmetic, quantity, discounts, zero tax, multiple tax rates, rounding and empty/invalid values.
- Tests for all document modes and currency display.
- Browser checks for mobile layout, keyboard access and print output.
- Regression tests proving displayed totals equal calculated totals.
- Privacy/security review before any hosted or multi-user capability is claimed.

## 4. Product B — TRTT CRM

**Role:** A standalone customer relationship management product focused on customer acquisition and relationship workflows.

### MVP scope
1. Contacts and companies with deduplication and searchable records.
2. Leads with source, owner, status and qualification fields.
3. Configurable sales pipeline and stage transitions.
4. Tasks, follow-up dates and reminders.
5. Customer interaction / activity timeline.
6. Search, filters, import and export with validation.
7. Role and permission model before multi-user access.
8. Audit history for material record changes.
9. Data export, retention and deletion workflows designed with privacy obligations in mind.

### Explicit exclusions for first MVP
- Full accounting ledger, stock control, purchasing and manufacturing.
- Unverified email/SMS/WhatsApp integrations.
- AI automation that changes customer records without review and audit evidence.

### Acceptance evidence
- Tests for contact/company CRUD, deduplication, lead stages, task scheduling, search and import validation.
- Permission tests and audit-log tests before enabling multi-user use.
- Data export and deletion tests.
- No claim of live integrations until tested against the real provider.

## 5. Product C — TRTT ERP

**Role:** A separate business operations and resource planning product.

### MVP scope (phased)
1. **Foundation:** organization, users, roles, permissions, audit trail and settings.
2. **Sales & purchasing:** sales orders, purchase orders, customer/supplier records and document lifecycle.
3. **Inventory:** products/SKUs, locations, stock movements, adjustments and low-stock reporting.
4. **Finance foundation:** chart of accounts, journal entries, receivables/payables and reconciliation workflow.
5. **Reporting:** traceable operational and financial summaries with export.

### Controls
- Immutable or append-only audit events for critical financial/stock actions.
- Explicit approval for posting, reversals, stock adjustments and sensitive exports.
- Currency, tax, timezone and localization rules must be explicit.
- Accounting correctness and jurisdiction-specific compliance require qualified review before production use.

### Acceptance evidence
- Double-entry balancing tests and period/date boundary tests.
- Inventory movement and valuation consistency tests.
- Permission, approval and audit-trail tests.
- Reconciliation and report-to-source consistency tests.
- No claim of statutory/accounting compliance without independent professional review.

## 6. Recommended build sequence

1. Harden the existing Smart Invoice source and make its documented capabilities truthful.
2. Build the CRM MVP as a separate application and data model.
3. Build the ERP foundation and phased operational modules.
4. Define and test optional integration contracts only after each product has stable boundaries.

## 7. Shared engineering standards

- Prefer small, reviewable feature branches and PRs.
- Add automated tests with each behavior change.
- Validate and normalize all user input; use safe DOM APIs and parameterized data access.
- Keep authentication, authorization and tenant isolation explicit before any multi-user SaaS claim.
- Minimize collection of personal and financial data; document storage, export and deletion behavior.
- Keep secrets out of source code and chat.
- Record evidence as PASS / FAIL / NOT TESTED / BLOCKED.
- A source page or merged PR is not proof of production deployment or real customer usage.

## 8. Current status snapshot

| Area | Status | Evidence / next action |
|---|---|---|
| Repository ownership/access | PASS | Live GitHub metadata confirms owner `TRTT-VOYAGE`, admin/push permission, default branch `main` |
| Existing invoice source inspected | PASS | `invoice.html` read from `main` |
| Invoice tax calculation | FAIL / incomplete | Current tax is fixed at 0%; implement configurable calculation and tests |
| Invoice / quote / receipt modes | NOT IMPLEMENTED in inspected page | Add explicit document mode and tests |
| CRM product | NOT IMPLEMENTED / not verified | Start separate CRM MVP |
| ERP product | NOT IMPLEMENTED / not verified | Start phased ERP foundation |
| Hosted database/auth/billing | NOT TESTED | Do not claim these capabilities |
| Production deployment | NOT TESTED | No deployment performed |

## 9. Decision log

### 2026-12-05
- Owner directed that ERP and CRM become active development priorities.
- Owner requested that project discussions and decisions be recorded in a GitHub note titled **ERP CRM** and merged.
- Decision recorded: ERP and CRM remain separate products; Smart Invoice is hardened first, CRM follows, ERP follows in phases.
- This document records project-relevant decisions and execution evidence. It does not claim that every casual conversation or unrelated personal detail is stored.

---
**Truth standard:** This is a product charter and decision log, not proof that ERP, CRM or a hosted SaaS is already complete.

## 10. Repository navigation decision log

### 2026-12-05 — Category mega-menu and folder navigation
- Owner requested a category-based menu from this repository so visitors can navigate the tool collection and repository folders.
- Implemented a responsive mega-menu in `index.html`; category groups and tool links are generated from the existing tool cards to avoid a second hard-coded catalogue.
- Added direct folder links only for verified directories: `saas/` (verified by `saas/500-tools-command-center.html`) and `.github/` (verified by `.github/TRTT-SOVEREIGN-CORE.md`). The GitHub repository root link provides access to the complete tracked folder/file tree.
- Added links to `TOOLS-CATALOG.md`, `ERP-CRM.md`, `README.md`, and `FORKING.md`.
- Implementation branch: `feature/category-mega-menu-folder-navigation-2026-12-05`; PR: [#16](https://github.com/TRTT-VOYAGE/DR-DK-SAAS-NEW/pull/16).
- Source read-back: PASS. Browser/runtime interaction: NOT TESTED at authoring time; GitHub Actions validation pending.
- No production deployment or publication performed.


## 2026-12-05 — Supplemental SaaS and repository-folder navigation

- A category mega-menu was merged to `main` by a concurrent repository change at commit `15d785450f98d8311a1aa2b3082c6a4cc39b60d6`; the duplicate conflicting PR #17 was closed as superseded, not merged.
- Follow-up scope: preserve the merged category menu and add a separate expandable navigation panel for all 21 `saas_mvp/` HTML pages, the 500 Tools Command Center/catalogues, and direct links to all seven repository folders (`.github`, `docs`, `navigation`, `saas`, `saas_mvp`, `scripts`, `tests`).
- Implementation: `navigation/saas-folder-navigation.js`, loaded by `index.html`; focused regression test: `tests/test_saas_folder_navigation.py`.
- Feature branch: `feature/saas-mvp-and-folder-navigation-20261205`. PR and checks are pending at time of this entry. Live browser rendering and deployed-site navigation remain NOT TESTED; no deployment performed.


## 2026-12-05 — First separate CRM and ERP MVP implementation

- **CRM source:** `saas_mvp/trtt_crm.html`. Implemented browser-local contacts with email deduplication, lead/opportunity stages, follow-up tasks, search, JSON export/import merge, CSV contact export, and a bounded local audit event list. Rendering uses DOM text nodes/textContent rather than `innerHTML`.
- **ERP source:** `saas_mvp/trtt_erp.html`. Implemented browser-local SKU/product records, opening stock, receipt/issue/adjustment movements, sales and purchase operational registers, a derived stock ledger, JSON export/import merge, and a guard against negative stock.
- **Boundary:** CRM and ERP have separate storage keys, models and workflows. No direct CRM↔ERP integration is claimed.
- **Test source:** `tests/test_erp_crm_mvp.py`; CI: `.github/workflows/erp-crm-mvp-validation.yml`. Repository Python validation was expanded to run all `test_*.py` tests.
- **Verification:** latest feature head `34e8e2d37c564150ee8df18bd662209ab53bb344`; ERP/CRM MVP validation run 47561429904 PASS; repository Python test validation run 47561429869 PASS. Files were read back from the feature branch.
- **Limitations:** browser interaction, accessibility, cross-device behavior and real data migration are NOT TESTED. Both apps use browser-local storage only. Authentication, tenant isolation, hosted database, multi-user access, cloud backup, billing, statutory accounting/tax behavior and external messaging integrations are NOT IMPLEMENTED. Do not use for sensitive customer data, production stock or statutory accounting.
- **PR:** [#23 — Build separate CRM and ERP operational MVP foundations](https://github.com/TRTT-VOYAGE/DR-DK-SAAS-NEW/pull/23), OPEN; no merge or deployment.
- **Next:** add browser-level functional tests; design secure hosted persistence, identity and tenant isolation; then deepen CRM activities and ERP purchasing/stock controls. README and live presentation refresh remain deferred by Owner direction.
