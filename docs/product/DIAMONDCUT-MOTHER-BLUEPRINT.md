# DiamondCut — Mother Product Blueprint

**Status:** PRODUCT BLUEPRINT — IMPLEMENTATION NOT YET VERIFIED  
**Product family:** DR-DK / Diamond King Factory  
**Product type:** Mobile-first video editor for everyday creators  
**Working name:** DiamondCut (trademark, domain and app-store availability checks remain TODO)  
**Owner:** Abu Taher · TRTT VOYAGE  
**Product architecture and delivery support:** Diamond King, under Owner authority

## 1. Product promise

DiamondCut aims to help an everyday phone user make a simple, shareable video without needing professional editing knowledge.

It is inspired by the accessibility of mainstream mobile editors, but it must be an original TRTT product. It must not copy CapCut branding, proprietary assets, templates, interface artwork, source code, or protected product expression.

**MVP promise:** import one video, trim it, add text, add user-supplied music, and export a video file.

## 2. First release boundary — five essential actions

The first MVP is deliberately limited to:

1. **Import video:** choose a supported video from the device and show a preview.
2. **Trim video:** select a start and end point, preview the selected segment, and preserve the original source.
3. **Add text:** place a simple text overlay with basic position, size and duration controls.
4. **Add music:** import audio the user has rights to use; adjust its start and volume. Do not bundle copyrighted commercial tracks without documented licences.
5. **Export:** render a shareable MP4 to the device, show progress, handle cancellation/failure, and never overwrite the source.

No multi-track timeline, transitions, filters, AI generation, cloud sync, accounts, social feed, billing, or subscription system is required for the first MVP.

## 3. Platform and technical direction

- **Primary app framework:** Flutter, targeting Android and iOS from one shared application codebase.
- **Media processing:** use maintained, platform-compatible media components. Evaluate Android Media3 and Apple AVFoundation integration, Flutter packages, maintenance status, supported codecs, performance, licensing and store-policy implications before choosing dependencies.
- Do not select an abandoned or unmaintained media package merely because it shortens the prototype.
- Keep the editing UI and project model in Flutter; isolate platform-specific import, preview, trim, audio-mix and export operations behind a documented media service boundary.
- Prefer local on-device processing for the first release. No upload is needed for the five MVP actions.
- Record minimum OS versions, supported input formats, output profile, storage behavior and known device limitations before release.

## 4. UX principles

- Phone-first, one-hand-friendly controls and readable touch targets.
- A clear sequence: Select → Edit → Preview → Export.
- Always preserve the original video.
- Show export progress and meaningful error messages; do not silently fail.
- Warn before large exports when storage may be insufficient.
- Provide accessible labels, adequate contrast, screen-reader semantics and reduced-motion behavior.
- Initial interface language direction: Bengali and English; Italian may follow after reviewed translations.

## 5. Privacy, security and rights

- Local-first processing; no account, server upload, analytics or remote AI provider in MVP.
- Request only the media permissions required by the selected platform APIs.
- Use platform media pickers where practical instead of broad device-library access.
- Do not collect, transmit or persist user media beyond the user-requested export workflow.
- Explain temporary files and clean them up safely after success, cancellation or failure.
- Validate file type, size, duration and decode errors; handle malformed media defensively.
- Do not include third-party music, fonts, templates, stickers or stock footage until their licence and redistribution rights are documented.
- Maintain a dependency inventory, licence review and security review before release.

## 6. MVP acceptance criteria

A release candidate is not accepted until all applicable checks below have been run and their evidence recorded:

- [ ] Import a supported local video on a physical Android device.
- [ ] Import a supported local video on a physical iPhone.
- [ ] Preview the selected video without modifying the source.
- [ ] Trim a segment and verify its start/end boundaries.
- [ ] Add a text overlay and verify its timing and placement in the exported file.
- [ ] Import user-supplied audio with documented rights and mix it into the export.
- [ ] Export a playable MP4 on both platforms.
- [ ] Verify audio/video synchronization and output orientation.
- [ ] Verify progress, cancellation, insufficient-storage and unsupported-file handling.
- [ ] Verify source files remain unchanged and temporary files are cleaned up.
- [ ] Run automated tests, static analysis, dependency/licence review and platform build checks.
- [ ] Complete privacy, accessibility and app-store policy review.
- [ ] Record tested device/OS matrix and known limitations.

A successful Flutter build alone is not proof that editing and export work on physical devices.

## 7. Staged delivery plan

### Mother — product definition
This document defines the product boundary, architecture direction, safety constraints and release gates.

### Child 1 — Flutter application shell
Create a minimal Flutter project, navigation, editor screen layout, media-service interface and build/test workflow. Do not claim real editing until platform implementation and device tests pass.

### Child 2 — video import and preview
Implement platform media picking and reliable playback, with tests and device evidence.

### Child 3 — trim and text overlays
Implement a single-clip trim workflow and basic timed text overlays. Preserve the source file.

### Child 4 — music and export
Implement user-imported audio mixing and MP4 export, including cancellation, progress and error recovery.

### Child 5 — release hardening
Complete device matrix, privacy/accessibility/licence review, release notes and app-store readiness evidence.

Each child must be a focused, meaningful PR with a distinct acceptance target. Stack dependencies explicitly and retarget/re-test children after their parent lands.

## 8. SaaS-style product evolution

DiamondCut should improve continuously through versioned, reviewable releases. Each update must have a user-visible purpose, compatibility notes, tests and a rollback/recovery plan where applicable.

Potential later capabilities, only after the MVP is stable:
- multi-clip timeline and additional tracks;
- transitions, filters and reusable original templates;
- captions and Bengali/English/Italian subtitle workflows;
- optional AI-assisted scripts or captions, with explicit privacy and cost controls;
- optional cloud backup or cross-device projects, only after a separate security and data-retention design;
- optional paid features only after an explicit Owner-approved business and cost model.

Do not describe planned capabilities as live. Do not promise automatic updates or a hosted SaaS backend until an actual delivery mechanism exists.

## 9. Spider Web / factory integration

- Register DiamondCut as a distinct product track in the DR-DK product roadmap.
- Keep its code, dependencies, media rights and release evidence independently traceable.
- Spider Web contributions must be repository-authorized, task-specific and evidence-backed.
- Each promotion may create meaningful follow-up work, but never empty PRs, duplicate PRs, artificial commits, or PRs created solely to inflate counts.
- Preserve repository history and obey each repository's own instructions, branch protections, required reviews and CI gates.
- This blueprint does not grant deployment, publication, billing, permission-change or merge authority.

## 10. Current truth boundary

At the time this blueprint is authored:
- Product idea and MVP scope: **DEFINED**.
- Flutter project implementation: **TODO**.
- Native media import/trim/text/audio/export: **NOT IMPLEMENTED / NOT TESTED**.
- Physical Android/iPhone validation: **NOT TESTED**.
- Trademark, domain and app-store name availability: **NOT VERIFIED**.
- Production release, cloud service, billing and AI integration: **NOT IMPLEMENTED / NOT CLAIMED**.

## 11. Decision log

- 2026-12-23 — Owner selected the working name **DiamondCut** and approved the small five-action MVP direction: import video, trim, add text, add music and export.
- 2026-12-23 — Flutter selected as the cross-platform application direction, subject to technical validation of platform media processing.
- 2026-12-23 — Product added to the Diamond King Factory / Spider Web roadmap as a separate creator-app track.
