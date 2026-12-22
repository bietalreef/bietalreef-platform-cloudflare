import Head from 'next/head';




const SITE_URL = 'https://bietalreef.ae';

export default function EnglishWeyaakPage() {
  const title = 'Weyaak | Your digital advisor | Biet Al Reef';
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
      <main className="wy-screen" dir="ltr">
        <h1 className="sr-only">Ask Weyaak</h1>
        <div id="weyaak-full-chat" />
        <noscript><a href="/en/contact">Contact us</a></noscript>
      </main>
    </>
  );
}
