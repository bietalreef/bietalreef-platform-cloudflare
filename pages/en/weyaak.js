import Head from 'next/head';
import EnglishLayout from '../../components/EnglishLayout';
import { Bot, Download, Globe2 } from 'lucide-react';
import { GOOGLE_PLAY_URL, PROVIDERS_APP_URL } from '../../lib/platformUrls';

const SITE_URL = 'https://bietalreef.ae';

export default function EnglishWeyaakPage() {
  const title = 'Weyaak Smart Assistant | Biet Al Reef';
  const description = 'Download the Biet Al Reef app and use Weyaak to manage business tasks, find services and organise requests in the UAE.';

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={`${SITE_URL}/en/weyaak`} />
        <link rel="alternate" hrefLang="ar-AE" href={`${SITE_URL}/weyaak`} />
        <link rel="alternate" hrefLang="en-AE" href={`${SITE_URL}/en/weyaak`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={`${SITE_URL}/en/weyaak`} />
        <meta property="og:image" content={`${SITE_URL}/og-weyaak.jpg`} />
      </Head>
      <EnglishLayout>
        <main className="min-h-[calc(100dvh-70px)] bg-sky-50 px-3 py-8 md:py-12" aria-label="Download Biet Al Reef and use Weyaak">
          <h1 className="mx-auto mb-4 max-w-5xl text-3xl font-bold text-[#16476a]">Ask Weyaak</h1>
          <div id="weyaak-full-chat" className="mx-auto mb-8 min-w-0 max-w-5xl" />
          <section className="mx-auto max-w-5xl rounded-[2.5rem] border border-sky-100 bg-white p-4 text-center shadow-sm md:p-8">
            <Bot className="mx-auto h-14 w-14 text-[#0F3F1A]" />
            <p className="mt-5 font-black text-sky-800">Weyaak inside Biet Al Reef</p>
            <h2 className="mt-3 text-2xl font-bold text-sky-900 md:text-3xl">Download the app and talk to Weyaak</h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg font-semibold leading-9 text-gray-600">Weyaak works inside your account and business context. Download the Android app for the complete experience, or open the browser version to continue from your computer.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-sky-100 px-7 font-black text-[#0F3F1A]"><Download className="h-5 w-5" />Download Biet Al Reef</a>
              <a href={PROVIDERS_APP_URL} className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-sky-800 px-7 font-black text-white"><Globe2 className="h-5 w-5" />Open the web app</a>
            </div>
          </section>
        </main>
      </EnglishLayout>
    </>
  );
}
