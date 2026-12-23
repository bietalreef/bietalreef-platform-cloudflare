import test from 'node:test';
import assert from 'node:assert/strict';
import {handlePublicMcp} from '../lib/weyaakPublicMcp.mjs';
const call=(method,params={})=>handlePublicMcp({jsonrpc:'2.0',id:1,method,params});
test('initialize, discover two read-only tools',async()=>{
 const init=await call('initialize',{protocolVersion:'2025-03-26'});assert.equal(init.result.protocolVersion,'2025-03-26');
 const list=await call('tools/list');assert.equal(list.result.tools.length,2);assert.ok(list.result.tools.every(t=>t.annotations.readOnlyHint===true&&t.annotations.destructiveHint===false));
});
test('only public curated fields, source links',async()=>{
 const response=await handlePublicMcp({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'search_published_providers',arguments:{service:'cleaning',location:'al-ain',locale:'ar',offset:6}}},async args=>{assert.equal(args.trade[0],'cleaning');assert.equal(args.place[0],'al-ain');assert.equal(args.offset,6);return {cards:[{id:'test',name:'مثال تجريبي',phone:'private',secret:'hidden'},{id:'../admin',name:'invalid'}],nextOffset:12}});
 const data=JSON.parse(response.result.content[0].text);assert.deepEqual(data.providers,[{name:'مثال تجريبي',source:'https://bietalreef.ae/providers/test'}]);assert.equal(data.nextOffset,12);
});
test('unknown admin operations and injected inputs rejected',async()=>{
 for(const [name,args] of [['check_system_health',{}],['submit_intake',{}],['search_published_providers',{service:'cleaning',location:'https://example.invalid'}],['search_published_providers',{service:'cleaning',location:'al-ain',user_id:'secret'}],['search_published_providers',{service:'__proto__',location:'al-ain'}]]){
  assert.equal((await call('tools/call',{name,arguments:args})).error.code,-32602);
 }
 assert.equal((await call('admin/list')).error.code,-32601);
});
test('source failure is not fabricated',async()=>{
 const r=await handlePublicMcp({jsonrpc:'2.0',id:4,method:'tools/call',params:{name:'search_published_providers',arguments:{service:'cleaning',location:'al-ain'}}},async()=>{throw Error('private error')});
 assert.equal(r.result.isError,true);assert.match(r.result.content[0].text,/DIRECTORY_UNAVAILABLE/);assert.doesNotMatch(r.result.content[0].text,/private error/);
});
test('official links and notifications',async()=>{
 assert.match((await call('tools/call',{name:'get_public_platform_links',arguments:{locale:'en'}})).result.content[0].text,/bietalreef\.ae\/en\/weyaak/);
 assert.equal(await handlePublicMcp({jsonrpc:'2.0',method:'notifications/initialized'}),null);
});
