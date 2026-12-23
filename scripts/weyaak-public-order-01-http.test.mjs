// Run only against an isolated local Next/OpenNext preview without production credentials.
import assert from 'node:assert/strict';
import { test } from 'node:test';
const base = new URL(process.env.WEYAAK_TEST_ORIGIN || 'http://127.0.0.1:3081');
assert(['127.0.0.1','localhost'].includes(base.hostname), 'Only local isolated test origins are allowed');
const fetchLocal = (path, options={}) => fetch(new URL(path, base), { redirect:'manual', ...options });
for (const prefix of ['', '/en']) {
  test(prefix + ' legacy GET removes personal query values', async () => {
    const response = await fetchLocal(prefix+'/request-quote?phone=synthetic-only&email=example%40invalid.test');
    assert([302,307,308].includes(response.status));
    assert.equal(response.headers.get('location'),prefix+'/weyaak');
  });
  test(prefix + ' legacy POST cannot create or redirect', async () => {
    const response = await fetchLocal(prefix+'/request-quote', {method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
    assert.equal(response.status,405);
  });
  test(prefix + ' full Weyaak page responds and has mount point', async () => {
    const response = await fetchLocal(prefix+'/weyaak');
    assert.equal(response.status,200);
    assert.match(await response.text(),/id="weyaak-full-chat"/);
  });
}
for (const headers of [{}, {Authorization:'Bearer synthetic-invalid-token'}]) {
  test('forged chat confirmation is rejected, even with auth header',async()=>{
    for (const type of ['quote_request','inquiry','provider_interest']) {
      const response=await fetchLocal('/api/chat',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify({mode:'submit_intake',confirmed:true,action:{type,payload:{}}})});
      assert.equal(response.status,403);
      assert.equal((await response.json()).error,'PUBLIC_INTAKE_DISABLED');
    }
  });
  test('direct public quote API denied',async()=>{
    const response=await fetchLocal('/api/public-requests',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify({formType:'quote',payload:{}})});
    assert.equal(response.status,403);
    assert.equal((await response.json()).code,'QUOTE_APP_ONLY');
  });
}
test('both languages return local answers, never claim model use', async()=>{
 for(const [locale,message] of [['ar','8 × 15'],['en','8 × 15']]){
  const response=await fetchLocal('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message,locale})});
  assert.equal(response.status,200);const result=await response.json();assert.equal(result.model,null);assert.match(result.reply,/120/);assert.equal(result.intake,null);assert.ok(result.choices.length>=2);
 }
});
