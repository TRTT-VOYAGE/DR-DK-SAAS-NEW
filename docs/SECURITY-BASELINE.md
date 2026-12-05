# Browser Tools Security Baseline

## Per-tool requirements
- Identify all user inputs, outputs, network requests, browser storage, cookies and third-party scripts.
- Avoid collecting data that is not required for the tool's function.
- Validate input and safely encode output; do not render untrusted strings as executable HTML.
- Do not store sensitive financial, identity or authentication data in localStorage/sessionStorage unless a reviewed design explicitly requires it and explains the risk.
- Use synthetic data for tests. Never use real customer data in screenshots, fixtures or logs.
- Review external libraries, fonts, embeds and scripts; pin versions and preserve notices.
- Document tool-specific privacy and security limitations in the catalogue or individual tool.

## Verification boundary
The 30-tool collection has not been independently security-audited as a whole. Each tool requires its own test record. Secret scanning, historical scan, branch protections, Dependabot and account controls are NOT VERIFIED unless separately evidenced. Do not claim production readiness or security certification based on this checklist.
