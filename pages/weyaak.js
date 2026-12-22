import Navbar from '../components/Navbar';
import SEOHead from '../components/SEOHead';
import Footer from '../components/Footer';
import { Bot, Download, Globe2 } from 'lucide-react';
import { GOOGLE_PLAY_URL, PROVIDERS_APP_URL } from '../lib/platformUrls';

const SITE_URL = 'https://bietalreef.ae';

export default function WeyaakPage() {
  const title = 'وياك | مساعد بيت الريف الذكي';
  const description = 'حمّل تطبيق بيت الريف وتحدث مع وياك لإدارة أعمالك والبحث في الخدمات وتنظيم طلبك داخل دولة الإمارات.';

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="وياك, Weyaak, مساعد بيت الريف, الشركات والمهنيون, خدمات الإمارات"
        canonicalPath="/weyaak"
        ogImage={`${SITE_URL}/og-weyaak.jpg`}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: title,
          description,
          url: `${SITE_URL}/weyaak`,
          isPartOf: { '@type': 'WebSite', name: 'بيت الريف', url: SITE_URL },
        }}
        breadcrumbs={[{ name: 'وياك', href: '/weyaak' }]}
      />
      <div dir="rtl" className="min-h-[100dvh] bg-sky-50 text-slate-900">
        <Navbar />
        <main className="px-3 py-8 md:py-12" aria-label="تحميل تطبيق بيت الريف واستخدام وياك">
          <h1 className="mx-auto mb-4 max-w-5xl text-3xl font-bold text-[#16476a]">استفسر مع وياك</h1>
          <div id="weyaak-full-chat" className="mx-auto mb-8 min-w-0 max-w-5xl" />
          <section className="mx-auto max-w-5xl rounded-[2.5rem] border border-sky-100 bg-white p-4 text-center shadow-sm md:p-8">
            <Bot className="mx-auto h-14 w-14 text-[#0F3F1A]" />
            <p className="mt-5 font-black text-sky-800">وياك داخل تطبيق بيت الريف</p>
            <h2 className="mt-3 text-2xl font-bold text-sky-900 md:text-3xl">حمّل التطبيق وتحدث مع وياك</h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg font-semibold leading-9 text-gray-600">وياك يعمل داخل حسابك وسياق أعمالك في تطبيق بيت الريف. حمّل تطبيق Android للوصول الكامل، أو افتح نسخة المتصفح لاستكمال العمل من الكمبيوتر.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-sky-100 px-7 font-black text-[#0F3F1A]"><Download className="h-5 w-5" />حمّل تطبيق بيت الريف</a>
              <a href={PROVIDERS_APP_URL} className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-sky-800 px-7 font-black text-white"><Globe2 className="h-5 w-5" />الدخول من المتصفح</a>
            </div>
          </section>
        </main>
        <Footer showRequestCTA={false} />
      </div>
    </>
  );
}
