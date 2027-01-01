# Al Naeem advertising campaign — private repository archive

Owner requested unpublication January 1, 2027 (UAE). Original live commit: `a10093f3734af63655af0cd9d12f916b7ffa6f25`. The material below is historical and is not imported by website runtime. Reinstatement requires explicit owner approval and normal release checks; do not automatically re-publish. Assets are retained in Git history at the recorded commit and moved into archive/al-naeem-assets.

## lib/alNaeemPresence.js

```javascript
import {getEmirate,getArea} from '../data/siteTaxonomy';
export const AL_NAEEM_SLUG = 'al-naeem-cleaning-services';
export const AL_NAEEM_ORIGIN = 'https://bietalreef.ae';
const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_SECTIONS = ['services', 'offers', 'service-areas'];
const MEDIA = '/images/providers/al-naeem/';

// Independent editorial landing content supplied by the platform owner.
// No Supabase account is impersonated or modified. This launch is a public
// advertising landing page, NOT an admin-verified provider profile.
const services = [
  {
    id:'naeem-home', slug:'home-villa-cleaning',
    name_ar:'تنظيف المنازل والفلل', name_en:'Home & Villa Cleaning',
    description_ar:'تنظيف المنازل والشقق والفلل مع تحديد عدد الغرف والحمامات والمساحة قبل إعداد عرض السعر. يمكن إضافة تنظيف المجالس والأحواش إلى نطاق الطلب حسب الحاجة.',
    description_en:'Home, apartment and villa cleaning tailored to the number of rooms, bathrooms and property size. Majlis and courtyard cleaning can be included in the requested scope.',
    details_ar:'يشمل تحديد الاحتياج تنظيف الأسطح والأرضيات والمطابخ والحمامات والأماكن المتفق عليها. أرسل نوع العقار، الموقع، المساحة والوقت المناسب للحصول على عرض واضح قبل التنفيذ.',
    details_en:'Share your property type, location, size and preferred date. Cleaning can cover agreed surfaces, floors, kitchens and bathrooms; exact tasks are confirmed before work starts.',
    image: "/images/providers/al-naeem/home-villa-male.webp"
  },
  {
    id:'naeem-tank', slug:'water-tank-cleaning-sanitization',
    name_ar:'غسيل وتعقيم خزانات المياه', name_en:'Water Tank Cleaning & Sanitization',
    description_ar:'غسيل خزانات المياه وتنظيف الرواسب وإجراءات التعقيم المناسبة حسب نوع الخزان وحجمه وسهولة الوصول إليه.',
    description_en:'Water tank cleaning, sediment removal and suitable sanitization according to tank material, capacity and accessibility.',
    details_ar:'لتقدير الخدمة، حدّد سعة الخزان وموقعه ونوعه وإمكانية تصريف المياه والوقت المناسب. يتم تأكيد طريقة التنظيف والتعقيم بعد مراجعة ظروف الموقع.',
    details_en:'Tell us the tank volume, type, location, drainage and access conditions. The cleaning and sanitization method is confirmed after assessing the site.',
    image: "/images/providers/al-naeem/water-tank-male.webp"
  },
  {
    id:'naeem-steam', slug:'steam-carpet-sofa-cleaning',
    name_ar:'غسيل السجاد والكنب بالبخار', name_en:'Carpet & Sofa Steam Cleaning',
    description_ar:'تنظيف الكنب والسجاد والمفروشات بالبخار أو بالطريقة المناسبة لنوع القماش وحالته، مع مراجعة البقع قبل التنفيذ.',
    description_en:'Sofa, carpet and upholstery cleaning by steam or another suitable method, depending on fabric condition and stain type.',
    details_ar:'قبل تحديد السعر والطريقة، أرسل صور القطع وعدد المقاعد أو مقاسات السجاد ونوع القماش إن كان معروفًا. تختلف النتائج بحسب طبيعة الألياف والبقع.',
    details_en:'Provide item photos, seating count or carpet dimensions and fabric details if known. Suitable methods and expected results depend on the material and stains.',
    image: "/images/providers/al-naeem/sofa-carpet-male.webp"
  },
  {
    id:'naeem-curtain',slug:'curtains-upholstery-majlis-cleaning',
    name_ar:'تنظيف الستائر والمفروشات والمجالس',name_en:'Curtains, Upholstery & Majlis Deep Cleaning',
    description_ar:'تنظيف عميق للستائر والمفروشات والمجالس العربية مع اختيار أسلوب مناسب لطبيعة الأقمشة وتركيبها.',
    description_en:'Deep cleaning for curtains, upholstery and Arabic majlis seating using approaches suitable for the fabric and installation.',
    details_ar:'حدّد نوع المفروشات وأعدادها وحالتها، وما إذا كانت الستائر ثابتة أو قابلة للفك. نؤكد نطاق العمل والتكلفة بناءً على تفاصيل الطلب.',
    details_en:'Confirm the item count, materials, condition and whether curtains can be removed. The service scope and quote are based on these details.',
    image: "/images/providers/al-naeem/majlis-upholstery-male.webp"
  }
];
// Requests showcased on already-established pages. They do not create new URLs
// or imply a confirmed price, team availability or equipment for every site.
const additionalRequests = [
  {
    slug:'facade-cleaning',name_ar:'تنظيف الواجهات',name_en:'Facade & Exterior Cleaning',
    description_ar:'تنظيف واجهات المباني والفلل بحسب مادة الواجهة والارتفاع وإمكانية الوصول الآمن. حدّد نوع الواجهة ومساحتها وأرسل صورًا لتقييم نطاق العمل.',
    description_en:'Facade cleaning scoped to the material, height and safe access conditions. Share facade type, area and photos for a service assessment.',
  },
  {
    slug:'courtyard-garden-cleaning',name_ar:'تنظيف الأحواش والحدائق',name_en:'Courtyard & Garden-Area Cleaning',
    description_ar:'تنظيف أرضيات الأحواش والممرات والمساحات الخارجية المحيطة بالحديقة من الأتربة والمخلفات حسب نوع الأرضية؛ ولا يشمل ذلك تلقائيًا أعمال تنسيق الحدائق.',
    description_en:'Cleaning courtyard floors, paths and garden-adjacent outdoor areas according to surface type. Landscaping work is not automatically included.',
  },
  {
    slug:'parking-area-cleaning',name_ar:'تنظيف مواقف السيارات والباركنات',name_en:'Car Park & Parking-Lot Cleaning',
    description_ar:'تنظيف أرضيات مواقف الفلل والمباني والمواقف التجارية بعد تحديد مساحة الموقف وطبيعة البقع وحركة السيارات. المقصود تنظيف المواقف نفسها وليس غسيل السيارات.',
    description_en:'Cleaning residential or commercial parking surfaces with scope based on area, stains and vehicle access. This is car-park cleaning, not car washing.',
  },
];
const offers = services.map((service,i)=>({
  id:'naeem-offer-'+i,
  slug:service.slug+'-10-percent',
  name_ar:'خصم عشرة بالمئة على '+service.name_ar,
  name_en:'Ten percent off '+service.name_en,
  description_ar:'خصم عشرة بالمئة على سعر الخدمة المعروض في عرض السعر الخاص بها. يتم تأكيد السعر الأساسي النهائي والتوافر وتفاصيل الطلب مع الشركة قبل الحجز. لا يوجد سعر ثابت منشور.',
  description_en:'Ten percent off the quoted price of this service. Confirm the standard quotation, availability and scope with the company before booking. No fixed price is advertised.',
  details_ar:'نسبة الخصم عشرة بالمئة من قيمة عرض السعر الأساسي للخدمة المؤهلة قبل الخصم. اطلب عرض سعر مكتوبًا وتأكيد سريان العرض قبل الموافقة على التنفيذ. لا يشمل العرض تلقائيًا خدمات إضافية خارج نطاق الاتفاق.',
  details_en:'The ten percent discount applies to the standard quotation for the eligible service before discount. Request a written quote and confirm offer availability before accepting work. Additional out-of-scope work is not automatically included.',
  image:service.image,
  service_slug:service.slug,
  discount_percent:10
}));
const areas = [
  {id:'naeem-dubai',slug:'dubai',name_ar:'دبي',name_en:'Dubai',description_ar:'خدمات تنظيف المنازل والفلل والخزانات والمفروشات في دبي، مع تنسيق الموعد بحسب المنطقة وتوافر فريق العمل.',description_en:'Home, villa, tank and upholstery cleaning in Dubai, subject to area-specific availability and appointment scheduling.'},
  {id:'naeem-sharjah',slug:'sharjah',name_ar:'الشارقة',name_en:'Sharjah',description_ar:'يمكن طلب خدمات الشركة في الشارقة مع تأكيد وقت الوصول ونطاق الخدمة والتكلفة قبل الحجز.',description_en:'Request cleaning in Sharjah and confirm travel arrangements, service scope and quotation before booking.'},
  {id:'naeem-umm-al-quwain',slug:'umm-al-quwain',name_ar:'أم القيوين',name_en:'Umm Al Quwain',description_ar:'تقديم خدمات التنظيف في أم القيوين وفق جدول التشغيل وتفاصيل العقار ومتطلبات العمل.',description_en:'Cleaning requests in Umm Al Quwain are scheduled according to operational availability and the property requirements.'},
  {id:'naeem-ras-al-khaimah',slug:'ras-al-khaimah',name_ar:'رأس الخيمة',name_en:'Ras Al Khaimah',description_ar:'استفسر عن خدمات التنظيف في رأس الخيمة وأرسل الموقع لتأكيد إمكانية التنفيذ والموعد.',description_en:'Ask about cleaning services in Ras Al Khaimah and share your location to confirm service availability and timing.'},
  {id:'naeem-al-ain',slug:'al-ain',name_ar:'العين',name_en:'Al Ain',description_ar:'طلبات خدمات تنظيف المنازل والمفروشات والخزانات في العين، مع تأكيد التفاصيل والتوافر مباشرة قبل الموعد.',description_en:'Cleaning enquiries for homes, upholstery and water tanks in Al Ain, subject to direct confirmation of scope and availability.'},
];
// Additional coverage belongs to existing indexed UAE directory routes, not new
// provider /service-areas/ URLs or an expanded sitemap.
const eastCoastCoverage = [
  {
    id:'naeem-fujairah',slug:'fujairah',name_ar:'الفجيرة',name_en:'Fujairah',
    directoryPath:'/uae/fujairah/fujairah-city/cleaning-services',
    description_ar:'اطلب تنظيف المنازل والفلل أو غسيل خزانات المياه أو تنظيف الكنب والمجالس في الفجيرة، مع تأكيد نطاق العمل وتوافر الفريق قبل الحجز.',
    description_en:'Request home and villa cleaning, water tank cleaning, or sofa and majlis care in Fujairah, with service scope and team availability confirmed before booking.',
    details_ar:'لإعداد طلب تنظيف في الفجيرة، حدّد الحي أو أرسل موقع العقار، واذكر إن كان المطلوب تنظيف منزل أو خزان مياه أو مفروشات. أرفق المساحة أو سعة الخزان أو صور الأقمشة حسب الخدمة، ثم اطلب عرض سعر يوضح الأعمال والموعد وتكاليف الانتقال إن وجدت.',
    details_en:'For a cleaning request in Fujairah, share your neighbourhood or property location and whether you need home, water tank or upholstery cleaning. Include the floor area, tank capacity or fabric photos as relevant, then request a quote detailing the scope, visit date and any travel charges.',
    highlights_ar:['للمنازل والفلل: وضّح عدد الغرف وحالة العقار والأماكن التي تحتاج إلى تنظيف.','لخزانات المياه: أرسل نوع الخزان وسعته ومكانه لتحديد طريقة العمل المناسبة.','للكنب والسجاد والمجالس: أرفق صور القطع والمقاسات لتحديد نطاق التنظيف.'],
    highlights_en:['Homes and villas: share the room count, property condition and spaces requiring cleaning.','Water tanks: provide the tank type, capacity and location to discuss a suitable approach.','Sofas, carpets and majlis seating: send photos and dimensions to clarify the work scope.'],
  },
  {
    id:'naeem-kalba',slug:'kalba',name_ar:'كلباء',name_en:'Kalba',
    directoryPath:'/uae/sharjah/kalba/cleaning-services',
    description_ar:'طلبات تنظيف المنازل والفلل والخزانات والمفروشات في كلباء بالمنطقة الشرقية من إمارة الشارقة، مع مراجعة الموقع والموعد قبل الاتفاق.',
    description_en:'Cleaning enquiries for homes, villas, tanks and furnishings in Kalba on Sharjah’s east coast, subject to location and appointment confirmation.',
    details_ar:'إذا كان موقعك في كلباء، أرسل الموقع الدقيق وصورًا توضّح احتياجك. لتنظيف المنزل اذكر عدد الغرف والمساحة، ولغسيل الخزان حدّد السعة وطريقة الوصول، ولتنظيف المجالس والمفروشات أرسل عدد القطع وأبعادها. يتحدد السعر والموعد بعد مراجعة التفاصيل.',
    details_en:'If your property is in Kalba, share its exact location and photos of the work required. For homes, include room count and size; for tanks, capacity and access; for majlis seating and upholstery, item count and dimensions. Pricing and timing are confirmed after reviewing these details.',
    highlights_ar:['تنظيف الشقق والفلل بحسب المساحة وحالة المطبخ والحمامات والمجالس.','غسيل الخزانات وفق نوعها وحجمها وتجهيزات الوصول والتصريف.','العناية بالكنب والستائر والمجالس بعد مراجعة نوع الأقمشة وحالتها.'],
    highlights_en:['Apartment and villa cleaning planned around space, kitchens, bathrooms and majlis areas.','Tank cleaning scoped according to type, size, access and drainage arrangements.','Sofa, curtain and majlis cleaning discussed after checking fabric type and condition.'],
  },
  {
    id:'naeem-khorfakkan',slug:'khorfakkan',name_ar:'خورفكان',name_en:'Khorfakkan',
    directoryPath:'/uae/sharjah/khorfakkan/cleaning-services',
    description_ar:'استفسر عن تنظيف الفلل والشقق وخزانات المياه والكنب والسجاد في خورفكان التابعة لإمارة الشارقة، مع تأكيد التوافر والسعر حسب الطلب.',
    description_en:'Enquire about villa, apartment, water tank, sofa and carpet cleaning in Khorfakkan, Sharjah, with availability and pricing confirmed per request.',
    details_ar:'لترتيب خدمة في خورفكان، شارك موقع العقار ونوعه والمساحات المطلوبة، أو أرسل سعة خزان المياه وصور موقعه، أو صور المفروشات المطلوب تنظيفها. اطلب تحديد الأعمال المشمولة والمواد أو التجهيزات اللازمة والموعد المناسب قبل تأكيد الحجز.',
    details_en:'To arrange a service in Khorfakkan, send your property location, type and areas to clean; alternatively, share water tank capacity and access photos, or photos of the furnishings. Confirm the included tasks, required materials or arrangements and preferred date before booking.',
    highlights_ar:['تنظيف الفلل والمنازل: تحديد الغرف والأرضيات والمطابخ والحمامات المشمولة.','غسيل وتعقيم الخزانات: مراجعة السعة والوصول وإجراءات تجهيز الخزان.','تنظيف الكنب والسجاد: اختيار طريقة مناسبة لنوع القماش والبقع بعد فحص التفاصيل.'],
    highlights_en:['Villa and home cleaning: identify the rooms, floors, kitchens and bathrooms in scope.','Tank cleaning and sanitization: review capacity, access and preparation requirements.','Sofa and carpet care: choose a suitable method after assessing fabrics and stains.'],
  },
];
const coverageAreas = [...areas, ...eastCoastCoverage];
const gallery = [
  {
    id:'naeem-brand-cleaning',image:'/images/providers/al-naeem/brand-cleaning-cover.webp',
    name_ar:'شركة النعيم لخدمات التنظيف',name_en:'Al Naeem Cleaning Services',
    description_ar:'تصميم إعلاني للخدمات المنزلية وتنظيف المباني والخزانات.',
    description_en:'Branded creative for home, building and water tank cleaning.',
  },
  {
    id:'naeem-brand-tank',image:'/images/providers/al-naeem/brand-tank-cleaning.webp',
    name_ar:'غسيل وتعقيم خزانات المياه',name_en:'Water Tank Cleaning & Sanitization',
    description_ar:'تصميم إعلاني خاص بغسيل وتعقيم خزانات المياه.',
    description_en:'Branded creative for water tank cleaning and sanitization.',
  },
  {
    id:'naeem-brand-majlis',image:'/images/providers/al-naeem/brand-majlis-cleaning.webp',
    name_ar:'تنظيف المجالس والستائر والمفروشات',name_en:'Majlis, Curtain & Upholstery Cleaning',
    description_ar:'تصميم إعلاني لتنظيف المجالس والمفروشات والستائر.',
    description_en:'Branded creative for majlis, curtain and upholstery cleaning.',
  },
];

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
// Shared editorial publication source for company, services and all geographic directory cards.
export const AL_NAEEM_EDITORIAL_DATA = {
    profile: {
      id:'naeem-standalone-platform',
      slug:AL_NAEEM_SLUG,
      name_ar:'شركة النعيم لخدمات التنظيف والتعقيم وتنظيف الخزانات',
      name_en:'Al Naeem Cleaning, Sanitization & Water Tank Cleaning Services',
      description_ar:'شركة النعيم لخدمات التنظيف والتعقيم وتنظيف الخزانات تقدم تنظيف المنازل والفلل والمجالس والأحواش، وغسيل وتعقيم خزانات المياه، وتنظيف السجاد والكنب بالبخار، والعناية بالستائر والمفروشات. مقر التواصل: دبي، القصيص، شارع دمشق. يمكن طلب عرض سعر في دبي والشارقة وأم القيوين ورأس الخيمة والعين والفجيرة وكلباء وخورفكان، مع تأكيد التوافر قبل الحجز.',
      description_en:'Al Naeem provides home and villa cleaning, water tank cleaning and sanitization, carpet and sofa steam cleaning, and deep cleaning for curtains, upholstery and majlis seating. Contact location: Damascus Street, Al Qusais, Dubai. Enquiries are accepted for Dubai, Sharjah, Umm Al Quwain, Ras Al Khaimah, Al Ain, Fujairah, Kalba and Khorfakkan, subject to confirmed availability.',
      short_description_ar:'تنظيف المنازل والفلل والخزانات والكنب والسجاد والمفروشات في الإمارات.',
      short_description_en:'Home, villa, water tank, carpet, sofa and upholstery cleaning in the UAE.',
      phone:'+971522837071',whatsapp:'+971522837071',
      address_ar:'دبي، القصيص، شارع دمشق',address_en:'Damascus Street, Al Qusais, Dubai',
      logo_url:MEDIA+'logo.svg',
      cover_image_url:'/images/providers/al-naeem/home-villa-male.webp',
      
      // Brand-owned generated creative images, not documentation of completed projects.\n      // No verified provider badge, claim of trade licence or fabricated reviews.
      source:'platform_owner_supplied',
    },
    services,offers,areas,coverageAreas,additionalRequests,gallery,
};
export async function getAlNaeemData() { return AL_NAEEM_EDITORIAL_DATA; }

export async function getAlNaeemProps(context,locale,parts=[]) {
  const route=resolveAlNaeemRoute(parts);
  if(!route)return {notFound:true};
  const data=await getAlNaeemData();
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
```

## lib/alNaeemLocalSeo.js

```javascript
import { getArea } from '../data/siteTaxonomy';
import { AL_NAEEM_SLUG, AL_NAEEM_EDITORIAL_DATA, alNaeemPath, NAEEM_DIRECTORY_EMIRATES, naeemGeographicBase } from './alNaeemPresence';
// Keep company placements aligned with actual geography and existing directory URLs.
// Kalba and Khorfakkan are cities in Sharjah; Fujairah City is in Fujairah.
export function alNaeemCoverageFor(emirateSlug, areaSlug = null) {
  if (emirateSlug === 'sharjah' && (areaSlug === 'kalba' || areaSlug === 'khorfakkan')) return areaSlug;
  // Emirate-level enquiry coverage includes approved Fujairah districts; verify each appointment.
  if (emirateSlug === 'abu-dhabi') return areaSlug === 'al-ain' ? 'al-ain' : null;
  if (emirateSlug === 'fujairah') return 'fujairah';
  return emirateSlug;
}

export const AL_NAEEM_EAST_COAST_DETAILS = {
  fujairah: {
    ar: {
      title: 'تنظيف الفلل والمنازل والواجهات في الفجيرة',
      intro: 'عند طلب تنظيف في الفجيرة، أرسل موقع العقار ومساحته وعدد الغرف أو تفاصيل الخزان والمفروشات. يساعد تحديد العمل المطلوب في مقارنة عروض الأسعار واختيار موعد مناسب.',
      quote: 'اذكر الحي في الفجيرة، ونوع العقار، وصور الأجزاء المطلوب تنظيفها، واسأل عن نطاق التنفيذ وتكلفة الانتقال قبل الحجز.',
    },
    en: {
      title: 'Home, villa and exterior cleaning in Fujairah',
      intro: 'For a cleaning enquiry in Fujairah, share the property location, size and room count, or details of the water tank and furnishings. A clear scope helps you compare quotes and confirm scheduling.',
      quote: 'Share your Fujairah neighbourhood, property type and photos, and confirm the work scope and any travel charges before booking.',
    },
  },
  kalba: {
    ar: {
      title: 'خدمات تنظيف المنازل والخزانات والأحواش في كلباء',
      intro: 'في كلباء، حدّد إن كان المطلوب تنظيفًا داخليًا للفيلا، أو تنظيف الخزان، أو الأسطح الخارجية والأحواش. تختلف التجهيزات حسب نوع الأرضية ومدى اتساخها وإمكانية الوصول.',
      quote: 'شارك موقع العقار في كلباء، والمساحة، وصور الخزان أو الأحواش أو الواجهة، واطلب تحديد الأعمال المشمولة كتابيًا.',
    },
    en: {
      title: 'Home, tank and courtyard cleaning in Kalba',
      intro: 'In Kalba, distinguish between interior villa cleaning, tank cleaning and outdoor courtyards. Equipment and scope depend on surface material, condition and access.',
      quote: 'Share the Kalba location, measurements and photos of the tank, courtyard or facade, and request a written scope of work.',
    },
  },
  khorfakkan: {
    ar: {
      title: 'تنظيف الواجهات والفلل والمواقف في خورفكان',
      intro: 'في خورفكان، اذكر نوع الواجهة أو الموقف أو المنزل ومساحة العمل، خصوصًا عند وجود أملاح أو أتربة على الأسطح الخارجية. طريقة التنظيف المناسبة تُحدّد بعد مراجعة مادة السطح وإمكانية الوصول.',
      quote: 'أرسل موقع العقار في خورفكان وصور الواجهة أو موقف السيارات وعدد الأدوار أو المساحة، واطلب توضيح السلامة والتجهيزات اللازمة.',
    },
    en: {
      title: 'Facade, villa and parking-area cleaning in Khorfakkan',
      intro: 'In Khorfakkan, specify the facade material, parking-area size or property layout, especially where salt or dust affects outdoor surfaces. The suitable method depends on materials and safe access.',
      quote: 'Share the Khorfakkan location, photos and measurements, and confirm access and safety arrangements for facade or parking cleaning.',
    },
  },
};

/**
 * Resolve older contextual directory links to the same canonical provider
 * page used by the current card. Unknown and unsupported areas remain 404.
 */
export function alNaeemDirectoryRedirect(parts,locale='ar') {
  if(!Array.isArray(parts)||parts.at(-1)!==AL_NAEEM_SLUG)return null;
  const emirate=parts[0];
  let area=null;
  if(parts.length===3&&parts[1]==='cleaning-services') {
    area=null;
  } else if(parts.length===4&&parts[2]==='cleaning-services'&&
    (getArea(emirate,parts[1])||(emirate==='abu-dhabi'&&parts[1]==='al-ain'))) {
    area=parts[1];
  } else return null;
  const coverage=alNaeemCoverageFor(emirate,area);
  if(!coverage || !AL_NAEEM_EDITORIAL_DATA.coverageAreas.some(row=>row.slug===coverage))return null;
  return NAEEM_DIRECTORY_EMIRATES.includes(emirate)
    ? naeemGeographicBase(locale,emirate,area)
    : alNaeemPath(locale,{kind:'service-areas',slug:coverage});
}
```

## lib/alNaeemCanonical.cjs

```javascript
// Contextual copies of a provider's collection contain the same list as the
// main profile. Individual geographic services and the local profile itself
// retain their own route and are not collapsed into the collection.
function alNaeemCanonicalRoute(route = {}) {
  if (route.contextBase && !route.slug && ['services', 'offers', 'service-areas'].includes(route.kind)) {
    return { kind: route.kind };
  }
  return route;
}
module.exports = { alNaeemCanonicalRoute };
```

## components/provider/AlNaeemPresencePage.js

```javascript
import CompanyPageNav from './CompanyPageNav';
import CompanyContactBar from './CompanyContactBar';
import Head from 'next/head';
import CleaningServiceDetails from './CleaningServiceDetails';
import { cleaningContent, cleaningRequestMessage } from '../../lib/cleaningLandingContent';
import Link from 'next/link';
import { useState } from 'react';
import { Phone, MessageCircle, MapPin, ArrowLeft, ArrowRight, ChevronDown, Clock3, Sparkles, Droplets, ShieldCheck, CheckCircle2, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { alNaeemPath, AL_NAEEM_ORIGIN } from '../../lib/alNaeemPresence';
import { alNaeemCanonicalRoute } from '../../lib/alNaeemCanonical.cjs';

const texts = {
  ar: {
    brand: 'شركة النعيم', sector: 'خدمات التنظيف والتعقيم', home:'الرئيسية', services:'الخدمات', offers:'العروض', 'service-areas':'مناطق الخدمة',
    badge:'تنظيف المنازل والمفروشات والخزانات', hero:'النعيم لخدمات تنظيف بيتك ومفروشاتك.',
    lead:'تنظيف المنازل والفلل والخزانات والمجالس والكنب والسجاد والستائر، مع استقبال طلبات تنظيف الواجهات والأحواش والحدائق والمواقف. أخبرنا بالتفاصيل لتحصل على عرض واضح قبل التنفيذ.',
    book:'اطلب عرض سعر عبر واتساب', call:'اتصل الآن', whatsapp:'واتساب', seeServices:'استكشف الخدمات',
    locations:'دبي • الشارقة • أم القيوين • رأس الخيمة • العين • الفجيرة • كلباء • خورفكان', serviceTitle:'اختر الخدمة التي تحتاجها',
    serviceLead:'اختر ما يحتاجه بيتك، وتعرّف على التفاصيل لترتيب الخدمة المناسبة.',
    offerTitle:'عروض النعيم لخدمات التنظيف', offerLead:'تعرّف على تفاصيل الخصم واطلب تأكيد السعر الأساسي وشروط السريان مباشرة من الشركة قبل الحجز.',
    areaTitle:'أين تتوفر خدمات النعيم؟', areaLead:'اختر منطقتك لعرض تفاصيل التواصل والخدمات، ثم أكّد إمكانية الوصول والموعد قبل الحجز.',
    about:'عن شركة النعيم', aboutTitle:'اهتمام بالتفاصيل يبدأ من فهم المكان',
    aboutCopy:'تختلف احتياجات الفيلا عن الشقة، كما يختلف تنظيف خزان المياه عن العناية بالأقمشة والمجالس. لذلك يبدأ طلب الخدمة بتحديد نوع الموقع، وحجم العمل، ونوع الأسطح أو الأقمشة وحالتها. بعدها يمكن الاتفاق على نطاق واضح للخدمة والتوقيت والسعر.',
    process:'كيف تطلب الخدمة؟', processSteps:['اختر الخدمة المناسبة','أرسل صورًا أو تفاصيل الموقع ونطاق العمل','اطلب عرض سعر مكتوبًا وحدّد الموعد'],
    faqs:'أسئلة شائعة قبل الحجز',
    questions:[
      ['كيف أحصل على عرض سعر دقيق؟','أرسل نوع الخدمة والمنطقة والمساحة أو أبعاد القطع، وأرفق صورًا إن أمكن. بعد تقييم التفاصيل يتم تأكيد نطاق العمل والسعر.'],
      ['هل الأسعار ثابتة لجميع المنازل والخزانات؟','لا. يعتمد السعر على مساحة الموقع ونوع الخدمة وحالة الأقمشة أو الخزان والمعدات والوقت المطلوب.'],
      ['هل تتوفر الخدمة في العين أو خارج دبي؟','تستقبل الشركة الطلبات للمناطق المذكورة، لكن التوافر وتوقيت الانتقال يُؤكدان مباشرة قبل الحجز.'],
      ['كيف أستفيد من خصم عشرة بالمئة؟','راجع صفحة العرض الخاص بالخدمة واطلب تأكيد السعر الأصلي وقيمة الخصم وشروط سريانه قبل الموافقة على تنفيذ العمل.']
    ],
    city:'الموقع الأساسي', address:'القصيص، شارع دمشق، دبي', map:'ابحث عن العنوان في خرائط Google',
    related:'خدمات قد تهمك', coverageNote:'توافر الخدمة والموعد والسعر يؤكدها فريق الشركة بعد مراجعة الموقع.',
    localScope:'تفاصيل تساعدنا في تجهيز طلبك', localScopeNote:'أرسل موقعك والتفاصيل المطلوبة عبر واتساب، واطلب تأكيد نطاق الخدمة والموعد والسعر قبل الحجز.',
    view:'عرض التفاصيل', all:'عرض جميع الصفحات', back:'العودة إلى الشركة', more:'اكتشف المزيد',
    official:'دليل الشركات والمهنيين', offerBadge:'خصم عشرة بالمئة', request:'اطلب التفاصيل', serviceScope:'قبل طلب الخدمة',
    companyDetails:'معلومات التواصل', emailNote:'التواصل المباشر مع الشركة عبر الهاتف أو واتساب.',
    imagesNote:'الصور توضيحية للخدمات وليست توثيقًا لأعمال نفّذتها الشركة.',
    noOffers:'لا توجد عروض متاحة حاليًا.', noAreas:'لا توجد مناطق معلنة حاليًا.',
    noService:'لا توجد خدمات متاحة حاليًا.',
    secure:'لا توجد أسعار ثابتة غير مؤكدة', feedback:'خدمة مناسبة، عرض واضح، وقرار أسهل.',
    category:'دليل خدمات التنظيف', langSwitch:'English', discover:'تصفّح الأقسام',
  },
  en: {
    brand:'Al Naeem',sector:'Cleaning & Sanitization Services',home:'Home',services:'Services',offers:'Offers','service-areas':'Service areas',
    badge:'Homes, upholstery and water tank cleaning',hero:'Al Naeem cleaning for your home and furnishings.',
    lead:'Home, villa, water tank, sofa, carpet, curtain and majlis cleaning. Ask about facade, courtyard, garden-area and parking-lot cleaning too. Share your requirements for a clear quotation.',
    book:'Request a quote on WhatsApp',call:'Call now',whatsapp:'WhatsApp',seeServices:'Explore services',
    locations:'Dubai • Sharjah • Umm Al Quwain • Ras Al Khaimah • Al Ain • Fujairah • Kalba • Khorfakkan',serviceTitle:'Find the cleaning service you need',
    serviceLead:'Choose what your home needs and explore the details to plan a suitable visit.',
    offerTitle:'Al Naeem cleaning offers',offerLead:'Check the service-specific offer, then confirm the original price, discount conditions and availability with the company before booking.',
    areaTitle:'Where does Al Naeem take requests?',areaLead:'Explore service-area details and contact options, and confirm scheduling and availability before booking.',
    about:'About Al Naeem',aboutTitle:'Good cleaning starts with understanding the space',
    aboutCopy:'A villa needs a different cleaning plan from an apartment, and water tanks require different procedures from upholstery and majlis seating. Start by describing the location, scope, materials and condition, then agree on timing, price and the included work.',
    process:'How to request a service',processSteps:['Choose the appropriate service','Share photos or details of your property and required work','Request a written quotation and confirm the date'],
    faqs:'Frequently asked questions',
    questions:[
      ['How do I get an accurate quote?','Share the service, location, area or dimensions, and photographs where possible. The company can then confirm the work scope and price.'],
      ['Are prices fixed for every home and water tank?','No. The price depends on size, materials, condition, equipment and the estimated time required.'],
      ['Can I request cleaning in Al Ain or outside Dubai?','The company accepts enquiries for the listed areas, but availability and travel times must be confirmed directly before booking.'],
      ['How can I use the ten percent discount?','Open the relevant offer page and confirm the original quoted price, discount amount and validity with the company before agreeing to work.']
    ],
    city:'Business contact location',address:'Damascus Street, Al Qusais, Dubai',map:'Find address on Google Maps',
    related:'Related services',coverageNote:'Final service availability, appointment and pricing are confirmed after reviewing your property and requirements.',
    localScope:'What to include in your request',localScopeNote:'Send your location and service details on WhatsApp, then confirm the scope, appointment and price before booking.',
    view:'View details',all:'View all pages',back:'Back to company',more:'Learn more',
    official:'Business & Professionals Directory',offerBadge:'ten percent off',request:'Request details',serviceScope:'Before booking',
    companyDetails:'Contact details',emailNote:'Contact the company directly by phone or WhatsApp.',
    noOffers:'No offers currently available.',noAreas:'No declared service areas.',
    noService:'No services currently available.',
    secure:'No unconfirmed fixed prices',feedback:'The right service, a clear quote, an easier decision.',
    category:'Cleaning service directory',langSwitch:'العربية',discover:'Browse sections',
  }
};
const prefixPath = (locale,path) => (locale==='en'?'/en':'')+path;
const pick = (item,locale,key='name') => item?.[key+'_'+locale] || item?.[key+'_ar'] || '';
const whatsappHref = (number,subject) => {
  const n=String(number||'').replace(/\D/g,'');
  return n.length>=9&&n.length<=15?'https://wa.me/'+n+'?text='+encodeURIComponent(subject):null;
};
const safeTel = n => {
  const s=String(n||'').replace(/[^\d+]/g,'');
  return s.length>=10?'tel:'+s:null;
};
const mediaAlt = (item,locale) => pick(item,locale);
const mapUrl = 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Damascus Street, Al Qusais, Dubai');
function QuoteActions({phone,wa,locale,subject,large=false}) {
  const t=texts[locale];const phoneLink=safeTel(phone), waLink=whatsappHref(wa,subject);
  return <div className={"flex flex-wrap items-center gap-2 "+(large?"mt-6":"mt-4")}>
    {phoneLink&&<a href={phoneLink} aria-label={t.call} className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#D4AD63] px-5 py-3 text-[15px] font-extrabold text-[#102f46] shadow-sm transition hover:bg-[#E4BF79]"><Phone size={17}/>{t.call}</a>}
    {waLink&&<a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#d4bb89] bg-white px-5 py-3 text-[15px] font-bold text-[#173b56]"><MessageCircle size={18}/>{large?t.book:t.whatsapp}</a>}
  </div>;
}
function ServiceCard({item,locale,kind='services',areaSlug,contextBase=null}) {
  const t=texts[locale];const isOffer=kind==='offers';
  const href=item.isInquiry?alNaeemPath(locale,{kind:'home',...(contextBase?{contextBase}:{})})+'#request-'+item.slug:alNaeemPath(locale,{kind,slug:item.slug,...(kind==='services'&&areaSlug?{areaSlug}:{}),...(contextBase?{contextBase}:{})});
  return <article className="group overflow-hidden rounded-[22px] border border-[#e4e5e5] bg-white shadow-[0_8px_26px_rgba(19,48,70,.055)] transition hover:-translate-y-0.5 hover:shadow-lg">
    <Link href={href} className="flex h-full sm:block focus-visible:outline-offset-4">
      <div className="relative min-h-[160px] w-2/5 shrink-0 overflow-hidden bg-[#edf0ec] sm:aspect-[16/10] sm:min-h-0 sm:w-full">
        {item.image?<img src={item.image} alt={mediaAlt(item,locale)} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.025]" />:<span className="flex h-full w-full items-center justify-center bg-[#f4efe5] text-[#a78347]"><Sparkles size={36} aria-hidden="true"/></span>}
        {isOffer&&<span className="absolute end-3 top-3 rounded-full bg-[#d7ad61] px-3 py-1.5 text-sm font-black text-[#102f46]">{t.offerBadge}</span>}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:p-5">
        <h3 className="text-[19px] font-extrabold leading-[1.5] text-[#17344d] sm:text-[20px]">{pick(item,locale)}</h3>
        <p className="line-clamp-2 sm:line-clamp-3 text-[14px] leading-[1.75] text-[#607181]">{pick(item,locale,'description')}</p>
        <span className="mt-2 inline-flex items-center gap-2 self-start rounded-xl border border-[#e4e8e9] bg-[#f8fafb] px-3.5 py-2 text-[14px] font-bold text-[#153a54]">{t.view}<ArrowLeft aria-hidden size={16} className={locale==='en'?'rotate-180':''}/></span>
      </div>
    </Link>
  </article>;
}
function CardGrid({items,kind,locale,areaSlug,contextBase=null}) {
  const t=texts[locale];
  if(!items?.length)return <p className="rounded-2xl border border-dashed p-5">{kind==='offers'?t.noOffers:t.noService}</p>;
  if(kind==='service-areas')return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
    {items.map(x=><Link href={alNaeemPath(locale,{kind,slug:x.slug})} key={x.slug} className="flex min-h-28 flex-col items-start justify-between rounded-[18px] border border-[#e6e8e9] bg-white p-4 shadow-sm transition hover:border-[#c9aa68]">
      <MapPin size={23} className="text-[#c59b4f]"/><span className="text-[16px] font-bold text-[#163b56]">{pick(x,locale)}</span><span className="text-[12px] text-[#6c7e8d]">{t.view}</span>
    </Link>)}
  </div>;
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:gap-5">{items.map(item=><ServiceCard key={item.id} item={item} locale={locale} kind={kind} areaSlug={areaSlug} contextBase={contextBase}/>)}</div>;
}
function Segment({kind,locale,items,title,lead,showAll=true,areaSlug,contextBase=null}) {
  const t=texts[locale];return <section id={kind} className="mx-auto w-full max-w-[1180px] scroll-mt-28 px-4 py-8 sm:px-6 sm:py-12">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-[760px]"><span className="mb-2 block text-[12px] font-bold tracking-wide text-[#ab803b]">{t.brand} / {t[kind]}</span>
        <h2 className="text-[25px] font-extrabold leading-tight text-[#17334a] sm:text-[32px]">{title||t[kind]}</h2>
        {lead&&<p className="mt-2 text-[15px] leading-7 text-[#647384]">{lead}</p>}
      </div>
      {showAll&&items.length>0&&<Link href={alNaeemPath(locale,{kind,...(contextBase?{contextBase}:{})})} className="rounded-full border border-[#d6c49e] px-4 py-2 text-[13px] font-bold text-[#163951]">{t.all}</Link>}
    </div>
    <CardGrid items={items} kind={kind} locale={locale} areaSlug={areaSlug} contextBase={contextBase}/>
  </section>;
}
function FAQ({locale,subject,phone,wa}) {
  const t=texts[locale];return <section className="mx-auto max-w-[1180px] px-4 py-10 sm:px-6">
    <h2 className="mb-5 text-[26px] font-extrabold text-[#153650]">{t.faqs}</h2>
    <div className="grid gap-3 md:grid-cols-2">{t.questions.map(([q,a])=><details key={q} className="group rounded-[18px] border border-[#e0e6e9] bg-white p-4 shadow-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-[15px] font-bold text-[#17354b]">{q}<ChevronDown size={19} className="shrink-0 text-[#b18b49] transition group-open:rotate-180"/></summary>
      <p className="mt-3 text-[14px] leading-7 text-[#5b6e7a]">{a}</p>
    </details>)}</div>
    <QuoteActions phone={phone} wa={wa} locale={locale} subject={subject}/>
  </section>;
}
function AdditionalCleaningRequests({data,locale,wa}) {
  const en = locale === 'en';
  if (!data.additionalRequests?.length) return null;
  const localCleaningPaths = [
    { slug:'fujairah', path:'/uae/fujairah/fujairah-city/cleaning-services' },
    { slug:'kalba', path:'/uae/sharjah/kalba/cleaning-services' },
    { slug:'khorfakkan', path:'/uae/sharjah/khorfakkan/cleaning-services' },
  ];
  return <section id="additional-cleaning" className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6">
    <h2 className="text-[24px] font-extrabold leading-9 text-[#153b55]">{en ? 'Exterior, courtyard and parking-area cleaning' : 'تنظيف الواجهات والأحواش والحدائق ومواقف السيارات'}</h2>
    <p className="mt-2 max-w-4xl text-[15px] leading-8 text-[#526b7b]">{en ? 'Ask about these additional services. Share the location, surface type and photos to confirm availability, safe access, work scope and the quotation before booking.' : 'يمكنك الاستفسار عن الخدمات التالية. أرسل الموقع ونوع السطح والصور لتأكيد التوافر وإمكانية الوصول الآمن ونطاق العمل والسعر قبل الحجز.'}</p>
    <div className="mt-5 grid gap-3 md:grid-cols-3">
      {data.additionalRequests.map(request => <article id={'request-'+request.slug} key={request.slug} className="scroll-mt-28 rounded-[18px] border border-[#e2e6e7] bg-white p-5">
        <h3 className="text-[18px] font-extrabold leading-8 text-[#153b55]">{pick(request,locale)}</h3>
        <p className="mt-2 text-[14px] leading-7 text-[#526b7b]">{pick(request,locale,'description')}</p>
        <a className="mt-4 inline-flex min-h-11 items-center rounded-xl border border-[#d4bb89] px-4 text-sm font-bold text-[#173b55]" href={whatsappHref(wa,en?`Hello Al Naeem, please quote ${pick(request,locale)}. My location and photos are: `:`مرحبًا النعيم، أريد عرض سعر لخدمة ${pick(request,locale)}. الموقع والصور: `)} target="_blank" rel="noopener noreferrer">{en ? 'Request a quote' : 'اطلب عرض سعر'}</a>
      </article>)}
    </div>
    <nav aria-label={en?'East Coast cleaning directory':'دليل التنظيف في الساحل الشرقي'} className="mt-6 flex flex-wrap items-center gap-2 text-sm">
      <span className="font-bold text-[#153b55]">{en?'Explore cleaning by area:':'استكشف التنظيف حسب المنطقة:'}</span>
      {localCleaningPaths.map(item => <Link key={item.slug} href={prefixPath(locale,item.path)} className="rounded-xl border border-[#d4bb89] bg-white px-4 py-2 font-bold text-[#173b55]">{pick(data.coverageAreas.find(area=>area.slug===item.slug),locale)}</Link>)}
    </nav>
  </section>;
}
function BrandMediaGallery({gallery,locale}) {
  if (!gallery?.length) return null;
  const en=locale==='en';
  return <section className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6" aria-label={en?'Al Naeem service images':'صور خدمات شركة النعيم'}>
    <h2 className="text-[24px] font-extrabold leading-9 text-[#153b55]">{en?'Al Naeem service images':'صور خدمات شركة النعيم'}</h2>
    <div className="mt-5 grid gap-4 md:grid-cols-2">
      {gallery.map(item=><figure key={item.id} className="min-w-0 overflow-hidden rounded-[20px] border border-[#e1e5e7] bg-white">
        <div className="aspect-[4/3] overflow-hidden bg-[#f8f7f3] sm:aspect-[16/10]"><img src={item.image} alt={pick(item,locale)} loading="lazy" decoding="async" className="h-full w-full object-contain"/></div>
        <figcaption className="px-4 py-3 text-sm leading-7 text-[#526b7b]">{pick(item,locale,'description')}</figcaption>
      </figure>)}
    </div>
  </section>;
}
export default function AlNaeemPresencePage({data,locale='ar',route={kind:'home'},unavailable=false}) {
  const en=locale==='en',t=texts[locale];
  if(unavailable||!data)return <><Navbar locale={locale}/><main className="p-8" role="status">{en?'The company page is temporarily unavailable.':'صفحة الشركة غير متاحة مؤقتًا.'}</main><Footer locale={locale}/></>;
  const root=alNaeemPath(locale,{kind:'home',...(route.contextBase?{contextBase:route.contextBase}:{})}), path=alNaeemPath(locale,route);
   const locationName=route.contextBase?(en?route.contextPlaceEn:route.contextPlaceAr):null;
   const contextualNav=(kind,slug=null)=>alNaeemPath(locale,{kind,slug,...(route.contextBase?{contextBase:route.contextBase}:{})});
  const canonicalRoute=alNaeemCanonicalRoute(route);
  const canonicalPath=alNaeemPath(locale,canonicalRoute);
  const alt=alNaeemPath(en?'ar':'en',canonicalRoute);
  const serviceChoices=[...data.services,...(data.additionalRequests||[]).map(request=>({...request,isInquiry:true}))];
  const cols={services:serviceChoices,offers:data.offers,'service-areas':data.coverageAreas||data.areas};
  const item=route.slug?cols[route.kind]?.find(x=>x.slug===route.slug):null;
  const area=route.areaSlug?(data.coverageAreas||data.areas).find(x=>x.slug===route.areaSlug):null;
  const name=pick(data.profile,locale), title=route.kind==='home'?(locationName?(en?`${name} in ${locationName}`:`${name} في ${locationName}`):name):item?(area?(en?`${pick(item,locale)} in ${pick(area,locale)}`:`${pick(item,locale)} في ${pick(area,locale)}`):locationName?(en?`${pick(item,locale)} in ${locationName}`:`${pick(item,locale)} في ${locationName}`):pick(item,locale)):t[route.kind];
  const subject=cleaningRequestMessage({locale,company:t.brand,title,path});
  const serviceContent = item && route.kind === 'services' ? cleaningContent(item.slug,locale) : null;
  const relatedOffers = item && route.kind === 'services' ? data.offers.filter(offer=>offer.service_slug===item.slug) : [];
  const summary=item ? `${title} — ${t.brand}. ${pick(item,locale,'description')}` : route.kind==='home'?(locationName?`${t.lead} ${en?'Confirm cleaning availability and final scope in':'تأكد من توفر خدمة التنظيف ونطاق العمل في'} ${locationName}.`:t.lead):`${t[route.kind]} — ${t.brand}. ${route.kind==='services'?t.serviceLead:route.kind==='offers'?t.offerLead:t.areaLead}`;
  const metaTitle=title+' | '+(route.kind==='home'?t.sector:t.brand)+' | '+(en?'Biet Al Reef':'بيت الريف');
  const photo=data.profile.cover_image_url;
  const phone=data.profile.phone,wa=data.profile.whatsapp;
  const related=item?data.services.filter(x=>x.slug!==item.slug).slice(0,2):[];
  const companySchema={'@context':'https://schema.org','@type':'LocalBusiness','@id':AL_NAEEM_ORIGIN+alNaeemPath('ar',{kind:'home'})+'#company',name,url:AL_NAEEM_ORIGIN+alNaeemPath('ar',{kind:'home'}),telephone:phone,image:AL_NAEEM_ORIGIN+photo,address:{'@type':'PostalAddress',streetAddress:'Damascus Street, Al Qusais',addressLocality:'Dubai',addressCountry:'AE'},areaServed:(data.coverageAreas||data.areas).map(a=>({'@type':'Place',name:pick(a,locale)}))};
  const pageSchema={'@context':'https://schema.org','@type':item&&route.kind==='services'?'Service':route.kind==='home'?'WebPage':item&&route.kind==='offers'?'WebPage':'CollectionPage',name:title,url:AL_NAEEM_ORIGIN+canonicalPath,description:summary,...(item&&route.kind==='services'?{provider:{'@id':companySchema['@id']},areaServed:route.contextBase?[{'@type':'Place',name:en?route.contextPlaceEn:route.contextPlaceAr}]:area?[{'@type':'Place',name:pick(area,locale)}]:companySchema.areaServed}:{about:{'@id':companySchema['@id']}})};
  const geoCrumbs=route.contextEmirateSlug?[
    {name:en?'UAE directory':'دليل الإمارات',item:AL_NAEEM_ORIGIN+(en?'/en':'')+'/uae'},
    {name:en?route.contextEmirateEn:route.contextEmirateAr,item:AL_NAEEM_ORIGIN+(en?'/en':'')+'/uae/'+route.contextEmirateSlug},
    ...(route.contextAreaSlug?[{name:en?route.contextAreaEn:route.contextAreaAr,item:AL_NAEEM_ORIGIN+(en?'/en':'')+'/uae/'+route.contextEmirateSlug+'/'+route.contextAreaSlug}]:[]),
    {name:t.sector,item:AL_NAEEM_ORIGIN+(en?'/en':'')+route.contextBase},
    {name:t.brand,item:AL_NAEEM_ORIGIN+root},
    ...(item?[{name:title,item:AL_NAEEM_ORIGIN+path}]:[])
  ]:null;
  const providerCrumbs=[{name:t.official,item:AL_NAEEM_ORIGIN+(en?'/en':'')+'/providers'},{name:t.brand,item:AL_NAEEM_ORIGIN+root},...(route.kind==='home'?[]:area?[{name:t['service-areas'],item:AL_NAEEM_ORIGIN+alNaeemPath(locale,{kind:'service-areas'})},{name:pick(area,locale),item:AL_NAEEM_ORIGIN+alNaeemPath(locale,{kind:'service-areas',slug:area.slug})}]:[{name:t[route.kind],item:AL_NAEEM_ORIGIN+alNaeemPath(locale,{kind:route.kind})}]),...(item?[{name:title,item:AL_NAEEM_ORIGIN+path}]:[])];
  const breadcrumbSchema={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:(geoCrumbs||providerCrumbs).map((entry,index)=>({'@type':'ListItem',position:index+1,...entry}))};
  const structured=[companySchema,pageSchema,breadcrumbSchema];
  return <div dir={en?'ltr':'rtl'} lang={en?'en':'ar'} className="min-h-screen bg-[#faf9f6] font-sans text-[#1a3143]">
    <Head>
      <title>{metaTitle}</title><meta name="description" content={(summary||t.lead).slice(0,165)}/>
      <meta name="robots" content="index,follow"/>
      <link rel="canonical" href={AL_NAEEM_ORIGIN+canonicalPath}/>
      <link rel="alternate" hrefLang={en?'en-AE':'ar-AE'} href={AL_NAEEM_ORIGIN+canonicalPath}/>
      <link rel="alternate" hrefLang={en?'ar-AE':'en-AE'} href={AL_NAEEM_ORIGIN+alt}/>
      <link rel="alternate" hrefLang="x-default" href={AL_NAEEM_ORIGIN+alNaeemPath('ar',canonicalRoute)}/>
      <meta property="og:title" content={metaTitle}/>
      <meta property="og:description" content={(summary||t.lead).slice(0,165)}/>
      <meta property="og:type" content="website"/>
      <meta property="og:image" content={AL_NAEEM_ORIGIN+photo}/>
      <meta property="og:url" content={AL_NAEEM_ORIGIN+canonicalPath}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/>
    </Head>
    <Navbar locale={locale}/>
    <CompanyPageNav locale={locale} homeHref={root} active={route.kind} hrefs={{home:root,services:contextualNav("services"),offers:contextualNav("offers"),"service-areas":contextualNav("service-areas")}}/>
    <main>
      <div className="mx-auto max-w-[1180px] px-4 pt-4 sm:px-6">
        <nav aria-label={en?'Breadcrumb':'مسار التنقل'} className="mb-4 flex flex-wrap items-center gap-2 text-[12px] text-[#67798b]">
          <Link href={en?'/en/providers':'/providers'}>{t.official}</Link><span>›</span><Link href={root}>{t.brand}</Link>
          {route.contextBase&&<><span>›</span><Link href={alNaeemPath(locale,{kind:'home'})} className="font-bold text-[#185b87]">{en?'Main Al Naeem company profile':'الملف الرئيسي لشركة النعيم'}</Link></>}
          {route.kind!=='home'&&<><span>›</span><Link href={alNaeemPath(locale,{kind:area?'service-areas':route.kind})}>{area?t['service-areas']:t[route.kind]}</Link></>}
          {area&&<><span>›</span><Link href={alNaeemPath(locale,{kind:'service-areas',slug:area.slug})}>{pick(area,locale)}</Link></>}
          {item&&<><span>›</span><span className="font-bold text-[#183852]">{title}</span></>}
        </nav>
      </div>
      <section className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="overflow-hidden rounded-[24px] border border-[#e5e7e9] bg-white shadow-[0_14px_42px_rgba(21,49,68,.07)] sm:rounded-[30px]">
          <div className="grid md:grid-cols-[1fr_1.02fr]">
            <div className="relative h-40 sm:h-auto sm:min-h-[330px] md:order-2 md:min-h-[440px]">
              <img src={item?.image||photo} alt={item?mediaAlt(item,locale):en?'Al Naeem home cleaning services':'خدمات شركة النعيم لتنظيف المنازل والفلل'} fetchpriority="high" className="absolute inset-0 h-full w-full object-cover" />
             </div>
            <div className="flex flex-col justify-center p-5 sm:p-9 md:order-1 md:p-10">
              <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#eadbc0] bg-[#fff9ed] px-3 py-2 text-[12px] font-bold text-[#8b6c37]"><Sparkles size={14}/>{t.badge}</span>
              {route.kind==='home'&&<p className="mb-2 text-[15px] font-bold text-[#aa8648]">{name}</p>}
              <h1 className="text-[27px] font-extrabold leading-[1.35] tracking-[-.025em] text-[#142f48] sm:text-[40px] lg:text-[47px]">{route.kind==='home'?(locationName?(en?`${t.brand} cleaning in ${locationName}`:`خدمات ${t.brand} في ${locationName}`):t.hero):route.kind==='service-areas'&&item?(en?`${t.brand} cleaning in ${title}`:`خدمات ${t.brand} في ${title}`):title}</h1>
              <p className="mt-4 text-[15px] leading-[1.85] text-[#536b7c] sm:text-[17px]">{route.kind==='home'?t.lead:(item?pick(item,locale,'description'):t.lead)}</p>
              <QuoteActions phone={phone} wa={wa} locale={locale} subject={subject} large/>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-[13px] text-[#566f7e]"><MapPin size={16} className="text-[#b28c4a]"/>{t.address}</div>
              {route.kind==='home'&&<Link href={alNaeemPath(locale,{kind:'services'})} className="mt-4 inline-flex items-center gap-2 self-start text-[15px] font-bold text-[#18425e]">{t.seeServices}<ArrowLeft size={16} className={en?'rotate-180':''}/></Link>}
            </div>
          </div>
        </div>
      </section>

      {route.kind==='home'?<>
        <section className="mx-auto grid max-w-[1180px] gap-6 px-4 py-9 sm:px-6 md:grid-cols-2">
          <div className="rounded-[25px] border border-[#e7e3db] bg-white p-6 sm:p-8">
            <span className="text-[12px] font-bold text-[#ad8444]">{t.about}</span>
            <h2 className="mt-2 text-[24px] font-extrabold text-[#153850]">{t.aboutTitle}</h2>
            <p className="mt-4 text-[15px] leading-8 text-[#5c7180]">{t.aboutCopy}</p>
          </div>
          <div className="rounded-[25px] bg-[#18394f] p-6 text-white sm:p-8">
            <h2 className="text-[24px] font-extrabold">{t.process}</h2>
            <ol className="mt-5 space-y-4">{t.processSteps.map((step,i)=><li key={step} className="flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d1af73] font-extrabold text-[#18394f]"><CheckCircle2 size={18} aria-hidden="true"/></span><span className="text-[15px] leading-6">{step}</span></li>)}</ol>
          </div>
        </section>
      <section className="mx-auto max-w-[1180px] px-4 pb-12 sm:px-6">
        <div className="rounded-[22px] border border-[#e1e5e7] bg-white p-5 sm:p-7">
          <h2 className="text-[20px] font-extrabold text-[#173b53]">{t.companyDetails}</h2>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4"><p className="flex items-center gap-2 text-[15px] text-[#586d7b]"><MapPin size={17}/>{t.address}</p>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#d3bea0] px-4 py-2.5 text-[14px] font-bold text-[#173b53]">{t.map}</a></div>
         </div>
      </section>
        <Segment kind="services" locale={locale} title={t.serviceTitle} lead={t.serviceLead} items={serviceChoices} contextBase={route.contextBase}/>
        <div className="border-y border-[#e9e6df] bg-[#f2f1eb]"><Segment kind="offers" locale={locale} title={t.offerTitle} lead={t.offerLead} items={data.offers}/></div>
        <Segment kind="service-areas" locale={locale} title={t.areaTitle} lead={t.areaLead} items={data.coverageAreas||data.areas}/>
        <BrandMediaGallery gallery={data.gallery} locale={locale}/>
        <section id="company-posts" className="mx-auto max-w-[1180px] scroll-mt-36 px-4 py-5 sm:px-6"><h2 className="mb-3 text-xl font-extrabold text-[#17334a]">{en?"Posts":"المنشورات"}</h2><p className="rounded-xl border border-dashed border-[#d9d3c7] bg-white p-4 text-sm text-slate-600">{en?"No approved posts are published yet.":"لا توجد منشورات معتمدة منشورة حاليًا."}</p></section>

      </>:item?<>
        <section className="mx-auto max-w-[1180px] px-4 py-9 sm:px-6">
          <div className="rounded-[22px] border border-[#e2e6e7] bg-white p-5 sm:p-8">
            <span className="text-[13px] font-bold text-[#ac8649]">{route.kind==='services'?t.serviceScope:t[route.kind]}</span>
            <h2 className="mt-2 text-[24px] font-extrabold text-[#153b55]">{route.kind==='services'?(en?'Service details':'تفاصيل الخدمة'):title}</h2>
            <p className="mt-4 max-w-4xl text-[16px] leading-9 text-[#526b7b]">{pick(item,locale,'details')||pick(item,locale,'description')||t.coverageNote}</p>
            {serviceContent&&<CleaningServiceDetails content={serviceContent} locale={locale}/>}
            {area&&<p className="mt-4"><Link href={route.contextBase?root:alNaeemPath(locale,{kind:'service-areas',slug:area.slug})} className="text-[14px] font-bold text-[#174059] underline underline-offset-4">{en?`All Al Naeem services in ${pick(area,locale)}`:`جميع خدمات النعيم في ${pick(area,locale)}`}</Link></p>}
            {route.kind==='offers'&&item.service_slug&&<Link href={alNaeemPath(locale,{kind:'services',slug:item.service_slug,...(route.contextBase?{contextBase:route.contextBase}:{})})} className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#d7c49d] px-4 py-2.5 text-[14px] font-bold text-[#174059]">{en?'Explore included service':'تفاصيل الخدمة المرتبطة'}<ArrowLeft size={16} className={en?'rotate-180':''}/></Link>}
            {route.kind==='service-areas'&&<>
              {Array.isArray(item[en?'highlights_en':'highlights_ar'])&&<div className="mt-6 border-t border-[#e9e8e1] pt-5">
                <h3 className="text-[19px] font-extrabold text-[#153b55]">{t.localScope}</h3>
                <ul className="mt-4 grid gap-3 md:grid-cols-3">
                  {item[en?'highlights_en':'highlights_ar'].map((point,index)=><li key={index} className="flex items-start gap-2 rounded-xl bg-[#f8faf9] p-4 text-[14px] leading-7 text-[#526b7b]"><CheckCircle2 size={18} className="mt-1 shrink-0 text-[#b18b49]" aria-hidden="true"/><span>{point}</span></li>)}
                </ul>
                <p className="mt-4 text-[14px] leading-7 text-[#526b7b]">{t.localScopeNote}</p>
              </div>}
              <p className="mt-4 rounded-xl bg-[#f7f4eb] p-4 text-[14px] leading-7 text-[#735e39]">{t.coverageNote}</p>
            </>}
            <QuoteActions phone={phone} wa={wa} locale={locale} subject={subject}/>
          </div>
        </section>
        {relatedOffers.length>0&&<Segment kind="offers" locale={locale} items={relatedOffers} title={en?'Offers for this service':'عروض هذه الخدمة'} showAll={false} contextBase={route.contextBase}/>}
        {route.kind==='service-areas'?<Segment kind="services" locale={locale} items={serviceChoices} title={t.related} showAll areaSlug={route.slug} contextBase={route.contextBase}/>:related.length>0?<Segment kind="services" locale={locale} items={related} title={t.related} areaSlug={route.areaSlug} contextBase={route.contextBase}/>:null}
      </>:<Segment kind={route.kind} locale={locale} items={cols[route.kind]||[]} title={route.kind==='services'?t.serviceTitle:route.kind==='offers'?t.offerTitle:t.areaTitle} lead={route.kind==='services'?t.serviceLead:route.kind==='offers'?t.offerLead:t.areaLead} showAll={false} contextBase={route.contextBase}/>}
      {(route.kind==='home'||route.kind==='service-areas')&&<AdditionalCleaningRequests data={data} locale={locale} wa={wa}/>}
      {!serviceContent&&<FAQ locale={locale} subject={subject} phone={phone} wa={wa}/>}
      <section className="mx-auto max-w-[1180px] px-4 py-6 sm:px-6"><h2 className="text-xl font-bold text-[#173b53]">{en?'Explore cleaning on Biet Al Reef':'اكتشف خدمات التنظيف في بيت الريف'}</h2><div className="mt-4 flex flex-wrap gap-3 text-sm font-bold underline underline-offset-4"><Link href={en?'/en/categories/cleaning-services':'/services/cleaning'}>{en?'Cleaning services':'خدمات التنظيف'}</Link><Link href={prefixPath(locale,'/uae/abu-dhabi/al-ain/cleaning-services')}>{en?'Cleaning in Al Ain':'خدمات التنظيف في العين'}</Link><Link href={root}>{t.brand}</Link></div></section>

    </main>
    <Footer locale={locale}/>
    <CompanyContactBar locale={locale} phoneHref={safeTel(phone)} whatsappHref={whatsappHref(wa,subject)}/>
    <div className="h-20 md:hidden" aria-hidden="true"/>
  </div>;
}
```

## components/provider/AlNaeemDirectoryCard.js

```javascript
import DirectoryCompanyCard from './DirectoryCompanyCard';
import { companyCardFromPresence } from '../../lib/directoryCompanyCards';
import { alNaeemPath } from '../../lib/alNaeemPresence';

export default function AlNaeemDirectoryCard({data,locale='ar',whatsappMessage=null,coverageSlug=null,location=null,contextHref=null}) {
  const item = companyCardFromPresence(data,locale);
  if (item && coverageSlug && (data?.coverageAreas||data?.areas||[]).some(area=>area.slug===coverageSlug)) {
    // Same location-aware company card pattern used for Al Rehab, without adding a parallel profile.
    item.href=contextHref||alNaeemPath(locale,{kind:'service-areas',slug:coverageSlug});
    item.serviceLinks=(data.services||[]).slice(0,4).map(service=>({
      name:service[`name_${locale}`]||service.name_ar,
      href:contextHref?contextHref+'/services/'+service.slug:alNaeemPath(locale,{kind:'services',slug:service.slug,areaSlug:coverageSlug}),
    }));
    if(location)item.location=location;
  }
  if (item && whatsappMessage) {
    const number = String(item.whatsapp || '').replace(/\D/g, '');
    if (number.length >= 9 && number.length <= 15) item.whatsapp = `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage)}`;
  }
  return item ? <DirectoryCompanyCard item={item} locale={locale}/> : null;
}
```

## components/provider/AlNaeemLocalDiscovery.js

```javascript
import Link from 'next/link';
import AlNaeemDirectoryCard from './AlNaeemDirectoryCard';
import DiscoveryEntityCard from '../cards/DiscoveryEntityCard';
import { AL_NAEEM_EDITORIAL_DATA, alNaeemPath, naeemGeographicBase, NAEEM_DIRECTORY_EMIRATES } from '../../lib/alNaeemPresence';
import { alNaeemCoverageFor, AL_NAEEM_EAST_COAST_DETAILS } from '../../lib/alNaeemLocalSeo';

export default function AlNaeemLocalDiscovery({ emirate, area = null, locale = 'ar', detailed = false, cardOnly = false, showServices = false, profileOnly = false, mode = null }) {
  const coverageSlug = alNaeemCoverageFor(emirate?.slug, area?.slug || null);
  const place = AL_NAEEM_EDITORIAL_DATA.coverageAreas.find(item => item.slug === coverageSlug);
  if (!place) return null;

  const en = locale === 'en', prefix = en ? '/en' : '';
  const listingMode = mode || (showServices ? 'services' : 'profile');
  const cityName = area ? (en ? area.nameEn : area.nameAr) : (en ? emirate.nameEn : emirate.nameAr);
  const cityDetails = AL_NAEEM_EAST_COAST_DETAILS[coverageSlug]?.[locale];
  const contextHref=NAEEM_DIRECTORY_EMIRATES.includes(emirate.slug)?naeemGeographicBase(locale,emirate.slug,area?.slug):null;
  const companyPath=contextHref||alNaeemPath(locale,{kind:'service-areas',slug:coverageSlug});
  const servicePath = `${prefix}/uae/${emirate.slug}${area ? `/${area.slug}` : ''}/cleaning-services`;
  const whatsappMessage = en
    ? `Hello Al Naeem, I would like a cleaning quotation in ${cityName}.\nService needed: \nProperty / parking area: \nSize / measurements: \nPreferred date: \nPhotos: \nListing: https://bietalreef.ae${servicePath}`
    : `مرحبًا شركة النعيم، أريد عرض سعر للتنظيف في ${cityName}.\nالخدمة المطلوبة: \nنوع العقار أو الموقف: \nالمساحة والمقاسات: \nالموعد المناسب: \nالصور: \nرابط الدليل: https://bietalreef.ae${servicePath}`;
  const crumbs = [
    { href: `${prefix}/uae`, label: en ? 'UAE directory' : 'المنصة' },
    { href: `${prefix}/uae/${emirate.slug}`, label: en ? emirate.nameEn : emirate.nameAr },
    ...(area ? [{ href: `${prefix}/uae/${emirate.slug}/${area.slug}`, label: cityName }] : []),
    { href: servicePath, label: en ? 'Cleaning services' : 'خدمات التنظيف' },
    { href: companyPath, label: en ? 'Al Naeem' : 'شركة النعيم' },
  ];

  // Same compact DirectoryCompanyCard used for Al Rehab on location pages.
  const profileCard=<AlNaeemDirectoryCard data={AL_NAEEM_EDITORIAL_DATA} locale={locale} coverageSlug={profileOnly?null:coverageSlug} location={cityName} whatsappMessage={whatsappMessage} contextHref={profileOnly?null:contextHref}/>;
  const publishedServices=listingMode==='services'&&contextHref?<section aria-label={en?'Al Naeem cleaning services':'خدمات شركة النعيم للتنظيف'} className="space-y-3">
    <h3 className="text-xl font-extrabold text-[#193b53]">{en?'Al Naeem cleaning services in '+cityName:'خدمات شركة النعيم للتنظيف في '+cityName}</h3>
    <p className="text-sm leading-7 text-slate-600">{en?'Review service details for your area, then confirm coverage and appointment availability.':'استعرض تفاصيل الخدمات في منطقتك، ثم تأكد من نطاق التغطية وتوفر الموعد قبل الحجز.'}</p>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {AL_NAEEM_EDITORIAL_DATA.services.map(service=><DiscoveryEntityCard key={service.slug} type="service" locale={locale} item={{
        href:contextHref+'/services/'+service.slug,
        name:service['name_'+locale],description:service['description_'+locale],
        image:service.image,providerName:en?'Al Naeem Cleaning':'شركة النعيم لخدمات التنظيف',
        providerHref:companyPath,location:cityName
      }}/>)}
    </div>
  </section>:null;
  if(cardOnly)return listingMode==='services'?publishedServices:profileCard;

  return <div dir={en ? 'ltr' : 'rtl'} className="min-w-0 rounded-2xl border border-[#d9c9ac] bg-[#fbfaf6] p-4 sm:p-5">
    <nav aria-label={en ? 'Company discovery path' : 'مسار الوصول إلى الشركة'} className="mb-4 flex flex-wrap items-center gap-1.5 text-xs leading-6 text-[#546778]">
      {crumbs.map((crumb, index) => <span key={crumb.href} className="inline-flex items-center gap-1.5">
        {index > 0 && <span aria-hidden="true">/</span>}
        <Link href={crumb.href} className="font-semibold underline-offset-4 hover:underline">{crumb.label}</Link>
      </span>)}
    </nav>
    <h3 className="mb-2 text-xl font-extrabold leading-8 text-[#193b53]">{cityDetails?.title || (en ? `Al Naeem cleaning enquiries in ${cityName}` : `استفسارات تنظيف النعيم في ${cityName}`)}</h3>
    <p className="mb-4 text-sm leading-8 text-[#536777]">{cityDetails?.intro || place[`description_${locale}`]}</p>
    {detailed && place[`details_${locale}`] && <div className="mb-4 rounded-xl bg-white p-4 text-sm leading-8 text-[#536777]">
      <p>{place[`details_${locale}`]}</p>
      {place[`highlights_${locale}`]?.length > 0 && <ul className="mt-3 list-inside list-disc space-y-1">
        {place[`highlights_${locale}`].map(point => <li key={point}>{point}</li>)}
      </ul>}
    </div>}
    {detailed && <div className="mb-4 border-t border-[#e4dbcb] pt-4">
      <h4 className="mb-3 text-base font-extrabold text-[#193b53]">{en ? 'Additional cleaning requests to discuss' : 'خدمات تنظيف إضافية يمكن الاستفسار عنها'}</h4>
      <ul className="grid gap-2">
        {AL_NAEEM_EDITORIAL_DATA.additionalRequests.map((request) => <li key={request.slug} className="rounded-xl bg-white p-3">
          <strong className="text-sm text-[#193b53]">{request[`name_${locale}`]}</strong>
          <p className="mt-1 text-xs leading-6 text-[#536777]">{request[`description_${locale}`]}</p>
        </li>)}
      </ul>
      <p className="mt-3 text-sm leading-7 text-[#536777]">{cityDetails?.quote || (en ? 'Share the property location, size and photos. Confirm availability, scope and price with the company.' : 'أرسل الموقع والمساحة والصور، ثم تأكد من توافر الخدمة ونطاق التنفيذ والسعر مع الشركة.')}</p>
    </div>}
    {profileCard}
    {publishedServices}
  </div>;
}
```

## data/providerTemplates/al-naeem-launch.draft.json

```json
{
  "schema_version": "1.0",
  "record_type": "unpublished_business_launch_content",
  "prepared_on": "2026-10-27",
  "source": "user-provided business details; taxonomy IDs checked against the existing Supabase project",
  "identity_handling": {
    "legacy_account_reference": "BR-2000030",
    "legacy_entity": "شركة شمس البستان للصيانة العامة",
    "new_entity_is_distinct": true,
    "existing_account_must_not_be_rebranded_as_verified": true,
    "retain_current_login_email": true,
    "new_entity_verification": "required_before_publication",
    "publication": "blocked_until_separate_identity_and_entitlement_resolved"
  },
  "profile": {
    "name_ar": "شركة النعيم لخدمات التنظيف والتعقيم وتنظيف الخزانات",
    "name_en": "Al Nuaim Cleaning, Sanitization & Water Tank Cleaning Services",
    "english_trade_name_status": "provisional translation; legal English name must be verified",
    "slug_candidate": "al-naeem-cleaning-services",
    "short_ar": "خدمات تنظيف المنازل والفلل، غسيل وتعقيم الخزانات، والتنظيف بالبخار للمفروشات والسجاد في المناطق المعتمدة.",
    "short_en": "Home and villa cleaning, water tank cleaning and sanitization, and steam cleaning for carpets and upholstery in approved service areas.",
    "description_ar": "تقدم شركة النعيم خدمات تنظيف المنازل والفلل، وغسيل وتعقيم خزانات المياه، وغسيل السجاد والكنب بالبخار، والتنظيف العميق للستائر والمفروشات والمجالس. يتم تحديد نطاق العمل وموعد التنفيذ والسعر بعد توضيح تفاصيل الخدمة والموقع.",
    "description_en": "Al Nuaim offers home and villa cleaning, water tank cleaning and sanitization, steam cleaning of carpets and sofas, and deep cleaning for curtains, upholstery and majlis seating. Scope, schedule and price are confirmed after reviewing the service and property details.",
    "address_ar": "دبي، القصيص، شارع دمشق",
    "address_en": "Damascus Street, Al Qusais, Dubai, United Arab Emirates",
    "phone": "+971522837071",
    "whatsapp_e164": "971522837071",
    "call_url": "tel:+971522837071",
    "whatsapp_url": "https://wa.me/971522837071",
    "logo_url": "/images/providers/al-naeem/logo.svg",
    "cover_image_url": null,
    "google_maps_url": null,
    "contact_verification": "user provided; not independently verified",
    "avatar_image_url": "/images/providers/al-naeem/logo.svg",
    "media_status": "Logo ready; original photographic images are illustrative and not uploaded to this branch; attach and review before production use."
  },
  "taxonomy": {
    "category_slug": "cleaning-services",
    "category_name_ar": "التنظيف",
    "category_name_en": "Cleaning Services",
    "create_new_taxonomy": false
  },
  "services": [
    {
      "slug": "home-villa-cleaning",
      "title_ar": "تنظيف المنازل والفلل",
      "title_en": "Home & Villa Cleaning",
      "description_ar": "تنظيف المساحات المنزلية والفلل، مع إمكانية تضمين المجالس والأحواش ضمن نطاق الخدمة المتفق عليه.",
      "description_en": "Cleaning of homes and villas, with majlis seating and courtyards included when specified in the agreed scope.",
      "taxonomy_refs": [
        "homes-buildings-cleaning-302"
      ],
      "status": "draft"
    },
    {
      "slug": "water-tank-cleaning-sanitization",
      "title_ar": "غسيل وتعقيم خزانات المياه",
      "title_en": "Water Tank Cleaning & Sanitization",
      "description_ar": "غسيل وتنظيف خزانات المياه وخدمات التعقيم المرتبطة بها، وفق حالة الخزان ونطاق العمل المتفق عليه.",
      "description_en": "Water tank washing, cleaning and associated sanitization based on tank condition and the agreed service scope.",
      "taxonomy_refs": [
        "facades-tanks-cleaning-318",
        "facades-tanks-cleaning-319"
      ],
      "status": "draft"
    },
    {
      "slug": "steam-carpet-sofa-cleaning",
      "title_ar": "غسيل السجاد والكنب بالبخار",
      "title_en": "Steam Cleaning for Carpets & Sofas",
      "description_ar": "تنظيف السجاد والكنب بالبخار حسب ملاءمة الأقمشة والمواد لطريقة التنظيف.",
      "description_en": "Steam cleaning of carpets and sofas where fabric and material suitability permits.",
      "taxonomy_refs": [
        "steam-sofa-cleaning",
        "carpet-rug-cleaning"
      ],
      "status": "draft"
    },
    {
      "slug": "curtains-upholstery-majlis-cleaning",
      "title_ar": "تنظيف عميق للستائر والمفروشات والمجالس",
      "title_en": "Deep Cleaning for Curtains, Upholstery & Majlis",
      "description_ar": "تنظيف عميق للستائر والمفروشات ومجالس الجلوس ضمن طريقة تنظيف تناسب نوع المواد وحالة القطع.",
      "description_en": "Deep cleaning of curtains, upholstery and majlis seating using methods suitable for the material and condition.",
      "taxonomy_refs": [
        "steam-upholstery-cleaning-314",
        "arabic-majlis-cleaning"
      ],
      "status": "draft"
    }
  ],
  "offers": [
    {
      "slug": "home-villa-cleaning-10-percent",
      "linked_service_slug": "home-villa-cleaning",
      "title_ar": "خصم 10% على تنظيف المنازل والفلل",
      "title_en": "10% Off Home & Villa Cleaning",
      "discount_percent": 10,
      "published": false,
      "status": "draft",
      "base_price": null,
      "valid_until": null,
      "terms_ar": "مسودة. يحدد السعر الأساسي وشروط الاستفادة وتاريخ السريان قبل اعتماد العرض.",
      "terms_en": "Draft. Base price, eligibility terms and validity period must be approved before publishing."
    },
    {
      "slug": "water-tank-cleaning-10-percent",
      "linked_service_slug": "water-tank-cleaning-sanitization",
      "title_ar": "خصم 10% على غسيل وتعقيم الخزانات",
      "title_en": "10% Off Water Tank Cleaning & Sanitization",
      "discount_percent": 10,
      "published": false,
      "status": "draft",
      "base_price": null,
      "valid_until": null,
      "terms_ar": "مسودة. يحدد السعر الأساسي وشروط الاستفادة وتاريخ السريان قبل اعتماد العرض.",
      "terms_en": "Draft. Base price, eligibility terms and validity period must be approved before publishing."
    },
    {
      "slug": "steam-carpet-sofa-10-percent",
      "linked_service_slug": "steam-carpet-sofa-cleaning",
      "title_ar": "خصم 10% على غسيل السجاد والكنب بالبخار",
      "title_en": "10% Off Steam Carpet & Sofa Cleaning",
      "discount_percent": 10,
      "published": false,
      "status": "draft",
      "base_price": null,
      "valid_until": null,
      "terms_ar": "مسودة. يحدد السعر الأساسي وشروط الاستفادة وتاريخ السريان قبل اعتماد العرض.",
      "terms_en": "Draft. Base price, eligibility terms and validity period must be approved before publishing."
    },
    {
      "slug": "curtains-majlis-10-percent",
      "linked_service_slug": "curtains-upholstery-majlis-cleaning",
      "title_ar": "خصم 10% على تنظيف الستائر والمفروشات والمجالس",
      "title_en": "10% Off Curtains, Upholstery & Majlis Cleaning",
      "discount_percent": 10,
      "published": false,
      "status": "draft",
      "base_price": null,
      "valid_until": null,
      "terms_ar": "مسودة. يحدد السعر الأساسي وشروط الاستفادة وتاريخ السريان قبل اعتماد العرض.",
      "terms_en": "Draft. Base price, eligibility terms and validity period must be approved before publishing."
    }
  ],
  "coverage": [
    {
      "slug": "dubai",
      "name_ar": "دبي",
      "name_en": "Dubai",
      "status": "proposed_within_plan"
    },
    {
      "slug": "sharjah",
      "name_ar": "الشارقة",
      "name_en": "Sharjah",
      "status": "proposed_within_plan"
    },
    {
      "slug": "umm-al-quwain",
      "name_ar": "أم القيوين",
      "name_en": "Umm Al Quwain",
      "status": "proposed_within_plan"
    },
    {
      "slug": "ras-al-khaimah",
      "name_ar": "رأس الخيمة",
      "name_en": "Ras Al Khaimah",
      "status": "proposed_within_plan"
    },
    {
      "slug": "al-ain",
      "name_ar": "العين",
      "name_en": "Al Ain",
      "status": "deferred_plan_limit"
    }
  ],
  "constraints": {
    "digital_presence_feature_limits": {
      "service_limit": 4,
      "offer_limit": 4,
      "local_area_limit": 4,
      "platform_item_limit": 4
    },
    "platform_item_limit_semantics": "must be confirmed by effective entitlement resolver; 4 services plus 4 offers are NOT presumed publishable",
    "approved_or_published_services": 0,
    "approved_or_published_offers": 0,
    "approved_or_published_regions": 0
  },
  "go_live_checks": [
    "Create or approve a distinct lawful business identity for Al Nuaim without inheriting Shams Al Bustan verification.",
    "Preserve the existing login email; do not expose it as a public field.",
    "Confirm license, legal name (Arabic and English), brand ownership and any required regulated sanitization permissions.",
    "Apply an entitled publication flow before creating publicly accessible platform_provider_accounts and platform_content_cards.",
    "Verify phone, actual map location and rights to any uploaded images.",
    "Resolve the fifth requested region versus the plan's four-area quota.",
    "Resolve shared platform-item quota versus four services and four offers.",
    "Approve offer base prices, discount terms and validity before making public advertising claims.",
    "Test Arabic and English Pages Router HTML, cards, canonical, hreflang, robots and live links before directing Google Ads."
  ]
}
```

## pages/providers/al-naeem-cleaning-services.js

```javascript
import AlNaeemPresencePage from '../../components/provider/AlNaeemPresencePage';
import { getAlNaeemProps } from '../../lib/alNaeemPresence';

export default AlNaeemPresencePage;
export async function getServerSideProps(context) {
  return getAlNaeemProps(context, 'ar', []);
}
```

## pages/providers/al-naeem-cleaning-services/[...parts].js

```javascript
import AlNaeemPresencePage from '../../../components/provider/AlNaeemPresencePage';
import { getAlNaeemProps } from '../../../lib/alNaeemPresence';

export default AlNaeemPresencePage;
export async function getServerSideProps(context) {
  return getAlNaeemProps(context, 'ar', context.params?.parts || []);
}
```

## pages/en/providers/al-naeem-cleaning-services.js

```javascript
import AlNaeemPresencePage from '../../../components/provider/AlNaeemPresencePage';
import { getAlNaeemProps } from '../../../lib/alNaeemPresence';

export default AlNaeemPresencePage;
export async function getServerSideProps(context) {
  return getAlNaeemProps(context, 'en', []);
}
```

## pages/en/providers/al-naeem-cleaning-services/[...parts].js

```javascript
import AlNaeemPresencePage from '../../../../components/provider/AlNaeemPresencePage';
import { getAlNaeemProps } from '../../../../lib/alNaeemPresence';

export default AlNaeemPresencePage;
export async function getServerSideProps(context) {
  return getAlNaeemProps(context, 'en', context.params?.parts || []);
}
```
