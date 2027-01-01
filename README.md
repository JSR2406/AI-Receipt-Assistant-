# AI Receipt Assistant · private reviewer

A Next.js / TypeScript receipt-extraction prototype. The current draft is a fail-closed private reviewer, not a production invoice application. Shared Teable storage, attachment access and persistence are disabled. Actual extraction is not enabled by default: the server rejects unauthorized or unconfigured requests, and the optional external OCR provider path requires separate explicit authorization. Never enter real invoice data in this demo.

## Local checks (Node 24)
```sh
npm ci
npm test
npm run typecheck
npm run build
npm audit
```
See [Reviewer safety and release blockers](docs/REVIEWER-SAFETY.md) for authorization, input size/type limits, provider consent/opt-in, uncertainty abstention and production gates. No live provider, real invoice, or deployment is verified. No analytics, remote font fetch or parent-window error forwarding is enabled in the private reviewer.

The original source supports invoice image recognition and an experimental review interface. It does not presently support real shared storage, financial analysis, tax determinations or multi-tenant isolation. No provider key or existing invoice is needed for synthetic tests. The owner must revoke any active historical Teable credential and assess repository history exposure.

Author: Janmejay Singh Rathore · [GitHub](https://github.com/JSR2406)
