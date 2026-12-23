import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
export default function ServiceQuoteForm({ item }) {
  const en = item.locale === 'en';
  return <section id="request-quote" className="mt-7 rounded-2xl border border-sky-200 bg-sky-50 p-5">
    <Link href={{ pathname: en ? '/en/weyaak' : '/weyaak', query: item.slug ? { service: item.slug } : {} }} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#185b87] px-5 py-3 font-bold text-white"><MessageCircle size={18}/>{en ? 'Ask Weyaak' : 'استفسر مع وياك'}</Link>
  </section>;
}
