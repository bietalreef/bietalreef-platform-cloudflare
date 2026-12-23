const { AREAS } = require('./data/localServices');
// Retire pre-migration directory URL patterns from the Vercel-era taxonomy.
// These are 301 aliases into the existing 8-sector editorial paths, not new pages.
const LEGACY_DIRECTORY_SECTORS = {
  'construction-contracting': 'general-contracting',
  'engineering-design': 'interior-design',
  'maintenance-finishing': 'general-maintenance',
  'building-materials-supply': 'building-materials',
  'aluminium-glass-wood': 'aluminium-glass',
  'cleaning-operations-equipment': 'cleaning-services',
  'factories-workshops-stores': 'equipment-rental',
};
const LEGACY_DIRECTORY_SECTIONS = 'providers|services-offers|products-stores';
const AL_AIN_LEGACY_DISTRICTS = AREAS.map(area => area.slug).join('|');
function legacyDirectoryRedirects() {
  return ['', '/en'].flatMap(prefix => Object.entries(LEGACY_DIRECTORY_SECTORS).flatMap(([legacy, current]) => [
    {
      // Match reviewed Al Ain districts before the generic Abu Dhabi area route.
      source: `${prefix}/uae/abu-dhabi/:area(${AL_AIN_LEGACY_DISTRICTS})/directory/:section(${LEGACY_DIRECTORY_SECTIONS})/${legacy}`,
      destination: `${prefix}/uae/abu-dhabi/al-ain/:area/${current}`,
      permanent: true,
    },
    {
      source: `${prefix}/uae/:emirate/:area/directory/:section(${LEGACY_DIRECTORY_SECTIONS})/${legacy}`,
      destination: `${prefix}/uae/:emirate/:area/${current}`,
      permanent: true,
    },
    {
      source: `${prefix}/uae/:emirate/directory/:section(${LEGACY_DIRECTORY_SECTIONS})/${legacy}`,
      destination: `${prefix}/uae/:emirate/${current}`,
      permanent: true,
    },
  ]));
}
// Canonical national guides reuse the current UAE_MAIN_SECTORS; this is a redirect list only.
const NATIONAL_GUIDE_PATHS = ['general-contracting','interior-design','general-maintenance','building-materials','aluminium-glass','furniture-decor','equipment-rental','cleaning-services'];
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'i.ytimg.com', pathname: '/vi/**' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  compress: true,
  async headers() {
    const securityHeaders = [
      { key: 'Content-Security-Policy', value: "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; media-src 'self' blob:; connect-src 'self' https://*.supabase.co https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://www.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net; frame-src https://www.youtube-nocookie.com https://www.instagram.com https://player.vimeo.com; upgrade-insecure-requests" },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' },
      { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
    ];
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/icons/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/public/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://bietalreef.ae',
  },
};

module.exports = {
  ...nextConfig,
  async redirects() {
    return [
      ...legacyDirectoryRedirects(),
      ...NATIONAL_GUIDE_PATHS.map(slug => ({source:'/categories/'+slug,destination:'/services/'+slug,permanent:true})),
      { source: '/media', destination: '/press', permanent: true },
      { source: '/en/media', destination: '/en/press', permanent: true },
      { source: '/cleaning-uae', destination: '/services/cleaning-services', permanent: true },
      { source: '/en/cleaning-uae', destination: '/en/categories/cleaning-services', permanent: true },
      { source: '/maintenance-uae', destination: '/services/general-maintenance', permanent: true },
      { source: '/en/maintenance-uae', destination: '/en/categories/general-maintenance', permanent: true },
      { source: '/furniture-uae', destination: '/services/furniture-decor', permanent: true },
      { source: '/en/furniture-uae', destination: '/en/categories/furniture-decor', permanent: true },
      { source: '/electrical-contractors-uae', destination: '/categories/electrical', permanent: true },
      { source: '/en/electrical-contractors-uae', destination: '/en/categories/electrical', permanent: true },
      { source: '/equipment-rental-uae', destination: '/services/equipment-rental', permanent: true },
      { source: '/en/equipment-rental-uae', destination: '/en/categories/equipment-rental', permanent: true },
      { source: '/villa-renovation-uae', destination: '/categories/finishing-works', permanent: true },
      { source: '/en/villa-renovation-uae', destination: '/en/categories/finishing-works', permanent: true },
      { source: '/providers/provider-2000029', destination: '/providers/alrehab-home-clean', permanent: true },
      { source: '/en/providers/provider-2000029', destination: '/en/providers/alrehab-home-clean', permanent: true },

      { source: '/favicon.ico', destination: '/icons/favicon-48.png', permanent: true },
      ...AREAS.flatMap(area => ['', '/en'].map(prefix => ({ source: `${prefix}/uae/abu-dhabi/${area.slug}`, destination: `${prefix}/uae/abu-dhabi/al-ain/${area.slug}`, permanent: true }))),
      ...AREAS.flatMap(area => ['', '/en'].map(prefix => ({ source: `${prefix}/uae/abu-dhabi/${area.slug}/cleaning-services`, destination: `${prefix}/uae/abu-dhabi/al-ain/${area.slug}/cleaning-services`, permanent: true }))),
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.bietalreef.ae' }],
        destination: 'https://bietalreef.ae/:path*',
        permanent: true,
      },
      {
        source: '/providers/register',
        destination: 'https://play.google.com/store/apps/details?id=ae.bietalreef.app',
        permanent: true,
      },
      {
        source: '/en/providers/register',
        destination: 'https://play.google.com/store/apps/details?id=ae.bietalreef.app',
        permanent: true,
      },
      {
        source: '/provider/:slug',
        destination: '/providers/:slug',
        permanent: true,
      },
      {
        source: '/en/provider/:slug',
        destination: '/en/providers/:slug',
        permanent: true,
      },
      {
        source: '/cards-preview',
        destination: '/providers',
        permanent: true,
      },
      {
        source: '/test-small-page',
        destination: '/',
        permanent: true,
      },
      {
        source: '/providers/arkline',
        destination: '/providers/arkleen',
        permanent: true,
      },
      {
        source: '/en/providers/arkline',
        destination: '/en/providers/arkleen',
        permanent: true,
      },
      {
        source: '/en/inquiry',
        destination: '/en/service-inquiry',
        permanent: false,
      },
      {
        source: '/en/platform',
        destination: '/en/how-it-works',
        permanent: true,
      },
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/en/home',
        destination: '/en',
        permanent: true,
      },
      {
        source: '/dashboard',
        destination: '/',
        permanent: true,
      },
      {
        source: '/categories',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/en/categories',
        destination: '/en/services',
        permanent: true,
      },
      {
        source: '/uae/:emirate/sectors/:service',
        destination: '/uae/:emirate/:service',
        permanent: true,
      },
      {
        source: '/en/uae/:emirate/sectors/:service',
        destination: '/en/uae/:emirate/:service',
        permanent: true,
      },
      {
        source: '/ar-sitemap',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/en-sitemap',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/sitemap',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/services/construction-contracting',
        destination: '/services/general-contracting',
        permanent: true,
      },
      {
        source: '/categories/engineering-consultation',
        destination: '/categories/engineering-consultants',
        permanent: true,
      },
      {
        source: '/services/engineering-consultation',
        destination: '/categories/engineering-consultants',
        permanent: true,
      },
      {
        source: '/services/maintenance-companies',
        destination: '/services/general-maintenance',
        permanent: true,
      },
      {
        source: '/services/craftsmen',
        destination: '/categories/carpentry',
        permanent: true,
      },
      {
        source: '/services/furniture-stores',
        destination: '/services/furniture-decor',
        permanent: true,
      },
      {
        source: '/en/services/equipment-rental',
        destination: '/en/categories/equipment-rental',
        permanent: true,
      },
      {
        source: '/services/construction-contracting/dubai',
        destination: '/services/general-contracting',
        permanent: true,
      },
      {
        source: '/services/maintenance-companies/dubai',
        destination: '/services/general-maintenance',
        permanent: true,
      },
      {
        source: '/services/construction-contracting/abu-dhabi',
        destination: '/services/general-contracting',
        permanent: true,
      },
      {
        source: '/services/construction-contracting/al-ain',
        destination: '/services/general-contracting',
        permanent: true,
      },
    ];
  },
};
