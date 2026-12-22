import {useState} from 'react';
import Link from 'next/link';
import {UserRound, Sparkles, BriefcaseBusiness, ShieldCheck, ArrowDown, HardHat, Stethoscope, ShoppingBag, Wrench, Utensils, Check, Plus, Minus} from 'lucide-react';
import {publicPlans} from '../lib/publicPlans';
import css from './WeyaakGuide.module.css';

const examples=[
 [HardHat,['مقاولات','أكّد مع المورد موعد توريد المواد غدًا.','أحدّد المورد والمواد من أمر الشراء.','موظف المشتريات','يجهّز رسالة للمورد.','طلب تأكيد التوريد غدًا عبر واتساب'],
 ['Construction','Confirm tomorrow’s delivery with the supplier.','I identify the materials and supplier from the purchase order.','Purchasing assistant','Drafts a message to the supplier.','Request delivery confirmation on WhatsApp']],
 [Stethoscope,['عيادة','رتّب موعد المراجعة يوم الخميس.','أراجع المواعيد المتاحة في تقويم العمل.','موظف المواعيد','يقترح موعدًا متاحًا.','إرسال اقتراح الخميس الساعة ٤ مساءً دون بيانات طبية'],
 ['Clinic','Arrange a follow-up on Thursday.','I check availability in the work calendar.','Scheduling assistant','Suggests an open slot.','Offer Thursday at 4 pm without sharing medical details']],
 [ShoppingBag,['متجر','ردّ على العميل اللي يسأل عن التوصيل.','أراجع سياسة الشحن المنشورة.','موظف المبيعات','يصيغ الرد من شروط المتجر المعتمدة.','إرسال تفاصيل التوصيل للعميل عبر واتساب'],
 ['Shop','Reply to a customer asking about delivery.','I check the published shipping policy.','Sales assistant','Drafts a reply based on approved store terms.','Share delivery details with the customer on WhatsApp']],
 [Wrench,['صيانة','جهّز عرض سعر لصيانة مكيّف في العين.','أحدّد الخدمة وأراجع الأسعار المعتمدة.','موظف عروض الأسعار','يجهّز مسودة بتكلفة الزيارة وما تشمله.','إرسال مسودة العرض للعميل بالبريد'],
 ['Maintenance','Quote for AC maintenance in Al Ain.','I check the service and approved rates.','Quotation assistant','Prepares a draft with the call-out fee and scope.','Email the estimate to the customer']],
 [Utensils,['مطعم','عندي حجز لستة أشخاص الساعة ٨. جهّز التأكيد.','أراجع وقت الحجز وسعة الطاولات.','موظف الحجوزات','يجهّز رسالة للضيف «نؤكد حجزكم لستة أشخاص الساعة ٨ مساءً؟»','إرسال طلب تأكيد الحجز للضيف'],
 ['Restaurant','Prepare a confirmation for six guests at 8 pm.','I check the booking time and table capacity.','Booking assistant','Prepares the reservation details.','Ask the guest to confirm the booking']]
];

export function ActivityDemo({en=false, compact=false}){
 const [index,pick]=useState(0);
 const [decision,choose]=useState('');
 const language=en?2:1;
 const [,request,plan,role,task,action]=examples[index][language];
 const path=en?'/en':'';
 const steps=[
  [UserRound,en?'You':'صاحب النشاط',request],
  [Sparkles,en?'Weyaak, your business advisor':'وياك، مستشار أعمالك',plan],
  [BriefcaseBusiness,role,task],
  [ShieldCheck,en?'Your approval':'بموافقتك',action]
 ];
 return <section id="activity" className={css.demo} dir={en?'ltr':'rtl'} aria-labelledby="activity-heading">
  <div className={css.lead}>
   <span className={css.kicker}>{en?'Interactive example':'مثال تفاعلي'}</span>
   <h2 id="activity-heading">{en?'How does Weyaak manage your digital team?':'كيف يدير وياك فريقك الرقمي؟'}</h2>
   <p>{en?'Activate Weyaak first, then choose your digital employees. Try a task and see what needs your approval.':'أول خطوة تفعّل وياك، وبعدها تختار موظفينك الرقميين. جرّب مثال من نشاطك وشوف إيش يجهّز الموظف وإيش يحتاج موافقتك.'}</p>
   <div className={css.options} role="group" aria-label={en?'Business type':'نوع النشاط'}>
    {examples.map(([Icon,ar,eng],i)=><button key={ar[0]} type="button" aria-pressed={index===i} onClick={()=>{pick(i);choose('')}}><Icon aria-hidden="true" size={19}/>{(en?eng:ar)[0]}</button>)}
   </div>
   {compact&&<Link className={css.primary} href={path+'/weyaak-ai'}>{en?'Explore the team and plans':'استكشف الفريق والباقات'}</Link>}
  </div>
  <div aria-live="polite" className={css.flow}>
   {steps.map(([Icon,title,detail],i)=><div key={i}>
     {i>0&&<ArrowDown className={css.arrow} aria-hidden="true" size={18}/>}
     <div className={css.step} data-active={i===1}>{i===1?<img src="/images/weyaak-home.jpg" alt="" width="34" height="34" style={{width:34,height:34,objectFit:'contain',borderRadius:8,flexShrink:0}}/>:<Icon size={23} aria-hidden="true"/>}<div><strong>{title}</strong><span>{detail}</span></div></div>
   </div>)}
   {<><div className={css.options}>
    <button type="button" aria-pressed={decision==='ok'} onClick={()=>choose('ok')}><Check size={18}/>{en?'Simulate approval':'جرّب الموافقة'}</button>
    <button type="button" aria-pressed={decision==='edit'} onClick={()=>choose('edit')}>{en?'Return for edits':'طلب تعديل'}</button>
   </div><small>{decision==='ok'?(en?'Approved in this demo only. Nothing was sent.':'تمت الموافقة في المثال فقط. لم تُرسل أي رسالة.'):decision==='edit'?(en?'The draft goes back to the employee for review.':'ترجع المسودة للموظف للتعديل قبل عرضها عليك مجددًا.'):(en?'Demo only. No external action.':'تجربة توضيحية بلا إرسال أو تنفيذ فعلي.')}</small></>}
  </div>
 </section>
}

export function estimate(base,yearly,count,annualStaff){
 const plan=Math.round(Number(base.replaceAll(',',''))*100);
 const staff=count*(annualStaff?40000:5000);
 const month=(yearly?0:plan)+(annualStaff?0:staff);
 const year=(yearly?plan:0)+(annualStaff?staff:0);
 return [month,year,month*12+year].map(n=>n/100);
}

function Calculator({en,path}){
 const plans=publicPlans(en).slice(1);
 const [index,select]=useState(0), [yearly,setYear]=useState(false),[count,setCount]=useState(0),[annualStaff,setStaff]=useState(false);
 const plan=plans[index];
 const [monthly,annual,total]=estimate(yearly?plan.annual:plan.monthly,yearly,count,annualStaff);
 const amount=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})+(en?' AED':' درهم');
 const cycle=(annual,change,label,staff=false)=><div role="group" aria-label={label} className={css.options}>{[false,true].map(flag=><button key={String(flag)} type="button" aria-pressed={annual===flag} disabled={flag&&!staff&&!plan.annual} onClick={()=>change(flag)}>{flag?(en?'Annual':'سنوي'):(en?'Monthly':'شهري')}{staff?' · '+amount(flag?400:50):''}</button>)}</div>;
 return <section id="plans" className={css.block}>
  <h2>{en?'Estimate your team cost':'احسب تكلفة فريقك'}</h2>
  <div className={css.grid}>{plans.map((p,i)=><button key={p.code} type="button" aria-pressed={index===i} onClick={()=>{select(i);if(!p.annual)setYear(false)}}><strong>{p.name}</strong><span>{p.label}</span></button>)}</div>
  <div className={css.calc}><div><strong>{en?'Subscription cycle':'دورة دفع الباقة'}</strong>
  {cycle(yearly,setYear,en?'Subscription cycle':'دورة الباقة')}
  <strong>{en?'Additional employees beyond your plan':'موظفون إضافيون فوق باقتك'}</strong>
  <div className={css.options} dir="ltr">
   <button type="button" disabled={!count} aria-label={en?'Remove one':'إنقاص موظف'} onClick={()=>setCount(n=>Math.max(0,n-1))}><Minus size={18}/></button><b>{count}</b>
   <button type="button" aria-label={en?'Add one':'إضافة موظف'} onClick={()=>setCount(n=>n+1)}><Plus size={18}/></button>
  </div>
  {cycle(annualStaff,setStaff,en?'Each extra employee':'دورة كل موظف إضافي',true)}</div>
  <div className={css.bill} aria-live="polite"><strong>{plan.name}</strong>
  <p>{en?'Monthly charges':'دفعات شهرية'} · {amount(monthly)}</p><p>{en?'Annual charges':'دفعات سنوية'} · {amount(annual)}</p>
  <span>{en?'Estimated cost for 12 months':'التكلفة التقديرية لـ12 شهرًا'}</span><h3>{amount(total)}</h3>
  <small>{en?'Estimate only. Support confirms terms and eligibility before activation.':'تقدير مبدئي. تؤكد خدمة العملاء السعر والاستحقاقات قبل التفعيل.'}</small>
  <Link className={css.primary} href={{pathname:path+'/contact',query:{plan:plan.code,cycle:yearly?'year':'month',extra:count,staff:annualStaff?'year':'month'}}}>{en?'Request activation':'اطلب التفعيل'}</Link>
  </div></div><Link href={path+'/pricing'}>{en?'Compare all plans':'قارن كل الباقات'}</Link>
 </section>
}

export default function WeyaakGuide({en=false}){
 const path=en?'/en':'';
 const text=(ar,eng)=>en?eng:ar;
 const sections=[['how','كيف يعمل','How it works'],['activity','حسب نشاطك','Your business'],['team','الموظفون الرقميون','Digital team'],['privacy','الخصوصية','Privacy'],['plans','الباقات','Plans'],['faq','أسئلة شائعة','FAQ']];
 const activation=[
 text('فعّل وكيلك الشخصي حسب باقتك.','Activate your agent under an eligible plan.'),
 text('اربط Google Workspace الخاص بالعمل لتفعيل المكتب الشخصي.','Connect your work Google Workspace for your personal office.'),
 text('حدّد الملفات والقنوات والصلاحيات المسموحة.','Choose files, channels and permissions.'),
 text('عيّن الموظفين وحدّد مهامهم وحصصهم.','Assign employees, tasks and limits.')];
 const faq=[
 [text('هل يناسب نشاطي؟','Does it fit my business?'),text('اختر نشاطك في المثال. تبدأ بمهمة واحدة تحتاجها، ثم تضيف تخصصات حسب الإتاحة وباقتك.','Start with one recurring task and add specialties as your plan allows.')],
 [text('لماذا أربط حساب العمل؟','Why connect a work account?'),text('لإدارة البريد والملفات والمواعيد المصرّح بها في مكتب العمل. أبقِ بريدك الشخصي خارج الربط.','For approved work email, files and calendar access. Leave personal email disconnected.')],
 [text('مين يرد على عملائي؟','Who replies to customers?'),text('موظف المبيعات المعيّن على ملف نشاطك يستخدم المعلومات المنشورة. خدمة العملاء تؤكد إتاحة واتساب وربط رقم النشاط قبل التشغيل.','Your sales employee uses published business information. Support verifies WhatsApp eligibility and connection first.')],
 [text('هل يرسل العرض تلقائيًا؟','Are quotes sent automatically?'),text('يُعرض عليك المستلم ومحتوى الرسالة قبل أي إرسال حساس. يمكنك الموافقة أو طلب تعديل.','Review the recipient and draft before a sensitive action. Approve or ask for changes.')],
 [text('ماذا يحدث عند طلب التفعيل؟','What happens after I request activation?'),text('اختر واتساب من صفحة تواصل معنا لفتح رسالة يمكنك تعديلها. أنت ترسلها، والفريق يراجع الأهلية والسعر. لا يتم خصم أو تشغيل من هذه الصفحة.','Choose WhatsApp on the contact page to open an editable draft. You send it and support checks eligibility and price. No charge or activation occurs here.')]
 ];
 return <main className={css.page} dir={en?'ltr':'rtl'}>
  <header className={css.hero}>
    <span className={css.kicker}>{text('وكيل وياك  ·  من بيت الريف','Weyaak  ·  By Biet Al Reef')}</span>
    <h1>{text('وكيل واحد يدير فريقك الرقمي','One personal agent for your digital team')}</h1>
    <p>{text('أنت تحدّد المطلوب. وياك يوزّع الشغل على الموظف المناسب ويرجع لك للموافقة قبل أي خطوة حساسة.','You set the task. Weyaak assigns the right employee and brings sensitive decisions back to you.')}</p>
    <a className={css.primary} href="#activity">{text('جرّب مثالًا من نشاطك','Try a business example')}</a>
    <a href="#plans">{text('الباقات وطلب التفعيل','Plans and activation')}</a>
  </header>
  <nav className={css.nav}>{sections.map(([id,ar,eng])=><a key={id} href={'#'+id}>{text(ar,eng)}</a>)}</nav>
  <ActivityDemo en={en}/>
  <section id="how" className={css.block}><h2>{text('الوكيل أولاً، ثم الفريق','Your agent first, then your team')}</h2>
    <ol className={css.steps}>{activation.map((item,i)=><li key={i}><b>0{i+1}</b>{item}</li>)}</ol>
  </section>
  <section id="team" className={css.block}><h2>{text('مين يعمل إيه؟','Who does what?')}</h2>
    <div className={css.grid}>
      <article><strong>{text('وياك · مستشارك الرقمي','Weyaak · Your digital advisor')}</strong><p>{text('يساعد الزائر في اكتشاف الخدمات من المعلومات المنشورة، بلا ذاكرة شخصية أو وصول لمكتبك.','Helps visitors explore public services without personal memory or access to your office.')}</p><Link href={path+'/weyaak'}>{text('افتح وياك العام','Open public Weyaak')}</Link></article>
      <article><strong>{text('مستشارك الشخصي','Your personal advisor')}</strong><p>{text('داخل حسابك المؤهل، ينظّم المهام ويدير الموظفين بذاكرة وصلاحيات تخص نشاطك.','Organises work and manages employees within your eligible account and permissions.')}</p></article>
      <article><strong>{text('الموظف الرقمي','Digital employee')}</strong><p>{text('ينفّذ تخصصًا محددًا بأدوات وحصة وصلاحيات، بلا ذاكرة مستقلة.','Uses assigned tools, permissions and quota for one specialty without independent memory.')}</p></article>
    </div>
    <a href="https://play.google.com/store/apps/details?id=ae.bietalreef.app">{text('حمّل تطبيق بيت الريف على Android','Get Biet Al Reef for Android')}</a>
    <p>{text('نستهدف 50 تخصصًا. أكّد التخصصات المتاحة لباقتك قبل الاشتراك.','Our target is 50 specialties. Confirm availability before subscribing.')}</p>
  </section>
  <section id="privacy" className={css.block}><h2>{text('مين يقدر يشوف بياناتك؟','Who can access your data?')}</h2>
  <p>{text('رقم الهاتف وحده لا يثبت الهوية. موظف ملفك العام يرد من المعلومات المعتمدة للنشر فقط. ملفات العمل الخاصة تتطلب تفويضًا مستقلاً وموافقتك على الإجراءات الحساسة.','A phone number alone does not prove identity. Public sales replies use approved information only. Private files require separate permission and sensitive actions need your approval.')}</p>
  <div id="google-services" className={css.nav}><Link href={path+'/google-workspace-biet-alreef'}>Google Workspace</Link><Link href={path+'/google-cloud-biet-alreef'}>Google Cloud</Link></div></section>
  <Calculator en={en} path={path}/>
  <section id="faq" className={css.block}><h2>{text('أسئلة قبل التفعيل','Before activation')}</h2>
   {faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
   <a className={css.primary} href="#plans">{text('اختر باقتك واطلب التفعيل','Choose a plan and request activation')}</a>
   <Link href={path+'/contact'}>{text('تواصل معنا','Contact us')}</Link>
  </section>
 </main>
}
