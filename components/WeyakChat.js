import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { MapPin, Building2, Wrench, ImagePlus, Mic, Square, Send, X, } from 'lucide-react';
import { sanitizePageContext } from '../lib/publicWeyaakContext';

// Exact workspace listing for Weyaak General 1.0.1 (MCP-enabled).
// This is a navigation link only; the site's chat and the app's access policy remain unchanged.
const WEYAAK_GENERAL_MCP_URL = 'https://chatgpt.com/plugins/plugin_asdk_app_6b2b470b0a7c819181c131f6856eb63d?account_id=db9e7127-5a6b-4a13-a8f1-ddc172dd3bb0';
const mcpLinkCopy = {
  ar: ['افتح وياك العام في ChatGPT', 'متاح لحسابات Wayaak المصرّح لها فقط.'],
  en: ['Open Weyaak General in ChatGPT', 'Available only to authorised Wayaak workspace accounts.'],
  hi: ['ChatGPT में Weyaak General खोलें', 'केवल अधिकृत Wayaak कार्यक्षेत्र खातों के लिए।'],
  ur: ['ChatGPT میں ویاک العام کھولیں', 'صرف مجاز Wayaak ورک اسپیس اکاؤنٹس کے لیے۔'],
  bn: ['ChatGPT-তে Weyaak General খুলুন', 'শুধু অনুমোদিত Wayaak ওয়ার্কস্পেস অ্যাকাউন্টের জন্য।'],
};

const copy = {
  hi: {
  "title": "Weyaak",
  "greeting": "नमस्ते! आज आप क्या करना चाहते हैं?",
  "open": "वियाक खोलें",
  "close": "चैट छोटी करें",
  "expand": "वियाक के साथ जारी रखें",
  "back": "पेज पर वापस जाएँ",
  "placeholder": "अपना सवाल लिखें…",
  "send": "भेजें",
  "loading": "आपका सवाल देख रहे हैं…",
  "error": "जवाब नहीं मिल सका। फिर कोशिश करें।",
  "privacy": "यह अस्थायी चैट है। पेज छोड़ने या रीफ़्रेश करने पर ड्राफ़्ट मिट जाएगा। निजी जानकारी न लिखें।",
  "app": "ऐप खोलें",
  "choices": [
    "विशेषज्ञ खोजें",
    "सेवा चुनने में मदद चाहिए"
  ],
  "tiles": [
    "यूएई निर्देशिका",
    "कंपनियाँ",
    "सेवाएँ"
  ],
  "context": "पृष्ठ",
  "language": "चैट की भाषा",
  "explore": "खोजें",
  "serves": "सेवा क्षेत्र",
  "call": "कॉल करें",
  "preview": "चित्र देखें",
  "invalid": "चित्र अमान्य है या 5 MB से बड़ा है",
  "local": "स्थानीय पूर्वावलोकन",
  "notice": "सिर्फ़ पूर्वावलोकन। चित्र भेजा या जाँचा नहीं गया।",
  "remove": "हटाएँ",
  "contact": "संपर्क करें",
  "hint": "सही सेवा चुनने में मदद चाहिए?",
  "dismiss": "सुझाव छिपाएँ"
},
  ur: {
  "title": "ویاک",
  "greeting": "خوش آمدید! آج آپ کیا کرنا چاہتے ہیں؟",
  "open": "ویاک کھولیں",
  "close": "چیٹ چھوٹی کریں",
  "expand": "ویاک کے ساتھ جاری رکھیں",
  "back": "صفحے پر واپس جائیں",
  "placeholder": "اپنا سوال لکھیں…",
  "send": "بھیجیں",
  "loading": "آپ کا سوال دیکھ رہے ہیں…",
  "error": "جواب نہیں مل سکا۔ دوبارہ کوشش کریں۔",
  "privacy": "یہ عارضی گفتگو ہے۔ صفحہ چھوڑنے یا ریفریش کرنے سے مسودہ مٹ جائے گا۔ ذاتی معلومات درج نہ کریں۔",
  "app": "ایپ کھولیں",
  "choices": [
    "ماہر تلاش کریں",
    "خدمت کے انتخاب میں مدد چاہیے"
  ],
  "tiles": [
    "امارات کی ڈائریکٹری",
    "کمپنیاں",
    "خدمات"
  ],
  "context": "صفحہ",
  "language": "گفتگو کی زبان",
  "explore": "دریافت کریں",
  "serves": "خدمت کا علاقہ",
  "call": "کال کریں",
  "preview": "تصویر دیکھیں",
  "invalid": "تصویر درست نہیں یا 5 MB سے بڑی ہے",
  "local": "مقامی پیش نظارہ",
  "notice": "صرف پیش نظارہ۔ تصویر نہ بھیجی گئی ہے نہ اس کا تجزیہ کیا گیا ہے۔",
  "remove": "ہٹائیں",
  "contact": "ہم سے رابطہ کریں",
  "hint": "مناسب خدمت چننے میں مدد چاہیے؟",
  "dismiss": "تجویز چھپائیں"
},
  bn: {
  "title": "Weyaak",
  "greeting": "স্বাগতম! আজ আপনি কী করতে চান?",
  "open": "ওয়েয়াক খুলুন",
  "close": "চ্যাট ছোট করুন",
  "expand": "ওয়েয়াকের সঙ্গে চালিয়ে যান",
  "back": "পৃষ্ঠায় ফিরুন",
  "placeholder": "আপনার প্রশ্ন লিখুন…",
  "send": "পাঠান",
  "loading": "আপনার প্রশ্নটি দেখছি…",
  "error": "উত্তর পাওয়া যায়নি। আবার চেষ্টা করুন।",
  "privacy": "এটি অস্থায়ী চ্যাট। পৃষ্ঠা ছেড়ে গেলে বা রিফ্রেশ করলে খসড়া মুছে যাবে। ব্যক্তিগত তথ্য দেবেন না।",
  "app": "অ্যাপ খুলুন",
  "choices": [
    "বিশেষজ্ঞ খুঁজুন",
    "সেবা বেছে নিতে সাহায্য চাই"
  ],
  "tiles": [
    "আমিরাতের ডিরেক্টরি",
    "প্রতিষ্ঠান",
    "সেবা"
  ],
  "context": "পৃষ্ঠা",
  "language": "চ্যাটের ভাষা",
  "explore": "দেখুন",
  "serves": "সেবার এলাকা",
  "call": "কল করুন",
  "preview": "ছবি দেখুন",
  "invalid": "ছবিটি সঠিক নয় অথবা ৫ MB-এর বড়",
  "local": "স্থানীয় প্রিভিউ",
  "notice": "শুধু প্রিভিউ। ছবি পাঠানো বা বিশ্লেষণ করা হয়নি।",
  "remove": "সরান",
  "contact": "যোগাযোগ করুন",
  "hint": "সঠিক সেবা বেছে নিতে সাহায্য চান?",
  "dismiss": "পরামর্শ লুকান"
},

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
  const [initialLanguage,setInitialLanguage]=useState(null);
  useEffect(()=>{
    const supported = lang => typeof lang === 'string' && Object.hasOwn(copy,lang);
    let saved;
    try { saved=sessionStorage.getItem('wy.language'); } catch {}
    const campaign=router.query?.lang;
    const detected=navigator.languages?.map(l=>l.split('-')[0]).find(supported);
    setInitialLanguage([saved,campaign,detected].find(supported));
  },[router.query?.lang]);
  const locale = manualLocale || initialLanguage || siteLanguage;
  const t = copy[locale];
  const homeLine = {ar:'مستشارك الرقمي',en:'Your digital advisor',hi:'आपका डिजिटल सलाहकार',ur:'آپ کا ڈیجیٹل مشیر',bn:'আপনার ডিজিটাল পরামর্শক'}[locale];
  const [open, setOpen] = useState(false);
  const [portal, setPortal] = useState(null);
  const [context, setContext] = useState({});
  const [messages, setMessages] = useState([]);
  const [state, setState] = useState({});
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [attachment,setAttachment] = useState(null);
  const [mediaError,setMediaError] = useState(false);
  const imagePicker=useRef(null);
  const attachmentUrl=useRef(null);
  const [hint,setHint] = useState(false);
  const hinted = useRef(new Set());
  const hintCount = useRef(0);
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
  useEffect(()=>{
    setHint(false);
    if(full||open||hinted.current.has(path)||hintCount.current>=3) return;
    const target=document.querySelector('#service-discovery, #project-home-title');
    if(!target||!('IntersectionObserver' in window)) return;
    let seen=false, timer=null;
    const blocked=()=>document.hidden||Boolean(document.querySelector('#workspace-offer, [role="dialog"], dialog[open], input:focus, textarea:focus, select:focus, [contenteditable="true"]:focus'))||Array.from(document.querySelectorAll('video,audio')).some(media=>!media.paused);
    const tick=()=>{if(!seen||blocked()){timer=null;return}hinted.current.add(path);hintCount.current++;setHint(true);timer=null};
    const schedule=()=>{if(!seen||blocked()){clearTimeout(timer);timer=null;setHint(false)}else if(!timer&&!hinted.current.has(path))timer=setTimeout(tick,10000)};
    const observer=new IntersectionObserver(entries=>{seen=entries.some(e=>e.isIntersecting);schedule()},{threshold:0.15});
    observer.observe(target);
    const interval=setInterval(schedule,500);
    return()=>{observer.disconnect();clearInterval(interval);clearTimeout(timer)};
  },[path,full,open]);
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
  async function send(event, selected = null) {
    event?.preventDefault();
    const message = selected?.label || input.trim();
    const file=selected?null:attachment?.blob;
    if ((!message&&!file) || busy.current || recording || (preparing&&file)) return;
    busy.current = true;
    setInput(''); setLoading(true);
    if(message)setMessages(items => [...items,{ role:'user',content:message }]);
    try {
      const media=file?{type:file.type,data:await new Promise((resolve,reject)=>{
        const reader=new FileReader();reader.onerror=reject;
        reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.readAsDataURL(file);
      })}:undefined;
      const response = await fetch('/api/chat', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ media, message, history:messages.map(({role,content})=>({role,content})).slice(-16), state, pagePath:context.path || '/',pageContext:context, siteLanguage, locale, choice:selected?.value }) });
      const data = await response.json();
      if (!response.ok || data.error_code) throw new Error('CHAT_FAILED');
      if(file){
        if(!data.mediaReceived)throw Error('UPLOAD_FAILED');
        clearAttachment();
        setMessages(items=>[...items,{role:'assistant',content:mediaTexts[5]}]);
        if(!message)return;
      }
      setState(data.state || {});
      setMessages(items=>[...items,{role:'assistant',content:typeof data.reply==='string'?data.reply:t.error,links:Array.isArray(data.links)?data.links:[], cards:data.cards||[], choices:data.choices||[]}]);
    } catch { setMessages(items=>[...items,{role:'assistant',content:t.error}]); }
    finally { busy.current=false; setLoading(false); }
  }
  const [recording,setRecording]=useState(false);
  const [preparing,setPreparing]=useState(false);
  const [micError,setMicError]=useState(false);
  const capture=useRef(null);
  const generation=useRef(0);
  const mediaTexts={
    ar:['تسجيل صوت','إيقاف','تعذّر التسجيل. راجع إذن الميكروفون أو استخدم النص.','إرفاق صورة','إغلاق','تم استلام المرفق مؤقتًا دون تحليل. اكتب المطلوب لمتابعة البحث.','الصورة حتى 5 MB والصوت حتى 20 ثانية. الإرسال مؤقت دون تحليل.'],
    en:['Record audio','Stop','Recording unavailable. Check microphone permission or type instead.','Attach image','Close','Attachment received temporarily without analysis. Type your request to continue.','Images up to 5 MB, voice up to 20 seconds. Temporary upload without analysis.'],
    hi:['आवाज़ रिकॉर्ड करें','रोकें','रिकॉर्ड नहीं हुआ। माइक्रोफ़ोन की अनुमति जाँचें या लिखें।','चित्र जोड़ें','बंद करें','फ़ाइल अस्थायी रूप से मिली। विश्लेषण उपलब्ध नहीं है। अपना सवाल लिखें।','चित्र 5 MB तक, आवाज़ 20 सेकंड तक। अस्थायी अपलोड, विश्लेषण नहीं।'],
    ur:['آواز ریکارڈ کریں','روکیں','ریکارڈنگ دستیاب نہیں۔ اجازت دیکھیں یا لکھیں۔','تصویر لگائیں','بند کریں','فائل عارضی طور پر موصول ہوئی۔ تجزیہ دستیاب نہیں۔ اپنا سوال لکھیں۔','تصویر 5 MB اور آواز 20 سیکنڈ تک۔ عارضی اپ لوڈ، بغیر تجزیے کے۔'],
    bn:['রেকর্ড করুন','থামান','রেকর্ড করা যায়নি। মাইকের অনুমতি দেখুন বা লিখুন।','ছবি যোগ করুন','বন্ধ করুন','ফাইল সাময়িকভাবে গৃহীত হয়েছে। বিশ্লেষণ করা হয়নি। প্রশ্ন লিখুন।','ছবি ৫ MB ও অডিও ২০ সেকেন্ড পর্যন্ত। সাময়িক আপলোড, বিশ্লেষণ নেই।']
  }[locale];
  function stopCapture(discard=false){
    if(discard)generation.current++;
    const session=capture.current;
    if(!session)return;
    clearTimeout(session.timer);
    if(session.rec.state!=='inactive')session.rec.stop();
    session.stream.getTracks().forEach(track=>track.stop());
    capture.current=null;
  }
  useEffect(()=>{
    const cancel=()=>{stopCapture(true);setRecording(false);setPreparing(false)};
    const hidden=()=>{if(document.hidden)cancel()};
    router.events?.on('routeChangeStart',cancel);
    document.addEventListener('visibilitychange',hidden);
    window.addEventListener('pagehide',cancel);
    return ()=>{router.events?.off('routeChangeStart',cancel);document.removeEventListener('visibilitychange',hidden);window.removeEventListener('pagehide',cancel);stopCapture(true)};
  },[]);
  useEffect(()=>{if(!full&&!open){stopCapture(true);setPreparing(false);setRecording(false)}},[full,open]);
  async function record(){
    if(recording){stopCapture();return}
    if(preparing||loading||attachment)return;
    const id=++generation.current;
    setPreparing(true);setMicError(false);setMediaError(false);
    let stream;
    try{
      if(!window.MediaRecorder||!navigator.mediaDevices?.getUserMedia)throw Error();
      stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
      if(id!==generation.current){stream.getTracks().forEach(t=>t.stop());return}
      const rec=new MediaRecorder(stream),chunks=[];
      const session={rec,stream};
      capture.current=session;
      rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
      rec.onerror=()=>{if(id===generation.current){stopCapture(true);setMicError(true);setRecording(false);setPreparing(false)}};
      rec.onstop=async()=>{
        clearTimeout(session.timer);stream.getTracks().forEach(t=>t.stop());
        if(id!==generation.current)return;
        capture.current=null;setRecording(false);setPreparing(true);
        try{
          const ctx=new OfflineAudioContext(1,1,16000);
          const decoded=await ctx.decodeAudioData(await new Blob(chunks).arrayBuffer());
          const samples=decoded.getChannelData(0).subarray(0,320000);
          if(samples.length<1600)throw Error();
          const buf=new ArrayBuffer(44+samples.length*2),v=new DataView(buf);
          const tag=(pos,s)=>[...s].forEach((c,i)=>v.setUint8(pos+i,c.charCodeAt(0)));
          tag(0,'RIFF');tag(8,'WAVEfmt ');tag(36,'data');
          for(const [p,n] of [[4,buf.byteLength-8],[16,16],[24,16000],[28,32000],[40,buf.byteLength-44]])v.setUint32(p,n,true);
          for(const [p,n] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(p,n,true);
          samples.forEach((n,i)=>v.setInt16(44+i*2,Math.max(-1,Math.min(1,n))*32767,true));
          if(id===generation.current)attach(new Blob([buf],{type:'audio/wav'}));
        }catch{if(id===generation.current)setMicError(true)}
        finally{if(id===generation.current)setPreparing(false)}
      };
      rec.start();setRecording(true);setPreparing(false);
      session.timer=setTimeout(()=>{if(capture.current===session)stopCapture()},20000);
    }catch{stream?.getTracks().forEach(t=>t.stop());if(id===generation.current){capture.current=null;setPreparing(false);setMicError(true)}}
  }
  function attach(blob){
    const url=URL.createObjectURL(blob);
    if(attachmentUrl.current)URL.revokeObjectURL(attachmentUrl.current);
    attachmentUrl.current=url;setAttachment({url,blob});
  }
  function clearAttachment(){if(attachmentUrl.current)URL.revokeObjectURL(attachmentUrl.current);attachmentUrl.current=null;setAttachment(null)}
  useEffect(()=>()=>{if(attachmentUrl.current)URL.revokeObjectURL(attachmentUrl.current)},[]);
  async function selectImage(event){
    const file=event.target.files?.[0];event.target.value='';if(!file)return;
    const id=++generation.current;setMediaError(false);setMicError(false);
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024){setMediaError(true);return}
    try{
      setPreparing(true);
      const image=await createImageBitmap(file);
      const scale=Math.min(1,1600/Math.max(image.width,image.height));
      const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
      canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);image.close();
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.8));if(!blob||blob.size>1500000)throw Error('INVALID_IMAGE');
      if(id===generation.current)attach(blob);
    }catch{if(id===generation.current)setMediaError(true)}
    finally{if(id===generation.current)setPreparing(false)}
  }
  const visible = full || open;
  const previewLabel=mediaTexts[3];
  function closeWindow(){
    stopCapture(true);setRecording(false);setPreparing(false);clearAttachment();
    if(!full){hide();return}
    setOpen(false);void router.push(origin.current===path?prefix+'/':origin.current)
  }
  const panel = visible && <section ref={panelRef} lang={locale} dir={['ar','ur'].includes(locale)?'rtl':'ltr'} aria-label={t.title} data-view={full?'full':'quick'} className="wy-panel" onKeyDown={event=>{if(event.key==='Escape'){if(document.activeElement===composer.current)composer.current.blur();else closeWindow()}}}>
    <header className="flex shrink-0 items-center gap-2 border-b border-sky-100 bg-sky-50 p-3 text-[#16476a]">
      <img src="/images/weyaak-home.jpg" alt="" width="40" height="40" className="wy-door"/>
      <h2 className="flex-1 text-lg font-bold">{t.title}<small>{homeLine}</small></h2>
      <select aria-label={t.language ?? (locale==='ar'?'لغة المحادثة':'Chat language')} value={locale} onChange={e=>{setManualLocale(e.target.value);try {sessionStorage.setItem('wy.language',e.target.value)} catch {}}} style={{fontSize:16,maxWidth:"45%"}} className="rounded border border-sky-300 bg-white p-2"><option value="ar">العربية</option><option value="en">English</option><option value="hi">हिन्दी</option><option value="ur">اردو</option><option value="bn">বাংলা</option></select>
      <button type="button" aria-label={mediaTexts[4]} title={mediaTexts[4]} className="rounded-full p-2 hover:bg-sky-100" onClick={closeWindow}><X size={22}/></button>
    </header>
    <div className="flex-1 space-y-3 overflow-auto p-4 text-sm leading-7" aria-live="polite">
      <p className="wy-greet">{t.greeting}</p>
      {full && !messages.length && <aside className="rounded-xl border border-sky-200 bg-white p-3" data-weyaak-general-mcp-link>
        <a href={WEYAAK_GENERAL_MCP_URL} target="_blank" rel="noopener noreferrer" className="block font-bold text-[#16476a] underline">{mcpLinkCopy[locale][0]}</a>
        <p className="mt-1 text-xs text-slate-600">{mcpLinkCopy[locale][1]}</p>
      </aside>}
      {!messages.length && <nav className="wy-tiles" aria-label={t.explore ?? (locale==='ar'?'استكشاف':'Explore')}>
        {quick.map(([url,Icon,ar,en],index)=><Link key={url} href={prefix+url} onClick={()=>setOpen(false)}><Icon aria-hidden="true"/><span>{t.tiles?.[index] ?? (locale==='ar'?ar:en)}</span></Link>)}
      </nav>}
      {context.service&&<p className="text-xs text-slate-600">{t.context}: {context.service}</p>}
      {!messages.length&&<div className="wy-intents">{t.choices.map(item=><button type="button" key={item} onClick={()=>send(null,{label:item,value:item===t.choices[0]?'find':'services'})} className="rounded-xl border border-sky-300 px-3 py-2 text-[#16476a]">{item}</button>)}</div>}
      {messages.map((item,index)=><div key={index} className={`wy-message rounded-xl p-3 whitespace-pre-wrap break-words ${item.role==='user'?'ms-auto max-w-[90%] bg-[#17628b] text-white':'bg-slate-100 text-slate-900'}`}>
        {item.content}
        {item.cards?.map(card=><article key={card.id} className="mt-2 rounded-xl border border-sky-200 bg-white p-3 text-slate-900">
          <div className="flex items-center gap-3">
            {card.image?<img src={card.image} alt="" width="56" height="56" loading="lazy" className="h-14 w-14 rounded-lg object-cover" onError={e=>{e.currentTarget.style.display='none'}}/>:<div aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-lg bg-sky-50"><MessageCircle size={24}/></div>}
            <div><Link href={card.href} className="font-bold text-[#16476a] underline">{card.name}</Link>{card.coverage&&<p className="text-xs">{t.serves ?? (locale==='ar'?'يخدم: ':'Serves: ')}{card.coverage}</p>}</div>
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-sm font-bold text-[#16476a]">{card.phone&&<a href={'tel:'+card.phone}>{t.call ?? (locale==='ar'?'اتصال':'Call')}</a>}{card.whatsapp&&<a href={'https://wa.me/'+card.whatsapp.replace(/[^0-9]/g,'')} target="_blank" rel="noopener noreferrer">WhatsApp</a>}<a href="https://providers.bietalreef.ae/">{t.app}</a></div>
        </article>)}
        {index===messages.length-1&&item.choices?.length>0&&<div className="mt-2 flex flex-wrap gap-2">{item.choices.map(choice=><button type="button" key={choice.value} disabled={loading} onClick={()=>send(null,choice)} className="rounded-lg border border-sky-300 bg-white px-3 py-2 text-[#16476a]">{choice.label}</button>)}</div>}
        {item.links?.map(link=><a key={link.href} href={link.href} target="_blank" rel="noreferrer noopener" className="mt-2 block rounded-lg border border-sky-200 bg-white px-2 py-1 text-[#16476a] underline">{link.label}</a>)}
      </div>)}
      {loading&&<p role="status">{t.loading}</p>}
      <div ref={last}/>
    </div>
    <footer className="shrink-0 border-t border-sky-100 bg-white p-3">
      <input ref={imagePicker} type="file" accept="image/jpeg,image/png,image/webp" onChange={selectImage} hidden/>{mediaError&&<span role="alert">{t.invalid ?? (locale==='ar'?'صورة غير صالحة أو أكبر من 5 ميغابايت':'Invalid image or over 5 MB')}</span>}
      {micError&&<span role="alert">{mediaTexts[2]}</span>}
      {attachment&&<div className="wy-preview">
        {attachment.blob.type==='audio/wav'?<audio controls src={attachment.url} aria-label={mediaTexts[0]}/>:<img src={attachment.url} alt={previewLabel} width="64" height="48"/>}
        <button type="button" disabled={loading} onClick={clearAttachment}>{t.remove ?? (locale==='ar'?'حذف':'Remove')}</button>
      </div>}
      {(attachment||recording)&&<small role="status">{mediaTexts[6]}</small>}
      <form onSubmit={send} className="flex items-end gap-2"><button type="button" disabled={loading||preparing||recording||!!attachment} className="wy-photo" aria-label={previewLabel} title={previewLabel} onClick={()=>imagePicker.current?.click()}><ImagePlus size={21}/></button><button type="button" className="wy-photo" disabled={preparing||loading||!!attachment} aria-pressed={recording} aria-label={recording?mediaTexts[1]:mediaTexts[0]} title={mediaTexts[0]+' · 20s'} onClick={record}>{recording?<Square size={18} fill="currentColor"/>:<Mic size={21}/>}</button><textarea ref={composer} aria-label={t.placeholder} placeholder={t.placeholder} rows={1} maxLength={4000} value={input} onChange={e=>setInput(e.target.value)} className="min-w-0 flex-1 resize-none rounded-xl border border-sky-300 p-2 text-base"/><button disabled={loading||recording||(!input.trim()&&!attachment)} type="submit" aria-label={t.send} className="rounded-xl bg-[#17628b] p-3 text-white disabled:opacity-50"><Send size={20}/></button></form>
      <p className="mt-2 text-xs leading-5 text-slate-600">{t.privacy}</p>
      <div className="mt-2 flex flex-wrap gap-3 text-xs text-[#16476a]"><a href="https://providers.bietalreef.ae/" className="underline">{t.app}</a><Link href={siteLanguage==='en'?'/en/contact':'/contact'} className="underline">{t.contact ?? (locale==='ar'?'تواصل معنا':'Contact us')}</Link></div>
    </footer>
  </section>;
  return full ? (portal ? createPortal(panel,portal) : null) : <>{hint&&!open&&<aside data-weyaak-suggestion className="fixed bottom-24 right-5 z-40 max-w-[min(18rem,calc(100vw_-_2rem))] rounded-xl border border-sky-200 bg-white p-3 shadow-lg" lang={locale} dir={['ar','ur'].includes(locale)?'rtl':'ltr'}><button type="button" onClick={()=>{setHint(false);setOpen(true)}} className="text-start font-bold text-[#16476a]">{t.hint ?? (locale==='ar'?'تبا نساعدك تختار الخدمة المناسبة؟':'Need help choosing the right service?')}</button><button type="button" onClick={()=>setHint(false)} aria-label={t.dismiss ?? (locale==='ar'?'إخفاء التلميح':'Dismiss suggestion')} className="ms-2 rounded-lg p-2">×</button></aside>}{!open&&<button ref={launcher} type="button" aria-label={t.open} title={t.title+' — '+homeLine} onClick={()=>{setOpen(true)}} className="wy-launch fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-lg"><img src="/images/weyaak-home.jpg" width="56" height="56" alt=""/></button>}{panel}</>;
}
