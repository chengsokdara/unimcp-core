# Changelog

## 1.0.1 — 2025-10-12

- Fix AJV meta-schema registration so both ESM and CJS builds work without shims.
- Add `ajv-formats` so default formats like `uri` and `email` validate correctly.
- Adjust build tooling to preserve JSON import attributes when targeting Node 18+.
- Add regression tests that load the compiled ESM and CJS bundles.
