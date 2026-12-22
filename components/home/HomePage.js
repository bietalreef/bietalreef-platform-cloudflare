import TechnologyStrip from './TechnologyStrip';
import { useEffect, useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import SEOHead from '../SEOHead';
import ProjectDiscovery from './ProjectDiscovery';

const SITE_URL = 'https://bietalreef.ae';
const seo = {
  ar: {
    title: 'بيت الريف | دليل الشركات والخدمات والمقاولات في الإمارات',
    description: 'اكتشف الشركات والمهنيين وخدمات المقاولات والبناء والصيانة والتصميم ومواد البناء في الإمارات عبر منصة بيت الريف. استعرض الأعمال والعروض والمنتجات واستكشف خيارات مشروعك مع وياك.',
    keywords: 'بيت الريف, دليل الشركات, دليل المقاولات, خدمات الإمارات, مقاولات, مواد بناء, تصميم داخلي, صيانة, وياك',
    ogImage: `${SITE_URL}/images/seo/home/biet-al-reef-directory-og.webp`,
  },
  en: {
    title: 'Biet Al Reef | UAE companies, services and construction directory',
    description: 'Discover UAE companies, professionals, construction and maintenance services, design, building materials, projects, offers and products.',
    keywords: 'Biet Al Reef, UAE construction, service providers, UAE directory, building materials, interior design, maintenance, Weyaak AI',
    ogImage: `${SITE_URL}/images/seo/home/biet-al-reef-directory-og.webp`,
  },
};
export default function HomePage({ locale = 'ar' }) {
  const language = locale === 'en' ? 'en' : 'ar';
  const isEnglish = language === 'en';
  const content = { seo: seo[language] };
  const [offerVisible, setOfferVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    if (dismissed) return;
    const key = 'home-workspace-offer';
    try { if (sessionStorage.getItem(key)) return; } catch { return; }
    let shown = false;
    let timer;
    const blocked = () => document.hidden || document.querySelector(
      'dialog[open], [role="dialog"], section[aria-label="وياك"], section[aria-label="Weyaak"], input:focus, textarea:focus, select:focus, [contenteditable="true"]:focus'
    );
    const schedule = () => {
      clearTimeout(timer);
      timer = null;
      if (shown) {
        if (blocked()) setDismissed(true);
        return;
      }
      if (blocked()) return;
      timer = setTimeout(() => {
        if (blocked()) return;
        try {
          if (sessionStorage.getItem(key)) return;
          sessionStorage.setItem(key, 'seen');
        } catch { return; }
        shown = true;
        setOfferVisible(true);
      }, 6500);
    };
    const observer = new MutationObserver(() => {
      if (shown || blocked()) schedule();
      else if (!timer) schedule();
    });
    const onChange = () => schedule();
    observer.observe(document.body, { childList:true, subtree:true, attributes:true, attributeFilter:['open','role'] });
    document.addEventListener('visibilitychange', onChange);
    document.addEventListener('focusin', onChange);
    document.addEventListener('focusout', onChange);
    schedule();
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onChange);
      document.removeEventListener('focusin', onChange);
      document.removeEventListener('focusout', onChange);
    };
  }, [dismissed]);
  useEffect(() => {
    if (!offerVisible || dismissed) return;
    const dismiss = e => { if (e.key === 'Escape') setDismissed(true); };
    const timeout = setTimeout(() => {
      if (!document.querySelector('#workspace-offer:focus-within, #workspace-offer:hover')) setDismissed(true);
    }, 14000);
    window.addEventListener('keydown', dismiss);
    return () => { clearTimeout(timeout); window.removeEventListener('keydown', dismiss); };
  }, [offerVisible, dismissed]);
  const description = content.seo.description;
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Organization', name: isEnglish ? 'Biet Al Reef' : 'بيت الريف', alternateName: isEnglish ? 'بيت الريف' : 'Biet Al Reef', url: SITE_URL, logo: `${SITE_URL}/logo.png`, description, areaServed: { '@type': 'Country', name: 'United Arab Emirates' } },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: isEnglish ? 'Biet Al Reef' : 'بيت الريف', url: isEnglish ? `${SITE_URL}/en` : SITE_URL, inLanguage: isEnglish ? 'en-AE' : 'ar-AE', potentialAction: { '@type': 'SearchAction', target: `${SITE_URL}${isEnglish ? '/en' : ''}/providers?search={search_term_string}`, 'query-input': 'required name=search_term_string' } },
    { '@context': 'https://schema.org', '@type': 'WebPage', name: content.seo.title, url: isEnglish ? `${SITE_URL}/en` : SITE_URL, description, inLanguage: isEnglish ? 'en-AE' : 'ar-AE', about: isEnglish ? ['construction', 'contracting', 'maintenance', 'interior design', 'building materials', 'UAE service providers'] : ['البناء', 'المقاولات', 'الصيانة', 'التصميم الداخلي', 'مواد البناء', 'دليل الشركات والمهنيين في الإمارات'] },
  ];
  return <>
    <SEOHead title={content.seo.title} description={description} keywords={content.seo.keywords} ogImage={content.seo.ogImage} ogImageWidth={1200} ogImageHeight={630} canonicalPath={isEnglish ? '/en' : '/'} structuredData={structuredData} />
    <div dir={isEnglish ? 'ltr' : 'rtl'} lang={isEnglish ? 'en' : 'ar'} className="app-viewport-lock bg-[#FCFBF7] text-gray-900 font-sans">
      <Navbar locale={language} />
      <main>
        {offerVisible && !dismissed && <aside id="workspace-offer" aria-labelledby="workspace-offer-title"
          className="fixed left-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 w-[min(24rem,calc(100vw_-_6rem))] max-h-[45dvh] overflow-y-auto rounded-2xl border border-sky-200 bg-white p-4 text-start shadow-lg motion-safe:animate-[workspaceUp_300ms_ease-out]">
          <style>{'@keyframes workspaceUp{from{opacity:0;transform:translateY(1rem)}to{opacity:1;transform:translateY(0)}}'}</style>
          <div className="flex items-start justify-between gap-2">
            <h2 id="workspace-offer-title" className="text-base font-bold leading-6 text-sky-900">{isEnglish ? 'Save 10% on your first year of Google Workspace' : 'وفّر 10% على أول سنة من Google Workspace'}</h2>
            <button type="button" onClick={() => setDismissed(true)} aria-label={isEnglish ? 'Close offer' : 'إغلاق العرض'} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-50 text-xl">×</button>
          </div>
          <p className="my-1 text-sm leading-6 text-slate-700">{isEnglish ? 'For eligible new subscriptions with an individual promo code. Excludes Google Cloud.' : 'للاشتراكات الجديدة المؤهلة برمز ترويجي فردي. لا يشمل Google Cloud.'}</p>
          <a href={isEnglish ? '/en/google-workspace-biet-alreef' : '/google-workspace-biet-alreef'} className="inline-flex min-h-11 items-center font-bold text-sky-800 underline underline-offset-4">{isEnglish ? 'Check eligibility and offer details' : 'شوف الشروط وتفاصيل العرض'}</a>
        </aside>}
        <ProjectDiscovery locale={language} />
      </main>
      <TechnologyStrip en={isEnglish} />
      <Footer locale={language} showRequestCTA={false} />
    </div>
  </>;
}
