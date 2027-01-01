import test from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
const password='fixture_reviewer_password_12345678901234567890'
const auth='Basic '+Buffer.from('reviewer:'+password).toString('base64')
const port=34331,base='http://127.0.0.1:'+port
const env={...process.env,NEXT_TELEMETRY_DISABLED:'1',RECEIPT_PRIVATE_REVIEWER:'1',RECEIPT_REVIEWER_PASSWORD:password,RECEIPT_ENABLE_LIVE_RECOGNITION:'0',OPENAI_API_KEY:''}
test('built server enforces auth, blocks storage and provider, no data or charges',async()=>{
 const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p',String(port)],{env,stdio:'ignore'})
 try{
  for(let i=0;i<60;i++){try{await fetch(base);break}catch{await new Promise(r=>setTimeout(r,250))}}
  let response=await fetch(base);assert.equal(response.status,401)
  response=await fetch(base,{headers:{authorization:auth}});assert.equal(response.status,200)
  assert.match(response.headers.get('content-security-policy')??'',/frame-ancestors 'none'/)
  for(const [method,path] of [['GET','/api/invoices'],['POST','/api/invoices'],['PATCH','/api/invoices/fictional'],['DELETE','/api/invoices/fictional'],['POST','/api/invoices/fictional/upload'],['POST','/api/recognize-invoice']]){
   const noAuth=await fetch(base+path,{method});assert.equal(noAuth.status,401)
   const withAuth=await fetch(base+path,{method,headers:{authorization:auth}});assert.equal(withAuth.status,503)
  }
 }finally{server.kill('SIGTERM')}
})
