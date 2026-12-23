import test from 'node:test';
import assert from 'node:assert/strict';
const base=new URL(process.env.WEYAAK_TEST_ORIGIN||'http://127.0.0.1:3081');assert(['127.0.0.1','localhost'].includes(base.hostname));
const endpoint=new URL('/api/weyaak/mcp',base);
const post=(method,params,id=1,extra={})=>fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream',...extra},body:JSON.stringify({jsonrpc:'2.0',method,params,...(id===null?{}:{id})})});
test('initialize, notify, list tools, call published directory via fixture',async()=>{
 let r=await post('initialize',{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'local-test',version:'1'}});assert.equal(r.status,200);assert.equal((await r.json()).result.serverInfo.name,'weyaak-public');
 r=await post('notifications/initialized',{},null);assert.equal(r.status,202);
 r=await post('tools/list',{});assert.equal((await r.json()).result.tools.length,2);
 r=await post('tools/call',{name:'search_published_providers',arguments:{service:'cleaning',location:'al-ain',locale:'en'}});const x=JSON.parse((await r.json()).result.content[0].text);assert.equal(x.providers.length,6);assert.match(x.providers[0].name,/Synthetic provider/);
 r=await post('tools/call',{name:'check_system_health',arguments:{}});assert.equal((await r.json()).error.code,-32602);
});
test('origin, method and content type denied',async()=>{
 assert.equal((await post('tools/list',{},1,{Origin:'https://untrusted.example'})).status,403);
 assert.equal((await fetch(endpoint)).status,405);
 assert.equal((await fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain'},body:'hello'})).status,415);
});
