import test from 'node:test';
import assert from 'node:assert/strict';
import {searchPublishedPage} from '../lib/weyaakPublicPageSearch.mjs';
import worker from '../workers/weyaak-public-mcp-test.mjs';
test('published preview strict geographic source, no hidden records',async()=>{
 const provider={slug:'example',name:{en:'Example'},published:true,visibility:{directory:true,requiresSubscription:false},coverage:[{approved:true,emirate:'abu-dhabi',city:'al-ain'}],services:[{published:true,category:'cleaning-services',title:{en:'Cleaning'}}]};
 const page={props:{pageProps:{model:{providers:[provider,{...provider,slug:'hidden',published:false},{...provider,slug:'wrong-location',coverage:[{approved:true,emirate:'dubai',city:'dubai'}]},{...provider,slug:'subscription',visibility:{directory:true,requiresSubscription:true}}]}}}};
 const data=await searchPublishedPage({trade:['cleaning'],place:['al-ain','abu-dhabi'],locale:'en'},async u=>{assert.equal(u,'https://bietalreef.ae/en/uae/abu-dhabi/al-ain/cleaning-services');return new Response('<script id="__NEXT_DATA__" type="application/json">'+JSON.stringify(page)+'</script>')});
 assert.deepEqual(data.cards,[{id:'example',name:'Example'}]);
});
test('test worker wire protocol and no auth or model',async()=>{
 const r=await worker.fetch(new Request('https://test.invalid/health'));assert.deepEqual(await r.json(),{status:'ok',environment:'test',readOnly:true,openaiApi:false});
 const post=(method,params={})=>worker.fetch(new Request('https://test.invalid/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}));
 assert.equal((await (await post('tools/list')).json()).result.tools.length,2);
 assert.equal((await (await post('tools/call',{name:'submit_intake',arguments:{}})).json()).error.code,-32602);
});
