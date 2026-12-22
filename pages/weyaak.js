
import SEOHead from '../components/SEOHead';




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
      
      <main className="wy-screen" dir="rtl">
        <h1 className="sr-only">استفسر مع وياك</h1>
        <div id="weyaak-full-chat" />
        <noscript><a href="/contact">تواصل معنا</a></noscript>
      </main>
    </>
  );
}
