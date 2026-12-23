// Isolated preview source: read only the already-public geographic directory page.
// Never extracts personal IDs, phone, admin data or private RPC credentials.
const sectors={cleaning:'cleaning-services',contracting:'general-contracting','interior-design':'interior-design',plumbing:'general-maintenance',painting:'general-maintenance',electricity:'general-maintenance',carpentry:'general-maintenance','air-conditioning':'general-maintenance',marble:'marble-ceramic',glass:'aluminium-glass'};
const exact={
 plumbing:/plumb|سباك/i,painting:/paint|دهان|صبغ/i,electricity:/electric|كهرب/i,
 carpentry:/carpent|نجار/i,'air-conditioning':/air.condition|تكييف|مكيف/i,
 marble:/marble|رخام|granite|جرانيت/i,glass:/glass|زجاج/i
};
export async function searchPublishedPage({trade,place,offset=0,locale},fetcher=fetch){
 const service=trade[0],sector=sectors[service];
 if(!sector||!place)throw Error('DIRECTORY_UNAVAILABLE');
 const prefix=locale==='en'?'/en':'';
 const geo=place[0]==='al-ain'?'abu-dhabi/al-ain':place[1];
 const url='https://bietalreef.ae'+prefix+'/uae/'+geo+'/'+sector;
 let response;try{response=await fetcher(url,{redirect:'manual',signal:AbortSignal.timeout(8000),headers:{Accept:'text/html'}})}catch{throw Error('SOURCE_FETCH_FAILED')}
 if(!response.ok)throw Error('SOURCE_HTTP_'+response.status);
 const html=await response.text();
 if(html.length>2000000)throw Error('SOURCE_TOO_LARGE');
 const match=html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
 if(!match)throw Error('SOURCE_NO_PAGE_DATA');
 const providers=JSON.parse(match[1])?.props?.pageProps?.model?.providers;
 if(!Array.isArray(providers))throw Error('SOURCE_NO_PROVIDER_DATA');
 const visible=providers.filter(p=>p?.published===true&&p.visibility?.directory===true&&p.visibility?.requiresSubscription!==true&&Array.isArray(p.coverage)&&p.coverage.some(c=>c.approved===true&&c.emirate===place[1]&&(place[0]!=='al-ain'||c.city==='al-ain'))&&Array.isArray(p.services)&&p.services.some(s=>s.published===true&&s.category===sector&&(!exact[service]||exact[service].test((s.title?.en||'')+' '+(s.title?.ar||''))))&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(p.slug)&&typeof p.name?.[locale==='en'?'en':'ar']==='string');
 const found=[...new Map(visible.map(p=>[p.slug,p])).values()].sort((a,b)=>a.slug.localeCompare(b.slug));
 return {cards:found.slice(offset,offset+6).map(p=>({id:p.slug,name:p.name[locale==='en'?'en':'ar']})),nextOffset:found.length>offset+6?offset+6:null};
}
