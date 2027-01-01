# Receipt Assistant P0 safety remediation

This is a private extraction reviewer, not a production invoice store. Default behavior is fail-closed (503); authentication requires reviewer Basic auth, explicit mode, a 32–128 character random server-only password, and HTTPS. Do not place credentials in client env. The existing shared Teable routes return 503 for authorized reviewers; no record queries, writes, deletions, attachment signing or uploads are performed. The legacy schema lacks an owner field, and app-wide token plus table IDs cannot establish ownership. Do not enable or migrate existing records without an explicit owner mapping, isolated store, authorization tests and rotation of the credential previously committed in temp.ts (history remains; rotation must occur at source). No live provider or existing invoice access performed.

For synthetic local testing only: use Node >=22.18 and node --test tests/receipt-review.test.ts. To run a private preview configure RECEIPT_PRIVATE_REVIEWER=1 and RECEIPT_REVIEWER_PASSWORD (random URL-safe value); open root and authenticate as reviewer. Recognition remains off until RECEIPT_ENABLE_LIVE_RECOGNITION=1 and OPENAI_API_KEY are explicitly configured after reviewing billing, provider data handling and consent. Never use a real invoice for this demo. Supported images JPEG/PNG/WebP, max 4 MiB; no PDF advertised. Reject missing length, oversized, invalid signature, multiple parts, and uncertain output. Incomplete outputs return 422 rather than guessing or filling UI defaults. File header checks are not full image decoding or malware detection. Require reverse proxy request size limit, TLS, rate limiting, and network isolation before enabling. 

## Release blockers
- Backend: owner-scoped data model, verified migration, validation/write contracts, retention and transactional attachment handling required.
- LLM: versioned extraction model evaluations per field, OCR ambiguities, prompt injection, confidence/calibration and cost/rate bounds required. A non-null response is not proof of correctness.
- RAG/agent: N/A (one extraction call, no dynamic tools/retrieval).
- Evaluation: local synthetic gate/header/abstention contract only; actual model, UI integration and load not verified.
- System design/security: per-user identity, least privilege, CSRF, bounded request-body handling at ingress, audit and abuse controls, attachment quarantine and validation, replay/idempotency required.
- Deploy: no deploy/merge authorized here. No production readiness claimed.


## Dependency/privacy follow-up
Next/React were upgraded to exact secure versions (Next 16.5.3, React 19.2.8). The subsequent full lock audit also flagged the AI SDK/provider-utils chain, Zod, browserslist/baseline mapping, lodash and source-map-js. Upgraded AI SDK 6.0.356, OpenAI provider 3.0.151, Zod 4.6.7 and compatible dependencies through the lock; final unsuppressed lock audit reported zero known vulnerabilities. The existing optional recognition path remains separately opt-in; no provider was called or evaluated. Removed runtime Vercel analytics and wildcard parent-window error/stack forwarding; replaced remote fonts and added no-store, frame denial, same-origin browser connections and sensor restrictions. Strict TypeScript builds are enforced instead of ignoring errors. No real data, credentials, external provider calls or deployment.
