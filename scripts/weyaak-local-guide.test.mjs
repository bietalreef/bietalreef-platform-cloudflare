import test from 'node:test';
import assert from 'node:assert/strict';
import {localGuide,searchPublicDirectory} from '../lib/weyaakLocalGuide.mjs';
const fixture=async args=>({cards:[{id:'test-provider',name:'Fixture',coverage:args.place?.[0]}],nextOffset:6});
test('explicit Dubai plumbing overrides Al Ain painting page and old state',async()=>{
 const result=await localGuide({message:'أريد سباك في دبي',context:{path:'/uae/abu-dhabi/al-ain',service:'painting'},previous:{directory:{place:'al-ain',trade:'painting'}}},async args=>{
  assert.equal(args.trade[0],'plumbing');assert.equal(args.place[0],'dubai');assert.equal(args.serviceSlug,null);return fixture(args)
 });
 assert.equal(result.model,null);assert.equal(result.cards.length,1);assert.equal(result.reply,'');assert.equal(result.choices[0].value,'more');
});
test('missing results and unavailable source are distinct',async()=>{
 const input={message:'Find cleaner in Dubai',locale:'en'};
 assert.equal((await localGuide(input,async()=>({cards:[],nextOffset:null}))).match_status,'unmatched');
 const failed=await localGuide(input,async()=>{throw Error('offline')});assert.equal(failed.match_status,'unavailable');assert.equal(failed.choices[0].value,'retry');
});
test('local calculation, choices and app action never call search',async()=>{
 const no=()=>{throw Error('unexpected')};
 const result=await localGuide({message:'8 × 15',locale:'en'},no);assert.match(result.reply,/120/);assert.equal(result.model,null);
 assert.equal((await localGuide({message:'app',action:'app'},no)).links[0].href,'https://providers.bietalreef.ae/');
});
test('source filters before pagination, including offset after first 100',async()=>{
 const old=process.env.SUPABASE_URL;const oldKey=process.env.SUPABASE_ANON_KEY;
 process.env.SUPABASE_URL='https://example.invalid';process.env.SUPABASE_ANON_KEY='synthetic';
 try{const result=await searchPublicDirectory({trade:['plumbing','سباكة','plumbing'],place:['dubai','dubai','Dubai','دبي'],offset:102,locale:'en'},async(url,opts)=>{
  assert.match(url,/rpc\/search_published_providers$/);const body=JSON.parse(opts.body);assert.equal(body.p_offset,102);assert.equal(body.p_emirate_slug,'dubai');assert.equal(body.p_query,'plumbing');
  return Response.json([{slug:'match-103',name_en:'Provider 103',logo_url:'javascript:bad',phone:'not a phone'}])
 });assert.equal(result.cards[0].id,'match-103');assert.equal(result.cards[0].image,null);assert.equal(result.cards[0].phone,null);
 }finally{if(old===undefined)delete process.env.SUPABASE_URL;else process.env.SUPABASE_URL=old;if(oldKey===undefined)delete process.env.SUPABASE_ANON_KEY;else process.env.SUPABASE_ANON_KEY=oldKey}
});
test('pagination retry preserves failed offset and service context', async()=>{
 const context={service:'water-heater',city:'dubai'};
 const first=await localGuide({message:'find',action:'find',context},fixture);
 const fail=await localGuide({message:'more',action:'more',context,previous:first.state},async args=>{assert.equal(args.offset,6);throw Error('offline')});
 await localGuide({message:'retry',action:'retry',previous:fail.state},async args=>{assert.equal(args.offset,6);assert.equal(args.serviceSlug,'water-heater');return fixture(args)});
});
