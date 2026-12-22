import test from 'node:test';
import assert from 'node:assert/strict';
import { createLocalQuota,dubaiDay } from '../lib/weyaakQuotaLocal.mjs';
test('six reservations, concurrent last attempt, replay and rollback',async()=>{
 const q=createLocalQuota();
 for(let i=0;i<5;i++)assert.equal(q.reserve('A',String(i)).status,'reserved');
 const results=await Promise.all(['5','6'].map(id=>Promise.resolve().then(()=>q.reserve('A',id))));
 assert.deepEqual(results.map(x=>x.status),['reserved','limited']);
 assert.equal(q.reserve('A','5').status,'duplicate');
 assert.equal(q.settle('A','5',false),true);
 assert.equal(q.settle('A','5',false),false);
 assert.equal(q.reserve('A','6').status,'reserved');
 assert.equal(q.reserve('B','6').status,'reserved');
 assert.equal(q.reserve('A','directory',{usesModel:false}).status,'free');
});
test('Dubai midnight and late settlement never decrement the new day',()=>{
 let now=Date.parse('2026-12-22T19:59:59Z');const q=createLocalQuota({clock:()=>now,limit:1});
 assert.equal(dubaiDay(now),'2026-12-22');assert.equal(q.reserve('A','old').status,'reserved');
 now+=1000;assert.equal(dubaiDay(now),'2026-12-23');assert.equal(q.reserve('A','new').status,'reserved');
 assert.equal(q.settle('A','old',false),true);assert.equal(q.reserve('A','other').status,'limited');
});
