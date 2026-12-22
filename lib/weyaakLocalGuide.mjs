// Public directory-only guide. Never accept account data, create requests or call a model.
const places = [
 ['al-ain','abu-dhabi','Al Ain','العين',/العين|al[ -]?ain/i],
 ['abu-dhabi','abu-dhabi','Abu Dhabi','أبوظبي',/أبو\s*ظبي|ابو\s*ظبي|abu[ -]?dhabi/i],
 ['dubai','dubai','Dubai','دبي',/دبي|dubai/i],
 ['sharjah','sharjah','Sharjah','الشارقة',/الشارق[ةه]|sharjah/i],
 ['ajman','ajman','Ajman','عجمان',/عجمان|ajman/i],
 ['ras-al-khaimah','ras-al-khaimah','Ras Al Khaimah','رأس الخيمة',/ر[اأ]س\s*الخيم[ةه]|ras[ -]al[ -]khaimah/i],
 ['umm-al-quwain','umm-al-quwain','Umm Al Quwain','أم القيوين',/[اأ]م\s*القيوين|umm[ -]al[ -]quwain/i],
 ['fujairah','fujairah','Fujairah','الفجيرة',/الفجير[ةه]|fujairah/i],
];
const trades = [
 ['plumbing','سباكة','plumbing',/سباك|سباك[ةه]|plumb/i],
 ['painting','دهان','painting',/صبغ|دهان|paint/i],
 ['cleaning','تنظيف','cleaning',/تنظيف|clean/i],
 ['electricity','كهرباء','electrical',/كهرب|electric/i],
 ['carpentry','نجارة','carpentry',/نجار|carpent/i],
 ['air-conditioning','تكييف','air conditioning',/تكييف|مكيف|air conditioning|\bac\b/i],
 ['contracting','مقاولات','contracting',/مقاول|contract/i],
 ['interior-design','تصميم داخلي','interior design',/تصميم|ديكور|interior design/i],
 ['marble','رخام','marble',/رخام|جرانيت|marble|granite/i],
 ['glass','زجاج','glass',/زجاج|glass/i],
];
const bilingual = (en,a,b)=>en?b:a;
const choose = (label,value)=>({ label,value });
const validSlug = s=>typeof s==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(s);
const safeUrl = s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}};
const phoneOf = value => typeof value==='string' && /^\+?[\d\s()-]{7,22}$/.test(value)?value.replace(/[^\d+]/g,''):null;

export async function searchPublicDirectory({trade,place,serviceSlug,offset=0,locale}, fetcher=fetch) {
 const base=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;
 const key=process.env.SUPABASE_ANON_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 if(!base||!key)throw Error('DIRECTORY_UNAVAILABLE');
 const en=locale==='en';
 const size=6;
 // Source checks publication, suspension, direct contact permission and filters before pagination.
 const result=await fetcher(base.replace(/\/$/,'')+'/rest/v1/rpc/search_published_providers',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({
  p_query:serviceSlug?null:trade?(en?trade[2]:trade[1]):null,p_emirate_slug:place?.[1]||null,p_city_slug:place?.[0]==='al-ain'?'al-ain':null,p_area_slug:null,p_service_slug:serviceSlug||null,p_limit:size+1,p_offset:offset
 })});
 if(!result.ok)throw Error('DIRECTORY_UNAVAILABLE');
 const rows=await result.json();if(!Array.isArray(rows))throw Error('DIRECTORY_UNAVAILABLE');
 const cards=rows.slice(0,size).filter(r=>validSlug(r.slug)&&r.verification_status!=='suspended'&&r.verification_status!=='expired').map(r=>({
  id:r.slug,name:String((en?r.name_en:r.name_ar)||r.name_ar||r.name_en||'').slice(0,160),href:(en?'/en':'')+'/providers/'+r.slug,
  image:safeUrl(r.logo_url),phone:phoneOf(r.phone),whatsapp:phoneOf(r.whatsapp),
  coverage:place?(en?place[2]:place[3]):null
 })).filter(r=>r.name);
 return {cards,nextOffset:rows.length>size?offset+size:null};
}

export async function localGuide({message,locale='ar',context={},previous={},action},search=searchPublicDirectory){
 const en=locale==='en';const t=(a,b)=>bilingual(en,a,b);
 const app={label:t('افتح التطبيق','Open the app'),href:'https://providers.bietalreef.ae/'};
 const choices=[choose(t('ابحث عن مختص','Find a specialist'),'find'),choose(t('اختيار الخدمة','Choose a service'),'services'),choose(t('جهّز طلبًا في التطبيق','Prepare a request in the app'),'app')];
 const answer=(reply,extra={})=>({reply,choices,state:{},intake:null,model:null,mode:'directory_only',...extra});
 const prior=previous?.directory||{};
 const source=String(context.path||'')+' '+String(context.city||'')+' '+String(context.emirate||'');
 const explicitPlace=places.find(p=>p[4].test(message));
 const place=explicitPlace||(prior.broadened?null:places.find(p=>p[0]===prior.place)||places.find(p=>p[4].test(source)));
 const explicitTrade=trades.find(p=>p[3].test(message));
 const trade=explicitTrade||trades.find(p=>p[0]===prior.trade);
 const serviceSlug=!explicitTrade?(validSlug(prior.serviceSlug)?prior.serviceSlug:validSlug(context.service)?context.service:null):null;
 const paging=action==='more'||action==='retry';
 const directoryAction=paging||action==='find'||action==='broaden'||action==='services'||explicitTrade||explicitPlace||/مختص|مزود|شركة|شركات|provider|specialist|find|search|ابحث/i.test(message);
 const requestedOffset=action==='more'?prior.nextOffset:action==='retry'?prior.retryOffset:0;
 const offset=Number.isInteger(requestedOffset)?Math.max(0,Math.min(100000,requestedOffset)):0;
 if(action==='app'||/متابعة طلب|رقم الطلب|track.*request|request.*status/i.test(message))return answer(t('الطلبات الرسمية ومتابعتها داخل التطبيق.','Official requests and tracking are available in the app.'),{links:[app,{label:t('واتساب خدمة العملاء','Customer support WhatsApp'),href:'https://wa.me/971564456337'}],choices:[]});
 const numbers=message.replace(/[٠-٩]/g,n=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(n))).match(/^\s*(\d+(?:\.\d+)?)\s*[×x*]\s*(\d+(?:\.\d+)?)\s*(?:م|متر|m)?\s*$/i);
 if(numbers){const value=Number(numbers[1])*Number(numbers[2]);if(Number.isFinite(value))return answer(t('حاصل الضرب: '+value+'، وإذا كانت الأبعاد بالمتر فالمساحة '+value+' م².','Result: '+value+'. If the dimensions are metres, the area is '+value+' m².'));}
 if(action==='services'||(directoryAction&&!trade&&!serviceSlug&&action!=='more'&&action!=='retry')){
 return answer(t('شو الخدمة اللي تحتاجها؟','Which service do you need?'),{choices:trades.slice(0,8).map(x=>choose(en?x[2]:x[1],en?x[2]:x[1])),state:{directory:{place:place?.[0],broadened:prior.broadened===true}}});
 }
 if(directoryAction){
 const p=action==='broaden'?null:place;
 const state={directory:{place:p?.[0],trade:trade?.[0],serviceSlug,broadened:!p&&(action==='broaden'||prior.broadened===true),retryOffset:offset}};
 try{
 const result=await search({trade,place:p,serviceSlug,offset,locale});
 const more=result.nextOffset!=null?[choose(t('المزيد','More'),'more')]:[];
 return answer(result.cards.length?'':t('لم يظهر تطابق منشور. تبا نوسّع البحث؟','No published match. Broaden the search?'),{cards:result.cards,choices:[...more,...(!result.cards.length?[choose(t('نوسّع البحث','Broaden search'),'broaden')]:[]),choose(t('اختيار خدمة أخرى','Choose another service'),'services')],state:{directory:{...state.directory,nextOffset:result.nextOffset}},match_status:result.cards.length?'matched':'unmatched'});
 }catch{return answer(t('تعذر الوصول إلى الدليل الآن. تقدر تعيد المحاولة.','The directory is temporarily unavailable. Try again.'),{choices:[choose(t('إعادة المحاولة','Retry'),'retry')],state,match_status:'unavailable'});}
 }
 return answer(t('أقدر أساعدك بالبحث في الدليل أو اختيار الخدمة. الرد المتقدم غير متصل حاليًا.','I can help you browse the directory or choose a service. Advanced AI replies are not connected yet.'));
}
