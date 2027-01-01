import { test } from "node:test"
import assert from "node:assert/strict"
import { reviewerDenied, persistenceUnavailable, uploadEnvelopeError, boundedMultipart, validateImage, hasUncertainFields, MAX_FILE_BYTES } from "../lib/receipt-review.ts"
const env = { RECEIPT_PRIVATE_REVIEWER:"1", RECEIPT_REVIEWER_PASSWORD:"synthetic_test_only_12345678901234567890" }
const request = (authorization?:string)=>new Request("http://localhost", {headers:authorization?{authorization}:{}})
test("default and weak config fail closed",()=>{assert.equal(reviewerDenied(request(),{})?.status,503); assert.equal(reviewerDenied(request(),{...env,RECEIPT_REVIEWER_PASSWORD:"weak"})?.status,503)})
test("bad credentials rejected and correct credentials allowed only in opt-in mode",()=>{assert.equal(reviewerDenied(request(),env)?.status,401);assert.equal(reviewerDenied(request("Basic bad"),env)?.status,401);assert.equal(reviewerDenied(request("Basic "+Buffer.from("reviewer:"+env.RECEIPT_REVIEWER_PASSWORD).toString("base64")),env),null)})
test("legacy persistence always disabled",()=>assert.equal(persistenceUnavailable().status,503))
test("multipart envelope rejects unknown, large and unsupported types",()=>{assert.equal(uploadEnvelopeError(new Headers())?.status,411);assert.equal(uploadEnvelopeError(new Headers({"content-length":String(MAX_FILE_BYTES+100000)}))?.status,413);assert.equal(uploadEnvelopeError(new Headers({"content-length":"12"}))?.status,415);assert.equal(uploadEnvelopeError(new Headers({"content-length":"12","content-type":"multipart/form-data; boundary=x"})),null)})
test("missing, empty, spoofed and oversized files rejected",async()=>{assert.equal((await validateImage(null))?.status,400);assert.equal((await validateImage(new File([],"a.png",{type:"image/png"})))?.status,400);assert.equal((await validateImage(new File(["not PNG"],"a.png",{type:"image/png"})))?.status,415);assert.equal((await validateImage(new File([new Uint8Array(MAX_FILE_BYTES+1)],"a.png",{type:"image/png"})))?.status,413)})
test("supported PNG signature accepted",async()=>assert.equal(await validateImage(new File([Uint8Array.from([137,80,78,71,13,10,26,10])],"a.png",{type:"image/png"})),null))
test("missing value abstains; zero total allowed",()=>{const invoice={invoiceNumber:"SYN-01",supplier:"Synthetic",invoiceDate:"2026-01-01",amount:0,currency:"USD",invoiceType:"Others"};assert.equal(hasUncertainFields(invoice),false);assert.equal(hasUncertainFields({...invoice,amount:null}),true);assert.equal(hasUncertainFields({...invoice,supplier:" "}),true)})

test("actual body size is bounded despite misleading content length", async()=>{const r=new Request("http://localhost",{method:"POST",body:new Uint8Array(MAX_FILE_BYTES+100000),headers:{"content-length":"12","content-type":"multipart/form-data; boundary=x"}});const result=await boundedMultipart(r);assert.ok(result instanceof Response);assert.equal(result.status,413)})
test("private reviewer disables analytics, third-party error forwarding and remote fonts",async()=>{
  const {readFileSync}=await import("node:fs")
  const layout=readFileSync("app/layout.tsx","utf8")
  const reporter=readFileSync("components/error-reporter.tsx","utf8")
  const config=readFileSync("next.config.mjs","utf8")
  assert.doesNotMatch(layout,/@vercel\/analytics|next\/font\/google|<ErrorReporter/)
  assert.doesNotMatch(reporter,/postMessage\s*\(|window\.addEventListener/)
  assert.match(config,/ignoreBuildErrors:false/)
  assert.match(config,/frame-ancestors 'none'/)
  assert.match(config,/connect-src 'self'/)
})
