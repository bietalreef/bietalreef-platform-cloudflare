import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WeyaakGuide from '../components/WeyaakGuide';
export default function WeyaakAI(){
  return <>
    <Head>
      <title>وكيل وياك الشخصي والموظفون الرقميون | بيت الريف</title>
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/>
      <meta name="description" content="جرّب مثالًا من نشاطك، وشوف كيف يدير وكيل وياك فريقك الرقمي، وقارن الباقات واحسب التكلفة التقديرية."/>
      <meta name="robots" content="index, follow, max-image-preview:large"/>
      <meta property="og:title" content="وكيل وياك الشخصي والموظفون الرقميون | بيت الريف"/>
      <meta property="og:description" content="جرّب مثالًا من نشاطك، وشوف كيف يدير وكيل وياك فريقك الرقمي، وقارن الباقات واحسب التكلفة التقديرية."/>
      <link rel="canonical" href="https://bietalreef.ae/weyaak-ai"/>
      <link rel="alternate" hrefLang="ar" href="https://bietalreef.ae/weyaak-ai"/>
      <link rel="alternate" hrefLang="en" href="https://bietalreef.ae/en/weyaak-ai"/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:'وكيل وياك الشخصي والموظفون الرقميون | بيت الريف',description:'جرّب مثالًا من نشاطك، وشوف كيف يدير وكيل وياك فريقك الرقمي، وقارن الباقات واحسب التكلفة التقديرية.',inLanguage:'ar-AE',url:'https://bietalreef.ae/weyaak-ai'})}}/>
    </Head>
    <div dir="rtl" className="min-h-screen bg-sky-50">
      <Navbar locale="ar"/>
      <WeyaakGuide en={false}/>
      <Footer locale="ar" showRequestCTA={false}/>
    </div>
  </>;
}
