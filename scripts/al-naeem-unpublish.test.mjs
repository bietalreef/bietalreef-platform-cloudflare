import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=f=>readFileSync(path.join(root,f),'utf8');
const asModule=source=>'data:text/javascript;base64,'+Buffer.from(source).toString('base64');
const original=read('lib/alNaeemPresence.js');
const taxonomy=pathToFileURL(path.join(root,'data/siteTaxonomy.js')).href;
const presenceUrl=asModule(original.replace("'../data/siteTaxonomy'","'"+taxonomy+"'"));
const {AL_NAEEM_PUBLICATION_ENABLED,AL_NAEEM_SLUG,AL_NAEEM_EDITORIAL_DATA,getAlNaeemData,getAlNaeemProps,getGeographicNaeemContextProps}=await import(presenceUrl);
const cards=await import(asModule(read('lib/directoryCompanyCards.js').replace("'./alNaeemPresence'","'"+presenceUrl+"'")));
test('paused campaign data is private archive only, not available to directory readers',async()=>{
 assert.equal(AL_NAEEM_PUBLICATION_ENABLED,false);
 assert.equal(await getAlNaeemData(),null);
 assert.equal(AL_NAEEM_EDITORIAL_DATA.profile,null);
 for(const key of ['coverageAreas','areas','services','offers','gallery','additionalRequests'])assert.deepEqual(AL_NAEEM_EDITORIAL_DATA[key],[]);
 assert.ok(read('archive/al-naeem-campaign.md').includes("source:'platform_owner_supplied'"));
 assert.ok(!original.includes("phone:'+971"));
 assert.ok(!existsSync(path.join(root,'public/images/providers/al-naeem')));
 assert.ok(existsSync(path.join(root,'archive/al-naeem-assets/logo.svg')));
});
test('all direct and geographic bilingual campaign routes fail closed',async()=>{
 const res={setHeader(){throw Error('paused page must not be cached as public');}};
 for(const locale of ['ar','en']){
   for(const parts of [[],['services'],['services','home-villa-cleaning'],['offers'],['service-areas','al-ain'],['service-areas','al-ain','services','home-villa-cleaning']])
     assert.deepEqual(await getAlNaeemProps({res},locale,parts),{notFound:true});
   for(const area of [{emirateSlug:'dubai'},{emirateSlug:'abu-dhabi',areaSlug:'al-ain'},{emirateSlug:'umm-al-quwain'}])
     for(const kind of ['home','services','offers','service-areas'])
       assert.deepEqual(await getGeographicNaeemContextProps(locale,{...area,kind}),{notFound:true});
 }
});
test('stale Naeem cards are excluded but unrelated cards preserved',()=>{
 for(const locale of ['ar','en']){
 const prefix=locale==='en'?'/en':'';
 const result=cards.directoryCompanyCards([{href:prefix+'/providers/'+AL_NAEEM_SLUG,id:'naeem'},{href:prefix+'/providers/alrehab-home-clean',id:'rehab'}],null,null,locale);
 assert.deepEqual(result.map(x=>x.id),['rehab']);
 }
});
