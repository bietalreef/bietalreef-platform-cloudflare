import { ActivityDemo } from '../WeyaakGuide';
import ScrollToSection from '../ScrollToSection';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Search, MapPin, Building2, Wrench, ShoppingBag, Sparkles, ChevronDown, Smartphone, Globe2, Layers, FileCheck2 } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/siteTaxonomy';
import { MARKET_URL, PROVIDERS_APP_URL } from '../../lib/platformUrls';
import styles from './ProjectDiscovery.module.css';
import PlatformStoryVideo from '../PlatformStoryVideo';
import HomeSectorShowcase from './HomeSectorShowcase';
import DirectoryKnowledge from '../DirectoryKnowledge';
import { UAE_SECTOR_ASSETS } from '../../data/uaeDirectoryVisuals';
import visualData from '../../data/sectorGuideVisuals.json';

// Reuse the illustrations already displayed inside the directory sectors.
const serviceImages = {
  'general-contracting': visualData['general-contracting'].items[0],
  'engineering-consultants': visualData['interior-design'].items[2],
  'interior-design': visualData['interior-design'].items[3],
  'finishing-works': visualData['general-maintenance'].items[1],
  'general-maintenance': visualData['general-maintenance'].items[0],
  'building-materials': visualData['building-materials'].items[0],
  'furniture-decor': { mobile: UAE_SECTOR_ASSETS['furniture-decor'].small },
  'carpentry': visualData['aluminium-glass'].items[0],
  'electrical': visualData['general-maintenance'].items[4],
  'plumbing': visualData['general-maintenance'].items[5],
  'ac-technicians': visualData['general-maintenance'].items[6],
  'aluminium-glass': visualData['aluminium-glass'].items[2],
  'marble-ceramic': visualData['building-materials'].items[4],
  'smart-systems': visualData['general-maintenance'].items[7],
  'landscaping': visualData['general-contracting'].items[4],
  'cleaning-services': visualData['cleaning-services'].items[0],
  'equipment-rental': { mobile: UAE_SECTOR_ASSETS['equipment-rental'].small },
  'transport-logistics': visualData['building-materials'].items[7],
};

const copy = {
  ar: {
    eyebrow: 'بيت الريف · البناء والأعمال في الإمارات', title: <>اكتشف الشركات والخدمات المناسبة لمشروعك في الإمارات</>,
    description: 'اكتشف الشركة أو المهني المناسب، والخدمات والمواد التي يحتاجها مشروعك. ابدأ من احتياجك، أو من المكان.',
    service: 'ابحث عن خدمة', city: 'اختر موقع الخدمة', searchLabel: 'ابحث داخل أقسام الخدمات', searchPlaceholder: 'ابحث عن قسم: تنظيف، صيانة، تصميم…',
    doors: 'طريق واضح لكل احتياج', doorsText: 'اختر وجهتك، وستجد التفاصيل في مكانها.', browse: 'استكشف',
    services: 'ما الخدمة التي تحتاجها؟', all: 'جميع الخدمات', noMatch: 'لا يوجد قسم مطابق. استعرض كل الخدمات أو جرّب كلمة أخرى.',
    places: 'ابدأ من المكان', placesText: 'الوصول إلى دليل الإمارة والمدن ومناطق الخدمة.',
    identity: 'نشاط واحد. هوية واحدة.', identityText: 'اسم نشاطك وصورك وخدماتك من حسابك الرسمي. يتغير أسلوب العرض حسب القناة، وتبقى الهوية مرتبطة بالأصل نفسه.',
    appTitle: 'التطبيق', appText: 'أنشئ بياناتك وعناصرك، وأدر أدواتك حسب اشتراكك.', marketTitle: 'السوق', marketText: 'تجربة لاكتشاف المنتجات والخدمات والعروض المعتمدة للقناة.', platformTitle: 'المنصة', platformText: 'حضور تفصيلي يربط نشاطك بتخصصك ومناطق خدمتك.',
    work: 'لصاحب النشاط', workTitle: 'ابنِ حضورك من حسابك.', workText: 'استكمل بياناتك، وفعّل أدوات باقتك، ثم أنشئ خدماتك ومنتجاتك وعروضك من التطبيق. ظهورها في السوق والمنصة يتبع صلاحية ومراجعة كل قناة.',
    openApp: 'افتح تطبيق الأعمال', editions: 'إصدارات التطبيق', weyaak: 'وياك، بيتك التقني الآمن', weyaakText: 'ابحث عن مختص أو استكشف خدمات منطقتك. ولتجهيز طلب رسمي، كمّل في التطبيق.', ask: 'ابدأ مع وياك',
    projectImage: 'عمارة إماراتية معاصرة — صورة تعريفية للمنصة وليست إعلان عقار', imageCaption: 'من الفكرة إلى المساحة التي تناسبك',
    locations: ['العين', 'أبوظبي', 'دبي'],
    gateways: ['دليل الإمارات', 'استعرض الشركات', 'الخدمات والعروض', 'سوق بيت الريف'],
    descriptions: ['المكان، ثم التخصص المناسب.', 'الشركة والمهني ونطاق العمل.', 'احتياجك، بالتفاصيل التي تهمك.', 'المنتجات والمواد في السوق العام.'],
  },
  en: {
    eyebrow: 'BIET AL REEF · BUILDING & BUSINESS IN THE UAE', title: <>Every project starts with an idea.<br /><span>Find your next step.</span></>,
    description: 'Discover businesses, professionals, services and materials for your project. Start with what you need, or where you need it.',
    service: 'Find a service', city: 'Choose a service location', searchLabel: 'Search service categories', searchPlaceholder: 'Search a category: cleaning, maintenance, design…',
    doors: 'A clear path for every need', doorsText: 'Choose a destination and explore its details.', browse: 'Explore',
    services: 'What service do you need?', all: 'All services', noMatch: 'No matching category. Explore all services or try another word.',
    places: 'Start with a place', placesText: 'Explore emirate directories, cities and service coverage.',
    identity: 'One business. One identity.', identityText: 'Your business name, images and services start from your official account. Each channel presents that same identity in its own context.',
    appTitle: 'App', appText: 'Create your information and items. Manage tools according to your subscription.', marketTitle: 'Marketplace', marketText: 'Discover products, services and offers approved for this channel.', platformTitle: 'Platform', platformText: 'A detailed presence connecting your business with specialties and service areas.',
    work: 'FOR BUSINESS OWNERS', workTitle: 'Build your presence from your account.', workText: 'Complete your information, activate your plan tools and create services, products and offers in the app. Marketplace and platform visibility follows each channel’s permissions and review.',
    openApp: 'Open the business app', editions: 'App editions', weyaak: 'Weyaak, your secure digital home', weyaakText: 'Find a specialist or explore local services. Continue in the app for a formal request.', ask: 'Start with Weyaak',
    projectImage: 'Contemporary UAE architecture — platform illustration, not a property listing', imageCaption: 'From your idea to a space that fits',
    locations: ['Al Ain', 'Abu Dhabi', 'Dubai'],
    gateways: ['UAE Directory', 'Explore businesses', 'Services & Offers', 'Biet Al Reef Market'],
    descriptions: ['A place, then the right specialty.', 'Businesses, professionals and coverage.', 'Your needs and the details that matter.', 'Products and materials in the public market.'],
  },
};

const heroSlides = [
  visualData['interior-design'].items[4],
  visualData['interior-design'].items[5],
  visualData['general-contracting'].items[3],
];

function ResponsivePhoto({ photo, locale, priority = false }) {
  return <picture>
    <source media="(max-width: 760px)" srcSet={photo.mobile} />
    <img src={photo.desktop} alt={photo.alt[locale]} title={photo.title[locale]}
      fetchpriority={priority ? 'high' : 'auto'} loading={priority ? 'eager' : 'lazy'} decoding="async" />
  </picture>;
}

function HeroGallery({ locale }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true); }, []);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(i => (i + 1) % heroSlides.length), 5500);
    return () => window.clearInterval(timer);
  }, [paused]);
  return <div className={styles.gallery}>
    {heroSlides.map((photo, i) => <figure key={photo.desktop} className={styles.frame} data-active={i === active} aria-hidden={i !== active}>
      <ResponsivePhoto photo={photo} locale={locale} priority={i === 0} />
    </figure>)}
    <div className={styles.galleryControls}>
      {heroSlides.map((photo, i) => <button key={photo.desktop} aria-label={photo.title[locale]} aria-pressed={i === active}
        onClick={() => { setActive(i); setPaused(true); }}><span /></button>)}
      <button aria-label={paused ? (locale === 'ar' ? 'تشغيل' : 'Play') : (locale === 'ar' ? 'إيقاف مؤقت' : 'Pause')} onClick={() => setPaused(!paused)}>{paused ? '▶' : 'Ⅱ'}</button>
    </div>
  </div>;
}

// In-memory navigation state; no storage of search terms or personal information.
let discoveryState = {query:'',showAll:false,location:''};
export default function ProjectDiscovery({ locale = 'ar' }) {
  const en = locale === 'en';
  const t = copy[en ? 'en' : 'ar'];
  const prefix = en ? '/en' : '';
  const Arrow = en ? ArrowRight : ArrowLeft;
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [location,setLocation] = useState('');
  useEffect(()=>{setQuery(discoveryState.query);setShowAll(discoveryState.showAll);setLocation(discoveryState.location)},[]);
  const term = query.trim().toLocaleLowerCase();
  const available = SERVICE_CATEGORIES.filter(item => !term || `${item.nameAr} ${item.nameEn}`.toLocaleLowerCase().includes(term));
  const visible = term || showAll ? available : available.slice(0, 6);
  const askHref={pathname:prefix+'/weyaak',query:{...(available.length===1?{category:available[0].slug}:{}),...(location?{city:location}:{})}};
  const gateways = [
    [askHref,Sparkles,en?'Weyaak':'وياك'],
    [prefix+'/uae',MapPin,t.gateways[0]],
    [prefix+'/providers',Building2,t.gateways[1]],
    [prefix+'/services',Wrench,t.gateways[2]],
    [MARKET_URL,ShoppingBag,t.gateways[3]],
    [prefix+'/pricing',Layers,en?'Plans & pricing':'الخطط والأسعار'],
  ];
  const locations = ['/uae/abu-dhabi/al-ain', '/uae/abu-dhabi', '/uae/dubai'];

  return <div className={styles.experience} dir={en ? 'ltr' : 'rtl'}>
    <section className={styles.intro} aria-labelledby="project-home-title">
      <HeroGallery locale={locale} />
      <div className={styles.introText}>
        <h1 id="project-home-title">{en ? 'Biet Al Reef' : 'منصة بيت الريف'}</h1>
        <p>{en ? 'Building a villa or updating a room? Explore services and specialists across the UAE.' : 'تبني فيلا أو تجدّد مجلسك؟ اكتشف الخدمات والمختصين في منطقتك.'}</p>
        <div className={styles.actions}><Link className={styles.primary} href={askHref}><Sparkles aria-hidden="true" />{t.ask}</Link><ScrollToSection className={styles.secondary} target="service-discovery"><Search aria-hidden="true" />{t.service}</ScrollToSection><Link className={styles.secondary} href={`${prefix}/uae`}><MapPin aria-hidden="true" />{t.city}</Link></div>
      </div>
    </section>

    <nav className="wy-tiles br-shortcuts" aria-label={en?'Platform sections':'أقسام المنصة'}>
      {gateways.map(([url,Icon,label])=><Link key={label} href={url}>{url===askHref?<Image unoptimized src="/images/weyaak-home.jpg" alt="" width={32} height={32}/>:<Icon aria-hidden="true"/>}<span>{label}</span></Link>)}
    </nav>

    <HomeSectorShowcase locale={en ? 'en' : 'ar'} />

    <section id="service-discovery" className={`${styles.section} ${styles.serviceSection}`} aria-labelledby="service-title"><div className={styles.sectionHead}><div><span className={styles.eyebrow}>{en ? 'START WITH YOUR NEED' : 'ابدأ من احتياجك'}</span><h2 id="service-title">{t.services}</h2></div><Link href={`${prefix}/services`} className={styles.textLink}>{t.all}<Arrow aria-hidden="true"/></Link></div><label className={styles.categorySearch}><Search aria-hidden="true"/><span className="sr-only">{t.searchLabel}</span><input value={query} onChange={event=>{discoveryState.query=event.target.value;setQuery(event.target.value)}} placeholder={t.searchPlaceholder} type="search" maxLength={100}/></label><div className={styles.serviceGrid}>{visible.map(item => <Link key={item.slug} href={`${prefix}${en ? '/categories/' : '/services/'}${item.slug}`} className={styles.service}><span className={styles.servicePhoto} aria-hidden="true"><img src={serviceImages[item.slug]?.mobile || serviceImages[item.slug]?.desktop || '/images/gateway/services-offers-gateway.webp'} alt="" width="160" height="100" loading="lazy" decoding="async"/></span><b>{en?item.nameEn:item.nameAr}</b><Arrow aria-hidden="true"/></Link>)}</div>{!visible.length&&<p role="status" className={styles.empty}>{t.noMatch}</p>}{!term&&available.length>6&&<button type="button" aria-expanded={showAll} className={styles.showAll} onClick={()=>{discoveryState.showAll=!showAll;setShowAll(!showAll)}}>{showAll?(en?'Show fewer':'عرض أقل'):t.all}<ChevronDown aria-hidden="true"/></button>}</section>

    <DirectoryKnowledge locale={en ? 'en' : 'ar'} variant="home" />

    <section className={`${styles.section} ${styles.places}`} aria-labelledby="places-title"><div><span className={styles.eyebrow}>{en ? 'NEAR YOUR PROJECT' : 'أقرب لمشروعك'}</span><h2 id="places-title">{t.places}</h2><p>{t.placesText}</p></div><label className="block"><span className="sr-only">{t.city}</span><select className="my-2 rounded-xl border border-slate-300 bg-white p-3" value={location} onChange={e=>{discoveryState.location=e.target.value;setLocation(e.target.value)}}><option value="">{t.city}</option>{["al-ain","abu-dhabi","dubai"].map((slug,i)=><option key={slug} value={slug}>{t.locations[i]}</option>)}</select></label><div className={styles.locationLinks}>{locations.map((href,i)=><Link key={href} href={`${prefix}${href}`}><MapPin aria-hidden="true"/>{t.locations[i]}<Arrow aria-hidden="true"/></Link>)}</div></section>

    <section className={`${styles.section} ${styles.weyaak}`} aria-labelledby="home-weyaak-title"><div className={styles.weyaakMark}><Image unoptimized src="/images/weyaak-home.jpg" alt="" width={62} height={62}/></div><div><span className={styles.eyebrow}>{en?'WEYAAK':'وياك'}</span><h2 id="home-weyaak-title">{t.weyaak}</h2><p>{t.weyaakText}</p></div><Link className={styles.primary} href={askHref}>{t.ask}<Arrow aria-hidden="true"/></Link></section>
    <ActivityDemo en={en} compact/>

    <section className={styles.section} aria-labelledby="identity-title"><div className={styles.sectionHead}><div><span className={styles.eyebrow}>{en?'CONNECTED CHANNELS':'قنوات مترابطة'}</span><h2 id="identity-title">{t.identity}</h2><p>{t.identityText}</p></div></div><div className={styles.channelGrid}>{[[Smartphone,t.appTitle,t.appText,`${prefix}/web-app`],[ShoppingBag,t.marketTitle,t.marketText,MARKET_URL],[Globe2,t.platformTitle,t.platformText,`${prefix}/how-it-works`]].map(([Icon,title,text,href])=><Link key={title} href={href} className={styles.channel}><Icon aria-hidden="true"/><h3>{title}</h3><p>{text}</p><Arrow aria-hidden="true"/></Link>)}</div></section>

    <PlatformStoryVideo locale={en ? 'en' : 'ar'} />

    <section className={`${styles.section} ${styles.owner}`} aria-labelledby="owner-title"><div><span className={styles.eyebrow}>{t.work}</span><h2 id="owner-title">{t.workTitle}</h2><p>{t.workText}</p></div><div className={styles.actions}><a className={styles.primary} href={PROVIDERS_APP_URL}>{t.openApp}<Arrow aria-hidden="true"/></a><Link className={styles.secondary} href={`${prefix}/app`}>{t.editions}<Smartphone aria-hidden="true"/></Link></div></section>
  </div>;
}
