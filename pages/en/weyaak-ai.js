import Head from 'next/head';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import WeyaakGuide from '../../components/WeyaakGuide';
export default function WeyaakAIEnglish(){
  return <>
    <Head>
      <title>Weyaak personal agent and digital employees | Biet Al Reef</title>
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/>
      <meta name="description" content="Explore how Weyaak assigns tasks, compare plans and estimate your digital team cost."/>
      <meta name="robots" content="index, follow, max-image-preview:large"/>
      <meta property="og:title" content="Weyaak personal agent and digital employees | Biet Al Reef"/>
      <meta property="og:description" content="Explore how Weyaak assigns tasks, compare plans and estimate your digital team cost."/>
      <link rel="canonical" href="https://bietalreef.ae/en/weyaak-ai"/>
      <link rel="alternate" hrefLang="ar" href="https://bietalreef.ae/weyaak-ai"/>
      <link rel="alternate" hrefLang="en" href="https://bietalreef.ae/en/weyaak-ai"/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:'Weyaak personal agent and digital employees | Biet Al Reef',description:'Explore how Weyaak assigns tasks, compare plans and estimate your digital team cost.',inLanguage:'en-AE',url:'https://bietalreef.ae/en/weyaak-ai'})}}/>
    </Head>
    <div dir="ltr" className="min-h-screen bg-sky-50">
      <Navbar locale="en"/>
      <WeyaakGuide en={true}/>
      <Footer locale="en" showRequestCTA={false}/>
    </div>
  </>;
}
