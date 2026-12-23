// Public-only, stateless Streamable HTTP MCP adapter. No credentials or private tools.
import {searchPublicDirectory} from './weyaakLocalGuide.mjs';
const serviceNames={
 plumbing:['سباكة','plumbing'],painting:['دهان','painting'],cleaning:['تنظيف','cleaning'],
 electricity:['كهرباء','electrical'],carpentry:['نجارة','carpentry'],'air-conditioning':['تكييف','air conditioning'],
 contracting:['مقاولات','contracting'],'interior-design':['تصميم داخلي','interior design'],marble:['رخام','marble'],glass:['زجاج','glass']
};
const locationNames={
 'al-ain':['abu-dhabi','Al Ain','العين'],'abu-dhabi':['abu-dhabi','Abu Dhabi','أبوظبي'],
 dubai:['dubai','Dubai','دبي'],sharjah:['sharjah','Sharjah','الشارقة'],ajman:['ajman','Ajman','عجمان'],
 'ras-al-khaimah':['ras-al-khaimah','Ras Al Khaimah','رأس الخيمة'],
 'umm-al-quwain':['umm-al-quwain','Umm Al Quwain','أم القيوين'],fujairah:['fujairah','Fujairah','الفجيرة']
};
const annotations={readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:true};
export const publicTools=[
 {name:'search_published_providers',description:'Find publicly listed Biet Al Reef providers by service and UAE location. No bookings, prices or availability guarantees. Share source links and never invent data.',inputSchema:{type:'object',properties:{service:{type:'string',enum:Object.keys(serviceNames)},location:{type:'string',enum:Object.keys(locationNames)},locale:{type:'string',enum:['ar','en']},offset:{type:'integer',minimum:0,maximum:6000}},required:['service','location'],additionalProperties:false},annotations},
 {name:'get_public_platform_links',description:'Get official Biet Al Reef public site and app links. Does not access accounts, orders or internal systems.',inputSchema:{type:'object',properties:{locale:{type:'string',enum:['ar','en']}},additionalProperties:false},annotations}
];
const protocolVersions=['2025-11-25','2025-06-18','2025-03-26'];
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const own=(obj,key)=>typeof key==='string'&&Object.hasOwn(obj,key);
const idOk=v=>typeof v==='string'||Number.isInteger(v);
const rpc=(id,result)=>({jsonrpc:'2.0',id,result});
const error=(id,code,message)=>({jsonrpc:'2.0',id,error:{code,message}});
const content=(x,isError=false)=>({content:[{type:'text',text:JSON.stringify(x)}],...(isError?{isError:true}:{})});
const links=locale=>{const prefix='https://bietalreef.ae'+(locale==='en'?'/en':'');return {website:'https://bietalreef.ae',weyaak:prefix+'/weyaak',directory:prefix+'/providers',services:prefix+'/services',contact:prefix+'/contact',businessApp:'https://providers.bietalreef.ae/',marketplace:'https://app.bietalreef.ae/'}};
export async function handlePublicMcp(body,search=searchPublicDirectory){
 if(!object(body)||body.jsonrpc!=='2.0'||typeof body.method!=='string'||('id' in body&&!idOk(body.id))) return error(null,-32600,'Invalid Request');
 const {id,method}=body;
 if(!('id' in body))return null; // notifications never trigger tool execution
 const params=body.params??{};
 if(!object(params))return error(id,-32602,'Invalid params');
 if(method==='initialize'){
  if(typeof params.protocolVersion!=='string')return error(id,-32602,'Missing protocol version');
  return rpc(id,{protocolVersion:protocolVersions.includes(params.protocolVersion)?params.protocolVersion:protocolVersions[0],capabilities:{tools:{}},serverInfo:{name:'weyaak-public',version:'0.1.0'},instructions:'Public Biet Al Reef read-only directory. No account, payment, contact submission or administration.'});
 }
 if(method==='ping')return rpc(id,{});
 if(method==='tools/list')return rpc(id,{tools:publicTools});
 if(method!=='tools/call')return error(id,-32601,'Method not found');
 const a=params.arguments??{};
 if(!object(a))return error(id,-32602,'Invalid tool arguments');
 if(params.name==='get_public_platform_links'){
  if(Object.keys(a).some(k=>k!=='locale')||('locale'in a&&!['ar','en'].includes(a.locale)))return error(id,-32602,'Invalid tool arguments');
  return rpc(id,content(links(a.locale)));
 }
 if(params.name!=='search_published_providers')return error(id,-32602,'Unknown tool');
 if(Object.keys(a).some(k=>!['service','location','locale','offset'].includes(k))||!own(serviceNames,a.service)||!own(locationNames,a.location)||('locale'in a&&!['ar','en'].includes(a.locale))||('offset'in a&&(!Number.isInteger(a.offset)||a.offset<0||a.offset>6000)))return error(id,-32602,'Invalid tool arguments');
 const locale=a.locale??'ar';
 try{
  const result=await search({trade:[a.service,...serviceNames[a.service]],place:[a.location,...locationNames[a.location]],offset:a.offset??0,locale});
  // Deliberate allowlist, excluding phone, contact details, private IDs and raw source payload.
  const providers=result.cards.filter(c=>typeof c.id==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(c.id)&&typeof c.name==='string'&&c.name.trim()).map(c=>({name:c.name.slice(0,160),source:links(locale).directory+'/'+c.id}));
  return rpc(id,content({providers,nextOffset:result.nextOffset??null,source:links(locale).directory,note:'Published listing only; verify availability and pricing directly.'}));
 }catch{return rpc(id,content({error:'DIRECTORY_UNAVAILABLE',message:'Unable to verify published data. Try again later.'},true));}
}
