import {
  fetchTaxonomyTable,
  getPublishedProviderCards,
  getPublishedProductsForSitemap,
} from './platformDirectoryCards';
import { getPlatformChannelServiceCards } from './platformPublishedServiceCards';
import { isCovered } from './geographicServiceModel.cjs';

const SITE = 'https://bietalreef.ae';
const PAGE_SIZE = 200;
const MAX_ROWS = 4000;
const PUBLIC_PRICES = new Set(['fixed', 'public', 'starting_from']);
const STOCK_STATES = new Map([
  ['in_stock', 'in_stock'], ['out_of_stock', 'out_of_stock'], ['outofstock', 'out_of_stock'],
  ['unavailable', 'unavailable'], ['made_to_order', 'made_to_order'],
  ['pre_order', 'pre_order'], ['preorder', 'pre_order'], ['back_order', 'back_order'],
  ['backorder', 'back_order'], ['available', 'in_stock'],
]);
const PATHS = {
  provider: /^\/(?:en\/)?providers\/[a-z0-9]+(?:-[a-z0-9]+)*$/,
  service: /^\/(?:en\/)?providers\/[a-z0-9-]+\/services\/[a-z0-9]+(?:-[a-z0-9]+)*$/,
  product: /^\/(?:en\/)?products\/[a-z0-9-]+\/[a-z0-9]+(?:-[a-z0-9]+)*$/,
};

function normalize(value) {
  return String(value ?? '').toLowerCase().normalize('NFKD')
    .replace(/\p{Mark}|ـ/gu, '')
    .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[^\p{Letter}\p{Number}]+/gu, ' ').trim();
}

function label(row, locale) {
  return (locale === 'en' ? row?.name_en || row?.name_ar : row?.name_ar || row?.name_en) || null;
}

function terms(row) {
  return row ? [row.slug, row.name_ar, row.name_en] : [];
}

function groupBy(rows, key) {
  const groups = new Map();
  for (const row of rows) {
    const id = key(row);
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(row);
  }
  return groups;
}

function byId(rows) {
  return new Map(rows.map(row => [row.id, row]));
}

/** Per-tool request de-duplication. Neither data nor pending I/O crosses requests. */
function publicReader() {
  const requests = new Map();
  return (path) => {
    if (requests.has(path)) return requests.get(path);
    const promise = (async () => {
      const [table, query] = path.split('?');
      const params = new URLSearchParams(query);
      const sortKey = table === 'provider_categories' ? 'provider_id.asc,category_id.asc'
        : table === 'provider_specialties' ? 'provider_id.asc,specialty_id.asc' : 'id.asc';
      const existingOrder = params.get('order');
      params.set('order', [existingOrder, sortKey].filter(Boolean).join(','));
      const rows = [];
      for (let offset = 0; offset <= MAX_ROWS; offset += PAGE_SIZE) {
        params.set('offset', String(offset));
        params.set('limit', String(PAGE_SIZE));
        const page = await fetchTaxonomyTable(`${table}?${params}`, {
          cache: false, requirePublicKey: true, timeoutMs: 3500,
        });
        if (!Array.isArray(page)) throw new Error('Invalid public directory response');
        rows.push(...page);
        if (rows.length > MAX_ROWS) throw new Error('Public directory result exceeds the local read limit');
        if (page.length < PAGE_SIZE) return rows;
      }
      return rows;
    })();
    requests.set(path, promise);
    return promise;
  };
}

function placeMatches(row, value) {
  const wanted = normalize(value).replaceAll(' ', '');
  return !value || terms(row).some(term => normalize(term).replaceAll(' ', '') === wanted);
}

function getGeographicTargets(geography, { emirate, city, area }) {
  if (!emirate && !city && !area) return null;
  const targets = [];
  for (const region of geography.emirates) {
    if (!placeMatches(region, emirate)) continue;
    if (!city && !area) {
      targets.push({ emirate: region.slug });
      continue;
    }
    for (const place of geography.citiesByEmirate.get(region.id) || []) {
      if (!placeMatches(place, city)) continue;
      if (!area) {
        targets.push({ emirate: region.slug, city: place.slug });
        continue;
      }
      for (const district of geography.areasByCity.get(place.id) || []) {
        if (placeMatches(district, area)) {
          targets.push({ emirate: region.slug, city: place.slug, area: district.slug });
        }
      }
    }
  }
  return targets;
}

function providerCoverage(rows, geography, locale) {
  const coverage = new Map();
  for (const row of rows) {
    if (row.is_active !== true) continue;
    const area = geography.areaById.get(row.area_id);
    const city = geography.cityById.get(row.city_id || area?.city_id);
    const emirate = geography.emirateById.get(row.emirate_id || city?.emirate_id);
    const location = row.coverage_type === 'nationwide'
      ? { type: 'nationwide' }
      : { type: row.coverage_type, emirate: label(emirate, locale), city: label(city, locale), area: label(area, locale) };
    if (location.type === 'nationwide' || location.emirate) {
      coverage.set(JSON.stringify(location), location);
    }
  }
  return [...coverage.values()].slice(0, 12);
}

function slugFromProvider(card) {
  return PATHS.provider.test(card.href) ? card.href.split('/').at(-1) : null;
}

function sourceUrl(type, href) {
  return typeof href === 'string' && PATHS[type].test(href) ? new URL(href, SITE).href : null;
}

function productFields(card) {
  const stock = String(card.stockStatus || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
  const amount = card.priceValue;
  const currency = card.currency;
  const pricing = PUBLIC_PRICES.has(card.priceType) && Number.isFinite(amount) && amount >= 0 &&
    typeof currency === 'string' && /^[A-Z]{3}$/.test(currency)
    ? { type: card.priceType === 'starting_from' ? 'starting_from' : 'fixed', amount, currency, unit: card.priceUnit || null }
    : { type: 'on_request' };
  return { pricing, availability: STOCK_STATES.get(stock) || 'unknown' };
}

// Quote-only records can repeat a price in otherwise public text. Remove all
// numeric tokens, including Arabic-Indic digits, before exposing or indexing it.
// Do not relay a phrase with an explicit currency when its amount may be spelled out.
function quoteOnlyText(value) {
  if (typeof value !== 'string') return null;
  const currency = /\b(?:AED|USD|SAR|EUR|GBP|dirhams?)\b|د\s*[.．]\s*[اإأ]|در(?:هم|اهم)|\p{Sc}/iu;
  return value.normalize('NFKC')
    .split(/\s+[–—|]\s+|[\r\n]+/u)
    .filter(part => !currency.test(part))
    .join(' ')
    .replace(/[\p{Number}][\p{Number}.,،٫٬\s]*/gu, ' ')
    .replace(/\s+/gu, ' ').trim() || null;
}

async function loadDirectory(type, locale) {
  const read = publicReader();
  const options = { read, throwOnError: true };
  const otherLocale = locale === 'ar' ? 'en' : 'ar';
  const providerCards = Promise.all([
    getPublishedProviderCards(locale, options),
    getPublishedProviderCards(otherLocale, options),
  ]);
  let entityCards = providerCards;
  if (type === 'product') {
    entityCards = Promise.all([
      getPublishedProductsForSitemap(locale, options),
      getPublishedProductsForSitemap(otherLocale, options),
    ]);
  }
  if (type === 'service') {
    entityCards = Promise.all([
      getPlatformChannelServiceCards(locale, null, options),
      getPlatformChannelServiceCards(otherLocale, null, options),
    ]);
  }
  const [
    [providers], [cards, alternateCards], locations, emirates, cities, areas,
    providerSpecialties, specialties, services, categories,
  ] = await Promise.all([
    providerCards, entityCards,
    read('provider_service_locations?select=provider_id,emirate_id,city_id,area_id,coverage_type,is_active&is_active=eq.true'),
    read('platform_emirates?select=id,slug,name_ar,name_en&is_active=eq.true'),
    read('platform_cities?select=id,slug,name_ar,name_en,emirate_id&is_active=eq.true'),
    read('platform_areas?select=id,slug,name_ar,name_en,city_id&is_active=eq.true'),
    read('provider_specialties?select=provider_id,specialty_id'),
    read('platform_specialties?select=id,category_id,slug,name_ar,name_en&is_active=eq.true'),
    read('platform_services?select=id,specialty_id,slug,name_ar,name_en&is_active=eq.true'),
    read('platform_categories?select=id,slug,name_ar,name_en&is_active=eq.true'),
  ]);

  const geography = {
    emirates, cities, areas, emirateById: byId(emirates), cityById: byId(cities),
    areaById: byId(areas), citiesByEmirate: groupBy(cities, row => row.emirate_id),
    areasByCity: groupBy(areas, row => row.city_id),
  };
  const providersById = byId(providers);
  const alternateById = byId(alternateCards);
  const locationsByProvider = groupBy(locations, row => row.provider_id);
  const specialtiesByProvider = groupBy(providerSpecialties, row => row.provider_id);
  const specialtiesById = byId(specialties);
  const servicesById = byId(services);
  const categoriesBySlug = new Map(categories.map(row => [row.slug, row]));
  const items = [];

  for (const card of cards) {
    const profileId = type === 'provider' ? card.id : card.providerProfileId;
    const provider = providersById.get(profileId);
    const providerUrl = sourceUrl('provider', provider?.href);
    const url = sourceUrl(type, card.href);
    if (!provider || !providerUrl || !url || !card.name) continue;

    const alternate = alternateById.get(card.id);
    const ownedSpecialties = (specialtiesByProvider.get(profileId) || [])
      .map(row => specialtiesById.get(row.specialty_id)).filter(Boolean);
    const taxonomyIds = card.publicTaxonomyServiceIds || [];
    const taxonomyServices = taxonomyIds.map(id => servicesById.get(id)).filter(Boolean);
    const category = categoriesBySlug.get(card.categorySlug);
    const itemSpecialties = type === 'provider' ? ownedSpecialties
      : type === 'product' ? ownedSpecialties.filter(row => category && row.category_id === category.id)
        : taxonomyServices.map(row => specialtiesById.get(row.specialty_id)).filter(Boolean);
    const providerSlug = slugFromProvider(provider);
    const itemSlug = card.href.split('/').at(-1);
    const id = type === 'provider' ? providerSlug : `${providerSlug}/${itemSlug}`;
    const publicSpecialties = [...new Set(itemSpecialties.map(row => label(row, locale)).filter(Boolean))];
    const serviceLocations = locationsByProvider.get(profileId) || [];
    const commercial = type === 'product' ? productFields(card) : null;
    const showDescription = commercial?.pricing.type !== 'on_request';
    const description = showDescription ? (card.description || card.summary)?.slice(0, 2000) || null : null;
    const quoteOnly = commercial?.pricing.type === 'on_request';
    // URLs must stay canonical. Skip quote-only records with numeric route
    // identifiers instead of returning a mangled or potentially priced URL.
    if (quoteOnly && /\p{Number}/u.test(id + new URL(url).pathname + new URL(providerUrl).pathname)) continue;
    const displayText = value => quoteOnly ? quoteOnlyText(value) : value;
    const name = displayText(card.name) || (locale === 'en' ? 'Product' : 'منتج');
    const publicCoverage = providerCoverage(serviceLocations, geography, locale);
    const result = {
      id, type, name, description, url,
      ...(type === 'provider' ? { verified: true, provider_type: card.providerType }
        : { provider_name: displayText(provider.name), provider_url: providerUrl }),
      ...(displayText(card.category) ? { category: displayText(card.category) } : {}),
      specialties: publicSpecialties.map(displayText).filter(Boolean).slice(0, 10),
      coverage: quoteOnly ? publicCoverage.map(row => Object.fromEntries(
        Object.entries(row).map(([key, value]) => [key, quoteOnlyText(value)]),
      )) : publicCoverage,
      ...commercial,
    };
    const specialtyTerms = [...itemSpecialties.flatMap(terms), ...taxonomyServices.flatMap(terms),
      ...terms(category), card.category, alternate?.category];
    items.push({
      result, serviceLocations, profileId,
      specialtyText: normalize(specialtyTerms.map(displayText).filter(Boolean).join(' ')),
      searchText: normalize([name, alternate?.name, provider.name, id, description,
        showDescription ? alternate?.description || alternate?.summary : null, ...specialtyTerms]
        .map(displayText).filter(Boolean).join(' ')),
    });
  }
  return { items, geography };
}

function matchesWords(text, input) {
  if (!input) return true;
  const words = normalize(input).split(' ').filter(Boolean);
  return words.length > 0 && words.every(word => text.includes(word));
}

export async function searchPublicDirectory(type, input) {
  const { items, geography } = await loadDirectory(type, input.language);
  const targets = getGeographicTargets(geography, input);
  const query = normalize(input.query);
  const matches = items.filter(item =>
    matchesWords(item.searchText, input.query) &&
    matchesWords(item.specialtyText, input.specialty) &&
    (targets === null || targets.some(target => isCovered(
      item.serviceLocations, item.profileId, geography.emirates, geography.cities,
      geography.areas, target.city || '', target.area || '', target.emirate,
    ))),
  );
  if (query) {
    const score = item => {
      const name = normalize(item.result.name);
      return name === query ? 2 : Number(name.includes(query));
    };
    matches.sort((a, b) => score(b) - score(a));
  }
  return {
    results: matches.slice(0, input.limit).map(({ result }) => ({
      ...result, description: result.description?.slice(0, 400) || null,
    })),
    has_more: matches.length > input.limit,
  };
}

export async function getPublicDirectoryDetails({ type, id, language }) {
  const { items } = await loadDirectory(type, language);
  return { result: items.find(item => item.result.id === id)?.result || null };
}
