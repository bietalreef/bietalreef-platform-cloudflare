import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export default function DirectorySectorQuoteForm({ locale = 'ar', place = '', specialty = null, services = [], groups = null, requestedService = '' }) {
  const en = locale === 'en';
  const sourceGroups = groups?.length ? groups : (specialty ? [{ ...specialty, services }] : []);
  const options = sourceGroups.flatMap(group => (group.services || []).map(service => ({
    key: group.slug + ':' + (service.slug || service.id || service.name), label: service.name,
    service: service.slug, category: group.slug,
  })));
  const [selected, setSelected] = useState('');
  useEffect(() => { if (requestedService) setSelected(requestedService); }, [requestedService]);
  if (!options.length) return null;
  const chosen = options.find(option => option.key === selected) || options[0];
  const href = { pathname: en ? '/en/weyaak' : '/weyaak', query: { category: chosen.category, ...(chosen.service ? { service: chosen.service } : {}) } };
  return <section id="directory-quote" className="mx-auto max-w-4xl scroll-mt-36 px-3 pb-10 pt-5">
    <div className="rounded-2xl border border-sky-200 bg-white p-4 sm:p-7">
      <label className="block font-bold text-[#193b53]">{en ? 'Choose a service' : 'اختر الخدمة'}
        <select className="mt-2 block w-full rounded-xl border border-slate-300 p-3" value={chosen.key} onChange={event => setSelected(event.target.value)}>
          {sourceGroups.map(group => <optgroup key={group.slug} label={group.name}>{(group.services || []).map(service => <option key={group.slug + ':' + (service.slug || service.id || service.name)} value={group.slug + ':' + (service.slug || service.id || service.name)}>{service.name}</option>)}</optgroup>)}
        </select>
      </label>
      <Link href={href} className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#185b87] px-5 py-3 font-bold text-white"><MessageCircle size={18}/>{en ? 'Ask Weyaak' : 'استفسر مع وياك'}</Link>
    </div>
  </section>;
}
