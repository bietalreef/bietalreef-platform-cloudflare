import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { MapPin, Building2, Wrench, Send, X, Maximize2, Minimize2 } from 'lucide-react';
import { sanitizePageContext } from '../lib/publicWeyaakContext';

const copy = {
  ar: { title:'وياك', greeting:'هلا بك! شو حاب تنجز اليوم؟', open:'افتح وياك', close:'صغّر المحادثة', expand:'كمّل مع وياك', back:'العودة للصفحة', placeholder:'اكتب استفسارك…', send:'إرسال', loading:'لحظة، أراجع طلبك…', error:'تعذر إكمال الرد. جرّب مرة ثانية.', privacy:'المحادثة مؤقتة؛ مغادرة الجلسة أو تحديث الصفحة يفقد المسودة. لا تدخل بيانات شخصية.', app:'افتح التطبيق', support:'واتساب خدمة العملاء', choices:['أبحث عن مختص','أحتاج مساعدة في اختيار الخدمة'], context:'سياق الصفحة' },
  en: { title:'Weyaak', greeting:'Hello! What would you like to do today?', open:'Open Weyaak', close:'Minimise chat', expand:'Continue with Weyaak', back:'Back to page', placeholder:'Type your question…', send:'Send', loading:'Checking your request…', error:'Unable to complete the reply. Try again.', privacy:'This chat is temporary. Leaving or refreshing loses your draft. Do not enter personal details.', app:'Open the app', support:'Customer support WhatsApp', choices:['Find a specialist','Help me choose a service'], context:'Page context' },
};

// The component is mounted once by _app, even when the page changes.
// Only its presentation changes, so a pending fetch or draft is not recreated.
export default function WeyakChat() {
  const router = useRouter();
  const path = (router.asPath || '/').split(/[?#]/)[0];
  const full = /^\/(?:en\/)?weyaak\/?$/.test(path);
  const siteLanguage = /^\/en(?:\/|$)/.test(path) ? 'en' : 'ar';
  const [manualLocale, setManualLocale] = useState(null);
  const locale = manualLocale || siteLanguage;
  const t = copy[locale];
  const [open, setOpen] = useState(false);
  const [portal, setPortal] = useState(null);
  const [context, setContext] = useState({});
  const [messages, setMessages] = useState([]);
  const [state, setState] = useState({});
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const busy = useRef(false);
  const launcher = useRef(null);
  const composer = useRef(null);
  const last = useRef(null);
  const panelRef = useRef(null);
  const prefix = siteLanguage === 'en' ? '/en' : '';
  const quick = [
    ['/uae',MapPin,'دليل الإمارات','UAE directory'],
    ['/providers',Building2,'الشركات','Businesses'],
    ['/services',Wrench,'الخدمات','Services'],
  ];
  const origin = useRef(siteLanguage==='en'?'/en':'/');
  useEffect(() => {
    if (full) {
      setPortal(document.getElementById('weyaak-full-chat'));
      // Keep originating context on expansion, but accept public link context.
      setContext(previous => sanitizePageContext({ ...previous, ...router.query, path: previous.path || path }));
    } else {
      setPortal(null);
      origin.current = path;
      setContext(sanitizePageContext({ ...router.query, path }));
    }
  }, [router.asPath, full, path]);
  useEffect(() => {
    const onOpen = () => { setOpen(true); composer.current?.focus({preventScroll:true}); };
    window.addEventListener('weyaak:open', onOpen);
    return () => window.removeEventListener('weyaak:open', onOpen);
  }, []);
  useEffect(() => {
    if (!messages.length && !input.trim()) return;
    const warn = event => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [messages.length, input]);
  useEffect(() => {
    const list = last.current?.parentElement;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages.length,loading,full,open,portal]);
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const viewport = window.visualViewport;
    let frame;
    function measure() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const normalScale = !viewport || Math.abs(viewport.scale - 1) < 0.02;
        if (!normalScale) return;
        const h = viewport?.height || window.innerHeight;
        const typing = document.activeElement === composer.current;
        el.style.setProperty('--wy-visible', h + 'px');
        el.style.setProperty('--wy-offset', (viewport?.offsetTop || 0) + 'px');
        el.dataset.compact = String(h < 490);
        el.dataset.typing = String(typing && (window.innerHeight > h + 80 || window.matchMedia('(pointer:coarse)').matches));
        if (typing && last.current) {
          const list = last.current.parentElement;
          list.scrollTop = list.scrollHeight;
        }
      });
    }
    measure();
    viewport?.addEventListener('resize',measure);
    viewport?.addEventListener('scroll',measure);
    window.addEventListener('resize',measure);
    el.addEventListener('focusin',measure);
    el.addEventListener('focusout',measure);
    return () => {
      cancelAnimationFrame(frame);
      viewport?.removeEventListener('resize',measure);
      viewport?.removeEventListener('scroll',measure);
      window.removeEventListener('resize',measure);
      el.removeEventListener('focusin',measure);
      el.removeEventListener('focusout',measure);
    };
  }, [open,full,portal]);
  function hide() { setOpen(false); requestAnimationFrame(() => launcher.current?.focus()); }
  async function send(event) {
    event.preventDefault();
    const message = input.trim();
    if (!message || busy.current) return;
    busy.current = true;
    setInput(''); setLoading(true);
    setMessages(items => [...items,{ role:'user',content:message }]);
    try {
      const response = await fetch('/api/chat', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ message, history:messages.map(({role,content})=>({role,content})).slice(-16), state, pagePath:context.path || '/',pageContext:context, locale }) });
      const data = await response.json();
      if (!response.ok || data.error_code) throw new Error('CHAT_FAILED');
      setState(data.state || {});
      setMessages(items=>[...items,{role:'assistant',content:data.reply || t.error,links:Array.isArray(data.links)?data.links:[]}]);
    } catch { setMessages(items=>[...items,{role:'assistant',content:t.error}]); }
    finally { busy.current=false; setLoading(false); }
  }
  const visible = full || open;
  const panel = visible && <section ref={panelRef} dir={locale==='ar'?'rtl':'ltr'} aria-label={t.title} data-view={full?'full':'quick'} className="wy-panel" onKeyDown={event=>{if(event.key==='Escape'){if(document.activeElement===composer.current)composer.current.blur();else if(!full)hide()}}}>
    <header className="flex shrink-0 items-center gap-2 border-b border-sky-100 bg-sky-50 p-3 text-[#16476a]">
      <img src="/images/weyaak-logo.svg" alt="" width="40" height="40" className="h-10 w-10 object-contain"/>
      <h2 className="flex-1 text-lg font-bold">{t.title}</h2>
      <select aria-label={locale==='ar'?'لغة المحادثة':'Chat language'} value={locale} onChange={e=>setManualLocale(e.target.value)} className="rounded border border-sky-300 bg-white p-2 text-sm"><option value="ar">العربية</option><option value="en">English</option></select>
      <button type="button" className="rounded-lg p-2 hover:bg-sky-100" aria-label={full?t.back:t.expand} title={full?t.back:t.expand} onClick={()=>{if(full){setOpen(true);void router.push(origin.current===path?(siteLanguage==='en'?'/en':'/'):origin.current)}else{void router.push(siteLanguage==='en'?'/en/weyaak':'/weyaak')}}}>{full?<Minimize2 size={20}/>:<Maximize2 size={20}/>}</button>
      {!full&&<button type="button" aria-label={t.close} className="rounded-lg p-2 hover:bg-sky-100" onClick={hide}><X size={20}/></button>}
    </header>
    <div className="flex-1 space-y-3 overflow-auto p-4 text-sm leading-7" aria-live="polite">
      <p className="wy-greet">{t.greeting}</p>
      {!messages.length && <nav className="wy-tiles" aria-label={locale==='ar'?'استكشاف':'Explore'}>
        {quick.map(([url,Icon,ar,en])=><Link key={url} href={prefix+url} onClick={()=>setOpen(false)}><Icon aria-hidden="true"/><span>{locale==='ar'?ar:en}</span></Link>)}
      </nav>}
      {context.service&&<p className="text-xs text-slate-600">{t.context}: {context.service}</p>}
      {!messages.length&&<div className="flex flex-wrap gap-2">{t.choices.map(item=><button type="button" key={item} onClick={()=>{setInput(item);composer.current?.focus({preventScroll:true})}} className="rounded-xl border border-sky-300 px-3 py-2 text-[#16476a]">{item}</button>)}</div>}
      {messages.map((item,index)=><div key={index} className={`wy-message rounded-xl p-3 whitespace-pre-wrap break-words ${item.role==='user'?'ms-auto max-w-[90%] bg-[#17628b] text-white':'bg-slate-100 text-slate-900'}`}>
        {item.content}
        {item.links?.map(link=><a key={link.href} href={link.href} target="_blank" rel="noreferrer noopener" className="mt-2 block rounded-lg border border-sky-200 bg-white px-2 py-1 text-[#16476a] underline">{link.label}</a>)}
      </div>)}
      {loading&&<p role="status">{t.loading}</p>}
      <div ref={last}/>
    </div>
    <footer className="shrink-0 border-t border-sky-100 bg-white p-3">
      <form onSubmit={send} className="flex items-end gap-2"><textarea ref={composer} aria-label={t.placeholder} placeholder={t.placeholder} rows={1} maxLength={4000} value={input} onChange={e=>setInput(e.target.value)} className="min-w-0 flex-1 resize-none rounded-xl border border-sky-300 p-2 text-base"/><button disabled={loading||!input.trim()} type="submit" aria-label={t.send} className="rounded-xl bg-[#17628b] p-3 text-white disabled:opacity-50"><Send size={20}/></button></form>
      <p className="mt-2 text-xs leading-5 text-slate-600">{t.privacy}</p>
      <div className="mt-2 flex flex-wrap gap-3 text-xs text-[#16476a]"><a href="https://providers.bietalreef.ae/" className="underline">{t.app}</a><Link href={siteLanguage==='en'?'/en/contact':'/contact'} className="underline">{locale==='ar'?'تواصل معنا':'Contact us'}</Link></div>
    </footer>
  </section>;
  return full ? (portal ? createPortal(panel,portal) : null) : <>{!open&&<button ref={launcher} type="button" aria-label={t.open} title={t.open} onClick={()=>{setOpen(true)}} className="wy-launch fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#17628b] text-white shadow-lg ring-2 ring-white"><img src="/images/weyaak-logo.svg" width="38" height="38" alt="" className="rounded-full bg-white"/></button>}{panel}</>;
}
