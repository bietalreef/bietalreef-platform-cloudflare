// Public AED snapshot reconciled with active subscription_plans and stripe_catalog_items.
// Do not show an annual checkout unless its recurring price is active.
const rates = [
  ['client-free',0,null],
  ['starter-presence',9900,null],
  ['digital-presence',30000,269999],
  ['professional-presence',50000,450000],
];
const money = cents => (cents/100).toLocaleString('en-US',{minimumFractionDigits:cents%100?2:0,maximumFractionDigits:2});
export function publicPlans(en){
  const names=en?['Free','Business','Digital Presence','Professional Presence']:['الخطة المجانية','خطة الأعمال','الحضور الرقمي','الحضور الاحترافي'];
  const features=en?[
    ['Personal profile','Browse available services','No publishing quota'],
    ['In-app business tools','Order and project management','Up to 4 products and 4 services'],
    ['4 offers and 4 documents','App and platform presence subject to approval','Choose digital employees in Weyaak within your plan permissions'],
    ['Up to 10 products and 10 services','Extended publishing and a professional landing page subject to approval','Choose digital employees in Weyaak within your plan permissions']
  ]:[
    ['ملف شخصي داخل التطبيق','تصفّح الخدمات المتاحة','بدون حصة نشر'],
    ['أدوات الأعمال داخل التطبيق','إدارة الطلبات والمشاريع','حتى 4 منتجات و4 خدمات'],
    ['4 عروض و4 مستندات','الظهور في التطبيق والمنصة بعد الاعتماد','مع وياك، اختر الموظفين الرقميين ضمن صلاحيات باقتك'],
    ['حتى 10 منتجات و10 خدمات','نشر موسّع وصفحة هبوط احترافية بعد الاعتماد','مع وياك، اختر الموظفين الرقميين ضمن صلاحيات باقتك']
  ];
  return rates.map(([code,monthly,annual],i)=>{
    const month=money(monthly),year=annual?money(annual):null;
    const save=annual?(en?'Save AED '+money(monthly*12-annual)+' per year':'وفّر '+money(monthly*12-annual)+' درهم سنويًا'):null;
    const note=i===0?(en?'No renewal':'بدون تجديد'):(en?'Monthly only':'اشتراك شهري فقط');
    const label=(en?'AED '+month:month+' درهم')+(monthly?(en?' monthly':' شهريًا'):'')+(year?(en?' • AED '+year+' annually':' • '+year+' درهم سنويًا'):'');
    return {code,name:names[i],badge:(en?['Free','In-app','Digital','Professional']:['مجانية','داخل التطبيق','رقمي','احترافي'])[i],monthly:month,annual:year,save,note:year?null:note,featured:i===3,features:features[i],label};
  });
}
