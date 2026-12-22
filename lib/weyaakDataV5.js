const SITE_URL = 'https://bietalreef.ae';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_PUBLIC_KEY =
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const CUSTOMER_FIELDS = [
  'service_category',
  'emirate',
  'city',
  'specifications',
  'measurements',
  'budget_range',
  'timeline',
];

export const PROVIDER_FIELDS = [
  'business_name',
  'business_location',
  'specialty',
  'service_areas',
  'license_status',
  'portfolio_status',
];

const PAYLOAD_FIELDS = [
  'emirate', 'city', 'service_category',
  'specifications', 'measurements', 'budget_range', 'timeline',
  'project_description',
  'business_name', 'business_location', 'specialty', 'service_areas', 'license_status', 'portfolio_status',
];

const GOVERNMENT_SOURCES = {
  federal: [{ label: 'البوابة الرسمية لحكومة الإمارات', href: 'https://u.ae/' }],
  abu_dhabi: [
    { label: 'دائرة البلديات والنقل – أبوظبي', href: 'https://www.dmt.gov.ae/' },
    { label: 'منصة تم – أبوظبي', href: 'https://www.tamm.abudhabi/' },
  ],
  dubai: [
    { label: 'بلدية دبي', href: 'https://www.dm.gov.ae/' },
    { label: 'البوابة الرسمية لحكومة دبي', href: 'https://www.dubai.ae/' },
  ],
  sharjah: [{ label: 'بلدية مدينة الشارقة', href: 'https://www.shjmun.gov.ae/' }],
};

const SERVICE_FAMILIES = [
  ['نجار', 'نجاره', 'خشب', 'خشبي', 'خشبيه', 'مطابخ', 'خزائن', 'دواليب', 'ابواب', 'كسوات'],
  ['رخام', 'جرانيت', 'حجر', 'كونترتوب', 'سطح', 'اسطح'],
  ['تنظيف', 'تعقيم', 'تطهير', 'كنب', 'سجاد', 'مجالس', 'خزانات'],
  ['سباك', 'سباكه', 'صحي', 'تمديدات صحيه', 'صرف'],
  ['كهربائي', 'كهرباء', 'تمديدات كهربائيه', 'لوحات كهرباء'],
  ['تكييف', 'مكيف', 'مكيفات', 'تبريد'],
  ['المنيوم', 'الومنيوم', 'زجاج', 'واجهات', 'نوافذ'],
  ['دهان', 'صبغ', 'اصباغ', 'ديكور'],
  ['تصميم داخلي', 'تشطيب', 'تشطيبات', 'ديكور داخلي'],
  ['سمارت هوم', 'منزل ذكي', 'اضاءه ذكيه', 'اقفال ذكيه', 'ستائر ذكيه', 'كاميرات'],
].map((family) => family.map(normalizeArabic));

const GENERIC_WORDS = new Set([
  'مزود', 'مزودين', 'خدمه', 'خدمات', 'شركة', 'مؤسسة', 'محل', 'ورشة', 'مقاول',
  'ابغى', 'اريد', 'عايز', 'اعطني', 'عطني', 'ابحث', 'دور', 'دلني', 'مناسب',
  'اعمال', 'عمل', 'مطلوب', 'تقديم',
  'في', 'من', 'على', 'عن', 'هل', 'يوجد', 'موجود', 'الان', 'الآن',
].map(normalizeArabic));

const LOCATION_WORDS = new Set([
  'الامارات', 'ابوظبي', 'العين', 'دبي', 'الشارقه', 'عجمان', 'الفجيره',
  'راس', 'الخيمه', 'ام', 'القيوين', 'الظفره',
].map(normalizeArabic));

function text(value, max = 2000) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export function normalizeArabic(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizePayload(raw = {}) {
  return Object.fromEntries(
    PAYLOAD_FIELDS.map((field) => [
      field,
      text(raw?.[field], ['project_description', 'message', 'specifications'].includes(field) ? 4000 : 700),
    ]),
  );
}

export function mergePayload(previous = {}, extracted = {}) {
  const oldPayload = normalizePayload(previous);
  const newPayload = normalizePayload(extracted);
  return Object.fromEntries(
    PAYLOAD_FIELDS.map((field) => [field, newPayload[field] || oldPayload[field] || '']),
  );
}

export function firstMissing(payload, fields) {
  return fields.find((field) => !text(payload?.[field], 1000)) || '';
}

function serviceTerms(value) {
  const base = normalizeArabic(value)
    .split(' ')
    .filter((token) => token.length > 1 && !GENERIC_WORDS.has(token) && !LOCATION_WORDS.has(token));

  const expanded = new Set(base);
  for (const token of base) {
    for (const family of SERVICE_FAMILIES) {
      if (family.some((term) => term === token || term.includes(token) || token.includes(term))) {
        family.forEach((term) => expanded.add(term));
      }
    }
  }
  return [...expanded];
}

function directServiceTerms(value) {
  return normalizeArabic(value)
    .split(' ')
    .filter((token) => token.length > 1 && !GENERIC_WORDS.has(token) && !LOCATION_WORDS.has(token));
}

function locationAliases(value) {
  const normalized = normalizeArabic(value);
  if (!normalized) return [];

  const aliases = new Set([normalized]);
  if (normalized.includes('العين') || normalized.includes('al ain')) {
    aliases.add('العين');
    aliases.add('al ain');
  }
  if (normalized.includes('ابوظبي') || normalized.includes('abu dhabi')) {
    aliases.add('ابوظبي');
    aliases.add('abu dhabi');
  }
  if (normalized.includes('دبي') || normalized.includes('dubai')) {
    aliases.add('دبي');
    aliases.add('dubai');
  }
  if (normalized.includes('الشارقه') || normalized.includes('sharjah')) {
    aliases.add('الشارقه');
    aliases.add('sharjah');
  }
  if (normalized.includes('عجمان') || normalized.includes('ajman')) {
    aliases.add('عجمان');
    aliases.add('ajman');
  }
  if (normalized.includes('الفجيره') || normalized.includes('fujairah')) {
    aliases.add('الفجيره');
    aliases.add('fujairah');
  }
  if (normalized.includes('راس الخيمه') || normalized.includes('ras al khaimah')) {
    aliases.add('راس الخيمه');
    aliases.add('ras al khaimah');
  }
  if (normalized.includes('ام القيوين') || normalized.includes('umm al quwain')) {
    aliases.add('ام القيوين');
    aliases.add('umm al quwain');
  }

  return [...aliases];
}

async function supabaseGet(path) {
  if (!SUPABASE_URL || !SUPABASE_PUBLIC_KEY) throw new Error('SUPABASE_NOT_CONFIGURED');

  const response = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${path}`, {
    headers: {
      apikey: SUPABASE_PUBLIC_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLIC_KEY}`,
      Accept: 'application/json',
    },
  });

  const body = await response.text();
  if (!response.ok) throw new Error(`SUPABASE_READ_${response.status}:${body.slice(0, 300)}`);
  const parsed = body ? JSON.parse(body) : [];
  return Array.isArray(parsed) ? parsed : [];
}

async function loadProviders() {
  const locationSelect = [
    'provider_id',
    'coverage_type',
    'coverage_notes_ar',
    'coverage_notes_en',
    'is_primary',
    'is_active',
    'emirate:platform_emirates!provider_service_locations_emirate_id_fkey(name_ar,name_en,slug)',
    'city:platform_cities!provider_service_locations_city_id_fkey(name_ar,name_en,slug)',
    'area:platform_areas!provider_service_locations_area_id_fkey(name_ar,name_en,slug)',
  ].join(',');

  const [profiles, services, locations] = await Promise.all([
    supabaseGet('provider_public_profiles?select=id,public_provider_code,slug,name_ar,name_en,provider_type,short_description_ar,short_description_en,description_ar,description_en,canonical_url,verification_status,search_keywords_ar,search_keywords_en&publication_status=eq.published&limit=100'),
    supabaseGet('provider_services?select=provider_id,title_ar,title_en,description_ar,description_en,is_published&is_published=eq.true&limit=500'),
    supabaseGet(`provider_service_locations?select=${locationSelect}&is_active=eq.true&limit=500`),
  ]);

  return profiles.map((provider) => ({
    ...provider,
    services: services.filter((service) => service.provider_id === provider.id),
    locations: locations.filter((location) => location.provider_id === provider.id),
  }));
}

function locationMatches(provider, requestedCity, requestedEmirate) {
  const cityAliases = locationAliases(requestedCity);
  const emirateAliases = locationAliases(requestedEmirate);
  if (!cityAliases.length && !emirateAliases.length) return true;

  return (provider.locations || []).some((location) => {
    const locationText = normalizeArabic([
      location.emirate?.name_ar,
      location.emirate?.name_en,
      location.emirate?.slug,
      location.city?.name_ar,
      location.city?.name_en,
      location.city?.slug,
      location.area?.name_ar,
      location.area?.name_en,
      location.area?.slug,
      location.coverage_notes_ar,
      location.coverage_notes_en,
    ].filter(Boolean).join(' '));

    const nationwide = location.coverage_type === 'nationwide';
    const emirateMatched = !emirateAliases.length || emirateAliases.some((term) => locationText.includes(term));
    const cityMatched = !cityAliases.length || cityAliases.some((term) => locationText.includes(term));
    const coversWholeEmirate = location.coverage_type === 'emirate' && emirateMatched;

    if (nationwide) return true;
    if (cityAliases.length) return cityMatched || coversWholeEmirate;
    return emirateMatched;
  });
}

function publicProviderResult(provider, locale = 'ar') {
  const isEnglish = locale === 'en';
  return {
    provider_code: provider.public_provider_code || '',
    slug: provider.slug,
    name: isEnglish
      ? (provider.name_en || provider.name_ar)
      : (provider.name_ar || provider.name_en),
    name_ar: provider.name_ar || provider.name_en || '',
    name_en: provider.name_en || provider.name_ar || '',
    url: `${SITE_URL}${isEnglish ? '/en' : ''}/providers/${provider.slug}`,
    url_ar: `${SITE_URL}/providers/${provider.slug}`,
    url_en: `${SITE_URL}/en/providers/${provider.slug}`,
    verified: provider.verification_status === 'verified',
    summary: isEnglish
      ? (provider.short_description_en || provider.description_en || provider.short_description_ar || provider.description_ar || '')
      : (provider.short_description_ar || provider.description_ar || provider.short_description_en || provider.description_en || ''),
    services: (provider.services || [])
      .map((item) => isEnglish
        ? (item.title_en || item.title_ar)
        : (item.title_ar || item.title_en))
      .filter(Boolean)
      .slice(0, 8),
    coverage: (provider.locations || []).map((location) => ({
      coverage_type: location.coverage_type || '',
      emirate: isEnglish
        ? (location.emirate?.name_en || location.emirate?.name_ar || '')
        : (location.emirate?.name_ar || location.emirate?.name_en || ''),
      city: isEnglish
        ? (location.city?.name_en || location.city?.name_ar || '')
        : (location.city?.name_ar || location.city?.name_en || ''),
      area: isEnglish
        ? (location.area?.name_en || location.area?.name_ar || '')
        : (location.area?.name_ar || location.area?.name_en || ''),
    })),
  };
}

export async function searchProviders({ service, city = '', emirate = '' }) {
  const requestedService = text(service, 300);
  const requestedCity = text(city || '', 120);
  const requestedEmirate = text(emirate || '', 120);
  const wantedServiceTerms = serviceTerms(requestedService);
  const requiredDirectTerms = directServiceTerms(requestedService);

  if (!requestedService || wantedServiceTerms.length === 0) {
    return {
      status: 'needs_service',
      query: { service: requestedService, city: requestedCity, emirate: requestedEmirate },
      providers: [],
    };
  }

  const providers = await loadProviders();
  const matches = providers
    .map((provider) => {
      const serviceText = normalizeArabic([
        provider.name_ar,
        provider.name_en,
        provider.short_description_ar,
        provider.short_description_en,
        provider.description_ar,
        provider.description_en,
        ...(provider.search_keywords_ar || []),
        ...(provider.search_keywords_en || []),
        ...(provider.services || []).flatMap((item) => [
          item.title_ar,
          item.title_en,
          item.description_ar,
          item.description_en,
        ]),
      ].filter(Boolean).join(' '));

      const matchedTerms = wantedServiceTerms.filter((term) => serviceText.includes(term));
      // Expanded family terms improve ranking, but at least one term written by
      // the user must match. This prevents "نجار" from matching a marble
      // provider merely because both mention kitchen work.
      const specialtyMatched = requiredDirectTerms.some((term) => serviceText.includes(term));
      const providerLocationMatched = locationMatches(provider, requestedCity, requestedEmirate);

      // الموقع لا يمكن أن يعوّض عن تخصص خاطئ.
      if (!specialtyMatched || !providerLocationMatched) return null;

      return {
        score: matchedTerms.length * 10 + (provider.verification_status === 'verified' ? 1 : 0),
        provider: {
          ...publicProviderResult(provider, 'ar'),
          matched_service_terms: matchedTerms.slice(0, 8),
        },
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return {
    status: matches.length ? 'matched' : 'unmatched',
    query: { service: requestedService, city: requestedCity, emirate: requestedEmirate },
    providers: matches.map((item) => item.provider),
  };
}

export async function searchProvidersByLocation({ city = '', emirate = '', locale = 'ar' }) {
  const requestedCity = text(city || '', 120);
  const requestedEmirate = text(emirate || '', 120);
  const providers = await loadProviders();
  const matches = providers
    .filter((provider) => locationMatches(provider, requestedCity, requestedEmirate))
    .map((provider) => publicProviderResult(provider, locale))
    .slice(0, 5);

  return {
    status: matches.length ? 'matched' : 'unmatched',
    query: { city: requestedCity, emirate: requestedEmirate },
    providers: matches,
  };
}

export function governmentSources(emirateKey = '') {
  return [
    ...GOVERNMENT_SOURCES.federal,
    ...(GOVERNMENT_SOURCES[emirateKey] || []),
  ];
}

export async function loadAnnualOffer(enabled) {
  if (!enabled) return null;
  const plans = await supabaseGet('subscription_plans?select=code,name_ar,annual_price,currency,is_free,is_active&is_active=eq.true&order=display_order.asc&limit=20');
  const plan = plans.find((item) => !item.is_free && Number(item.annual_price) > 0);
  if (!plan) return null;
  return {
    plan_code: plan.code,
    plan_name: plan.name_ar,
    original_price: Number(plan.annual_price),
    discounted_price: Math.round(Number(plan.annual_price) * 0.9 * 100) / 100,
    currency: plan.currency || 'AED',
    discount_percent: 10,
  };
}
