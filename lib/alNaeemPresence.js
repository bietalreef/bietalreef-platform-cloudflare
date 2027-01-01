import {getEmirate,getArea} from '../data/siteTaxonomy';
export const AL_NAEEM_SLUG = 'al-naeem-cleaning-services';
export const AL_NAEEM_ORIGIN = 'https://bietalreef.ae';
// Owner paused the independently supplied advertising campaign on 2027-01-01.
// Preserve source assets/data; public callers must only see the active projection.
export const AL_NAEEM_PUBLICATION_ENABLED = false;
const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_SECTIONS = ['services', 'offers', 'service-areas'];
export function alNaeemPath(locale='ar', route={kind:'home'}) {
  const prefix=locale==='en'?'/en':'';
  const base=prefix+(route.contextBase?route.contextBase+'/'+AL_NAEEM_SLUG:'/providers/'+AL_NAEEM_SLUG);
  if(route.kind==='home')return base;
  if(route.kind==='services'&&route.slug&&route.contextBase)return base+'/services/'+route.slug;
   if(route.kind==='services'&&route.slug&&route.areaSlug)return base+'/service-areas/'+route.areaSlug+'/services/'+route.slug;
  return base+'/'+route.kind+(route.slug?'/'+route.slug:'');
}
export function resolveAlNaeemRoute(parts=[]) {
  if(!Array.isArray(parts))return null;
  if(parts.length===4&&parts[0]==='service-areas'&&parts[2]==='services'){
    const areaSlug=typeof parts[1]==='string'&&VALID_SLUG.test(parts[1])?parts[1]:null;
    const serviceSlug=typeof parts[3]==='string'&&VALID_SLUG.test(parts[3])?parts[3]:null;
    return areaSlug&&serviceSlug?{kind:'services',slug:serviceSlug,areaSlug}:null;
  }
  if(parts.length>2)return null;
  if(!parts.length)return {kind:'home'};
  const [kind,slug]=parts;
  if (!VALID_SECTIONS.includes(kind))return null;
  return parts.length===1?{kind}:typeof slug==='string'&&VALID_SLUG.test(slug)?{kind,slug}:null;
}
// Archived campaign's content is no longer in the active runtime. The empty
// projection is retained only for shared directory components and safe 404s.
export const AL_NAEEM_EDITORIAL_DATA = {
  profile:null,services:[],offers:[],areas:[],coverageAreas:[],additionalRequests:[],gallery:[]
};
export async function getAlNaeemData() { return null; }

export async function getAlNaeemProps(context,locale,parts=[]) {
  const route=resolveAlNaeemRoute(parts);
  if(!route)return {notFound:true};
  const data=await getAlNaeemData();
  if(!data)return {notFound:true};
  const collection=route.kind==='services'?data.services:route.kind==='offers'?data.offers:route.kind==='service-areas'?(data.coverageAreas||data.areas):null;
  if(route.slug&&!collection?.some(x=>x.slug===route.slug))return {notFound:true};
  if(route.areaSlug&&!(data.coverageAreas||data.areas).some(x=>x.slug===route.areaSlug))return {notFound:true};
  context.res.setHeader('Cache-Control','public, s-maxage=300, stale-while-revalidate=600');
  return {props:{data,route,locale}};
}

// Reuse the ONE Al Naeem publication through existing UAE directory routes.
export const UAQ_NAEEM_EMIRATE='umm-al-quwain';
export const NAEEM_DIRECTORY_EMIRATES=['dubai','sharjah','umm-al-quwain','ras-al-khaimah','fujairah','abu-dhabi'];
export const naeemGeographicBase=(locale='ar',emirateSlug,areaSlug=null)=>
  (locale==='en'?'/en':'')+'/uae/'+emirateSlug+(areaSlug?'/'+areaSlug:'')+'/cleaning-services/'+AL_NAEEM_SLUG;
export const uaqNaeemBase=(locale='ar',areaSlug=null)=>naeemGeographicBase(locale,UAQ_NAEEM_EMIRATE,areaSlug);

export function resolveGeographicNaeemParts(parts=[]){
  if(!Array.isArray(parts)||!NAEEM_DIRECTORY_EMIRATES.includes(parts[0]))return null;
  let areaSlug=null,index=-1;
  if(parts[1]==='cleaning-services'&&parts[2]===AL_NAEEM_SLUG)index=2;
  else if(getArea(parts[0],parts[1])&&parts[2]==='cleaning-services'&&parts[3]===AL_NAEEM_SLUG){
    areaSlug=parts[1];index=3;
  }
  if(index<0)return null;
  const rest=parts.slice(index+1);
  if(rest.length>2||(rest.length>0&&!VALID_SECTIONS.includes(rest[0]))||
     (rest.length===2&&!VALID_SLUG.test(rest[1]||'')))return null;
  return {emirateSlug:parts[0],areaSlug,kind:rest[0]||'home',slug:rest[1]||null};
}

export async function getGeographicNaeemContextProps(locale='ar',{emirateSlug,areaSlug=null,kind='home',slug=null}={}){
  if(!NAEEM_DIRECTORY_EMIRATES.includes(emirateSlug))return {notFound:true};
  const emirate=getEmirate(emirateSlug),area=areaSlug?getArea(emirateSlug,areaSlug):null;
  if(!emirate||(areaSlug&&!area)||!['home','services','offers','service-areas'].includes(kind)||
      (slug&&!VALID_SLUG.test(slug)))return {notFound:true};
  const data=await getAlNaeemData();
  if(!data)return {notFound:true};
  // Abu Dhabi coverage is Al Ain only: do not publish a false Abu Dhabi-city listing.
  const coverageSlug=emirateSlug==='abu-dhabi'?(areaSlug==='al-ain'?'al-ain':null):emirateSlug==='sharjah'&&['kalba','khorfakkan'].includes(areaSlug)?areaSlug:emirateSlug;
  if(!data.coverageAreas.some(item=>item.slug===coverageSlug))return {notFound:true};
  const collection=kind==='services'?data.services:kind==='offers'?data.offers:kind==='service-areas'?data.coverageAreas:null;
  if(slug&&(!collection||!collection.some(item=>item.slug===slug)))return {notFound:true};
  const route={
    kind,slug:slug||null,
    contextBase:'/uae/'+emirateSlug+(areaSlug?'/'+areaSlug:'')+'/cleaning-services',
    contextPlaceAr:area?area.nameAr+'، '+emirate.nameAr:emirate.nameAr,
    contextPlaceEn:area?area.nameEn+', '+emirate.nameEn:emirate.nameEn,
    contextAreaSlug:areaSlug,contextEmirateSlug:emirateSlug,
    contextEmirateAr:emirate.nameAr,contextEmirateEn:emirate.nameEn,
    contextAreaAr:area?.nameAr||null,contextAreaEn:area?.nameEn||null,
    contextCoverageSlug:coverageSlug
  };
  return {props:{alNaeemContext:true,data,locale,route}};
}
// Preserve published UAQ routes and callers.
export async function getUaqNaeemContextProps(locale='ar',options={}){
  return getGeographicNaeemContextProps(locale,{...options,emirateSlug:UAQ_NAEEM_EMIRATE});
}
