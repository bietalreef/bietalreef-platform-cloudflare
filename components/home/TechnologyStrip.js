import { useEffect, useRef, useState } from 'react';
import { Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react';

const brands = ['Meta','Facebook','Instagram','Google Workspace','Google Cloud','OpenAI','Gemini'];
function Mark({index}) {
  return <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none">
    {index===0 && <path d="M16 15C12 9 10 7 8 8C3 9 0 24 5 24C12 26 17 6 23 8C29 9 33 24 27 24C23 25 20 20 16 15Z" stroke="#0866ff" strokeWidth="3.2"/>}
    {index===1 && <><circle cx="16" cy="16" r="15" fill="#1877f2"/><path fill="white" d="M18 31V20h4l.6-4H18v-3q0-2.6 2.6-2.6H23v-4q-10-2-10 6V16H9v4h4v11Z"/></>}
    {index===2 && <g strokeWidth="2.7" stroke="url(#br-instagram)"><defs><linearGradient id="br-instagram" x1="0" y1="1" x2=".7" y2="0"><stop stopColor="#ffab32"/><stop offset=".5" stopColor="#e1306c"/><stop offset="1" stopColor="#833ab4"/></linearGradient></defs><rect x="3" y="3" width="26" height="26" rx="8"/><circle cx="16" cy="16" r="6.4"/><circle cx="24" cy="8.5" r=".5"/></g>}
    {index===3 && <g strokeWidth="5"><path stroke="#ea4335" d="M5 11A12 12 0 0 1 24 7"/><path stroke="#fbbc04" d="M5 11Q3 16 5 21"/><path stroke="#34a853" d="M5 21A12 12 0 0 0 24 25"/><path stroke="#4285f4" d="M23 26Q29 22 28 16H16"/></g>}
    {index===4 && <g strokeWidth="4.5"><path stroke="#ea4335" d="M8 14Q10 3 22 9"/><path stroke="#4285f4" d="M21 8Q25 10 25 14C32 16 30 25 24 25H16"/><path stroke="#34a853" d="M16 25H9L5 23"/><path stroke="#fbbc04" d="M6 24C-2 17 10 9 15 17"/></g>}
    {index===5 && Array.from({length:6},(_,i)=><path key={i} transform={'rotate('+i*60+' 16 16)'} d="M10 18V10a6.6 6.6 0 0 1 12.5-3L16 10.7" stroke="#172233" strokeWidth="1.9" strokeLinejoin="round"/>)}
    {index===6 && <><defs><linearGradient id="br-gemini" x2="1" y2="1"><stop stopColor="#ea4335"/><stop offset=".45" stopColor="#9169dd"/><stop offset="1" stopColor="#1976ff"/></linearGradient></defs><path fill="url(#br-gemini)" d="M16 0Q17 15 32 16Q17 17 16 32Q15 17 0 16Q15 15 16 0"/></>}
  </svg>;
}
export default function TechnologyStrip({en}) {
  const rail=useRef(null);
  const [paused,setPaused]=useState(true);
  const [over,setOver]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>setPaused(media.matches);
    sync(); media.addEventListener('change',sync);
    return ()=>media.removeEventListener('change',sync);
  },[]);
  function step(dir){
    const el=rail.current;
    if(!el)return;
    const end=el.scrollWidth-el.clientWidth;
    const next=el.scrollLeft+dir*(el.firstElementChild.offsetWidth+12);
    el.scrollTo({left:dir>0&&el.scrollLeft>=end-2?0:dir<0&&el.scrollLeft<=1?end:next,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  useEffect(()=>{
    if(paused||over)return;
    const id=setInterval(()=>{if(!document.hidden)step(1)},3500);
    return ()=>clearInterval(id);
  },[paused,over]);
  return <section className="br-tech" aria-labelledby="tech-title" dir={en?'ltr':'rtl'}>
    <div className="br-tech-head"><h2 id="tech-title">{en?'Platforms & technologies':'المنصات والتقنيات'}</h2>
    <div dir="ltr">
      <button aria-label={en?'Previous':'السابق'} onClick={()=>{setPaused(true);step(-1)}}><ChevronLeft/></button>
      <button aria-label={paused?(en?'Play':'تشغيل'):(en?'Pause':'إيقاف مؤقت')} onClick={()=>setPaused(v=>!v)}>{paused?<Play/>:<Pause/>}</button>
      <button aria-label={en?'Next':'التالي'} onClick={()=>{setPaused(true);step(1)}}><ChevronRight/></button>
    </div></div>
    <div dir="ltr" className="br-rail" ref={rail} tabIndex={0} role="group" aria-labelledby="tech-title" onMouseEnter={()=>setOver(true)} onMouseLeave={()=>setOver(false)} onFocus={()=>setPaused(true)} onPointerDown={()=>setPaused(true)}>
      {brands.map((name,i)=><span key={name}><Mark index={i}/>{name}</span>)}
    </div>
    <p>{en?'Biet Al Reef joined Google Cloud Partner Advantage.':'انضمّت بيت الريف إلى برنامج Google Cloud Partner Advantage.'}</p>
  </section>;
}
