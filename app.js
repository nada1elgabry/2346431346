/* =================================================================
   ATHEER — Single-file luxury store + full admin CMS
   ================================================================= */
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

/* ---------- icons ---------- */
const I={
bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 7h12l1.2 13H4.8L6 7z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-7.5-4.7-9.6-9A5.4 5.4 0 0 1 12 6.6 5.4 5.4 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9z"/></svg>',
heartF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-9.6-9A5.4 5.4 0 0 1 12 6.6 5.4 5.4 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9z"/></svg>',
eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.6 7 .8-5.2 4.8L18.3 21 12 17.4 5.7 21l1.5-6.8L2 9.4l7-.8L12 2z"/></svg>',
truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 8h13v9H1zM14 11h4l3 3v3h-7z"/><circle cx="6" cy="19" r="1.8"/><circle cx="17" cy="19" r="1.8"/></svg>',
gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="8" width="18" height="4"/><rect x="5" y="12" width="14" height="9"/><path d="M12 8v13M12 8c-2 0-4.5-.8-4.5-3A2 2 0 0 1 11 4c1 1 1 4 1 4zm0 0c2 0 4.5-.8 4.5-3A2 2 0 0 0 13 4c-1 1-1 4-1 4z"/></svg>',
shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2 4 5.5v5.7c0 5 3.4 8.6 8 10.3 4.6-1.7 8-5.3 8-10.3V5.5L12 2z"/><path d="m8.6 12 2.3 2.3 4.5-4.6"/></svg>',
head:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="2.5" y="13" width="4" height="6" rx="2"/><rect x="17.5" y="13" width="4" height="6" rx="2"/><path d="M19 19a4 4 0 0 1-4 3h-2"/></svg>',
cash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M5.5 9.5h.01M18.5 14.5h.01"/></svg>',
gem:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20M9.5 3 8 9l4 12M14.5 3 16 9l-4 12"/></svg>',
box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 8 12 3 3 8v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
ring:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="14" r="7"/><path d="m9 4 3 3 3-3-1.5-2h-3L9 4z"/></svg>',
check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m4.5 12.5 5 5 10-11"/></svg>',
chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 9 6 6 6-6"/></svg>',
arR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m9 6 6 6-6 6"/></svg>',
arL:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m15 6-6 6 6 6"/></svg>',
plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 10v7M14 10v7"/></svg>',
up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 16V4m0 0-4 4m4-4 4 4"/><path d="M4 20h16"/></svg>',
phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.7 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4s.8 1.9.8 2c.1.1.1.3 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.4z"/></svg>',
ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/></svg>',
fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4.5h-3c-2.5 0-4 1.7-4 4V11H7v3.5h3V22h3.5v-7.5h3l.5-3.5h-3.5V8.7c0-.5.2-.7.5-.7z"/></svg>',
tk:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.7 2h-3v13.4a2.9 2.9 0 1 1-2.4-2.8V9.5a6 6 0 1 0 5.4 6V8.6a7.6 7.6 0 0 0 4.3 1.3v-3a4.6 4.6 0 0 1-4.3-4.9z"/></svg>',
x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 6 6 18M6 6l12 12"/></svg>',
share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.3 10.8 7.4-3.6M8.3 13.2l7.4 3.6"/></svg>',
srch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1V10z"/></svg>',
grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20.6 13.4 11 3H4v7l9.6 10.4a2 2 0 0 0 2.9 0l4.1-4.1a2 2 0 0 0 0-2.9z"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/></svg>',
doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
palette:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21a9 9 0 1 1 9-9c0 2.5-2 3-3.5 3H16a2 2 0 0 0-1.5 3.3c.5.6.2 2.7-2.5 2.7z"/><circle cx="7.5" cy="11.5" r="1.1" fill="currentColor"/><circle cx="11" cy="7.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="9" r="1.1" fill="currentColor"/></svg>',
data:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/></svg>',
dash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/></svg>',
img:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m4 19 6-6 4 4 3-3 3 3"/></svg>',
scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v18M5 7l7-4 7 4"/><path d="M3 13a4 4 0 0 0 8 0L7 6l-4 7zM13 13a4 4 0 0 0 8 0l-4-7-4 7z"/></svg>',
sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
};
const star=(r,cnt)=>{let h='<span class="stars">';for(let i=1;i<=5;i++)h+='<span class="'+(i<=Math.round(r)?'':'off')+'">'+I.star+'</span>';if(cnt!=null)h+='<em>('+cnt+')</em>';return h+'</span>'};

/* ---------- storage (localStorage + in-memory fallback) ---------- */
const MEM={};
const store={
 get(k,d){try{const v=localStorage.getItem(k);return v!=null?JSON.parse(v):(k in MEM?MEM[k]:d)}catch(e){return k in MEM?MEM[k]:d}},
 set(k,v){MEM[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){if(!store._w){store._w=1;toast('مساحة التخزين اقتربت من الامتلاء — صدّري نسخة احتياطية من لوحة التحكم','warn')}}},
 del(k){delete MEM[k];try{localStorage.removeItem(k)}catch(e){}}
};
const img=s=>!s?'':(s[0]==='@'?(IMGS[s.slice(1)]||''):s);
const uid=p=>(p||'id')+'_'+Math.random().toString(36).slice(2,8);
const tokf=t=>esc(t||'').replace(/\{free\}/g,fmt(DB.settings.freeOver)+' '+esc(DB.settings.currency)).replace(/\{fast\}/g,fmt(DB.settings.shipFast)+' '+esc(DB.settings.currency)).replace(/\{std\}/g,fmt(DB.settings.shipStd)+' '+esc(DB.settings.currency));
const fmt=n=>(+n||0).toLocaleString('en-US');
const money=n=>'<b>'+fmt(n)+' <i>'+esc(DB.settings.currency)+'</i></b>';
const moneyS=n=>fmt(n)+' '+DB.settings.currency;

/* ---------- default database (seed) ---------- */
function defaultDB(){return {
 v:1,
 settings:{
  nameEn:'ATHEER', nameAr:'أثــيــر', logo:'@logow', currency:'جنيه',
  topbar:'شحن مجاني للطلبات فوق 1999 جنيه | تغليف فاخر لكل قطعة ✦',
  phone:'+20 103 931 6714', whatsapp:'+201039316714', email:'atheer.official.eg@gmail.com', address:'دمياط الجديدة — مصر',
  instagram:'@ATHEER.STORE', facebook:'ATHEER', tiktok:'@atheer',
  footerAbout:'مجوهرات فاخرة بتصاميم خالدة وجودة استثنائية… بسعر غير متوقع.',
  shipStd:45, shipFast:70, freeOver:1999, vatNote:'شامل ضريبة القيمة المضافة',
  coupons:[{code:'ATHEER10',pct:10},{code:'WELCOME15',pct:15}],
  pays:['فيزا','ماستركارد','ميزة','فوري','انستاباي','فودافون كاش'],
  showAdminBtn:true,
  theme:{gold:'#B08D57',gold2:'#C9A470',bg:'#FAF6EF',ink:'#3A2E22',dark:'#2B2118'}
 },
 hero:{title:'تفاصيل تصنع الأثر', sub:'مجوهرات فاخرة… بسعر غير متوقع', btn1:'تسوقي الآن', btn2:'اكتشفي المجموعات', img:'@hero', overlay:62},
 sections:{features:true,collections:true,featured:true,banners:true,best:true,newArr:true,about:true,reviews:true,instagram:true,newsletter:true},
 features:[
  {ic:'gift',t:'تغليف فاخر',s:'لكل طلب'},
  {ic:'head',t:'خدمة عملاء 24/7',s:'دعم سريع ومخصص'},
  {ic:'cash',t:'الدفع عند الاستلام',s:'في جميع أنحاء مصر'},
  {ic:'shield',t:'ضمان جودة',s:'على جميع المنتجات'},
  {ic:'truck',t:'شحن مجاني',s:'للطلبات فوق 1999 جنيه'}
 ],
 banners:[
  {img:'@stone',t:'تغليف فاخر',s:'لكل قطعة قيمة',btn:'اكتشفي المزيد',link:'#/about',big:''},
  {img:'@ringhand',t:'على مجموعة مختارة',s:'خصومات حصرية لفترة محدودة',btn:'تسوقي العروض',link:'#/offers',big:'30%'},
  {img:'@sun2',t:'أكملي إطلالتك',s:'بلمسة من أثير',btn:'تسوقي الآن',link:'#/products',big:''}
 ],
 aboutStrip:{t:'أثير… حيث تلتقي الفخامة بالقيمة',s:'نؤمن أن الجمال الحقيقي يكمن في التفاصيل، لذلك نقدم لكِ مجوهرات فاخرة بتصاميم خالدة وجودة استثنائية… بسعر غير متوقع.',btn:'تعرفي على قصة أثير',img:'@stone'},
 stats:[{n:'50,000',x:'+',t:'عميلة سعيدة'},{n:'4.8',x:'+',t:'تقييم العملاء'},{n:'100,000',x:'+',t:'طلب تم تنفيذه'},{n:'3',x:'',t:'دول نخدمها'}],
 reviews:[
  {name:'سارة محمد',city:'القاهرة',r:5,txt:'جودة الخامات فاقت توقعاتي تمامًا، والتغليف تحفة بمعنى الكلمة. حسيت إني بستلم هدية من بوتيك عالمي.'},
  {name:'نورهان أحمد',city:'الإسكندرية',r:5,txt:'خاتم الخطوبة وصل في يومين والمقاس مظبوط بفضل أداة القياس. تجربة راقية من أول الموقع لحد الاستلام.'},
  {name:'مريم عادل',city:'دمياط',r:4,txt:'القلادة أرق من الصور نفسها! خدمة العملاء ردوا عليا في دقايق وساعدوني أختار الهدية المناسبة.'},
  {name:'هبة مصطفى',city:'الجيزة',r:5,txt:'طلبت طقم كامل كهدية لماما، البوكس والكارت والتفاصيل كلها فخامة. أكيد مش آخر مرة أطلب.'}
 ],
 faqs:[
  {q:'كم تستغرق مدة الشحن؟',a:'الشحن السريع من 1-2 يوم عمل داخل المدن الكبرى، والشحن العادي من 3-6 أيام عمل لجميع محافظات مصر.'},
  {q:'هل يمكنني استرجاع أو استبدال المنتج؟',a:'نعم، يمكنك الإرجاع أو الاستبدال مجانًا خلال 14 يومًا من الاستلام بشرط أن تكون القطعة بحالتها الأصلية مع التغليف.'},
  {q:'ما هي طرق الدفع المتاحة؟',a:'نوفر الدفع عند الاستلام، البطاقات البنكية (فيزا/ماستركارد/ميزة)، انستاباي، فودافون كاش، وفوري.'},
  {q:'كيف أعرف مقاس خاتمي؟',a:'من صفحة "اعرفي مقاسك" يمكنك قياس خاتم لديكِ على الشاشة مباشرة خلال أقل من دقيقة، أو استخدام جدول التحويل.'},
  {q:'هل المنتجات مقاومة للماء؟',a:'معظم قطعنا مصنوعة من معادن مطلية بالذهب عيار 18 بطبقة فاخرة مقاومة للماء والتعرق مع الاستخدام اليومي المعتاد.'},
  {q:'هل يشمل الطلب تغليف هدايا؟',a:'نعم، جميع الطلبات تصل داخل بوكس أثير الفاخر مع شريط ذهبي وبطاقة إهداء مجانًا، ويمكن إضافة رسالة شخصية.'}
 ],
 content:{
  heroScroll:'اكتشفي', aboutEyebrow:'من نحن',
  colTitle:'تسوقي من مجموعاتنا', colCard:'تسوقي الآن',
  featTitle:'منتجات مميزة',
  bestTitle:'الأكثر مبيعًا', bestSub:'القطع التي أحبتها عميلاتنا أكثر',
  newTitle:'وصل حديثًا',
  revTitle:'آراء عميلاتنا', revSub:'ثقتكن هي أثمن قطعة نملكها',
  igTitle:'تابعينا على انستجرام',
  nlTitle:'كوني أول من يعرف ✦', nlSub:'اشتركي الآن واحصلي على خصم 10% على طلبك الأول والمنتجات الجديدة قبل الجميع', nlPh:'أدخلي بريدك الإلكتروني', nlBtn:'اشتركي الآن', nlOk:'تم الاشتراك بنجاح — أهلًا بك في عائلة أثير ✦',
  btnAdd:'أضف إلى السلة', btnBuy:'اشتري الآن',
  specTitle:'تفاصيل المنتج',
  accShipT:'الشحن والتوصيل', accShip:'شحن سريع خلال 1-2 يوم عمل داخل المدن الكبرى بقيمة {fast}، وشحن عادي 3-6 أيام عمل. الشحن مجاني للطلبات فوق {free}.',
  accRetT:'الاستبدال والاسترجاع', accRet:'إرجاع أو استبدال مجاني خلال 14 يومًا من الاستلام بشرط الحالة الأصلية للقطعة والتغليف. ضمان ذهبي على جودة الطلاء.',
  relTitle:'قد يعجبك أيضًا', recTitle:'شاهدتيها مؤخرًا', sugTitle:'مقترحات لكِ',
  prodAll:'جميع المنتجات', prodOffers:'العروض الخاصة', prodNew:'وصل حديثًا', prodSub:'قطع مختارة بعناية لتليق بكِ',
  colPageTitle:'مجموعاتنا', colPageSub:'عالم أثير… اختاري بدايتك',
  contactTitle:'تواصلي معنا', contactSub:'فريقنا في خدمتك على مدار الساعة ✦', formTitle:'أرسلي رسالتك', formHint:'سنرد عليك خلال ساعات قليلة', formOk:'تم إرسال رسالتك — سنعود إليك قريبًا ✦', mapImg:'',
  faqTitle:'الأسئلة الشائعة', faqSub:'كل ما تحتاجين معرفته عن الشحن والاسترجاع والضمان',
  trackTitle:'تتبعي طلبك', trackSub:'نهتم أن تصل مجوهراتك إليك بأمان وفي الوقت المحدد', trackPh:'أدخلي رقم الطلب — مثال: AT-2026-1234',
  sizeTitle:'اعرفي مقاس خاتمك في أقل من دقيقة', sizeSub:'لا تحتاجين لأي أدوات — فقط خاتم يناسب إصبعك وهذه الشاشة ✦', convTitle:'جدول تحويل المقاسات', tipsTitle:'نصائح لقياس دقيق',
  wishTitle:'قائمة المفضلة', cartTitle:'سلة التسوق', cartSub:'منتجاتك المختارة',
  navHome:'الرئيسية', navCols:'المجموعات', navOffers:'العروض', navSize:'اعرفي مقاسك', navAbout:'عن أثير', navContact:'تواصلي معنا',
  cartEmptyT:'سلتك فارغة', cartEmptyS:'لم تضيفي أي قطع بعد — رحلة التألق تبدأ من هنا', cartEmptyBtn:'تسوقي الآن'
 },
 perks:[{ic:'gift',t:'تغليف فاخر',s:'جاهز للإهداء'},{ic:'truck',t:'شحن مجاني',s:'فوق {free}'},{ic:'shield',t:'استبدال سهل',s:'خلال 14 يوم'}],
 insta:['@sunface','@ringhand','@belly','@hoops','@anklet','@sunclose'],
 sizeTips:[
  {ic:'sun',b:'قيسي في نهاية اليوم',t:'الأصابع تكون في حجمها الطبيعي مساءً.'},
  {ic:'shield',b:'تجنبي القياس والبرد',t:'برودة اليد تجعل الإصبع أنحف من حجمه المعتاد.'},
  {ic:'ring',b:'استخدمي خاتمًا مريحًا',t:'يدخل بسهولة ولا يسقط عند هز اليد.'},
  {ic:'doc',b:'بديل الخيط',t:'لفي خيطًا حول الإصبع وقيسي طوله بالمسطرة (المحيط بالمم) وقارنيه بالجدول.'}
 ],
 footer:{cols:[
  {t:'تسوقـي',links:[{t:'جميع المنتجات',u:'#/products'},{t:'الخواتم',u:'#/products?cat=c_rings'},{t:'الأقراط',u:'#/products?cat=c_earr'},{t:'القلادات',u:'#/products?cat=c_neck'},{t:'الأساور',u:'#/products?cat=c_brac'},{t:'العروض الخاصة',u:'#/offers'}]},
  {t:'معلومات',links:[{t:'عن أثير',u:'#/about'},{t:'الشروط والأحكام',u:'#/page/pg_terms'},{t:'سياسة الخصوصية',u:'#/page/pg_privacy'},{t:'الشحن والتوصيل',u:'#/page/pg_ship'},{t:'تواصلي معنا',u:'#/contact'}]},
  {t:'خدمة العملاء',links:[{t:'تتبع الطلب',u:'#/track'},{t:'سياسة الاسترجاع',u:'#/page/pg_return'},{t:'الأسئلة الشائعة',u:'#/faq'},{t:'دليل المقاسات',u:'#/size'},{t:'طرق الدفع الآمنة',u:'#/page/pg_pay'}]}
 ],payTitle:'طرق الدفع الآمنة',rights:'جميع الحقوق محفوظة'},
 pages:[
  {id:'pg_terms',title:'الشروط والأحكام',body:'مرحبًا بك في أثير. باستخدامك لهذا الموقع فإنك توافقين على الشروط التالية:\n\n1. جميع الأسعار معروضة بالجنيه المصري وشاملة ضريبة القيمة المضافة.\n\n2. الصور المعروضة للمنتجات حقيقية، وقد يختلف اللون اختلافًا طفيفًا حسب إضاءة الشاشة.\n\n3. يتم تأكيد الطلب عبر مكالمة هاتفية أو رسالة واتساب قبل الشحن.\n\n4. تحتفظ أثير بحق تعديل الأسعار والعروض في أي وقت دون إشعار مسبق، مع احترام الطلبات المؤكدة بالسعر وقت الطلب.\n\n5. أي نزاع يخضع للقوانين المعمول بها في جمهورية مصر العربية.'},
  {id:'pg_privacy',title:'سياسة الخصوصية',body:'خصوصيتك أمانة لدينا، ونلتزم بحمايتها:\n\n• نجمع فقط البيانات اللازمة لإتمام طلبك: الاسم، رقم الهاتف، والعنوان.\n\n• لا نشارك بياناتك مع أي طرف ثالث باستثناء شركة الشحن لتوصيل طلبك.\n\n• بيانات الدفع بالبطاقات تتم معالجتها عبر بوابات دفع آمنة ومشفرة ولا يتم تخزينها لدينا.\n\n• يمكنك طلب حذف بياناتك في أي وقت عبر التواصل معنا على الواتساب أو البريد الإلكتروني.'},
  {id:'pg_ship',title:'الشحن والتوصيل',body:'نوصل إلى جميع محافظات مصر:\n\n• الشحن السريع: 1-2 يوم عمل داخل القاهرة والإسكندرية والمدن الكبرى.\n\n• الشحن العادي: 3-6 أيام عمل لباقي المحافظات.\n\n• شحن مجاني تمامًا للطلبات فوق 1999 جنيه.\n\n• يصل طلبك داخل بوكس أثير الفاخر مع تغليف آمن يحمي القطعة.\n\n• ستصلك رسالة برقم التتبع فور خروج الطلب، ويمكنك متابعته من صفحة "تتبعي طلبك".'},
  {id:'pg_return',title:'سياسة الاسترجاع والاستبدال',body:'رضاؤك يهمنا — لذلك نوفر سياسة مرنة:\n\n• يمكنك الإرجاع أو الاستبدال مجانًا خلال 14 يومًا من الاستلام.\n\n• يُشترط أن تكون القطعة بحالتها الأصلية مع البوكس والتغليف الكامل.\n\n• في حال وجود عيب مصنعي، نتحمل كامل تكلفة الشحن ذهابًا وإيابًا.\n\n• يتم رد المبلغ بنفس وسيلة الدفع خلال 3-7 أيام عمل من استلام القطعة المرتجعة.\n\nللبدء في طلب إرجاع، تواصلي معنا عبر الواتساب مع رقم طلبك.'},
  {id:'pg_pay',title:'طرق الدفع الآمنة',body:'نوفر لك كل وسائل الدفع المريحة والآمنة:\n\n• الدفع عند الاستلام: ادفعي كاش لمندوب الشحن عند وصول طلبك.\n\n• البطاقات البنكية: فيزا، ماستركارد، وميزة — عبر بوابة دفع مشفرة بمعيار 256-bit SSL.\n\n• انستاباي InstaPay: تحويل فوري وآمن.\n\n• المحافظ الإلكترونية: فودافون كاش وغيرها.\n\nجميع المعاملات مشفرة بالكامل ولا نقوم بتخزين بيانات بطاقتك نهائيًا.'}
 ],
 custom:[],
 order:['hero','features','collections','featured','banners','best','newArr','about','reviews','instagram','newsletter'],
 offersPage:{title:'عروض أثير', hi:'الذهبية', sub:'خصومات تصل إلى 30% على مجموعة مختارة — لفترة محدودة', empty:'لا توجد عروض حالية', cd:true},
 aboutPage:{
  order:['strip','vals','craft','vision','stats'], off:{},
  img:'@logo', eyebrow:'من نحن', t:'أثير… حيث تلتقي الفخامة بالقيمة',
  p:'أثير ليست مجرد مجوهرات، بل هي قصة تهدف إلى تقديم الجمال الحقيقي لكل امرأة، بجودة استثنائية وسعر غير متوقع. نؤمن أن الفخامة لا يجب أن تأتي بثمن باهظ، لذلك نحرص على تقديم تصاميم راقية تناسب ذوقك وتدوم معك للأبد.',
  btn:'تسوقي مجموعتنا', valsTitle:'قيمنا',
  vals:[
   {ic:'gift',t:'تجربة استثنائية',s:'من لحظة اختيارك حتى وصول طلبك، نحرص على أن تكون تجربتك مميزة.'},
   {ic:'heart',t:'أسعار عادلة',s:'الفخامة متاحة للجميع، لذلك نقدم لكِ أجمل التصاميم بأفضل الأسعار.'},
   {ic:'star',t:'تصميم فريد',s:'كل قطعة من أثير مصممة بعناية لتعكس جمالك وتفردك.'},
   {ic:'gem',t:'جودة تدوم',s:'نختار أجود الخامات لنصنع مجوهرات تدوم معك في كل لحظة.'}
  ],
  craftEyebrow:'صناعتنا', craftT:'حرفية في كل تفصيلة',
  craftP:'في أثير، نهتم بأدق التفاصيل لنصنع مجوهرات تعكس شغفنا بالحرفية والجمال. كل قطعة تمر بمراحل تصنيع دقيقة على يد أمهر الحرفيين، لنضمن لكِ منتجًا استثنائيًا يليق بك.',
  craftLink:'تعرفي على المزيد عن حرفيتنا ←', craftImg:'@ringhand',
  visionEyebrow:'رؤيتنا', visionT:'لتمكين جمالكِ بثقة',
  visionP:'نطمح لأن نكون العلامة الرائدة في عالم المجوهرات الفاخرة ذات القيمة العالية، وأن نكون جزءًا من لحظاتك الخاصة التي تخلدها إلى الأبد.',
  visionLink:'اقرئي قصتنا كاملة ←', visionImg:'@tennis'
 },
 cats:[
  {id:'c_rings',name:'الخواتم',img:'@stone',show:true},
  {id:'c_earr',name:'الأقراط',img:'@hoops',show:true},
  {id:'c_neck',name:'القلادات',img:'@sunclose',show:true},
  {id:'c_brac',name:'الأساور',img:'@tennis',show:true},
  {id:'c_gift',name:'الهدايا',img:'@anklet',show:true},
  {id:'c_classic',name:'مجموعة أثير الكلاسيكية',img:'@sunface',show:true}
 ],
 products:[
  {id:'p1',name:'خاتم انسيابي ذهبي',price:999,old:1499,cats:['c_rings','c_classic'],badge:'جديد',img:'@ringhand',hover:'@stone',gallery:['@ringhand','@stone'],sizes:['16','17','18','19'],colors:['ذهبي'],material:'ذهب عيار 18 مطلي',weight:'2.3 جرام',water:true,origin:'مصر',stock:14,rating:4.8,rev:126,flags:{featured:true,best:true,newArr:false,offer:true},active:true,
   desc:'تصميم انسيابي يعكس الأناقة الخالدة؛ مصنوع من الذهب عيار 18 مطلي بطبقة فاخرة تدوم طويلًا.'},
  {id:'p2',name:'قلادة شمس أثير',price:1299,old:0,cats:['c_neck','c_classic'],badge:'',img:'@sunclose',hover:'@sunface',gallery:['@sunclose','@sunface','@sun2'],sizes:['45 سم','50 سم'],colors:['ذهبي'],material:'ذهب عيار 18 مطلي',weight:'3.1 جرام',water:true,origin:'مصر',stock:9,rating:4.9,rev:98,flags:{featured:true,best:false,newArr:true,offer:false},active:true,
   desc:'قلادة الشمس الأيقونية بحجر عسلي يلتقط الضوء في كل حركة — قطعة تُضيء أي إطلالة.'},
  {id:'p3',name:'أقراط أثير الملكية',price:1199,old:1599,cats:['c_earr'],badge:'الأكثر مبيعًا',img:'@filigree',hover:'',gallery:['@filigree'],sizes:[],colors:['ذهبي'],material:'ذهب عيار 18 مطلي',weight:'4.2 جرام',water:true,origin:'مصر',stock:7,rating:4.9,rev:154,flags:{featured:true,best:true,newArr:false,offer:true},active:true,
   desc:'نقوش فيليجري مستوحاة من الحِرفة العربية الأصيلة؛ أقراط متدلية تمنحك حضورًا ملكيًا.'},
  {id:'p4',name:'عقد التنس المزدوج',price:1499,old:0,cats:['c_neck'],badge:'حصري',img:'@tennis',hover:'',gallery:['@tennis'],sizes:['40 سم','45 سم'],colors:['ذهبي','فضي'],material:'ذهب عيار 18 مطلي + زركون',weight:'5.4 جرام',water:true,origin:'مصر',stock:5,rating:4.7,rev:64,flags:{featured:true,best:false,newArr:false,offer:false},active:true,
   desc:'طبقتان متناغمتان: سلسلة ذهبية ناعمة وصف من أحجار الزركون البراقة — فخامة مضاعفة بقطعة واحدة.'},
  {id:'p5',name:'سلسال خصر جوهرة',price:899,old:1199,cats:['c_brac','c_classic'],badge:'',img:'@belly',hover:'',gallery:['@belly'],sizes:['S','M','L'],colors:['ذهبي'],material:'ذهب عيار 18 مطلي + زركون',weight:'6.0 جرام',water:true,origin:'مصر',stock:11,rating:4.6,rev:41,flags:{featured:false,best:false,newArr:true,offer:true},active:true,
   desc:'سلسال خصر مزدوج بلمسة جريئة وأنثوية، مثالي لإطلالات الصيف والمناسبات الخاصة.'},
  {id:'p6',name:'أقراط الحلقات الثلاثية',price:749,old:0,cats:['c_earr'],badge:'جديد',img:'@hoops',hover:'',gallery:['@hoops'],sizes:[],colors:['ذهبي'],material:'ذهب عيار 18 مطلي + زركون',weight:'1.8 جرام',water:true,origin:'مصر',stock:20,rating:4.8,rev:87,flags:{featured:false,best:false,newArr:true,offer:false},active:true,
   desc:'ثلاث حلقات متدرجة بلمعة ناعمة وأحجار دقيقة — التفاصيل الصغيرة التي تصنع فرقًا كبيرًا.'},
  {id:'p7',name:'أقراط اللؤلؤ المتدلية',price:1099,old:0,cats:['c_earr','c_gift'],badge:'',img:'@pearl',hover:'',gallery:['@pearl'],sizes:[],colors:['ذهبي/لؤلؤي'],material:'ذهب عيار 18 مطلي + لؤلؤ صناعي فاخر',weight:'3.6 جرام',water:false,origin:'مصر',stock:8,rating:4.9,rev:112,flags:{featured:true,best:true,newArr:false,offer:false},active:true,
   desc:'لؤلؤ باروكي بإطار ذهبي منحوت يدويًا؛ قطعة كلاسيكية بروح عصرية تليق بأهم مناسباتك.'},
  {id:'p8',name:'خلخال زهور النيل',price:649,old:849,cats:['c_brac','c_gift'],badge:'',img:'@anklet',hover:'',gallery:['@anklet'],sizes:['22 سم','24 سم'],colors:['ذهبي'],material:'ذهب عيار 18 مطلي',weight:'2.7 جرام',water:true,origin:'مصر',stock:3,rating:4.7,rev:38,flags:{featured:false,best:false,newArr:true,offer:true},active:true,
   desc:'خلخال مزدوج بزهور دقيقة وأحجار لامعة — لمسة رقيقة تكتمل بها أنوثتك.'},
  {id:'p9',name:'خاتم التاج الذهبي',price:1099,old:0,cats:['c_rings'],badge:'',img:'@stone',hover:'@ringhand',gallery:['@stone','@ringhand'],sizes:['16','17','18','19','20'],colors:['ذهبي'],material:'ذهب عيار 18 مطلي',weight:'2.9 جرام',water:true,origin:'مصر',stock:12,rating:4.8,rev:73,flags:{featured:false,best:true,newArr:false,offer:false},active:true,
   desc:'تصميم متشابك مستوحى من التيجان الملكية؛ خاتم يفرض حضوره بهدوء وثقة.'},
  {id:'p10',name:'قلادة الشمس الصغيرة',price:999,old:1299,cats:['c_neck','c_gift'],badge:'',img:'@sun2',hover:'@sunface',gallery:['@sun2','@sunface'],sizes:['42 سم'],colors:['ذهبي'],material:'ذهب عيار 18 مطلي',weight:'2.4 جرام',water:true,origin:'مصر',stock:16,rating:4.6,rev:52,flags:{featured:false,best:false,newArr:true,offer:true},active:true,
   desc:'نسخة يومية أصغر من قلادتنا الأيقونية — إشراقة ذهبية تصاحبك في كل التفاصيل.'}
 ],
 offerEnd:new Date(Date.now()+3*864e5).toISOString()
};}

/* ---------- DB load/save ---------- */
let DB;
function loadDB(){
 const d=defaultDB(), s=store.get('atheer_db',null);
 if(!s){DB=d;return}
 DB=Object.assign({},d,s);
 DB.settings=Object.assign({},d.settings,s.settings||{});
 DB.settings.theme=Object.assign({},d.settings.theme,(s.settings||{}).theme||{});
 DB.sections=Object.assign({},d.sections,s.sections||{});
 DB.hero=Object.assign({},d.hero,s.hero||{});
 DB.aboutStrip=Object.assign({},d.aboutStrip,s.aboutStrip||{});
 DB.content=Object.assign({},d.content,s.content||{});
 DB.footer=Object.assign({},d.footer,s.footer||{});
 if(!DB.order||!DB.order.length)DB.order=d.order;
 d.order.forEach(k=>{if(!DB.order.includes(k))DB.order.push(k)});
 DB.custom=DB.custom||[];
 DB.order=DB.order.filter(k=>!k.startsWith('c_x')||DB.custom.some(c=>c.id===k));
 DB.offersPage=Object.assign({},d.offersPage,s.offersPage||{});
 DB.aboutPage=Object.assign({},d.aboutPage,s.aboutPage||{});
 if(!DB.aboutPage.order||!DB.aboutPage.order.length)DB.aboutPage.order=d.aboutPage.order.slice();
 d.aboutPage.order.forEach(k=>{if(!DB.aboutPage.order.includes(k))DB.aboutPage.order.push(k)});
 DB.aboutPage.off=DB.aboutPage.off||{};
}
const saveDB=()=>store.set('atheer_db',DB);
const P=id=>DB.products.find(p=>p.id===id);
const C=id=>DB.cats.find(c=>c.id===id);
const catName=id=>(C(id)||{}).name||'';

/* ---------- cart / wishlist / orders state ---------- */
let cart=store.get('atheer_cart',[]);      // {pid,size,qty,wrap}
let wish=store.get('atheer_wish',[]);
let orders=store.get('atheer_orders',[]);
let mySize=store.get('atheer_size','');
let recent=store.get('atheer_recent',[]);
let recentQ=store.get('atheer_recentq',[]);
const saveCart=()=>{store.set('atheer_cart',cart);UI.badges();UI.renderDrawer()};
const saveWish=()=>{store.set('atheer_wish',wish);UI.badges()};
const cartCount=()=>cart.reduce((a,c)=>a+c.qty,0);
const cartSub=()=>cart.reduce((a,c)=>{const p=P(c.pid);return a+(p?p.price*c.qty:0)},0);

function addToCart(pid,size,qty){
 const p=P(pid); if(!p) return;
 if(p.sizes.length&&!size){toast('اختاري المقاس أولًا','warn');return false}
 const ex=cart.find(c=>c.pid===pid&&c.size===size);
 ex?ex.qty+=qty||1:cart.push({pid,size:size||'',qty:qty||1,wrap:true});
 saveCart(); toast('تمت إضافة "'+p.name+'" إلى السلة'); UI.drawer(true); return true;
}
function toggleWish(pid){
 const i=wish.indexOf(pid);
 i>-1?(wish.splice(i,1),toast('تمت الإزالة من المفضلة')):(wish.push(pid),toast('تمت الإضافة إلى المفضلة ♥'));
 saveWish(); render();
}

/* ---------- toast / UI helpers ---------- */
function toast(msg,type){
 const t=document.createElement('div');t.className='toast '+(type||'');
 t.innerHTML=(type==='err'?I.x:type==='warn'?I.gift:I.check)+'<span>'+esc(msg)+'</span>';
 $('#toasts').appendChild(t);
 setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),400)},2600);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('.btn,.pact .add');if(!b)return;
 const r=document.createElement('span');r.className='ripple';
 const rc=b.getBoundingClientRect(),s=Math.max(rc.width,rc.height);
 r.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-rc.left-s/2)+'px;top:'+(e.clientY-rc.top-s/2)+'px';
 b.appendChild(r);setTimeout(()=>r.remove(),650);
});

const UI={
 badges(){$('#cartBd').textContent=cartCount();$('#wishBd').textContent=wish.length;},
 drawer(open){$('#cartDrawer').classList.toggle('show',open);$('#ovl').classList.toggle('show',open);document.body.classList.toggle('lock',open);if(open)UI.renderDrawer()},
 mobNav(open){$('#mobNav').classList.toggle('show',open);$('#ovl').classList.toggle('show',open);document.body.classList.toggle('lock',open)},
 search(open){$('#searchOv').classList.toggle('show',open);document.body.classList.toggle('lock',open);if(open){$('#sInput').value='';UI.liveSearch('');setTimeout(()=>$('#sInput').focus(),80)}},
 closeAll(){UI.drawer(false);UI.mobNav(false);$('#qvModal').classList.remove('show');$('#ovl').classList.remove('show');document.body.classList.remove('lock')},
 renderDrawer(){
  $('#drCount').textContent='('+cartCount()+')';
  const b=$('#drBody');
  if(!cart.length){b.innerHTML='<div class="empty">'+I.bag+'<b>سلتك فارغة</b><span>أضيفي قطعتك المفضلة وابدئي التألق ✦</span></div>';$('#drFoot').innerHTML='<button class="btn gold full" onclick="UI.drawer(false);go(\'#/products\')">تسوقي الآن</button>';return}
  b.innerHTML=cart.map((c,i)=>{const p=P(c.pid);if(!p)return'';return `
   <div class="dr-item">
     <img src="${img(p.img)}" alt="${esc(p.name)}">
     <div class="di"><b>${esc(p.name)}</b>${c.size?'<span>المقاس: '+esc(c.size)+'</span>':''}
       <div class="qty"><button onclick="qtyD(${i},-1)">−</button><input value="${c.qty}" readonly><button onclick="qtyD(${i},1)">+</button></div>
     </div>
     <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px"><span class="pr">${fmt(p.price*c.qty)} ${esc(DB.settings.currency)}</span>
     <button class="icon-btn" style="width:30px;height:30px" onclick="delCart(${i})">${I.trash}</button></div>
   </div>`}).join('');
  $('#drFoot').innerHTML=`<div class="sumline tot" style="border:none;padding-top:0;margin:0 0 12px"><span>الإجمالي</span><span>${fmt(cartSub())} ${esc(DB.settings.currency)}</span></div>
   <div style="display:flex;gap:10px"><button class="btn ghost" style="flex:1" onclick="UI.drawer(false);go('#/cart')">عرض السلة</button>
   <button class="btn gold" style="flex:1" onclick="UI.drawer(false);go('#/checkout')">إتمام الطلب</button></div>`;
 },
 liveSearch(q){
  q=(q||'').trim();
  const bx=$('#sBody');
  const pops=['خاتم','قلادة شمس','أقراط لؤلؤ','هدية','خلخال'];
  if(!q){
   bx.innerHTML='<div class="s-label">الأكثر بحثًا</div><div style="display:flex;gap:8px;flex-wrap:wrap">'+pops.map(p=>`<span class="chip" onclick="$('#sInput').value='${p}';UI.liveSearch('${p}')">${p}</span>`).join('')+'</div>'
    +(recentQ.length?'<div class="s-label">عمليات بحثك الأخيرة</div><div style="display:flex;gap:8px;flex-wrap:wrap">'+recentQ.map(p=>`<span class="chip" onclick="$('#sInput').value='${esc(p)}';UI.liveSearch('${esc(p)}')">${esc(p)}</span>`).join('')+'</div>':'');
   return;
  }
  const hits=DB.products.filter(p=>p.active&&(p.name+' '+p.desc+' '+p.cats.map(catName).join(' ')).includes(q)).slice(0,8);
  bx.innerHTML='<div class="s-label">'+(hits.length?'نتائج البحث ('+hits.length+')':'لا توجد نتائج مطابقة — جربي كلمة أخرى')+'</div>'
   +'<div class="s-results">'+hits.map(p=>`<div class="s-hit" onclick="UI.pickSearch('${p.id}','${esc(q)}')"><img src="${img(p.img)}"><div><b>${esc(p.name)}</b><span>${fmt(p.price)} ${esc(DB.settings.currency)}</span></div></div>`).join('')+'</div>';
 },
 pickSearch(pid,q){recentQ=[q,...recentQ.filter(x=>x!==q)].slice(0,5);store.set('atheer_recentq',recentQ);UI.search(false);go('#/product/'+pid)},
 reveal(){
  if(!window.IntersectionObserver){$$('.rv:not(.in)').forEach(el=>el.classList.add('in'))}
  else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  $$('.rv:not(.in)').forEach(el=>io.observe(el));}
  $$('.ph img:not(.ld)').forEach(im=>{const done=()=>{im.classList.add('ld');im.closest('.ph').classList.add('ld')};im.complete?done():im.addEventListener('load',done)});
 }
};
function qtyD(i,d){cart[i].qty=Math.max(1,cart[i].qty+d);saveCart();if(location.hash.startsWith('#/cart'))render()}
function delCart(i){cart.splice(i,1);saveCart();toast('تم حذف القطعة من السلة');if(location.hash.startsWith('#/cart')||location.hash.startsWith('#/checkout'))render()}

/* ---------- header / footer / theme ---------- */
function applyTheme(){
 const t=DB.settings.theme,r=document.documentElement.style;
 r.setProperty('--gold',t.gold);r.setProperty('--gold2',t.gold2);r.setProperty('--bg',t.bg);r.setProperty('--ink',t.ink);r.setProperty('--dark',t.dark);
 r.setProperty('--goldGlow',t.gold+'59');
 const _ab=$('#adminBtn');if(_ab)_ab.style.display=DB.settings.showAdminBtn?'flex':'none';
}
function renderChrome(){
 $('#topbar').innerHTML=esc(DB.settings.topbar).replace(/\|/g,'<b> | </b>');
 $('#logoBox').innerHTML=DB.settings.logo
  ?`<img src="${img(DB.settings.logo)}" alt="${esc(DB.settings.nameEn)}">`
  :`<span class="en">${esc(DB.settings.nameEn).split('').join('')}<i>✦</i></span><span class="ar">${esc(DB.settings.nameAr)}</span>`;
 const links=[[DB.content.navHome,'#/home'],[DB.content.navCols,'#/collections'],...DB.cats.filter(c=>c.show).slice(0,5).map(c=>[c.name,'#/products?cat='+c.id]),[DB.content.navOffers,'#/offers'],[DB.content.navSize,'#/size'],[DB.content.navAbout,'#/about'],[DB.content.navContact,'#/contact']];
 const h=hash();
 $('#mainnav').innerHTML=links.map(l=>`<a href="${l[1]}" class="${h.split('?')[0]===l[1].split('?')[0]&&(!l[1].includes('cat=')||h.includes(l[1].split('?')[1]))?'act':''}">${esc(l[0])}</a>`).join('');
 $('#mobNavLinks').innerHTML=links.map(l=>`<a href="${l[1]}" onclick="UI.mobNav(false)">${esc(l[0])}</a>`).join('');
 $('#waFab').href='https://wa.me/'+DB.settings.whatsapp.replace(/\D/g,'');
 const s=DB.settings;
 $('#siteFooter').innerHTML=`<div class="container">
  <div class="ft-main">
   <div class="ft-brand rv">
    <div class="flogo">${s.logo?`<img src="${img(s.logo)}" style="height:64px;border-radius:10px">`:`<span class="en" style="font-family:var(--fd);font-size:24px;letter-spacing:.35em">${esc(s.nameEn)}</span><div style="color:var(--gold);font-size:11px;letter-spacing:.9em;margin-top:2px">${esc(s.nameAr)}</div>`}</div>
    <p>${esc(s.footerAbout)}</p>
    <div class="socials">
      <a href="https://wa.me/${s.whatsapp.replace(/\D/g,'')}" target="_blank" aria-label="واتساب">${I.wa}</a>
      <a href="#" aria-label="انستجرام">${I.ig}</a><a href="#" aria-label="تيك توك">${I.tk}</a><a href="#" aria-label="فيسبوك">${I.fb}</a>
    </div>
   </div>
   ${DB.footer.cols.map((col,ci)=>`<div class="ft-col rv d${ci+1}"><h4>${esc(col.t)}</h4>${col.links.map(l=>`<a href="${esc(l.u)}">${esc(l.t)}</a>`).join('')}
    ${ci===DB.footer.cols.length-1?`<div style="margin-top:14px;font-size:13px;color:var(--ink2)">${esc(DB.footer.payTitle)}</div>
    <div class="pay-row">${s.pays.map(p=>`<span class="pay">${esc(p)}</span>`).join('')}</div>`:''}
   </div>`).join('')}
  </div>
  <div class="ft-bot"><span>© ${new Date().getFullYear()} ${esc(s.nameEn)} — ${esc(DB.footer.rights)}</span><span>${esc(s.address)} · <span dir="ltr">${esc(s.phone)}</span></span></div>
 </div>`;
}

/* ---------- product card component ---------- */
function pcard(p,d){
 const inW=wish.includes(p.id), disc=p.old>p.price?Math.round((1-p.price/p.old)*100):0;
 return `<div class="pcard rv ${d?'d'+d:''}" data-pid="${p.id}">
  <div class="pimg ph" onclick="go('#/product/${p.id}')">
    <img class="main" src="${img(p.img)}" alt="${esc(p.name)}" loading="lazy">
    ${p.hover?`<img class="hov" src="${img(p.hover)}" alt="" loading="lazy">`:''}
    ${p.badge?`<span class="pbadge badge ${p.badge==='جديد'?'gold':'dark'}">${esc(p.badge)}</span>`:disc?`<span class="pbadge badge sale">خصم ${disc}%</span>`:''}
    ${p.stock<1?'<div class="oos"><span class="badge dark">نفدت الكمية</span></div>':''}
  </div>
  <button class="pwish ${inW?'on':''}" onclick="toggleWish('${p.id}')" aria-label="المفضلة">${inW?I.heartF:I.heart}</button>
  <div class="pquick"><button onclick="quickView('${p.id}')">${I.eye} عرض سريع</button></div>
  <div class="pbody">
    <span class="pname" onclick="go('#/product/${p.id}')">${esc(p.name)}</span>
    <div class="pprice"><b>${fmt(p.price)} ${esc(DB.settings.currency)}</b>${p.old>p.price?`<s>${fmt(p.old)}</s>`:''}</div>
    ${star(p.rating,p.rev)}
    ${p.stock>0&&p.stock<=3?`<span class="low-stock">⚠ باقي ${p.stock} قطع فقط</span>`:''}
    <div class="pact">
      <button class="add" onclick="cardAdd('${p.id}')" ${p.stock<1?'disabled':''}>${I.bag} ${esc(DB.content.btnAdd)}</button>
      <button class="whb ${inW?'on':''}" onclick="toggleWish('${p.id}')">${inW?I.heartF:I.heart}</button>
    </div>
  </div>
 </div>`;
}
function cardAdd(pid){const p=P(pid);if(p.sizes.length){quickView(pid);toast('اختاري المقاس أولًا','warn')}else addToCart(pid,'',1)}
function quickView(pid){
 const p=P(pid);if(!p)return;
 $('#qvCard').innerHTML=`<button class="m-close" onclick="UI.closeAll()">${I.x}</button>
 <div class="qv"><div class="qim ph"><img src="${img(p.img)}" alt="${esc(p.name)}"></div>
 <div class="qin"><h3 style="font-size:21px;font-weight:800;margin-bottom:8px">${esc(p.name)}</h3>
  <div class="pd-price" style="margin-bottom:10px"><b style="font-size:24px">${fmt(p.price)} <i>${esc(DB.settings.currency)}</i></b>${p.old>p.price?`<s>${fmt(p.old)}</s>`:''}</div>
  ${star(p.rating,p.rev)}<p class="pd-desc" style="margin-top:12px">${esc(p.desc)}</p>
  ${p.sizes.length?`<div class="pd-block"><label>المقاس</label><div class="size-chips" id="qvSizes">${p.sizes.map(s=>`<span class="chip" onclick="$$('#qvSizes .chip').forEach(c=>c.classList.remove('on'));this.classList.add('on')">${esc(s)}</span>`).join('')}</div></div>`:''}
  <div class="pd-cta"><button class="btn gold" onclick="qvAdd('${p.id}')">${I.bag} ${esc(DB.content.btnAdd)}</button>
  <button class="btn ghost" onclick="UI.closeAll();go('#/product/${p.id}')">التفاصيل الكاملة</button></div>
 </div></div>`;
 $('#qvModal').classList.add('show');$('#ovl').classList.add('show');document.body.classList.add('lock');
 UI.reveal();
}
function qvAdd(pid){
 const p=P(pid);const sz=$('#qvSizes .chip.on');
 if(p.sizes.length&&!sz){toast('اختاري المقاس أولًا','warn');return}
 addToCart(pid,sz?sz.textContent.trim():'',1);UI.closeAll();UI.drawer(true);
}

/* ---------- router ---------- */
const hash=()=>location.hash||'#/home';
function go(h){location.hash=h}
function param(name){const q=hash().split('?')[1]||'';return new URLSearchParams(q).get(name)}
window.addEventListener('hashchange',()=>{render();window.scrollTo({top:0,behavior:'smooth'})});

/* ================= PAGES ================= */
const Pages={};

/* ---- HOME ---- */
const SECR={
 hero(){const H=DB.hero;return `
 <section id="hero" style="--hov:${(H.overlay||62)/100}">
   <img class="bgimg" id="heroImg" src="${img(H.img)}" alt="">
   <div class="ov"></div>
   <span class="float-orn" style="top:18%;left:12%;font-size:26px">✦</span>
   <span class="float-orn" style="top:60%;left:28%;font-size:15px;animation-delay:1.6s">✦</span>
   <span class="float-orn" style="top:30%;left:44%;font-size:19px;animation-delay:.8s">✦</span>
   <div class="hero-in"><div class="hero-txt">
     <h1 class="rv in">${esc(H.title)}</h1>
     <p class="sub rv in d1">${esc(H.sub)}</p>
     <div class="hero-cta rv in d2">
       <button class="btn gold" onclick="go('#/products')">${esc(H.btn1)}</button>
       ${H.btn2?`<button class="btn" style="border:1.5px solid rgba(255,255,255,.7);color:#fff" onclick="go('#/collections')">${esc(H.btn2)}</button>`:''}
     </div>
   </div></div>
   <div class="hero-scroll"><span>${esc(DB.content.heroScroll)}</span><i></i></div>
 </section>`},
 features(){return `<div class="container"><div class="feat-strip">${DB.features.map((f,i)=>`<div class="feat rv d${i%5}">${I[f.ic]||I.gem}<b>${esc(f.t)}</b><span>${esc(f.s)}</span></div>`).join('')}</div></div>`},
 collections(){return `<section class="sec"><div class="container">
   <div class="sec-head rv"><h2>${esc(DB.content.colTitle)}</h2></div>
   <div class="col-wrap rv">
     <button class="col-nav r" onclick="colScroll(1)">${I.arR}</button>
     <div class="col-track" id="colTrack">${DB.cats.filter(c=>c.show).map(c=>`
       <div class="col-card" onclick="go('#/products?cat=${c.id}')"><div class="ph" style="height:100%"><img src="${img(c.img)}" alt="${esc(c.name)}" loading="lazy"></div>
       <div class="col-info"><b>${esc(c.name)}</b><span>${esc(DB.content.colCard)}</span></div></div>`).join('')}
     </div>
     <button class="col-nav l" onclick="colScroll(-1)">${I.arL}</button>
   </div>
 </div></section>`},
 featured(){const feat=DB.products.filter(p=>p.active&&p.flags.featured).slice(0,5);if(!feat.length)return'';
  return `<section class="sec tight"><div class="container">
   <div class="sec-head rv"><h2>${esc(DB.content.featTitle)}</h2></div>
   <div class="pgrid five">${feat.map((p,i)=>pcard(p,i%4)).join('')}</div>
 </div></section>`},
 banners(){return `<section class="sec tight"><div class="container"><div class="ban-grid">
   ${DB.banners.map((b,i)=>`<div class="ban rv d${i}" onclick="go('${b.link||'#/products'}')"><div class="ph" style="position:absolute;inset:0"><img src="${img(b.img)}" alt="" loading="lazy"></div>
     <div class="ban-in">${b.big?`<div class="big">${esc(b.big)}<span style="font-size:18px">٭</span></div>`:''}<div class="bt">${esc(b.t)}</div><div class="bs">${esc(b.s)}</div>
     <button class="btn soft sm">${esc(b.btn)}</button></div></div>`).join('')}
 </div></div></section>`},
 best(){const best=DB.products.filter(p=>p.active&&p.flags.best).slice(0,4);if(!best.length)return'';
  return `<section class="sec alt"><div class="container">
   <div class="sec-head rv"><h2>${esc(DB.content.bestTitle)}</h2><p>${esc(DB.content.bestSub)}</p></div>
   <div class="pgrid">${best.map((p,i)=>pcard(p,i%4)).join('')}</div>
 </div></section>`},
 newArr(){const newA=DB.products.filter(p=>p.active&&p.flags.newArr).slice(0,4);if(!newA.length)return'';
  return `<section class="sec tight"><div class="container">
   <div class="sec-head rv"><h2>${esc(DB.content.newTitle)}</h2></div>
   <div class="pgrid">${newA.map((p,i)=>pcard(p,i%4)).join('')}</div>
 </div></section>`},
 about(){return `<section class="sec"><div class="container"><div class="about-strip rv">
   <div class="txt"><div class="eyebrow">${esc(DB.content.aboutEyebrow)}</div><h3>${esc(DB.aboutStrip.t).replace('…','<i>…</i>')}</h3><p>${esc(DB.aboutStrip.s)}</p>
   <button class="btn ghost" onclick="go('#/about')">${esc(DB.aboutStrip.btn)}</button></div>
   <div class="im ph"><img src="${img(DB.aboutStrip.img)}" alt="" loading="lazy"></div>
 </div></div></section>`},
 reviews(){return `<section class="sec alt"><div class="container">
   <div class="sec-head rv"><h2>${esc(DB.content.revTitle)}</h2><p>${esc(DB.content.revSub)}</p></div>
   <div class="rev-wrap rv"><div class="rev-grid" id="revGrid"></div>
   <div class="rev-dots" id="revDots"></div></div>
 </div></section>`},
 instagram(){return `<section class="sec tight"><div class="container">
   <div class="sec-head rv"><h2>${esc(DB.content.igTitle)}</h2><p>${esc(DB.settings.instagram)}</p></div>
   <div class="ig-grid rv">${DB.insta.map(k=>`<div class="ig"><img src="${img(k)}" loading="lazy" alt="">${I.ig}</div>`).join('')}</div>
 </div></section>`},
 newsletter(){return `<section class="sec tight"><div class="container"><div class="news rv">
   <div class="nt"><b>${esc(DB.content.nlTitle)}</b><span>${esc(DB.content.nlSub)}</span></div>
   <form onsubmit="event.preventDefault();this.reset();toast(DB.content.nlOk)">
     <input type="email" required placeholder="${esc(DB.content.nlPh)}"><button class="btn gold">${esc(DB.content.nlBtn)}</button>
   </form>
 </div></div></section>`}
};
function customSec(c){
 const d=c.data||{};
 if(c.type==='rich'){
  const hasImg=d.img&&d.imgSide!=='none';
  const txt=`<div class="txt"><div class="eyebrow">${esc(d.eyebrow||'')}</div><h3>${esc(d.title||'')}</h3><p style="white-space:pre-line">${esc(d.body||'')}</p>
   ${d.btn?`<button class="btn gold" onclick="go('${esc(d.link||'#/products')}')">${esc(d.btn)}</button>`:''}</div>`;
  if(!hasImg)return `<section class="sec tight"><div class="container"><div class="sec-head rv"><h2>${esc(d.title||'')}</h2>${d.sub?`<p>${esc(d.sub)}</p>`:''}</div>
   <div class="rv" style="max-width:760px;margin:0 auto;text-align:center;color:var(--ink2);line-height:2.1;white-space:pre-line">${esc(d.body||'')}</div>
   ${d.btn?`<div style="text-align:center;margin-top:22px"><button class="btn gold" onclick="go('${esc(d.link||'#/products')}')">${esc(d.btn)}</button></div>`:''}</div></section>`;
  const im=`<div class="im ph"><img src="${img(d.img)}" alt="" loading="lazy"></div>`;
  return `<section class="sec tight"><div class="container"><div class="split rv">
   ${d.imgSide==='left'?im+txt:txt+im}
  </div></div></section>`;
 }
 if(c.type==='gallery')return `<section class="sec tight"><div class="container">
   ${d.title?`<div class="sec-head rv"><h2>${esc(d.title)}</h2>${d.sub?`<p>${esc(d.sub)}</p>`:''}</div>`:''}
   <div class="ig-grid rv">${(d.imgs||[]).map(k=>`<div class="ig"><img src="${img(k)}" loading="lazy" alt=""></div>`).join('')}</div>
 </div></section>`;
 if(c.type==='products'){
  let L=DB.products.filter(p=>p.active);
  if(d.cat)L=L.filter(p=>p.cats.includes(d.cat));
  if(d.flag==='offer')L=L.filter(p=>p.flags.offer||p.old>p.price);
  if(d.flag==='new')L=L.filter(p=>p.flags.newArr);
  if(d.flag==='best')L=L.filter(p=>p.flags.best);
  L=L.slice(0,+d.limit||4);
  return `<section class="sec tight"><div class="container">
   <div class="sec-head rv"><h2>${esc(d.title||'منتجات')}</h2>${d.sub?`<p>${esc(d.sub)}</p>`:''}</div>
   <div class="pgrid">${L.map((p,i)=>pcard(p,i%4)).join('')||'<div class="empty" style="grid-column:1/-1"><b>لا توجد منتجات</b></div>'}</div>
 </div></section>`;
 }
 if(c.type==='banner')return `<section class="sec tight"><div class="container"><div class="ban-grid" style="grid-template-columns:1fr">
   <div class="ban rv" style="min-height:280px" onclick="go('${esc(d.link||'#/products')}')"><div class="ph" style="position:absolute;inset:0"><img src="${img(d.img)}" alt="" loading="lazy"></div>
   <div class="ban-in">${d.big?`<div class="big">${esc(d.big)}</div>`:''}<div class="bt">${esc(d.title||'')}</div><div class="bs">${esc(d.sub||'')}</div>
   ${d.btn?`<button class="btn soft sm">${esc(d.btn)}</button>`:''}</div></div>
 </div></div></section>`;
 if(c.type==='html')return `<section class="sec tight"><div class="container">${d.code||''}</div></section>`;
 return '';
}
Pages.home=()=>{
 const S=DB.sections;
 return DB.order.map(k=>{
  let html='';
  if(SECR[k]){if(S[k]===false)return'';html=SECR[k]()}
  else{const c=DB.custom.find(x=>x.id===k);if(!c||c.on===false)return'';html=customSec(c)}
  return html?`<div data-sec="${k}" data-ord="DB.order:${k}">${html}</div>`:'';
 }).join('\n');
};
Pages.page=(pid)=>{
 const g=DB.pages.find(x=>x.id===pid);
 if(!g)return `<div class="container"><div class="empty" style="padding:110px 20px"><b>الصفحة غير موجودة</b></div></div>`;
 return `<div class="container" style="max-width:820px">
  <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><span>${esc(g.title)}</span></div>
  <h1 class="page-title rv in">${esc(g.title)}</h1>
  <div class="rv in d1" style="margin-top:18px;color:var(--ink2);line-height:2.2;font-size:14.5px;white-space:pre-line">${esc(g.body)}</div>
 </div>`;
};
function colScroll(d){const t=$('#colTrack');t&&t.scrollBy({left:-d*(t.clientWidth*.6),behavior:'smooth'})}
let revIdx=0,revTimer;
function mountReviews(){
 const g=$('#revGrid');if(!g)return;
 const per=innerWidth<760?1:innerWidth<1080?2:3, R=DB.reviews;
 const draw=()=>{
  g.innerHTML=Array.from({length:Math.min(per,R.length)},(_,k)=>{const r=R[(revIdx+k)%R.length];return `
   <div class="rev"><span class="q">”</span>${star(r.r)}<p>${esc(r.txt)}</p>
   <div class="who"><span class="av">${esc(r.name[0])}</span><div><b>${esc(r.name)}</b><span>${esc(r.city)}</span></div></div></div>`}).join('');
  $('#revDots').innerHTML=R.map((_,k)=>`<i class="${k===revIdx?'on':''}" onclick="revIdx=${k};mountReviews()"></i>`).join('');
 };
 draw();clearInterval(revTimer);
 revTimer=setInterval(()=>{revIdx=(revIdx+1)%R.length;const gg=$('#revGrid');if(!gg){clearInterval(revTimer);return}draw()},5000);
}

/* ---- PRODUCTS LISTING ---- */
let listState={cat:'',flag:'',q:'',min:'',max:'',sizes:[],sort:'pop',inStock:false,limit:12,useMySize:true};
Pages.products=()=>{
 listState.cat=param('cat')||'';listState.flag=param('flag')||'';listState.q=param('q')||'';listState.limit=12;
 return `<div class="container">
  <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><span>${listState.cat?esc(catName(listState.cat)):listState.flag==='offer'?esc(DB.content.prodOffers):esc(DB.content.prodAll)}</span></div>
  <h1 class="page-title">${listState.cat?esc(catName(listState.cat)):listState.flag==='offer'?esc(DB.content.prodOffers):listState.flag==='new'?esc(DB.content.prodNew):esc(DB.content.prodAll)}</h1>
  <p class="page-sub">${esc(DB.content.prodSub)}</p>
  <div class="list-layout">
    <aside class="filters rv in">
      <div class="fgroup"><h5>الأقسام</h5>
        <label class="fcheck"><input type="radio" name="fc" ${!listState.cat?'checked':''} onchange="listState.cat='';drawList()"> جميع المنتجات</label>
        ${DB.cats.filter(c=>c.show).map(c=>`<label class="fcheck"><input type="radio" name="fc" ${listState.cat===c.id?'checked':''} onchange="listState.cat='${c.id}';drawList()"> ${esc(c.name)}</label>`).join('')}
      </div>
      <div class="fgroup"><h5>السعر (${esc(DB.settings.currency)})</h5>
        <div class="price-inputs"><input type="number" placeholder="من" id="fMin" value="${listState.min}"><span>—</span><input type="number" placeholder="إلى" id="fMax" value="${listState.max}"></div>
        <button class="btn soft sm full" style="margin-top:10px" onclick="listState.min=$('#fMin').value;listState.max=$('#fMax').value;drawList()">تطبيق</button>
      </div>
      <div class="fgroup"><h5>المقاس</h5><div class="chips" id="fSizes">${allSizes().map(s=>`<span class="chip ${listState.sizes.includes(s)?'on':''}" onclick="togSize('${esc(s)}')">${esc(s)}</span>`).join('')||'<small style="color:var(--muted)">لا توجد مقاسات</small>'}</div></div>
      <div class="fgroup"><label class="fcheck"><input type="checkbox" ${listState.inStock?'checked':''} onchange="listState.inStock=this.checked;drawList()"> المتوفر فقط</label>
      <label class="fcheck"><input type="checkbox" ${listState.flag==='offer'?'checked':''} onchange="listState.flag=this.checked?'offer':'';drawList()"> العروض فقط</label></div>
      <button class="btn ghost sm full" onclick="listState={cat:'',flag:'',q:'',min:'',max:'',sizes:[],sort:'pop',inStock:false,limit:12,useMySize:true};go('#/products');drawList()">مسح الفلاتر</button>
    </aside>
    <div>
      ${mySize&&listState.useMySize?`<div class="size-note">${I.ring} نعرض لكِ المنتجات المناسبة لمقاسك (${esc(mySize)}) — <button onclick="listState.useMySize=false;drawList()">إلغاء الفلتر</button> · <button onclick="go('#/size')">تغيير المقاس</button></div>`:''}
      <div class="list-top">
        <span class="cnt" id="listCnt"></span>
        <select onchange="listState.sort=this.value;drawList()">
          <option value="pop" ${listState.sort==='pop'?'selected':''}>الأكثر شهرة</option>
          <option value="new" ${listState.sort==='new'?'selected':''}>الأحدث</option>
          <option value="plow" ${listState.sort==='plow'?'selected':''}>السعر: من الأقل</option>
          <option value="phigh" ${listState.sort==='phigh'?'selected':''}>السعر: من الأعلى</option>
          <option value="rate" ${listState.sort==='rate'?'selected':''}>الأعلى تقييمًا</option>
        </select>
      </div>
      <div class="pgrid" id="listGrid"></div>
      <div class="loadmore" id="listMore"></div>
    </div>
  </div></div>`;
};
function allSizes(){const s=new Set();DB.products.forEach(p=>p.active&&p.sizes.forEach(x=>s.add(x)));return[...s]}
function togSize(s){const i=listState.sizes.indexOf(s);i>-1?listState.sizes.splice(i,1):listState.sizes.push(s);drawList();
 $$('#fSizes .chip').forEach(c=>c.classList.toggle('on',listState.sizes.includes(c.textContent.trim())))}
function filteredList(){
 let L=DB.products.filter(p=>p.active);
 const st=listState;
 if(st.cat)L=L.filter(p=>p.cats.includes(st.cat));
 if(st.flag==='offer')L=L.filter(p=>p.flags.offer||p.old>p.price);
 if(st.flag==='new')L=L.filter(p=>p.flags.newArr);
 if(st.flag==='best')L=L.filter(p=>p.flags.best);
 if(st.q)L=L.filter(p=>(p.name+' '+p.desc).includes(st.q));
 if(st.min)L=L.filter(p=>p.price>=+st.min);
 if(st.max)L=L.filter(p=>p.price<=+st.max);
 if(st.sizes.length)L=L.filter(p=>!p.sizes.length||p.sizes.some(s=>st.sizes.includes(s)));
 if(st.inStock)L=L.filter(p=>p.stock>0);
 if(mySize&&st.useMySize)L=L.filter(p=>!p.sizes.length||!/^\d+$/.test(p.sizes[0]||'')||p.sizes.includes(mySize));
 const S={pop:(a,b)=>b.rev-a.rev,new:(a,b)=>DB.products.indexOf(b)-DB.products.indexOf(a),plow:(a,b)=>a.price-b.price,phigh:(a,b)=>b.price-a.price,rate:(a,b)=>b.rating-a.rating};
 return L.sort(S[st.sort]||S.pop);
}
function drawList(){
 const g=$('#listGrid');if(!g)return;
 const L=filteredList(),show=L.slice(0,listState.limit);
 $('#listCnt').textContent='عرض '+show.length+' من '+L.length+' قطعة';
 g.innerHTML=show.length?show.map((p,i)=>pcard(p,i%4)).join(''):`<div class="empty" style="grid-column:1/-1">${I.srch}<b>لا توجد منتجات مطابقة</b><span>جربي تعديل الفلاتر أو تصفحي كل المجموعات</span></div>`;
 $('#listMore').innerHTML=L.length>listState.limit?`<button class="btn ghost" onclick="listState.limit+=8;drawList()">عرض المزيد (${L.length-listState.limit})</button>`:'';
 UI.reveal();
}

/* ---- PRODUCT PAGE ---- */
let pdState={idx:0,size:'',qty:1};
Pages.product=(pid)=>{
 const p=P(pid);
 if(!p)return `<div class="container"><div class="empty">${I.srch}<b>القطعة غير موجودة</b><button class="btn gold sm" onclick="go('#/products')" style="margin-top:12px">تصفحي المنتجات</button></div></div>`;
 recent=[pid,...recent.filter(x=>x!==pid)].slice(0,8);store.set('atheer_recent',recent);
 pdState={idx:0,size:mySize&&p.sizes.includes(mySize)?mySize:'',qty:1};
 const gal=p.gallery&&p.gallery.length?p.gallery:[p.img];
 const disc=p.old>p.price?Math.round((1-p.price/p.old)*100):0;
 const rel=DB.products.filter(x=>x.active&&x.id!==p.id&&x.cats.some(c=>p.cats.includes(c))).slice(0,4);
 const rec=recent.filter(id=>id!==pid).map(P).filter(Boolean).slice(0,4);
 return `<div class="container">
  <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><a href="#/products?cat=${p.cats[0]||''}">${esc(catName(p.cats[0])||'المنتجات')}</a><i>‹</i><span>${esc(p.name)}</span></div>
  <div class="pd">
    <div class="pd-gal rv in">
      <div class="main ph"><img id="pdMain" src="${img(gal[0])}" alt="${esc(p.name)}">
        ${p.badge?`<span class="pbadge badge ${p.badge==='جديد'?'gold':'dark'}">${esc(p.badge)}</span>`:''}
        <button class="pwishL ${wish.includes(p.id)?'on':''}" onclick="toggleWish('${p.id}')">${wish.includes(p.id)?I.heartF:I.heart}</button>
      </div>
      ${gal.length>1?`<div class="thumbs">
        <button class="tnav" onclick="pdNav(1)">${I.arR}</button>
        <div class="tlist">${gal.map((g,i)=>`<div class="thumb ph ${i===0?'on':''}" data-i="${i}" onclick="pdGo(${i})"><img src="${img(g)}" alt=""></div>`).join('')}</div>
        <button class="tnav" onclick="pdNav(-1)">${I.arL}</button>
      </div>`:''}
    </div>
    <div class="pd-info rv in d1">
      <h1>${esc(p.name)}</h1>
      <div class="pd-price" data-pid="${p.id}"><b>${fmt(p.price)} <i>${esc(DB.settings.currency)}</i></b>${p.old>p.price?`<s>${fmt(p.old)}</s><span class="badge sale">خصم ${disc}%</span>`:''}</div>
      ${star(p.rating,p.rev)}
      <p class="pd-desc" style="margin-top:12px">${esc(p.desc)}</p>
      ${p.sizes.length?`<div class="pd-block"><label>المقاس <a href="#/size">${I.ring} اعرفي مقاسك</a></label>
        <div class="size-chips" id="pdSizes">${p.sizes.map(s=>`<span class="chip ${pdState.size===s?'on':''}" onclick="pdSize('${esc(s)}',this)">${esc(s)}</span>`).join('')}</div></div>`:''}
      ${p.colors&&p.colors.length?`<div class="pd-block"><label>اللون</label><div class="size-chips">${p.colors.map((c,i)=>`<span class="chip ${i===0?'on':''}" onclick="$$('.pd-info .pd-block:nth-of-type(${p.sizes.length?2:1}) .chip').forEach(x=>x.classList.remove('on'));this.classList.add('on')">${esc(c)}</span>`).join('')}</div></div>`:''}
      <div class="pd-block"><label>الكمية</label>
        <div class="qty"><button onclick="pdQty(-1)">−</button><input id="pdQty" value="1" readonly><button onclick="pdQty(1)">+</button></div>
        ${p.stock>0&&p.stock<=3?`<span class="low-stock" style="margin-right:12px">⚠ باقي ${p.stock} قطع فقط</span>`:''}
      </div>
      <div class="pd-cta">
        <button class="btn gold" onclick="pdAdd(false)" ${p.stock<1?'disabled':''}>${I.bag} ${esc(DB.content.btnAdd)}</button>
        <button class="btn ghost" onclick="pdAdd(true)" ${p.stock<1?'disabled':''}>${esc(DB.content.btnBuy)}</button>
      </div>
      <div class="pd-perks">${DB.perks.map(k=>`<div class="pk">${I[k.ic]||I.gem}<b>${esc(k.t)}</b><span>${tokf(k.s)}</span></div>`).join('')}</div>
      <div class="spec-list"><h4>${esc(DB.content.specTitle)}</h4>
        ${p.material?`<div class="spec">${I.gem}<span>الخامة: <b>${esc(p.material)}</b></span></div>`:''}
        ${p.colors&&p.colors.length?`<div class="spec">${I.sun}<span>اللون: <b>${esc(p.colors.join(' / '))}</b></span></div>`:''}
        ${p.weight?`<div class="spec">${I.scale}<span>الوزن: <b>${esc(p.weight)}</b></span></div>`:''}
        <div class="spec">${I.shield}<span>مقاوم للماء: <b>${p.water?'نعم':'لا'}</b></span></div>
        ${p.origin?`<div class="spec">${I.pin}<span>صنع في: <b>${esc(p.origin)}</b></span></div>`:''}
      </div>
      <div class="acc">
        <div class="acc-item"><button class="acc-h" onclick="accTog(this)">${esc(DB.content.accShipT)} ${I.chev}</button><div class="acc-body"><div class="in">${tokf(DB.content.accShip)}</div></div></div>
        <div class="acc-item"><button class="acc-h" onclick="accTog(this)">${esc(DB.content.accRetT)} ${I.chev}</button><div class="acc-body"><div class="in">${tokf(DB.content.accRet)}</div></div></div>
      </div>
      <div class="share-row"><span>مشاركة القطعة:</span><button onclick="shareP('${p.id}')">${I.share}</button><button onclick="waShare('${p.id}')">${I.wa}</button></div>
    </div>
  </div>
  ${rel.length?`<section class="sec tight"><div class="sec-head rv"><h2>${esc(DB.content.relTitle)}</h2></div><div class="pgrid">${rel.map((x,i)=>pcard(x,i%4)).join('')}</div></section>`:''}
  ${rec.length?`<section class="sec tight" style="padding-top:0"><div class="sec-head rv"><h2>${esc(DB.content.recTitle)}</h2></div><div class="pgrid">${rec.map((x,i)=>pcard(x,i%4)).join('')}</div></section>`:''}
  <section class="sec tight"><div class="brand-band rv">
    <div class="bl"><img src="${img('@logo')}" alt="ATHEER"></div>
    <div><h3>أثير… حيث تلتقي البساطة بالفخامة</h3><p>نؤمن أن المجوهرات ليست مجرد إكسسوار، بل تعبير عنكِ. كل قطعة في أثير صُنعت لتكون جزءًا من قصتكِ الخاصة.</p></div>
    <button class="btn gold" onclick="go('#/products')">تسوقي المجموعة</button>
  </div></section>
 </div>`;
};
function pdGo(i){const p=curP();const gal=p.gallery&&p.gallery.length?p.gallery:[p.img];pdState.idx=(i+gal.length)%gal.length;
 $('#pdMain').src=img(gal[pdState.idx]);$$('.thumb').forEach(t=>t.classList.toggle('on',+t.dataset.i===pdState.idx))}
function pdNav(d){pdGo(pdState.idx+d)}
function pdSize(s,el){pdState.size=s;$$('#pdSizes .chip').forEach(c=>c.classList.remove('on'));el.classList.add('on')}
function pdQty(d){pdState.qty=Math.max(1,pdState.qty+d);$('#pdQty').value=pdState.qty}
function curP(){return P(hash().split('/')[2].split('?')[0])}
function pdAdd(buy){
 const p=curP();
 if(p.sizes.length&&!pdState.size){toast('اختاري المقاس أولًا','warn');$('#pdSizes').scrollIntoView({behavior:'smooth',block:'center'});return}
 if(addToCart(p.id,pdState.size,pdState.qty)&&buy){UI.drawer(false);go('#/checkout')}
}
function accTog(b){const it=b.closest('.acc-item,.co-acc');it.classList.toggle('open');const bd=it.querySelector('.acc-body,.bd');bd.style.maxHeight=it.classList.contains('open')?bd.scrollHeight+'px':0}
function shareP(pid){const p=P(pid);const u=location.href.split('#')[0]+'#/product/'+pid;
 if(navigator.share){navigator.share({title:p.name,text:p.desc,url:u}).catch(()=>{})}else{navigator.clipboard&&navigator.clipboard.writeText(u);toast('تم نسخ رابط القطعة')}}
function waShare(pid){const p=P(pid);window.open('https://wa.me/?text='+encodeURIComponent(p.name+' — '+moneyS(p.price)+' ✦ '+location.href.split('#')[0]+'#/product/'+pid),'_blank')}

/* ---- COLLECTIONS / OFFERS / WISHLIST ---- */
Pages.collections=()=>`<div class="container">
 <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><span>المجموعات</span></div>
 <h1 class="page-title">${esc(DB.content.colPageTitle)}</h1><p class="page-sub">${esc(DB.content.colPageSub)}</p>
 <div class="pgrid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr));margin-top:24px">
 ${DB.cats.filter(c=>c.show).map((c,i)=>{const n=DB.products.filter(p=>p.active&&p.cats.includes(c.id)).length;return `
  <div class="col-card rv d${i%4}" style="aspect-ratio:1" onclick="go('#/products?cat=${c.id}')"><div class="ph" style="height:100%"><img src="${img(c.img)}" loading="lazy" alt=""></div>
  <div class="col-info"><b>${esc(c.name)}</b><span>${n} قطعة · ${esc(DB.content.colCard)}</span></div></div>`}).join('')}
 </div></div>`;
Pages.offers=()=>{
 listState={cat:'',flag:'offer',q:'',min:'',max:'',sizes:[],sort:'pop',inStock:false,limit:24,useMySize:false};
 const L=filteredList();
 return `<div class="container">
  <div class="offer-hero rv in"><h2>${esc(DB.offersPage.title)} ${DB.offersPage.hi?`<i>${esc(DB.offersPage.hi)}</i>`:''}</h2><p>${esc(DB.offersPage.sub)}</p>
  ${DB.offersPage.cd!==false?'<div class="countdown" id="cdown"></div>':''}</div>
  <div class="pgrid">${L.map((p,i)=>pcard(p,i%4)).join('')||`<div class="empty" style="grid-column:1/-1"><b>${esc(DB.offersPage.empty)}</b></div>`}</div>
 </div>`;
};
let cdTimer;
function mountCountdown(){
 const el=$('#cdown');if(!el)return;clearInterval(cdTimer);
 const tick=()=>{const end=new Date(DB.offerEnd).getTime(),d=end-Date.now();
  if(d<=0){el.innerHTML='<span class="badge gold">انتهى العرض — ترقبي الجديد ✦</span>';clearInterval(cdTimer);return}
  const dd=Math.floor(d/864e5),hh=Math.floor(d%864e5/36e5),mm=Math.floor(d%36e5/6e4),ss=Math.floor(d%6e4/1e3);
  el.innerHTML=[[dd,'يوم'],[hh,'ساعة'],[mm,'دقيقة'],[ss,'ثانية']].map(x=>`<div class="cd"><b>${String(x[0]).padStart(2,'0')}</b><span>${x[1]}</span></div>`).join('');
 };tick();cdTimer=setInterval(tick,1000);
}
Pages.wishlist=()=>{
 const L=wish.map(P).filter(Boolean);
 return `<div class="container">
  <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><span>المفضلة</span></div>
  <h1 class="page-title">${esc(DB.content.wishTitle)} (${L.length})</h1>
  ${L.length?`<div class="pgrid" style="margin-top:22px">${L.map((p,i)=>pcard(p,i%4)).join('')}</div>
   <div style="text-align:center;margin-top:26px"><button class="btn gold" onclick="wish.map(P).filter(p=>p&&!p.sizes.length).forEach(p=>addToCart(p.id,'',1));">نقل الكل إلى السلة</button></div>`
  :`<div class="empty">${I.heart}<b>قائمتك فارغة</b><span>احفظي القطع التي أسرت قلبك لتعودي إليها لاحقًا</span><div style="margin-top:16px"><button class="btn gold sm" onclick="go('#/products')">تصفحي المنتجات</button></div></div>`}
 </div>`;
};

/* ---- CART ---- */
let shipMode=store.get('atheer_ship','fast'), coupon=store.get('atheer_coupon',null);
function shipFee(){const s=DB.settings;if(shipMode==='fast')return s.shipFast;return cartSub()>=s.freeOver?0:s.shipStd}
function discAmt(){return coupon?Math.round(cartSub()*coupon.pct/100):0}
function grand(){return Math.max(0,cartSub()-discAmt()+shipFee())}
Pages.cart=()=>{
 if(!cart.length)return `<div class="container"><div class="empty" style="padding:110px 20px">${I.bag}<b>${esc(DB.content.cartEmptyT)}</b><span>${esc(DB.content.cartEmptyS)}</span><div style="margin-top:18px"><button class="btn gold" onclick="go('#/products')">${esc(DB.content.cartEmptyBtn)}</button></div></div>
 <section class="sec tight"><div class="sec-head rv"><h2>${esc(DB.content.sugTitle)}</h2></div><div class="pgrid">${DB.products.filter(p=>p.active&&p.flags.featured).slice(0,4).map((p,i)=>pcard(p,i)).join('')}</div></section></div>`;
 const s=DB.settings;
 return `<div class="container">
  <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><span>سلة التسوق</span></div>
  <h1 class="page-title">${esc(DB.content.cartTitle)} (${cartCount()})</h1><p class="page-sub">${esc(DB.content.cartSub)}</p>
  <div class="cart-list">${cart.map((c,i)=>{const p=P(c.pid);if(!p)return'';return `
    <div class="citem rv in">
      <button class="icon-btn" style="width:34px;height:34px" onclick="toggleWish('${p.id}')" title="نقل للمفضلة">${wish.includes(p.id)?I.heartF:I.heart}</button>
      <div class="cim ph"><img src="${img(p.img)}" alt=""></div>
      <div class="cinf"><b style="cursor:pointer" onclick="go('#/product/${p.id}')">${esc(p.name)}</b>
        ${c.size?`<span>المقاس: ${esc(c.size)}</span>`:''}
        <span class="wrapSel" style="cursor:pointer" onclick="cart[${i}].wrap=!cart[${i}].wrap;saveCart();render()">${I.gift} ${c.wrap?'تغليف فاخر ✓':'بدون تغليف'}</span>
      </div>
      <div class="cpr">${fmt(p.price*c.qty)} ${esc(s.currency)}</div>
      <div class="cctl">
        <button class="del" onclick="delCart(${i})">${I.trash}</button>
        <div class="qty"><button onclick="qtyD(${i},-1)">−</button><input value="${c.qty}" readonly><button onclick="qtyD(${i},1)">+</button></div>
      </div>
    </div>`}).join('')}
  </div>
  <div class="perks-row rv">
    <div class="perkc">${I.gift}<div><b>تغليف فاخر مجاني</b><span>لكل الطلبات</span></div></div>
    <div class="perkc">${I.doc}<div><b>بطاقة هدية</b><span>أضيفي رسالة مؤثرة</span></div></div>
    <div class="perkc">${I.shield}<div><b>ضمان ذهبي</b><span>على جميع المنتجات</span></div></div>
  </div>
  <div class="cart-cols">
    <div class="panelC rv">
      <h4>كوبون الخصم</h4>
      <div class="coupon-row"><input id="cpIn" placeholder="أدخلي كود الخصم" value="${coupon?esc(coupon.code):''}"><button class="btn ghost sm" onclick="applyCoupon()">تطبيق</button></div>
      ${coupon?`<div class="points" style="margin-top:12px">✓ تم تطبيق كوبون <b>${esc(coupon.code)}</b> — خصم ${coupon.pct}% <button style="color:var(--danger);text-decoration:underline;margin-right:8px" onclick="coupon=null;store.del('atheer_coupon');render()">إزالة</button></div>`:''}
      <h4 style="margin-top:22px">الشحن</h4>
      <div class="ship-opt ${shipMode==='fast'?'on':''}" onclick="shipMode='fast';store.set('atheer_ship','fast');render()"><div style="display:flex;align-items:center"><span class="rad"></span><div><b>شحن سريع</b><span>1-2 يوم عمل</span></div></div><span class="fee">${fmt(s.shipFast)} ${esc(s.currency)}</span></div>
      <div class="ship-opt ${shipMode==='std'?'on':''}" onclick="shipMode='std';store.set('atheer_ship','std');render()"><div style="display:flex;align-items:center"><span class="rad"></span><div><b>شحن عادي</b><span>3-6 أيام عمل</span></div></div><span class="fee">${cartSub()>=s.freeOver?'مجاني':fmt(s.shipStd)+' '+esc(s.currency)}</span></div>
      ${cartSub()<s.freeOver?`<div class="points">أضيفي ${fmt(s.freeOver-cartSub())} ${esc(s.currency)} لتحصلي على شحن عادي مجاني 🚚</div>`:''}
    </div>
    <div class="panelC rv d1">
      <h4>ملخص الطلب</h4>
      <div class="sumline"><span>إجمالي المنتجات</span><span>${fmt(cartSub())} ${esc(s.currency)}</span></div>
      <div class="sumline"><span>التغليف</span><span class="free">مجاني</span></div>
      ${coupon?`<div class="sumline"><span>الخصم (${coupon.pct}%)</span><span style="color:var(--ok)">− ${fmt(discAmt())} ${esc(s.currency)}</span></div>`:''}
      <div class="sumline"><span>الشحن</span><span>${shipFee()===0?'<span class="free">مجاني</span>':fmt(shipFee())+' '+esc(s.currency)}</span></div>
      <div class="sumline tot"><span>الإجمالي<small>${esc(s.vatNote)}</small></span><span>${fmt(grand())} ${esc(s.currency)}</span></div>
      <div class="points">✦ ستحصلين على ${Math.round(grand()/10)} نقطة مكافأة</div>
      <button class="btn gold full" style="margin-top:16px;padding:16px" onclick="go('#/checkout')">${I.bag} إتمام الطلب</button>
    </div>
  </div>
  <div class="trust-strip rv">
    <div class="trust">${I.shield}<div><b>جودة لا تضاهى</b><span>طلاء ذهب 18 أصلي</span></div></div>
    <div class="trust">${I.head}<div><b>خدمة عملاء راقية</b><span>دعم على مدار الساعة</span></div></div>
    <div class="trust">${I.box}<div><b>سياسة إرجاع سهلة</b><span>إرجاع مجاني خلال 14 يوم</span></div></div>
    <div class="trust">${I.cash}<div><b>دفع آمن 100%</b><span>جميع المعاملات مشفرة</span></div></div>
  </div>
 </div>`;
};
function applyCoupon(){
 const code=$('#cpIn').value.trim().toUpperCase();
 const c=DB.settings.coupons.find(x=>x.code.toUpperCase()===code);
 if(!c){toast('كود الخصم غير صحيح','err');return}
 coupon={code:c.code,pct:c.pct};store.set('atheer_coupon',coupon);toast('تم تطبيق الخصم بنجاح 🎉');render();
}

/* ---- CHECKOUT ---- */
let coStep=1, coData=store.get('atheer_addr',{name:'',phone:'',gov:'',city:'',addr:'',save:true,pay:'cod',msg:''});
const GOVS=['القاهرة','الجيزة','الإسكندرية','الدقهلية','دمياط','الشرقية','الغربية','المنوفية','القليوبية','كفر الشيخ','البحيرة','بورسعيد','الإسماعيلية','السويس','بني سويف','الفيوم','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','مطروح','شمال سيناء','جنوب سيناء','الوادي الجديد'];
const PAYS=[['cod','الدفع عند الاستلام','ادفعي كاش عند وصول طلبك','cash'],['card','بطاقة بنكية','فيزا / ماستركارد / ميزة','shield'],['insta','انستاباي InstaPay','تحويل فوري وآمن','phone'],['wallet','محفظة إلكترونية','فودافون كاش وغيرها','phone']];
Pages.checkout=()=>{
 if(!cart.length){go('#/cart');return ''}
 const s=DB.settings;
 const steps=['عنوان الشحن','الدفع','مراجعة الطلب','تم الطلب'];
 const stepper=`<div class="stepper">${steps.map((t,i)=>`<div class="stp ${coStep===i+1?'on':coStep>i+1?'done':''}"><span class="dot">${coStep>i+1?'✓':i+1}</span><span>${t}</span>${i<3?'<span class="ln"></span>':''}</div>`).join('')}</div>`;
 const summary=`<div class="co-card">
   <h3 style="display:flex;justify-content:space-between">ملخص الطلب <span style="font-size:12px;color:var(--muted);font-weight:500">${cartCount()} قطعة</span></h3>
   <div>${cart.map(c=>{const p=P(c.pid);return p?`<div class="mini-item"><img src="${img(p.img)}"><div><b>${esc(p.name)}</b><span>${c.size?'المقاس: '+esc(c.size)+' · ':''}الكمية: ${c.qty}</span></div><span class="mp">${fmt(p.price*c.qty)} ${esc(s.currency)}</span></div>`:''}).join('')}</div>
   <div class="sumline" style="margin-top:10px"><span>المجموع الفرعي</span><span>${fmt(cartSub())} ${esc(s.currency)}</span></div>
   ${coupon?`<div class="sumline"><span>الخصم (${esc(coupon.code)})</span><span style="color:var(--ok)">− ${fmt(discAmt())} ${esc(s.currency)}</span></div>`:''}
   <div class="sumline"><span>الشحن</span><span>${shipFee()===0?'<span class="free">مجاني</span>':fmt(shipFee())+' '+esc(s.currency)}</span></div>
   <div class="sumline tot"><span>الإجمالي<small>${esc(s.vatNote)}</small></span><span>${fmt(grand())} ${esc(s.currency)}</span></div>
   <div class="co-acc"><button onclick="accTog(this.parentNode)">${I.gift} التغليف — تغليف فاخر مجاني <span class="chev">${I.chev}</span></button><div class="bd"><div class="in" style="font-size:12.5px;color:var(--muted)">كل قطعة تصل داخل بوكس أثير الفاخر مع شريط ذهبي وبطاقة العناية.</div></div></div>
   <div class="co-acc"><button onclick="accTog(this.parentNode)">${I.doc} رسالة هدية — أضيفي رسالة شخصية <span class="chev">${I.chev}</span></button><div class="bd"><div class="in"><textarea placeholder="اكتبي رسالتك هنا… سنطبعها على بطاقة أثير" style="width:100%;padding:11px;border:1.5px solid var(--line);border-radius:11px;font-size:13px;min-height:74px" oninput="coData.msg=this.value">${esc(coData.msg)}</textarea></div></div></div>
   <div style="display:flex;justify-content:space-between;margin-top:16px;font-size:11.5px;color:var(--muted)"><span>🔒 دفع آمن</span><span>🚚 شحن سريع</span><span>↺ إرجاع 14 يوم</span></div>
 </div>`;
 let main='';
 if(coStep===1) main=`<div class="co-card"><h3>عنوان الشحن</h3><p class="hint">اختاري عنوان الشحن أو أضيفي عنوانًا جديدًا</p>
   <div class="fld"><label>الاسم الكامل</label><input id="fName" value="${esc(coData.name)}" placeholder="أدخلي اسمك الكامل"><span class="err">أدخلي الاسم الكامل</span></div>
   <div class="fld"><label>رقم الموبايل</label><input id="fPhone" dir="ltr" style="text-align:right" value="${esc(coData.phone)}" placeholder="01xxxxxxxxx"><span class="err">أدخلي رقم موبايل صحيح (11 رقم يبدأ بـ01)</span></div>
   <div class="frow">
     <div class="fld"><label>المحافظة</label><select id="fGov"><option value="">اختاري محافظتك</option>${GOVS.map(g=>`<option ${coData.gov===g?'selected':''}>${g}</option>`).join('')}</select><span class="err">اختاري المحافظة</span></div>
     <div class="fld"><label>المدينة / المنطقة</label><input id="fCity" value="${esc(coData.city)}" placeholder="مثال: دمياط الجديدة"><span class="err">أدخلي المدينة</span></div>
   </div>
   <div class="fld"><label>العنوان التفصيلي</label><textarea id="fAddr" placeholder="الحي، الشارع، رقم المبنى، رقم الشقة…">${esc(coData.addr)}</textarea><span class="err">أدخلي العنوان التفصيلي</span></div>
   <label class="fcheckline"><input type="checkbox" id="fSave" ${coData.save?'checked':''}> حفظ العنوان للاستخدام لاحقًا</label>
   <button class="btn gold full" style="padding:15px" onclick="coNext1()">متابعة إلى الدفع ←</button></div>`;
 if(coStep===2) main=`<div class="co-card"><h3>طريقة الدفع</h3><p class="hint">جميع المعاملات مشفرة وآمنة 100%</p>
   ${PAYS.map(p=>`<div class="pay-opt ${coData.pay===p[0]?'on':''}" onclick="coData.pay='${p[0]}';render()">${I[p[3]]}<div><b>${p[1]}</b><span>${p[2]}</span></div></div>`).join('')}
   ${payPanel(coData.pay)}
   ${coData.pay!=='cod'?'<div class="points">هذه نسخة تجريبية — لن يتم خصم أي مبالغ فعلية.</div>':''}
   <div class="co-foot"><button class="btn soft" onclick="coStep=1;render()">→ رجوع</button><button class="btn gold" style="flex:1" onclick="coNext2()">مراجعة الطلب ←</button></div></div>`;
 if(coStep===3) main=`<div class="co-card"><h3>مراجعة الطلب</h3><p class="hint">تأكدي من كل التفاصيل قبل إتمام الطلب</p>
   <div class="rev-block"><h5>عنوان الشحن <button onclick="coStep=1;render()">تعديل</button></h5><p><b>${esc(coData.name)}</b> · <span dir="ltr">${esc(coData.phone)}</span><br>${esc(coData.gov)} — ${esc(coData.city)}<br>${esc(coData.addr)}</p></div>
   <div class="rev-block"><h5>طريقة الدفع <button onclick="coStep=2;render()">تعديل</button></h5><p>${PAYS.find(x=>x[0]===coData.pay)[1]}${coData.pay==='card'&&cardData.num?` — بطاقة تنتهي بـ <b dir="ltr">${esc(cardData.num.slice(-4))}</b>`:''}</p></div>
   <div class="rev-block"><h5>الشحن</h5><p>${shipMode==='fast'?'شحن سريع (1-2 يوم عمل)':'شحن عادي (3-6 أيام عمل)'} — ${shipFee()===0?'مجاني':fmt(shipFee())+' '+esc(s.currency)}</p></div>
   ${coData.msg?`<div class="rev-block"><h5>رسالة الهدية</h5><p>“${esc(coData.msg)}”</p></div>`:''}
   <div class="co-foot"><button class="btn soft" onclick="coStep=2;render()">→ رجوع</button><button class="btn gold" style="flex:1;padding:15px" onclick="placeOrder()">${I.bag} إتمام الطلب — ${fmt(grand())} ${esc(s.currency)}</button></div></div>`;
 return `<div class="container">${stepper}<div class="co-layout"><div>${main}</div>${summary}</div></div>`;
};
function coNext1(){
 coData.name=$('#fName').value.trim();coData.phone=$('#fPhone').value.trim();coData.gov=$('#fGov').value;coData.city=$('#fCity').value.trim();coData.addr=$('#fAddr').value.trim();coData.save=$('#fSave').checked;
 let ok=true;
 const mark=(id,bad)=>{$(id).closest('.fld').classList.toggle('bad',bad);if(bad)ok=false};
 mark('#fName',coData.name.length<3);
 mark('#fPhone',!/^01[0-9]{9}$/.test(coData.phone));
 mark('#fGov',!coData.gov); mark('#fCity',!coData.city); mark('#fAddr',coData.addr.length<6);
 if(!ok){toast('راجعي الحقول المطلوبة','warn');return}
 if(coData.save)store.set('atheer_addr',coData);
 coStep=2;render();
}
let cardData={num:'',name:'',exp:'',cvv:'',brand:''};
function payPanel(p){
 const s=DB.settings, wlocal='0'+s.whatsapp.replace(/\D/g,'').slice(2);
 if(p==='card')return `<div class="gw">
  <div class="gw-card" id="gwCard">
   <div class="gw-face gw-front">
    <div class="gw-top"><span class="gw-chip"></span><b id="gwBrand">${esc(cardData.brand)||'BANK'}</b></div>
    <div class="gw-num" id="gwNum">${esc(cardData.num)||'#### #### #### ####'}</div>
    <div class="gw-bot"><div><small>CARD HOLDER</small><span id="gwName">${esc(cardData.name)||'FULL NAME'}</span></div>
    <div><small>EXPIRES</small><span id="gwExp">${esc(cardData.exp)||'MM/YY'}</span></div></div>
   </div>
   <div class="gw-face gw-back"><i class="gw-mag"></i><div class="gw-sig"><span id="gwCvv">${'•'.repeat(cardData.cvv.length)||'CVV'}</span></div></div>
  </div>
  <div class="fld"><label>رقم البطاقة</label><input dir="ltr" inputmode="numeric" maxlength="19" autocomplete="off" placeholder="0000 0000 0000 0000" value="${esc(cardData.num)}" oninput="cardNum(this)"></div>
  <div class="fld"><label>الاسم على البطاقة</label><input dir="ltr" autocomplete="off" placeholder="AHMED MOHAMED" value="${esc(cardData.name)}" oninput="cardName(this)"></div>
  <div class="gw-row">
   <div class="fld"><label>تاريخ الانتهاء</label><input dir="ltr" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="MM/YY" value="${esc(cardData.exp)}" oninput="cardExp(this)"></div>
   <div class="fld"><label>رمز الأمان CVV</label><input dir="ltr" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="•••" value="${esc(cardData.cvv)}" oninput="cardCvv(this)" onfocus="gwFlip(1)" onblur="gwFlip(0)"></div>
  </div>
  <div class="gw-trust">${I.shield} دفع آمن ومشفر <b>256-bit SSL</b> · متوافق مع <b>PCI-DSS</b> · <span class="gwlogos">VISA · Mastercard · ميزة</span></div>
 </div>`;
 if(p==='insta')return `<div class="gw-alt">${I.phone}<div><b>الدفع عبر InstaPay</b><p>حوّلي إجمالي الطلب إلى العنوان <b dir="ltr">atheer@instapay</b> أو رقم <b dir="ltr">${esc(wlocal)}</b>، ثم أرسلي صورة الإيصال على واتساب <b dir="ltr">${esc(wlocal)}</b> وسيتم تأكيد طلبك خلال دقائق.</p></div></div>`;
 if(p==='wallet')return `<div class="gw-alt">${I.phone}<div><b>الدفع بالمحفظة الإلكترونية</b><p>حوّلي إجمالي الطلب إلى محفظة <b>فودافون كاش</b> رقم <b dir="ltr">${esc(wlocal)}</b>، ثم أرسلي صورة الإيصال على نفس الرقم واتساب لتأكيد الطلب.</p></div></div>`;
 return '';
}
function cardNum(el){const raw=el.value.replace(/\D/g,'').slice(0,16);
 cardData.num=raw.replace(/(.{4})/g,'$1 ').trim();el.value=cardData.num;
 cardData.brand=raw.startsWith('5078')?'MEEZA ميزة':raw.startsWith('4')?'VISA':/^(5[1-5]|2[2-7])/.test(raw)?'Mastercard':'';
 $('#gwNum').textContent=cardData.num||'#### #### #### ####';$('#gwBrand').textContent=cardData.brand||'BANK'}
function cardName(el){cardData.name=el.value.toUpperCase().slice(0,26);el.value=cardData.name;$('#gwName').textContent=cardData.name||'FULL NAME'}
function cardExp(el){let v=el.value.replace(/\D/g,'').slice(0,4);if(v.length>2)v=v.slice(0,2)+'/'+v.slice(2);cardData.exp=v;el.value=v;$('#gwExp').textContent=v||'MM/YY'}
function cardCvv(el){cardData.cvv=el.value.replace(/\D/g,'').slice(0,4);el.value=cardData.cvv;$('#gwCvv').textContent='•'.repeat(cardData.cvv.length)||'CVV'}
function gwFlip(f){const c=$('#gwCard');if(c)c.classList.toggle('flip',!!f)}
function luhn(n){if(n.length<15)return false;let s=0,d=false;for(let i=n.length-1;i>=0;i--){let x=+n[i];if(d){x*=2;if(x>9)x-=9}s+=x;d=!d}return s%10===0}
function coNext2(){
 if(coData.pay==='card'){
  const raw=cardData.num.replace(/\s/g,'');
  if(!luhn(raw)){toast('رقم البطاقة غير صحيح — تأكدي من الأرقام','warn');return}
  if(cardData.name.trim().length<4){toast('اكتبي الاسم كما هو مدوّن على البطاقة','warn');return}
  const m=cardData.exp.split('/'),mm=+m[0],yy=+m[1],now=new Date();
  if(!(mm>=1&&mm<=12)||isNaN(yy)||(2000+yy)<now.getFullYear()||((2000+yy)===now.getFullYear()&&mm<now.getMonth()+1)){toast('تاريخ انتهاء البطاقة غير صالح','warn');return}
  if(cardData.cvv.length<3){toast('أدخلي رمز الأمان CVV خلف البطاقة','warn');return}
 }
 coStep=3;render();window.scrollTo({top:0,behavior:'smooth'});
}
function payProcess(cb){
 const ov=document.createElement('div');ov.id='payProc';
 ov.innerHTML=`<div class="pp-card"><div class="pp-spin"></div><b id="ppT">جارٍ الاتصال الآمن بالبنك…</b><span id="ppS">من فضلك لا تغلقي الصفحة</span><div class="pp-bar"><i id="ppB"></i></div></div>`;
 document.body.appendChild(ov);requestAnimationFrame(()=>$('#ppB').style.width='12%');
 const steps=[['التحقق من بيانات البطاقة…',38],['طلب الموافقة من البنك المُصدر…',72],['تمت الموافقة ✓ جارٍ إنشاء طلبك…',100]];
 let i=0;const t=setInterval(()=>{
  if(i<steps.length){$('#ppT').textContent=steps[i][0];$('#ppB').style.width=steps[i][1]+'%';i++}
  else{clearInterval(t);ov.classList.add('ok');$('#ppS').textContent='رقم العملية: '+Math.random().toString().slice(2,10);setTimeout(()=>{ov.remove();cardData={num:'',name:'',exp:'',cvv:'',brand:''};cb()},900)}
 },950);
}
function placeOrder(){if(coData.pay==='card'){payProcess(finishOrder);return}finishOrder()}
function finishOrder(){
 const now=Date.now();
 const o={id:'AT-'+new Date().getFullYear()+'-'+String(Math.floor(1000+Math.random()*9000)),
  items:cart.map(c=>{const p=P(c.pid);return{pid:c.pid,name:p.name,img:p.img,size:c.size,qty:c.qty,price:p.price,wrap:c.wrap}}),
  sub:cartSub(),disc:discAmt(),ship:shipFee(),shipMode,total:grand(),coupon:coupon?coupon.code:'',
  addr:{...coData},pay:coData.pay,msg:coData.msg,status:0,times:[now,0,0,0,0],created:now};
 orders.unshift(o);store.set('atheer_orders',orders);
 DB.products.forEach(p=>{const it=o.items.find(x=>x.pid===p.id);if(it)p.stock=Math.max(0,p.stock-it.qty)});saveDB();
 cart=[];saveCart();coupon=null;store.del('atheer_coupon');coStep=1;
 go('#/success?o='+o.id); confetti();
}
function confetti(){const cols=['#C9A470','#B08D57','#F0E2C4','#8F6F3E','#fff'];
 for(let i=0;i<70;i++){const c=document.createElement('i');c.className='confetti';
 c.style.cssText=`right:${Math.random()*100}vw;background:${cols[i%5]};animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()*.8}s`;
 document.body.appendChild(c);setTimeout(()=>c.remove(),5200)}}
Pages.success=()=>{
 const o=orders.find(x=>x.id===param('o'))||orders[0];
 if(!o)return Pages.home();
 return `<div class="container"><div class="success rv in">
  <div class="ok-an"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m4.5 12.5 5 5 10-11"/></svg></div>
  <h2>تم استلام طلبك بنجاح 🎉</h2>
  <p>شكرًا لثقتك في أثير — سنبدأ بتجهيز قطعتك بعناية فائقة، وستصلك رسالة تأكيد قريبًا.</p>
  <div class="onum">${I.doc} رقم الطلب: <span dir="ltr">#${o.id}</span></div>
  <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
    <button class="btn gold" onclick="go('#/track?o=${o.id}')">تتبع الطلب</button>
    <button class="btn ghost" onclick="go('#/products')">متابعة التسوق</button>
  </div>
 </div></div>`;
};

/* ---- TRACKING ---- */
const TSTEPS=[['تم الطلب','bag'],['جار التجهيز','box'],['تم الشحن','truck'],['خرج للتوصيل','pin'],['تم التسليم','check']];
const TDESC=['تم استلام طلبك بنجاح','نقوم بتجهيز طلبك بعناية فائقة','تم شحن طلبك وهو في الطريق إليك','طلبك خرج الآن مع مندوب التوصيل','تم تسليم طلبك بنجاح. نتمنى أن ينال إعجابك'];
const dfmt=ts=>ts?new Date(ts).toLocaleDateString('ar-EG',{day:'numeric',month:'long'})+' · '+new Date(ts).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}):'';
Pages.track=()=>{
 const oid=param('o'), o=orders.find(x=>x.id===oid);
 const head=`<div class="trk-head rv in"><h2>${esc(DB.content.trackTitle)}</h2><p>${esc(DB.content.trackSub)}</p>
  <div class="trk-search"><input id="trkIn" placeholder="${esc(DB.content.trackPh)}" value="${esc(oid||'')}"><button class="btn gold" onclick="trkGo()">تتبع</button></div>
  ${orders.length&&!o?`<p style="margin-top:12px;font-size:12px">آخر طلباتك: ${orders.slice(0,3).map(x=>`<a href="#/track?o=${x.id}" style="color:var(--goldD);font-weight:700" dir="ltr">#${x.id}</a>`).join(' · ')}</p>`:''}
 </div>`;
 if(!o)return `<div class="container">${head}${oid?`<div class="empty">${I.srch}<b>لم نعثر على هذا الطلب</b><span>تأكدي من رقم الطلب وحاولي مرة أخرى</span></div>`:''}</div>`;
 const s=DB.settings;
 return `<div class="container">${head}
  <div style="text-align:center;margin-bottom:18px"><span class="onum">${I.doc} رقم الطلب: <span dir="ltr">#${o.id}</span></span></div>
  <div class="trk-steps rv in">${TSTEPS.map((t,i)=>`<div class="tstep ${o.status>=i?'done':''}"><span class="tic">${I[t[1]]}</span><b>${t[0]}</b><span>${dfmt(o.times[i])||'—'}</span></div>`).reverse().join('')}</div>
  <div class="trk-cols">
    <div class="panelC rv"><h4>تفاصيل الشحنة</h4>
      <div class="tl">${TSTEPS.map((t,i)=>`<div class="tl-item ${o.status>=i?'done':''}"><b>${t[0]}</b><p>${TDESC[i]}</p><span class="tim">${dfmt(o.times[i])||'قريبًا'}</span></div>`).slice(0,o.status+2).reverse().join('')}</div>
    </div>
    <div class="panelC rv d1"><h4>ملخص الطلب</h4>
      ${o.items.map(it=>`<div class="mini-item"><img src="${img(it.img)}"><div><b>${esc(it.name)}</b><span>${it.size?'المقاس: '+esc(it.size)+' · ':''}الكمية: ${it.qty}</span></div><span class="mp">${fmt(it.price*it.qty)} ${esc(s.currency)}</span></div>`).join('')}
      <div class="sumline" style="margin-top:8px"><span>تاريخ الطلب</span><span>${dfmt(o.created)}</span></div>
      <div class="sumline"><span>طريقة الشحن</span><span>${o.shipMode==='fast'?'شحن سريع':'شحن عادي'}</span></div>
      <div class="sumline"><span>عنوان التوصيل</span><span>${esc(o.addr.gov)} — ${esc(o.addr.city)}</span></div>
      <div class="sumline tot"><span>إجمالي الطلب</span><span>${fmt(o.total)} ${esc(s.currency)}</span></div>
      <button class="btn ghost full" style="margin-top:14px" onclick="window.open('https://wa.me/${s.whatsapp.replace(/\D/g,'')}','_blank')">${I.head} تواصلي معنا</button>
    </div>
  </div>
 </div>`;
};
function trkGo(){const v=$('#trkIn').value.trim().replace(/^#/,'');if(v)go('#/track?o='+encodeURIComponent(v))}

/* ---- SIZE GUIDE ---- */
let pxmm=store.get('atheer_pxmm',3.78);
const SIZEMAP=[[15,'4.5',47],[16,'5.5',50],[17,'6.5',53],[18,'8',57],[19,'9',60],[20,'10',63],[21,'11.5',66],[22,'12.5',69]];
Pages.size=()=>{
 return `<div class="container">
  <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><span>اعرفي مقاسك</span></div>
  <div class="sec-head rv in" style="margin-top:20px"><h2>${esc(DB.content.sizeTitle)}</h2><p>${esc(DB.content.sizeSub)}</p></div>
  <div class="sizer rv in">
    <div>
      <div class="ring-stage"><div id="ringCircle"></div></div>
      <div style="margin-top:16px"><input type="range" class="gold-range" id="sizeRange" min="140" max="220" value="${store.get('atheer_lastd',170)}" oninput="sizerDraw(this.value)"></div>
      <div class="cal-box"><b style="font-size:12.5px;color:var(--goldD)">معايرة الشاشة (اختياري لدقة أعلى)</b>
        <div class="cardline" id="calCard" style="width:${(85.6*pxmm).toFixed(0)}px;max-width:100%"></div>
        <input type="range" class="gold-range" min="2.2" max="6" step="0.02" value="${pxmm}" oninput="calSet(this.value)">
        <small>ضعي بطاقة بنكية على الشاشة وحركي المؤشر حتى يطابق المستطيل عرض البطاقة تمامًا</small>
      </div>
    </div>
    <div>
      <h3 style="font-size:19px;font-weight:800;margin-bottom:8px">كيف تقيسين؟</h3>
      <p style="color:var(--ink2);font-size:13.5px;margin-bottom:14px">ضعي خاتمك الحقيقي فوق الدائرة على الشاشة، ثم حركي المؤشر حتى تطابق الدائرة <b>القطر الداخلي</b> للخاتم تمامًا.</p>
      <div class="size-read">
        <div class="srd"><b id="srdSize">17</b><span>مقاس أثير</span></div>
        <div class="srd"><b id="srdUS">6.5</b><span>US</span></div>
        <div class="srd"><b id="srdEU">53</b><span>EU</span></div>
        <div class="srd"><b id="srdMM">17.0</b><span>القطر مم</span></div>
      </div>
      <button class="btn gold full" style="padding:15px" onclick="saveSize()">${I.check} هذا هو مقاسي</button>
      ${mySize?`<div class="points" style="margin-top:12px">مقاسك المحفوظ حاليًا: <b>${esc(mySize)}</b></div>`:''}
      <p style="font-size:11.5px;color:var(--muted);margin-top:12px">بعد الحفظ سنعرض لكِ تلقائيًا الخواتم المتوفرة بمقاسك فقط، ويمكنك إلغاء الفلتر في أي وقت.</p>
    </div>
  </div>
  <section class="sec tight"><div class="sec-head rv"><h2>${esc(DB.content.convTitle)}</h2></div>
    <div style="overflow-x:auto" class="rv"><table class="size-table"><tr><th>مقاس أثير</th><th>US</th><th>EU</th><th>القطر الداخلي (مم)</th><th>المحيط (مم)</th></tr>
    ${SIZEMAP.map(r=>`<tr id="szrow${r[0]}"><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[0]}.0</td><td>${(r[0]*3.1416).toFixed(1)}</td></tr>`).join('')}
    </table></div>
  </section>
  <section class="sec tight" style="padding-top:0"><div class="sec-head rv"><h2>${esc(DB.content.tipsTitle)}</h2></div>
    <div class="tips rv">
      ${DB.sizeTips.map(k=>`<div class="tip">${I[k.ic]||I.gem}<p><b>${esc(k.b)}</b> — ${esc(k.t)}</p></div>`).join('')}
    </div>
  </section>
 </div>`;
};
function sizerDraw(v){
 v=+v;store.set('atheer_lastd',v);
 const mm=v/10, px=mm*pxmm;
 const c=$('#ringCircle');if(c){c.style.width=px+'px';c.style.height=px+'px'}
 const us=((mm-11.63)/0.8128), eu=mm*3.1416, near=SIZEMAP.reduce((a,b)=>Math.abs(b[0]-mm)<Math.abs(a[0]-mm)?b:a);
 $('#srdMM').textContent=mm.toFixed(1); $('#srdSize').textContent=near[0];
 $('#srdUS').textContent=(Math.round(us*2)/2).toFixed(1); $('#srdEU').textContent=Math.round(eu);
 $$('.size-table tr').forEach(r=>r.classList.remove('me'));const row=$('#szrow'+near[0]);row&&row.classList.add('me');
}
function calSet(v){pxmm=+v;store.set('atheer_pxmm',pxmm);$('#calCard').style.width=(85.6*pxmm).toFixed(0)+'px';sizerDraw($('#sizeRange').value)}
function saveSize(){mySize=$('#srdSize').textContent;store.set('atheer_size',mySize);toast('تم حفظ مقاسك ('+mySize+') — سنعرض لكِ المنتجات المناسبة ✦');listState.useMySize=true;go('#/products?cat=c_rings')}

/* ---- ABOUT ---- */
const ABOUTR={
 strip(A){return `<section class="sec tight"><div class="about-strip rv in">
   <div class="txt"><div class="eyebrow">${esc(A.eyebrow)}</div><h3>${esc(A.t).replace('…','<i>…</i>')}</h3>
   <p>${esc(A.p)}</p>
   <button class="btn gold" onclick="go('#/products')">${esc(A.btn)}</button></div>
   <div class="im ph"><img src="${img(A.img)}" alt="ATHEER"></div>
 </div></section>`},
 vals(A){return `<section class="sec tight"><div class="sec-head rv"><h2>${esc(A.valsTitle)}</h2></div>
  <div class="vals rv">
   ${A.vals.map(v=>`<div class="val">${I[v.ic]||I.gem}<b>${esc(v.t)}</b><span>${esc(v.s)}</span></div>`).join('')}
  </div>
 </section>`},
 craft(A){return `<section class="sec tight"><div class="split rv">
   <div class="im ph"><img src="${img(A.craftImg)}" alt=""></div>
   <div><div class="eyebrow">${esc(A.craftEyebrow)}</div><h3>${esc(A.craftT)}</h3>
   <p>${esc(A.craftP)}</p>
   <a class="lnk" href="#/products">${esc(A.craftLink)}</a></div>
 </div></section>`},
 vision(A){return `<section class="sec tight"><div class="split rv">
   <div><div class="eyebrow">${esc(A.visionEyebrow)}</div><h3>${esc(A.visionT)}</h3>
   <p>${esc(A.visionP)}</p>
   <a class="lnk" href="#/about">${esc(A.visionLink)}</a></div>
   <div class="im ph"><img src="${img(A.visionImg)}" alt=""></div>
 </div></section>`},
 stats(A){return `<section class="sec tight"><div class="stats rv" id="statsRow">
   ${DB.stats.map(s=>`<div class="stat"><b data-n="${esc(s.n)}">0<i>${esc(s.x)}</i></b><span>${esc(s.t)}</span></div>`).join('')}
 </div></section>`}
};
Pages.about=()=>{const A=DB.aboutPage;
 return `<div class="container">
 <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><span>عن أثير</span></div>
 ${A.order.map(k=>ABOUTR[k]&&!A.off[k]?`<div data-ord="DB.aboutPage.order:${k}">${ABOUTR[k](A)}</div>`:'').join('')}
</div>`};
function mountCounters(){
 const row=$('#statsRow');if(!row||!window.IntersectionObserver)return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.disconnect();
  $$('#statsRow b').forEach(b=>{const raw=b.dataset.n, num=parseFloat(raw.replace(/,/g,''))||0, dec=raw.includes('.'), t0=performance.now();
   const step=t=>{const k=Math.min(1,(t-t0)/1500),v=num*(1-Math.pow(1-k,3));
    b.childNodes[0].textContent=dec?v.toFixed(1):Math.round(v).toLocaleString('en-US');
    if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
 }),{threshold:.4});io.observe(row);
}

/* ---- CONTACT / FAQ / ACCOUNT ---- */
Pages.contact=()=>{const s=DB.settings;return `<div class="container">
 <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><span>تواصلي معنا</span></div>
 <h1 class="page-title">${esc(DB.content.contactTitle)}</h1><p class="page-sub">${esc(DB.content.contactSub)}</p>
 <div class="contact-grid" style="margin-top:24px">
  <div class="rv in">
   <a class="cinfo-card" href="https://wa.me/${s.whatsapp.replace(/\D/g,'')}" target="_blank"><span class="ic">${I.wa}</span><div><b>واتساب</b><span>${esc(s.phone)}</span></div></a>
   <a class="cinfo-card" href="tel:${esc(s.phone)}"><span class="ic">${I.phone}</span><div><b>اتصلي بنا</b><span>${esc(s.phone)}</span></div></a>
   <a class="cinfo-card" href="mailto:${esc(s.email)}"><span class="ic">${I.mail}</span><div><b>البريد الإلكتروني</b><span>${esc(s.email)}</span></div></a>
   <div class="cinfo-card"><span class="ic">${I.ig}</span><div><b>تابعينا</b><span>${esc(s.instagram)} · تيك توك · فيسبوك</span></div></div>
   <div class="map-ph">${DB.content.mapImg?`<img src="${img(DB.content.mapImg)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit">`:""}${I.pin}<span>${esc(s.address)}</span></div>
  </div>
  <div class="co-card rv in d1"><h3>${esc(DB.content.formTitle)}</h3><p class="hint">${esc(DB.content.formHint)}</p>
   <div class="frow"><div class="fld"><label>الاسم</label><input placeholder="اسمك"></div><div class="fld"><label>رقم الموبايل</label><input placeholder="01xxxxxxxxx" dir="ltr" style="text-align:right"></div></div>
   <div class="fld"><label>الموضوع</label><select><option>استفسار عن منتج</option><option>حالة طلب</option><option>استرجاع / استبدال</option><option>اقتراح</option><option>أخرى</option></select></div>
   <div class="fld"><label>رسالتك</label><textarea placeholder="اكتبي رسالتك هنا…"></textarea></div>
   <button class="btn gold full" onclick="toast(DB.content.formOk);this.closest('.co-card').querySelectorAll('input,textarea').forEach(x=>x.value='')">إرسال الرسالة</button>
  </div>
 </div></div>`};
Pages.faq=()=>`<div class="container">
 <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><span>الأسئلة الشائعة</span></div>
 <div class="sec-head rv in" style="margin-top:18px"><h2>${esc(DB.content.faqTitle)}</h2><p>${esc(DB.content.faqSub)}</p></div>
 <div class="faq acc rv in">${DB.faqs.map(f=>`<div class="acc-item"><button class="acc-h" onclick="accTog(this)">${esc(f.q)} ${I.chev}</button><div class="acc-body"><div class="in">${esc(f.a)}</div></div></div>`).join('')}</div>
 <div style="text-align:center;margin:34px 0"><p style="color:var(--muted);font-size:13.5px;margin-bottom:12px">لم تجدي إجابتك؟</p><button class="btn ghost" onclick="go('#/contact')">تواصلي معنا</button></div>
</div>`;
Pages.account=()=>{
 const a=store.get('atheer_addr',{});
 return `<div class="container">
 <div class="crumb"><a href="#/home">الرئيسية</a><i>‹</i><span>حسابي</span></div>
 <h1 class="page-title">أهلًا ${esc(a.name?a.name.split(' ')[0]:'بكِ')} ✦</h1><p class="page-sub">إدارة طلباتك وبياناتك</p>
 <div class="tabs" style="margin-top:18px">
  <button class="on" onclick="acctTab(0,this)">طلباتي</button><button onclick="acctTab(1,this)">بياناتي وعنواني</button><button onclick="acctTab(2,this)">مقاسي</button>
 </div>
 <div id="acctBody"></div></div>`;
};
function acctTab(i,btn){
 if(btn){$$('.tabs button').forEach(b=>b.classList.remove('on'));btn.classList.add('on')}
 const a=store.get('atheer_addr',{});
 const bodies=[
  orders.length?orders.map(o=>`<div class="order-row"><div><b dir="ltr">#${o.id}</b><div style="font-size:11.5px;color:var(--muted)">${dfmt(o.created)} · ${o.items.length} قطعة</div></div><span class="st">${TSTEPS[o.status][0]}</span><b>${fmt(o.total)} ${esc(DB.settings.currency)}</b><button class="btn soft xs" onclick="go('#/track?o=${o.id}')">تتبع</button></div>`).join(''):`<div class="wl-empty empty">${I.bag}<b>لا توجد طلبات بعد</b><div style="margin-top:14px"><button class="btn gold sm" onclick="go('#/products')">ابدئي التسوق</button></div></div>`,
  `<div class="acct-card"><div class="frow"><div class="fld"><label>الاسم</label><input value="${esc(a.name||'')}" id="acN"></div><div class="fld"><label>الموبايل</label><input value="${esc(a.phone||'')}" id="acP" dir="ltr" style="text-align:right"></div></div>
   <div class="frow"><div class="fld"><label>المحافظة</label><select id="acG"><option value="">—</option>${GOVS.map(g=>`<option ${a.gov===g?'selected':''}>${g}</option>`).join('')}</select></div><div class="fld"><label>المدينة</label><input value="${esc(a.city||'')}" id="acC"></div></div>
   <div class="fld"><label>العنوان</label><textarea id="acA">${esc(a.addr||'')}</textarea></div>
   <button class="btn gold" onclick="store.set('atheer_addr',{name:$('#acN').value,phone:$('#acP').value,gov:$('#acG').value,city:$('#acC').value,addr:$('#acA').value,save:true,pay:'cod',msg:''});coData=store.get('atheer_addr',coData);toast('تم حفظ بياناتك')">حفظ البيانات</button></div>`,
  `<div class="acct-card" style="text-align:center">${mySize?`<p style="margin-bottom:8px">مقاس خاتمك المحفوظ</p><div class="srd" style="display:inline-block;background:var(--card);border:1px solid var(--goldSoft);border-radius:14px;padding:14px 30px"><b style="font-size:30px;color:var(--goldD)">${esc(mySize)}</b></div><div style="margin-top:16px"><button class="btn ghost sm" onclick="go('#/size')">إعادة القياس</button> <button class="btn soft sm" onclick="mySize='';store.del('atheer_size');acctTab(2)">حذف المقاس</button></div>`:`<p style="color:var(--muted);margin-bottom:14px">لم تحفظي مقاسك بعد</p><button class="btn gold" onclick="go('#/size')">${I.ring} اعرفي مقاسك الآن</button>`}</div>`
 ];
 $('#acctBody').innerHTML=bodies[i];
}

/* ================= ADMIN PANEL ================= */
function fileToData(file,max,cb){
 const r=new FileReader();
 r.onload=e=>{const im=new Image();im.onload=()=>{
   const k=Math.min(1,(max||1100)/Math.max(im.width,im.height));
   const cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);
   cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
   cb(cv.toDataURL('image/jpeg',.82));
 };im.src=e.target.result};
 r.readAsDataURL(file);
}
const uplBox=(id,val,label)=>`<div class="upl">
  <img class="prev" id="${id}Prev" src="${img(val)||''}" onerror="this.style.opacity=.15">
  <div><label class="upl-bt">${I.up} ${label||'رفع صورة'}<input type="file" accept="image/*" hidden onchange="Admin.upl(this,'${id}')"></label>
  <small>JPG / PNG — يتم ضغط الصورة تلقائيًا</small>
  ${val?`<button class="btn xs soft" style="margin-top:6px" onclick="Admin.uplClear('${id}')">إزالة الصورة</button>`:''}</div></div>`;

const Admin={
 tab:'dash', ep:null, ec:null, imgTmp:{},
 NAV:[['dash','نظرة عامة','dash'],['products','المنتجات','tag'],['cats','الأقسام','grid'],['home','الصفحة الرئيسية','home'],['sections','منشئ الأقسام','plus'],['offers','العروض والخصومات','star'],['pages','نصوص الصفحات','edit'],['footer','الفوتر والصفحات','pin'],['orders','الطلبات','box'],['look','المظهر والألوان','palette'],['settings','إعدادات الموقع','doc'],['data','نسخ احتياطي','data']],
 open(){$('#admin').classList.add('show');document.body.classList.add('lock');Admin.tab='dash';Admin.render()},
 close(){$('#admin').classList.remove('show');document.body.classList.remove('lock');applyTheme();renderChrome();render()},
 go(t){Admin.tab=t;Admin.ep=null;Admin.ec=null;Admin.render();$('#adSide').classList.remove('open');$('#adMain').scrollTop=0},
 render(){
  $('#adNav').innerHTML=Admin.NAV.map(n=>`<button class="${Admin.tab===n[0]?'on':''}" onclick="Admin.go('${n[0]}')">${I[n[2]]} ${n[1]}</button>`).join('');
  const T={dash:Admin.vDash,products:Admin.vProducts,cats:Admin.vCats,home:Admin.vHome,sections:Admin.vSections,offers:Admin.vOffers,pages:Admin.vPages,footer:Admin.vFooter,orders:Admin.vOrders,look:Admin.vLook,settings:Admin.vSettings,data:Admin.vData};
  $('#adMain').innerHTML=`<div class="ad-top"><div><h2>${Admin.NAV.find(n=>n[0]===Admin.tab)[1]}</h2><div class="sub">التعديلات تُحفظ وتظهر في الموقع فورًا</div></div>
   <div style="display:flex;gap:8px"><button class="ad-close ad-burger" style="display:none" onclick="$('#adSide').classList.toggle('open')">القائمة</button>
   <button class="ad-close" style="background:var(--gold);color:#2B2118;border-color:transparent" onclick="Admin.startLive()">${I.edit} التعديل المباشر</button><button class="ad-close" onclick="Admin.close()">${I.x} إغلاق ومعاينة الموقع</button></div></div>`+(T[Admin.tab]||T.dash)();
  if(Admin.tab==='products'&&Admin.ep)Admin.drawGal();
 },
 save(msg){saveDB();applyTheme();renderChrome();toast(msg||'تم الحفظ بنجاح ✓')},
 upl(inp,id){const f=inp.files[0];if(!f)return;
  fileToData(f,id.startsWith('hero')||id.startsWith('ban')||id.startsWith('logo')?1400:1000,d=>{
   Admin.imgTmp[id]=d;const pv=$('#'+id+'Prev');if(pv){pv.src=d;pv.style.opacity=1}
   Admin.uplApply(id,d);
  })},
 uplClear(id){Admin.imgTmp[id]='';Admin.uplApply(id,'');const pv=$('#'+id+'Prev');if(pv)pv.src=''},
 uplApply(id,d){
  if(id==='epImg'&&Admin.ep)Admin.ep.img=d;
  else if(id==='epHov'&&Admin.ep)Admin.ep.hover=d;
  else if(id==='epGal'&&Admin.ep){if(d){Admin.ep.gallery.push(d);Admin.drawGal()}}
  else if(id==='ecImg'&&Admin.ec)Admin.ec.img=d;
  else if(id==='heroImgU'){DB.hero.img=d;Admin.save('تم تحديث صورة الهيرو')}
  else if(id==='aboutImgU'){DB.aboutStrip.img=d;Admin.save()}
  else if(id==='logoU'){DB.settings.logo=d;Admin.save('تم تحديث الشعار')}
  else if(id.startsWith('banU')){DB.banners[+id.slice(4)].img=d;Admin.save('تم تحديث صورة البانر')}
  else if(id.startsWith('igU')){DB.insta[+id.slice(3)]=d;Admin.save('تم تحديث صورة إنستجرام')}
  else if(id==='mapU'){DB.content.mapImg=d;Admin.save('تم تحديث صورة الخريطة')}
  else if(id==='csImg'&&Admin.cs){Admin.cs.data.img=d}
  else if(id==='apImgU'){DB.aboutPage.img=d;Admin.save()}
  else if(id==='apCraftU'){DB.aboutPage.craftImg=d;Admin.save()}
  else if(id==='apVisionU'){DB.aboutPage.visionImg=d;Admin.save()}
 },

 /* ---- dashboard ---- */
 vDash(){
  const rev=orders.reduce((a,o)=>a+o.total,0);
  return `<div class="ad-grid4">
   <div class="ad-stat"><b>${DB.products.length}</b><span>منتج</span></div>
   <div class="ad-stat"><b>${DB.cats.length}</b><span>قسم</span></div>
   <div class="ad-stat"><b>${orders.length}</b><span>طلب</span></div>
   <div class="ad-stat"><b>${fmt(rev)}</b><span>إجمالي المبيعات (${esc(DB.settings.currency)})</span></div>
  </div>
  <div class="ad-card"><h3>إجراءات سريعة</h3>
   <div style="display:flex;gap:10px;flex-wrap:wrap">
    <button class="btn gold sm" onclick="Admin.go('products');Admin.prodForm()">${I.plus} إضافة قطعة جديدة</button>
    <button class='btn soft sm' onclick="Admin.go('offers')">${I.star} إدارة الخصومات</button>
    <button class="btn soft sm" onclick="Admin.go('cats')">${I.grid} إدارة الأقسام</button>
    <button class="btn soft sm" onclick="Admin.go('home')">${I.home} تعديل الصفحة الرئيسية</button>
    <button class="btn soft sm" onclick="Admin.go('look')">${I.palette} تغيير الألوان</button>
   </div></div>
  <div class="ad-card"><h3>آخر الطلبات</h3>
   ${orders.length?`<table class="ad-table"><tr><th>رقم الطلب</th><th>العميلة</th><th>الإجمالي</th><th>الحالة</th></tr>
   ${orders.slice(0,5).map(o=>`<tr><td dir="ltr">#${o.id}</td><td>${esc(o.addr.name)}</td><td>${fmt(o.total)} ${esc(DB.settings.currency)}</td><td>${TSTEPS[o.status][0]}</td></tr>`).join('')}</table>`
   :'<div class="ad-empty">لا توجد طلبات بعد — جربي إتمام طلب من الموقع لتجربة دورة الطلب كاملة</div>'}</div>
  <div class="ad-card"><h3>مرحبًا بك في لوحة تحكم أثير ✦</h3>
   <p style="font-size:13px;color:#C9BBA0;line-height:2">من هنا تتحكم في <b style="color:#E7C88D">كل تفصيلة</b> بالموقع: أضف منتجات بصور من جهازك وحدد أسعارها بالجنيه وأقسامها ومقاساتها وصور المعرض، عدّل الهيرو والبانرات والألوان والنصوص وبيانات التواصل والشحن والكوبونات، وتابع الطلبات وغيّر حالتها لتظهر في صفحة التتبع. لا تنسَ تصدير نسخة احتياطية من تبويب "نسخ احتياطي".</p></div>`;
 },

 /* ---- products ---- */
 vProducts(){
  if(Admin.ep)return Admin.vProdForm();
  return `<div class="ad-card"><h3>كل المنتجات (${DB.products.length})
    <button class="btn gold sm" onclick="Admin.prodForm()">${I.plus} إضافة قطعة جديدة</button></h3>
   <div style="overflow-x:auto"><table class="ad-table"><tr><th>الصورة</th><th>الاسم</th><th>السعر</th><th>الأقسام</th><th>المخزون</th><th>الحالة</th><th></th></tr>
   ${DB.products.map(p=>`<tr>
     <td><img src="${img(p.img)}"></td>
     <td><b style="color:#F0E2C4">${esc(p.name)}</b>${p.badge?`<div style="font-size:10px;color:#D9B769">${esc(p.badge)}</div>`:''}</td>
     <td>${fmt(p.price)}${p.old>p.price?` <s style="color:#8A7757">${fmt(p.old)}</s>`:''}</td>
     <td style="font-size:11px">${p.cats.map(catName).filter(Boolean).join('، ')||'—'}</td>
     <td>${p.stock}</td>
     <td><span class="tgl ${p.active?'on':''}" title="إظهار/إخفاء" onclick="Admin.togActive('${p.id}')"></span></td>
     <td><div class="ad-act">
       <button title="تعديل" onclick="Admin.prodForm('${p.id}')">${I.edit}</button>
       <button title="نسخ" onclick="Admin.dupProd('${p.id}')">${I.copy}</button>
       <button class="dl" title="حذف" onclick="Admin.delProd('${p.id}')">${I.trash}</button>
     </div></td></tr>`).join('')}
   </table></div></div>`;
 },
 togActive(id){const p=P(id);p.active=!p.active;Admin.save(p.active?'تم إظهار المنتج':'تم إخفاء المنتج');Admin.render()},
 dupProd(id){const p=P(id);const n=JSON.parse(JSON.stringify(p));n.id=uid('p');n.name=p.name+' (نسخة)';DB.products.unshift(n);Admin.save('تم نسخ المنتج');Admin.render()},
 delProd(id){if(!confirm('هل أنت متأكد من حذف هذا المنتج نهائيًا؟'))return;DB.products=DB.products.filter(p=>p.id!==id);Admin.save('تم حذف المنتج');Admin.render()},
 prodForm(id){
  Admin.ep=id?JSON.parse(JSON.stringify(P(id))):{id:uid('p'),name:'',desc:'',price:0,old:0,cats:[],badge:'',img:'',hover:'',gallery:[],sizes:[],colors:['ذهبي'],material:'ذهب عيار 18 مطلي',weight:'',water:true,origin:'مصر',stock:10,rating:5,rev:0,flags:{featured:false,best:false,newArr:true,offer:false},active:true,_new:!id};
  Admin.tab='products';Admin.render();
 },
 vProdForm(){
  const p=Admin.ep;
  return `<div class="ad-card"><h3>${p._new?'إضافة قطعة جديدة':'تعديل: '+esc(p.name)}
    <button class="btn soft sm" onclick="Admin.ep=null;Admin.render()">→ رجوع للقائمة</button></h3>
   <div class="ad-grid2">
    <div class="afld"><label>اسم القطعة *</label><input id="pfName" value="${esc(p.name)}" placeholder="مثال: خاتم انسيابي ذهبي"></div>
    <div class="afld"><label>الشارة Badge</label><select id="pfBadge">
      ${['','جديد','الأكثر مبيعًا','حصري','خصم خاص'].map(b=>`<option value="${b}" ${p.badge===b?'selected':''}>${b||'بدون شارة'}</option>`).join('')}</select></div>
   </div>
   <div class="afld"><label>الوصف</label><textarea id="pfDesc" placeholder="وصف قصير جذاب يظهر في صفحة المنتج…">${esc(p.desc)}</textarea></div>
   <div class="ad-grid3">
    <div class="afld"><label>السعر (${esc(DB.settings.currency)}) *</label><input type="number" id="pfPrice" value="${p.price||''}"></div>
    <div class="afld"><label>السعر قبل الخصم</label><input type="number" id="pfOld" value="${p.old||''}"><small>اتركيه فارغًا إن لم يوجد خصم</small></div>
    <div class="afld"><label>المخزون (عدد القطع)</label><input type="number" id="pfStock" value="${p.stock}"></div>
   </div>
   <div class="afld"><label>الأقسام (يمكن اختيار أكثر من قسم)</label>
    <div class="cat-checks">${DB.cats.map(c=>`<label><input type="checkbox" value="${c.id}" ${p.cats.includes(c.id)?'checked':''} onchange="Admin.epCat(this)"> ${esc(c.name)}</label>`).join('')}</div></div>
   <div class="afld"><label>أماكن الظهور بالصفحة الرئيسية</label>
    <div class="cat-checks">
     <label><input type="checkbox" ${p.flags.featured?'checked':''} onchange="Admin.ep.flags.featured=this.checked"> منتجات مميزة</label>
     <label><input type="checkbox" ${p.flags.best?'checked':''} onchange="Admin.ep.flags.best=this.checked"> الأكثر مبيعًا</label>
     <label><input type="checkbox" ${p.flags.newArr?'checked':''} onchange="Admin.ep.flags.newArr=this.checked"> وصل حديثًا</label>
     <label><input type="checkbox" ${p.flags.offer?'checked':''} onchange="Admin.ep.flags.offer=this.checked"> صفحة العروض</label>
    </div></div>
  </div>
  <div class="ad-card"><h3>الصور</h3>
   <div class="ad-grid2">
    <div class="afld"><label>الصورة الأساسية * (تظهر في الكروت والصفحة)</label>${uplBox('epImg',p.img,'رفع الصورة الأساسية')}</div>
    <div class="afld"><label>صورة الـ Hover (تظهر عند مرور الماوس — اختياري)</label>${uplBox('epHov',p.hover,'رفع صورة الهوفر')}</div>
   </div>
   <div class="afld"><label>صور المعرض الجانبية (Gallery)</label>
     <label class="upl-bt" style="display:inline-flex">${I.plus} إضافة صورة للمعرض<input type="file" accept="image/*" hidden multiple onchange="[...this.files].forEach(f=>fileToData(f,1000,d=>{Admin.ep.gallery.push(d);Admin.drawGal()}))"></label>
     <div class="gal-mini" id="epGalList"></div>
     <small>أول صورة في المعرض هي التي تفتح افتراضيًا. اسحبي الترتيب بالحذف والإضافة.</small></div>
  </div>
  <div class="ad-card"><h3>المقاسات والألوان والمواصفات</h3>
   <div class="ad-grid2">
    <div class="afld"><label>المقاسات المتاحة</label>${Admin.chipsEd('sizes','مثال: 17 ثم Enter')}</div>
    <div class="afld"><label>الألوان</label>${Admin.chipsEd('colors','مثال: ذهبي ثم Enter')}</div>
   </div>
   <div class="ad-grid3">
    <div class="afld"><label>الخامة</label><input id="pfMat" value="${esc(p.material)}"></div>
    <div class="afld"><label>الوزن</label><input id="pfWt" value="${esc(p.weight)}" placeholder="2.3 جرام"></div>
    <div class="afld"><label>بلد الصنع</label><input id="pfOr" value="${esc(p.origin)}"></div>
   </div>
   <div class="ad-grid3">
    <div class="afld"><label>مقاوم للماء</label><select id="pfWater"><option value="1" ${p.water?'selected':''}>نعم</option><option value="0" ${!p.water?'selected':''}>لا</option></select></div>
    <div class="afld"><label>التقييم (1-5)</label><input type="number" step="0.1" min="1" max="5" id="pfRate" value="${p.rating}"></div>
    <div class="afld"><label>عدد المراجعات</label><input type="number" id="pfRev" value="${p.rev}"></div>
   </div>
  </div>
  <div style="display:flex;gap:10px;flex-wrap:wrap">
   <button class="btn gold" style="padding:14px 34px" onclick="Admin.saveProd()">${I.check} حفظ القطعة</button>
   <button class="btn soft" onclick="Admin.ep=null;Admin.render()">إلغاء</button>
   ${!p._new?`<button class="btn" style="background:#5c3325;color:#F3D9CE;margin-right:auto" onclick="Admin.delProd('${p.id}');Admin.ep=null">${I.trash} حذف المنتج</button>`:''}
  </div>`;
 },
 epCat(cb){const a=Admin.ep.cats,i=a.indexOf(cb.value);cb.checked?(i<0&&a.push(cb.value)):(i>-1&&a.splice(i,1))},
 chipsEd(key,ph){
  return `<div class="chips-edit" id="ce_${key}" onclick="this.querySelector('input').focus()">
   ${Admin.ep[key].map((s,i)=>`<span class="ce">${esc(s)}<button onclick="event.stopPropagation();Admin.ep['${key}'].splice(${i},1);Admin.reChips('${key}')">×</button></span>`).join('')}
   <input placeholder="${ph}" onkeydown="if(event.key==='Enter'){event.preventDefault();const v=this.value.trim();if(v){Admin.ep['${key}'].push(v);Admin.reChips('${key}')}}"></div>`;
 },
 reChips(key){const host=$('#ce_'+key).parentNode;host.innerHTML='<label>'+host.querySelector('label').innerHTML+'</label>'+Admin.chipsEd(key,'أضيفي ثم Enter');host.querySelector('input').focus()},
 drawGal(){const g=$('#epGalList');if(!g||!Admin.ep)return;
  g.innerHTML=Admin.ep.gallery.map((s,i)=>`<div class="g"><img src="${img(s)}"><button onclick="Admin.ep.gallery.splice(${i},1);Admin.drawGal()">×</button></div>`).join('')||'<small style="color:#8A7757">لا توجد صور معرض بعد</small>'},
 saveProd(){
  const p=Admin.ep;
  p.name=$('#pfName').value.trim(); p.desc=$('#pfDesc').value.trim(); p.badge=$('#pfBadge').value;
  p.price=+$('#pfPrice').value||0; p.old=+$('#pfOld').value||0; p.stock=+$('#pfStock').value||0;
  p.material=$('#pfMat').value; p.weight=$('#pfWt').value; p.origin=$('#pfOr').value;
  p.water=$('#pfWater').value==='1'; p.rating=Math.min(5,Math.max(1,+$('#pfRate').value||5)); p.rev=+$('#pfRev').value||0;
  if(!p.name){toast('اكتبي اسم القطعة أولًا','warn');return}
  if(!p.price){toast('حددي سعر القطعة','warn');return}
  if(!p.img){toast('ارفعي الصورة الأساسية للقطعة','warn');return}
  if(!p.gallery.length)p.gallery=[p.img];
  if(p._new){delete p._new;DB.products.unshift(p)}
  else{const i=DB.products.findIndex(x=>x.id===p.id);DB.products[i]=p}
  Admin.ep=null;Admin.save('تم حفظ القطعة بنجاح ✓ وظهرت في الموقع');Admin.render();
 },

 /* ---- categories ---- */
 vCats(){
  if(Admin.ec)return Admin.vCatForm();
  return `<div class="ad-card"><h3>الأقسام (${DB.cats.length})
    <button class="btn gold sm" onclick="Admin.catForm()">${I.plus} إضافة قسم جديد</button></h3>
   <div style="overflow-x:auto"><table class="ad-table"><tr><th>الصورة</th><th>اسم القسم</th><th>عدد المنتجات</th><th>يظهر بالموقع</th><th></th></tr>
   ${DB.cats.map(c=>`<tr>
     <td><img src="${img(c.img)}"></td>
     <td><b style="color:#F0E2C4">${esc(c.name)}</b></td>
     <td>${DB.products.filter(p=>p.cats.includes(c.id)).length} قطعة</td>
     <td><span class="tgl ${c.show!==false?'on':''}" onclick="Admin.togCat('${c.id}')"></span></td>
     <td><div class="ad-act">
       <button title="تعديل" onclick="Admin.catForm('${c.id}')">${I.edit}</button>
       <button class="dl" title="حذف" onclick="Admin.delCat('${c.id}')">${I.trash}</button>
     </div></td></tr>`).join('')}
   </table></div>
   <div class="ad-empty" style="margin-top:14px">القسم المخفي لا يظهر في القائمة أو الصفحة الرئيسية، لكن منتجاته تظل موجودة.</div></div>`;
 },
 togCat(id){const c=C(id);c.show=c.show===false;Admin.save(c.show?'تم إظهار القسم':'تم إخفاء القسم');Admin.render()},
 catForm(id){Admin.ec=id?JSON.parse(JSON.stringify(C(id))):{id:uid('c'),name:'',img:'',show:true,_new:true};Admin.render()},
 vCatForm(){const c=Admin.ec;
  return `<div class="ad-card" style="max-width:620px"><h3>${c._new?'إضافة قسم جديد':'تعديل: '+esc(c.name)}
    <button class="btn soft sm" onclick="Admin.ec=null;Admin.render()">→ رجوع</button></h3>
   <div class="afld"><label>اسم القسم *</label><input id="cfName" value="${esc(c.name)}" placeholder="مثال: الخلاخيل"></div>
   <div class="afld"><label>صورة القسم *</label>${uplBox('ecImg',c.img,'رفع صورة القسم')}</div>
   <div class="cat-checks" style="margin-bottom:18px"><label><input type="checkbox" id="cfShow" ${c.show!==false?'checked':''}> يظهر في الموقع والقائمة الرئيسية</label></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap">
    <button class="btn gold" style="padding:14px 34px" onclick="Admin.saveCat()">${I.check} حفظ القسم</button>
    <button class="btn soft" onclick="Admin.ec=null;Admin.render()">إلغاء</button>
    ${!c._new?`<button class="btn" style="background:#5c3325;color:#F3D9CE;margin-right:auto" onclick="Admin.delCat('${c.id}');Admin.ec=null">${I.trash} حذف القسم</button>`:''}
   </div></div>`;
 },
 saveCat(){const c=Admin.ec;
  c.name=$('#cfName').value.trim();c.show=$('#cfShow').checked;
  if(!c.name){toast('اكتبي اسم القسم أولًا','warn');return}
  if(!c.img){toast('ارفعي صورة للقسم','warn');return}
  if(c._new){delete c._new;DB.cats.push(c)}
  else{const i=DB.cats.findIndex(x=>x.id===c.id);DB.cats[i]=c}
  Admin.ec=null;Admin.save('تم حفظ القسم ✓');Admin.render();
 },
 delCat(id){if(!confirm('حذف هذا القسم؟ سيُزال من كل المنتجات المرتبطة به (دون حذف المنتجات).'))return;
  DB.cats=DB.cats.filter(c=>c.id!==id);
  DB.products.forEach(p=>{p.cats=p.cats.filter(x=>x!==id)});
  Admin.save('تم حذف القسم');Admin.render();
 },

 /* ---- home editor ---- */
 SEC_L:{features:'شريط المزايا',collections:'تسوقي حسب القسم',featured:'المنتجات المميزة',banners:'البانرات الترويجية',best:'الأكثر مبيعًا',newArr:'وصل حديثًا',about:'قسم "عن أثير"',reviews:'آراء العميلات',instagram:'شبكة إنستجرام',newsletter:'النشرة البريدية'},
 vHome(){
  const h=DB.hero, _oe=new Date(DB.offerEnd).getTime()||Date.now(), dt=new Date(_oe-(new Date().getTimezoneOffset()*60000)).toISOString().slice(0,16);
  return `
  <div class="ad-card"><h3>قسم الهيرو (أعلى الصفحة)</h3>
   <div class="ad-grid2">
    <div class="afld"><label>العنوان الرئيسي</label><input value="${esc(h.title)}" oninput="DB.hero.title=this.value"></div>
    <div class="afld"><label>العنوان الفرعي</label><input value="${esc(h.sub)}" oninput="DB.hero.sub=this.value"></div>
    <div class="afld"><label>نص الزر الأول</label><input value="${esc(h.btn1)}" oninput="DB.hero.btn1=this.value"></div>
    <div class="afld"><label>نص الزر الثاني</label><input value="${esc(h.btn2)}" oninput="DB.hero.btn2=this.value"></div>
   </div>
   <div class="afld"><label>صورة الهيرو</label>${uplBox('heroImgU',h.img,'رفع صورة الهيرو')}</div>
   <div class="afld"><label>تعتيم الصورة: <b id="ovVal" style="color:#E7C88D">${h.overlay}%</b></label>
    <input type="range" min="20" max="85" value="${h.overlay}" oninput="DB.hero.overlay=+this.value;$('#ovVal').textContent=this.value+'%'"></div>
   <button class="btn gold sm" onclick="Admin.save('تم حفظ الهيرو ✓')">${I.check} حفظ الهيرو</button></div>

  <div class="ad-card"><h3>شريط المزايا (${DB.features.length})
    <button class="btn soft sm" onclick="DB.features.push({ic:'gem',t:'ميزة جديدة',s:'وصف قصير'});Admin.render()">${I.plus} إضافة ميزة</button></h3>
   ${DB.features.map((f,i)=>`<div class="rep-item"><div class="rep-h"><span>ميزة ${i+1}</span>
     <button class="btn soft xs" onclick="DB.features.splice(${i},1);Admin.render()">${I.trash} إزالة</button></div>
    <div class="ad-grid3">
     <div class="afld"><label>الأيقونة</label><select onchange="DB.features[${i}].ic=this.value">
      ${['gift','head','cash','shield','truck','gem','star','box','ring','scale','heart','check'].map(k=>`<option value="${k}" ${f.ic===k?'selected':''}>${k}</option>`).join('')}</select></div>
     <div class="afld"><label>العنوان</label><input value="${esc(f.t)}" oninput="DB.features[${i}].t=this.value"></div>
     <div class="afld"><label>الوصف</label><input value="${esc(f.s)}" oninput="DB.features[${i}].s=this.value"></div>
    </div></div>`).join('')}
   <button class="btn gold sm" onclick="Admin.save('تم حفظ المزايا ✓')">${I.check} حفظ المزايا</button></div>

  <div class="ad-card"><h3>البانرات الترويجية (${DB.banners.length})
    <button class="btn soft sm" onclick="DB.banners.push({img:'',t:'عنوان البانر',s:'نص فرعي',btn:'تسوقي الآن',link:'#/products',big:''});Admin.render()">${I.plus} إضافة بانر</button></h3>
   ${DB.banners.map((b,i)=>`<div class="rep-item"><div class="rep-h"><span>بانر ${i+1}</span>
     <button class="btn soft xs" onclick="DB.banners.splice(${i},1);Admin.render()">${I.trash} إزالة</button></div>
    ${uplBox('banU'+i,b.img,'صورة البانر')}
    <div class="ad-grid2" style="margin-top:10px">
     <div class="afld"><label>العنوان</label><input value="${esc(b.t)}" oninput="DB.banners[${i}].t=this.value"></div>
     <div class="afld"><label>النص الفرعي</label><input value="${esc(b.s)}" oninput="DB.banners[${i}].s=this.value"></div>
     <div class="afld"><label>نص الزر</label><input value="${esc(b.btn)}" oninput="DB.banners[${i}].btn=this.value"></div>
     <div class="afld"><label>رابط الزر</label><input dir="ltr" value="${esc(b.link)}" oninput="DB.banners[${i}].link=this.value"><small>مثال: #/offers أو #/products?cat=c_rings</small></div>
    </div>
    <div class="afld"><label>نص كبير بارز (اختياري — مثل 30%)</label><input value="${esc(b.big)}" oninput="DB.banners[${i}].big=this.value"></div></div>`).join('')}
   <button class="btn gold sm" onclick="Admin.save('تم حفظ البانرات ✓')">${I.check} حفظ البانرات</button></div>

  <div class="ad-card"><h3>قسم "عن أثير" + الأرقام</h3>
   <div class="afld"><label>العنوان</label><input value="${esc(DB.aboutStrip.t)}" oninput="DB.aboutStrip.t=this.value"></div>
   <div class="afld"><label>النص</label><textarea oninput="DB.aboutStrip.s=this.value">${esc(DB.aboutStrip.s)}</textarea></div>
   <div class="ad-grid2">
    <div class="afld"><label>نص الزر</label><input value="${esc(DB.aboutStrip.btn)}" oninput="DB.aboutStrip.btn=this.value"></div>
    <div class="afld"><label>الصورة</label>${uplBox('aboutImgU',DB.aboutStrip.img,'رفع الصورة')}</div>
   </div>
   <label style="font-size:12px;color:#A08B63;font-weight:700;display:block;margin:6px 0 8px">الأرقام والإحصائيات</label>
   <div class="ad-grid2">
   ${DB.stats.map((st,i)=>`<div class="rep-item"><div class="ad-grid3">
     <div class="afld"><label>الرقم</label><input value="${esc(st.n)}" oninput="DB.stats[${i}].n=this.value"></div>
     <div class="afld"><label>لاحقة (+)</label><input value="${esc(st.x)}" oninput="DB.stats[${i}].x=this.value"></div>
     <div class="afld"><label>الوصف</label><input value="${esc(st.t)}" oninput="DB.stats[${i}].t=this.value"></div>
    </div></div>`).join('')}
   </div>
   <button class="btn gold sm" onclick="Admin.save('تم الحفظ ✓')">${I.check} حفظ القسم</button></div>

  <div class="ad-card"><h3>آراء العميلات (${DB.reviews.length})
    <button class="btn soft sm" onclick="DB.reviews.push({name:'اسم العميلة',city:'المدينة',r:5,txt:'رأي العميلة هنا…'});Admin.render()">${I.plus} إضافة رأي</button></h3>
   ${DB.reviews.map((r,i)=>`<div class="rep-item"><div class="rep-h"><span>رأي ${i+1}</span>
     <button class="btn soft xs" onclick="DB.reviews.splice(${i},1);Admin.render()">${I.trash} إزالة</button></div>
    <div class="ad-grid3">
     <div class="afld"><label>الاسم</label><input value="${esc(r.name)}" oninput="DB.reviews[${i}].name=this.value"></div>
     <div class="afld"><label>المدينة</label><input value="${esc(r.city)}" oninput="DB.reviews[${i}].city=this.value"></div>
     <div class="afld"><label>التقييم (1-5)</label><input type="number" min="1" max="5" value="${r.r}" oninput="DB.reviews[${i}].r=Math.min(5,Math.max(1,+this.value||5))"></div>
    </div>
    <div class="afld"><label>النص</label><textarea oninput="DB.reviews[${i}].txt=this.value">${esc(r.txt)}</textarea></div></div>`).join('')}
   <button class="btn gold sm" onclick="Admin.save('تم حفظ الآراء ✓')">${I.check} حفظ الآراء</button></div>

  <div class="ad-card"><h3>الأسئلة الشائعة (${DB.faqs.length})
    <button class="btn soft sm" onclick="DB.faqs.push({q:'سؤال جديد؟',a:'الإجابة هنا…'});Admin.render()">${I.plus} إضافة سؤال</button></h3>
   ${DB.faqs.map((f,i)=>`<div class="rep-item"><div class="rep-h"><span>سؤال ${i+1}</span>
     <button class="btn soft xs" onclick="DB.faqs.splice(${i},1);Admin.render()">${I.trash} إزالة</button></div>
    <div class="afld"><label>السؤال</label><input value="${esc(f.q)}" oninput="DB.faqs[${i}].q=this.value"></div>
    <div class="afld"><label>الإجابة</label><textarea oninput="DB.faqs[${i}].a=this.value">${esc(f.a)}</textarea></div></div>`).join('')}
   <button class="btn gold sm" onclick="Admin.save('تم حفظ الأسئلة ✓')">${I.check} حفظ الأسئلة</button></div>

  <div class="ad-card"><h3>إظهار / إخفاء أقسام الصفحة الرئيسية</h3>
   ${Object.keys(DB.sections).map(k=>`<div class="tglrow"><span>${Admin.SEC_L[k]||k}</span>
    <span class="tgl ${DB.sections[k]?'on':''}" onclick="DB.sections['${k}']=!DB.sections['${k}'];Admin.save();Admin.render()"></span></div>`).join('')}
  </div>

  <div class="ad-card"><h3>عناوين أقسام الصفحة الرئيسية</h3>
   <div class="ad-grid2">
    ${[['colTitle','عنوان المجموعات'],['featTitle','عنوان المنتجات المميزة'],['bestTitle','عنوان الأكثر مبيعًا'],['bestSub','وصف الأكثر مبيعًا'],['newTitle','عنوان وصل حديثًا'],['revTitle','عنوان آراء العميلات'],['revSub','وصف آراء العميلات'],['igTitle','عنوان إنستجرام'],['heroScroll','نص "اكتشفي" أسفل الهيرو'],['aboutEyebrow','النص الصغير فوق "عن أثير"'],['colCard','نص كرت القسم (تسوقي الآن)']].map(([k,l])=>`
    <div class="afld"><label>${l}</label><input value="${esc(DB.content[k])}" oninput="DB.content['${k}']=this.value"></div>`).join('')}
   </div>
   <label style="font-size:12px;color:#A08B63;font-weight:700;display:block;margin:6px 0 8px">النشرة البريدية</label>
   <div class="ad-grid2">
    ${[['nlTitle','العنوان'],['nlSub','الوصف'],['nlPh','نص خانة البريد'],['nlBtn','نص الزر'],['nlOk','رسالة نجاح الاشتراك']].map(([k,l])=>`
    <div class="afld"><label>${l}</label><input value="${esc(DB.content[k])}" oninput="DB.content['${k}']=this.value"></div>`).join('')}
   </div>
   <button class="btn gold sm" onclick="Admin.save('تم حفظ العناوين ✓')">${I.check} حفظ العناوين</button></div>

  <div class="ad-card"><h3>شبكة صور إنستجرام (${DB.insta.length})
    <button class="btn soft sm" onclick="DB.insta.push('');Admin.render()">${I.plus} إضافة صورة</button></h3>
   <div class="ad-grid3">
   ${DB.insta.map((s2,i)=>`<div class="rep-item">${uplBox('igU'+i,s2,'صورة '+(i+1))}
    <button class="btn soft xs" style="margin-top:8px;color:#F3B7A5" onclick="DB.insta.splice(${i},1);Admin.render()">${I.trash} إزالة</button></div>`).join('')}
   </div>
   <button class="btn gold sm" onclick="Admin.save('تم حفظ صور إنستجرام ✓')">${I.check} حفظ</button></div>`;
 },

 /* ---- orders ---- */
 vOrders(){
  if(!orders.length)return `<div class="ad-card"><div class="ad-empty" style="padding:40px 20px;text-align:center">${I.bag}<br><br><b style="color:#E7C88D">لا توجد طلبات بعد</b><br><span style="font-size:12px">جربي إتمام طلب من الموقع لتجربة دورة الطلب كاملة، وستظهر هنا فورًا.</span></div></div>`;
  return `<div class="ad-card"><h3>الطلبات (${orders.length})</h3>
   ${orders.map((o,oi)=>{
     const pay=(PAYS.find(x=>x[0]===o.pay)||['','—'])[1];
     return `<div class="rep-item">
      <div class="rep-h" style="flex-wrap:wrap;gap:8px">
       <span style="color:#F0E2C4;font-size:13px"><b dir="ltr">#${o.id}</b> — ${esc(o.addr.name)}</span>
       <span style="font-size:11px">${dfmt(o.created)}</span></div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;font-size:12.5px;color:#C9BBA0">
       <span dir="ltr">${esc(o.addr.phone)}</span><span>${esc(o.addr.gov)} — ${esc(o.addr.city)}</span>
       <span>${pay}</span><b style="color:#E7C88D">${fmt(o.total)} ${esc(DB.settings.currency)}</b>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px">
       <select style="max-width:220px" onchange="Admin.setOStatus(${oi},+this.value)">
        ${TSTEPS.map((t,i)=>`<option value="${i}" ${o.status===i?'selected':''}>${t[0]}</option>`).join('')}</select>
       <button class="btn soft xs" onclick="const d=$('#odt${oi}');d.style.display=d.style.display==='none'?'block':'none'">${I.eye} التفاصيل</button>
       <button class="btn soft xs" style="color:#F3B7A5" onclick="Admin.delOrder(${oi})">${I.trash} حذف</button>
      </div>
      <div id="odt${oi}" style="display:none;margin-top:12px;border-top:1px solid #3B2F20;padding-top:12px">
       ${o.items.map(it=>`<div style="display:flex;gap:10px;align-items:center;margin-bottom:9px">
         <img src="${img(it.img)}" style="width:44px;height:44px;border-radius:9px;object-fit:cover">
         <div style="flex:1;font-size:12.5px;color:#D9CDB6">${esc(it.name)}${it.size?` — مقاس ${esc(it.size)}`:''}${it.wrap?' — 🎁 تغليف هدية':''}</div>
         <span style="font-size:12px;color:#A08B63">×${it.qty}</span>
         <b style="font-size:12.5px;color:#E7C88D">${fmt(it.price*it.qty)}</b></div>`).join('')}
       <div style="font-size:12px;color:#C9BBA0;line-height:1.9">العنوان: ${esc(o.addr.addr)}${o.msg?`<br>رسالة الإهداء: «${esc(o.msg)}»`:''}</div>
      </div></div>`}).join('')}
   <div class="ad-empty" style="margin-top:6px">تغيير الحالة هنا ينعكس مباشرة على صفحة "تتبعي طلبك" الخاصة بالعميلة.</div></div>`;
 },
 setOStatus(oi,v){const o=orders[oi];o.status=v;
  for(let i=0;i<=v;i++)if(!o.times[i])o.times[i]=Date.now();
  for(let i=v+1;i<5;i++)o.times[i]=0;
  store.set('atheer_orders',orders);toast('تم تحديث حالة الطلب إلى: '+TSTEPS[v][0]);
 },
 delOrder(oi){if(!confirm('حذف هذا الطلب نهائيًا؟'))return;orders.splice(oi,1);store.set('atheer_orders',orders);toast('تم حذف الطلب');Admin.render()},

 /* ---- look & colors ---- */
 LOOK_L:[['gold','اللون الذهبي الأساسي (الأزرار والعناوين)'],['gold2','الذهبي الفاتح (التدرجات)'],['bg','لون خلفية الموقع'],['ink','لون النصوص الأساسي'],['dark','اللون الداكن (الفوتر والأقسام الغامقة)']],
 vLook(){
  const t=DB.settings.theme;
  return `<div class="ad-card" style="max-width:640px"><h3>ألوان الموقع</h3>
   <p style="font-size:12.5px;color:#A08B63;margin-bottom:16px">التغيير يظهر مباشرةً — أغلقي اللوحة لمعاينة الموقع كاملًا ثم ارجعي في أي وقت.</p>
   ${Admin.LOOK_L.map(([k,l])=>`<div class="tglrow"><span>${l}</span>
    <input type="color" value="${t[k]}" style="width:52px;height:34px;padding:2px;border-radius:9px;cursor:pointer" oninput="DB.settings.theme.${k}=this.value;applyTheme()"></div>`).join('')}
   <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">
    <button class="btn gold" onclick="Admin.save('تم حفظ الألوان ✓')">${I.check} حفظ الألوان</button>
    <button class="btn soft" onclick="Admin.resetTheme()">استرجاع الألوان الأصلية</button>
   </div></div>`;
 },
 resetTheme(){DB.settings.theme={gold:'#B08D57',gold2:'#C9A470',bg:'#FAF6EF',ink:'#3A2E22',dark:'#2B2118'};applyTheme();Admin.save('تمت استعادة الألوان الأصلية ✓');Admin.render()},

 /* ---- settings ---- */
 vSettings(){
  const s=DB.settings;
  return `
  <div class="ad-card"><h3>الهوية</h3>
   <div class="ad-grid2">
    <div class="afld"><label>اسم المتجر (لاتيني)</label><input dir="ltr" value="${esc(s.nameEn)}" oninput="DB.settings.nameEn=this.value"></div>
    <div class="afld"><label>اسم المتجر (عربي)</label><input value="${esc(s.nameAr)}" oninput="DB.settings.nameAr=this.value"></div>
   </div>
   <div class="afld"><label>الشعار (اختياري — يظهر بدل الاسم النصي)</label>${uplBox('logoU',s.logo,'رفع الشعار')}
    ${s.logo?`<button class="btn soft xs" style="margin-top:8px" onclick="DB.settings.logo='';Admin.save('تمت إزالة الشعار');Admin.render()">إزالة الشعار والعودة للاسم النصي</button>`:''}</div>
   <div class="afld"><label>نص الشريط العلوي</label><input value="${esc(s.topbar)}" oninput="DB.settings.topbar=this.value"></div>
   <div class="afld"><label>نبذة الفوتر</label><textarea oninput="DB.settings.footerAbout=this.value">${esc(s.footerAbout)}</textarea></div>
   <div class="afld" style="max-width:220px"><label>العملة</label><input value="${esc(s.currency)}" oninput="DB.settings.currency=this.value"></div>
   <button class="btn gold sm" onclick="Admin.save('تم حفظ الهوية ✓')">${I.check} حفظ</button></div>

  <div class="ad-card"><h3>بيانات التواصل</h3>
   <div class="ad-grid2">
    <div class="afld"><label>رقم الهاتف</label><input dir="ltr" value="${esc(s.phone)}" oninput="DB.settings.phone=this.value"></div>
    <div class="afld"><label>واتساب (بالصيغة الدولية)</label><input dir="ltr" value="${esc(s.whatsapp)}" oninput="DB.settings.whatsapp=this.value"></div>
    <div class="afld"><label>البريد الإلكتروني</label><input dir="ltr" value="${esc(s.email)}" oninput="DB.settings.email=this.value"></div>
    <div class="afld"><label>العنوان</label><input value="${esc(s.address)}" oninput="DB.settings.address=this.value"></div>
    <div class="afld"><label>إنستجرام</label><input dir="ltr" value="${esc(s.instagram)}" oninput="DB.settings.instagram=this.value"></div>
    <div class="afld"><label>فيسبوك</label><input dir="ltr" value="${esc(s.facebook)}" oninput="DB.settings.facebook=this.value"></div>
    <div class="afld"><label>تيك توك</label><input dir="ltr" value="${esc(s.tiktok)}" oninput="DB.settings.tiktok=this.value"></div>
   </div>
   <button class="btn gold sm" onclick="Admin.save('تم حفظ بيانات التواصل ✓')">${I.check} حفظ</button></div>

  <div class="ad-card"><h3>الشحن والدفع</h3>
   <div class="ad-grid3">
    <div class="afld"><label>الشحن العادي (${esc(s.currency)})</label><input type="number" value="${s.shipStd}" oninput="DB.settings.shipStd=+this.value||0"></div>
    <div class="afld"><label>الشحن السريع (${esc(s.currency)})</label><input type="number" value="${s.shipFast}" oninput="DB.settings.shipFast=+this.value||0"></div>
    <div class="afld"><label>شحن مجاني فوق</label><input type="number" value="${s.freeOver}" oninput="DB.settings.freeOver=+this.value||0"></div>
   </div>
   <div class="ad-grid2">
    <div class="afld"><label>ملاحظة الضريبة</label><input value="${esc(s.vatNote)}" oninput="DB.settings.vatNote=this.value"></div>
    <div class="afld"><label>وسائل الدفع (افصلي بينها بفاصلة ،)</label><input value="${esc(s.pays.join('، '))}" oninput="DB.settings.pays=this.value.split('،').map(x=>x.trim()).filter(Boolean)"></div>
   </div>
   <button class="btn gold sm" onclick="Admin.save('تم حفظ إعدادات الشحن ✓')">${I.check} حفظ</button></div>

  <div class="ad-card"><h3>كوبونات الخصم (${s.coupons.length})
    <button class="btn soft sm" onclick="DB.settings.coupons.push({code:'NEW10',pct:10});Admin.render()">${I.plus} إضافة كوبون</button></h3>
   ${s.coupons.map((c,i)=>`<div class="rep-item"><div class="ad-grid3" style="align-items:end">
     <div class="afld"><label>الكود</label><input dir="ltr" value="${esc(c.code)}" oninput="DB.settings.coupons[${i}].code=this.value.toUpperCase().trim()"></div>
     <div class="afld"><label>نسبة الخصم %</label><input type="number" min="1" max="90" value="${c.pct}" oninput="DB.settings.coupons[${i}].pct=Math.min(90,Math.max(1,+this.value||1))"></div>
     <button class="btn soft xs" style="margin-bottom:14px;color:#F3B7A5" onclick="DB.settings.coupons.splice(${i},1);Admin.render()">${I.trash} إزالة</button>
    </div></div>`).join('')||'<div class="ad-empty">لا توجد كوبونات — أضيفي كوبونًا لتفعيل خانة الخصم في السلة.</div>'}
   <button class="btn gold sm" onclick="Admin.save('تم حفظ الكوبونات ✓')">${I.check} حفظ الكوبونات</button></div>

  <div class="ad-card"><h3>خيارات متقدمة</h3>
   <div class="tglrow"><span>إظهار زر فتح اللوحة داخل ملف الأدمن<br><small style="color:#8A7757">ملف الموقع المعروض للزوار لا يحتوي على أي زر أو اختصار للوحة التحكم</small></span>
    <span class="tgl ${s.showAdminBtn?'on':''}" onclick="DB.settings.showAdminBtn=!DB.settings.showAdminBtn;Admin.save();applyTheme();Admin.render()"></span></div>
  </div>`;
 },

 /* ---- offers & discounts ---- */
 ICS:['gift','head','cash','shield','truck','gem','star','box','ring','scale','heart','check','sun','doc','pin','mail','phone'],
 F(o,path,k,l,ta){const v=o[k]==null?'':o[k];
  return ta?`<div class="afld"><label>${l}</label><textarea oninput="${path}['${k}']=this.value">${esc(v)}</textarea></div>`
  :`<div class="afld"><label>${l}</label><input value="${esc(v)}" oninput="${path}['${k}']=this.value"></div>`},
 vOffers(){
  const OP=DB.offersPage,_oe=new Date(DB.offerEnd).getTime()||Date.now(),dt=new Date(_oe-(new Date().getTimezoneOffset()*60000)).toISOString().slice(0,16);
  const rows=DB.products.map(p=>{
   const base=p.old>p.price?p.old:p.price, pct=p.old>p.price?Math.round((1-p.price/p.old)*100):0;
   return `<tr>
    <td><img src="${img(p.img)}"></td>
    <td><b style="color:#F0E2C4">${esc(p.name)}</b></td>
    <td>${fmt(base)}</td>
    <td>${p.old>p.price?`<b style="color:#E7C88D">${fmt(p.price)}</b>`:'—'}</td>
    <td>${pct?`<span style="color:#7FBF8E;font-weight:800">-${pct}%</span>`:'—'}</td>
    <td><div style="display:flex;gap:6px;align-items:center">
      <input type="number" min="1" max="90" placeholder="%" id="dp_${p.id}" style="width:64px;padding:8px" value="${pct||''}">
      <button class="btn gold xs" onclick="Admin.applyDisc('${p.id}')">تطبيق</button>
      ${pct?`<button class="btn soft xs" style="color:#F3B7A5" onclick="Admin.clearDisc('${p.id}')">إزالة</button>`:''}
    </div></td>
    <td><span class="tgl ${p.flags.offer?'on':''}" title="يظهر في صفحة العروض" onclick="Admin.togOffer('${p.id}')"></span></td>
   </tr>`}).join('');
  return `
  <div class="ad-card"><h3>نصوص صفحة العروض</h3>
   <div class="ad-grid2">
    ${Admin.F(OP,'DB.offersPage','title','العنوان الرئيسي')}
    ${Admin.F(OP,'DB.offersPage','hi','الكلمة المميزة (بلون ذهبي)')}
   </div>
   ${Admin.F(OP,'DB.offersPage','sub','الوصف')}
   ${Admin.F(OP,'DB.offersPage','empty','نص "لا توجد عروض"')}
   <div class="tglrow"><span>إظهار العدّاد التنازلي</span><span class="tgl ${OP.cd!==false?'on':''}" onclick="DB.offersPage.cd=DB.offersPage.cd===false;Admin.save();Admin.render()"></span></div>
   <div class="afld" style="margin-top:12px"><label>موعد انتهاء العرض (العدّاد)</label>
    <input type="datetime-local" dir="ltr" value="${dt}" onchange="DB.offerEnd=new Date(this.value).getTime();Admin.save('تم تحديث موعد انتهاء العرض ✓')"></div>
   <button class="btn gold sm" onclick="Admin.save('تم حفظ صفحة العروض ✓')">${I.check} حفظ النصوص</button></div>

  <div class="ad-card"><h3>خصم جماعي سريع</h3>
   <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end">
    <div class="afld" style="max-width:130px;margin:0"><label>نسبة الخصم %</label><input type="number" min="1" max="90" id="bkPct" placeholder="مثال: 20"></div>
    <div class="afld" style="max-width:240px;margin:0"><label>يُطبق على</label><select id="bkCat"><option value="">كل المنتجات</option>${DB.cats.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
    <button class="btn gold" style="margin-bottom:2px" onclick="Admin.bulkDisc()">${I.tag} تطبيق الخصم</button>
    <button class="btn soft" style="margin-bottom:2px" onclick="Admin.bulkClear()">إزالة كل الخصومات</button>
   </div>
   <div class="ad-empty" style="margin-top:12px">الخصم يحفظ السعر الأصلي تلقائيًا كـ"سعر قبل الخصم"، وإزالته تُرجع السعر الأصلي.</div></div>

  <div class="ad-card"><h3>إدارة خصومات المنتجات (${DB.products.length})</h3>
   <div style="overflow-x:auto"><table class="ad-table"><tr><th>الصورة</th><th>المنتج</th><th>السعر الأصلي</th><th>بعد الخصم</th><th>الخصم</th><th>تعديل الخصم</th><th>في العروض</th></tr>${rows}</table></div></div>`;
 },
 applyDisc(pid,pv){const p=P(pid);const el=$('#dp_'+pid);const pct=Math.min(90,Math.max(1,+(pv!=null?pv:el?el.value:0)||0));
  if(!pct){toast('اكتبي نسبة الخصم أولًا','warn');return}
  const base=p.old>p.price?p.old:p.price;
  p.old=base;p.price=Math.max(1,Math.round(base*(100-pct)/100));p.flags.offer=true;
  if(pv==null){Admin.save('تم تطبيق خصم '+pct+'% على '+p.name);Admin.render()}},
 clearDisc(pid,quiet){const p=P(pid);if(p.old>p.price)p.price=p.old;p.old=0;p.flags.offer=false;
  if(!quiet){Admin.save('تمت إزالة الخصم');Admin.render()}},
 togOffer(pid){const p=P(pid);p.flags.offer=!p.flags.offer;Admin.save();Admin.render()},
 bulkDisc(){const pct=+$('#bkPct').value,cat=$('#bkCat').value;
  if(!pct){toast('اكتبي نسبة الخصم أولًا','warn');return}
  const list=DB.products.filter(p=>!cat||p.cats.includes(cat));
  if(!list.length){toast('لا توجد منتجات في هذا القسم','warn');return}
  if(!confirm('تطبيق خصم '+pct+'% على '+list.length+' منتج؟'))return;
  list.forEach(p=>Admin.applyDisc(p.id,pct));
  Admin.save('تم تطبيق خصم '+pct+'% على '+list.length+' منتج ✓');Admin.render()},
 bulkClear(){if(!confirm('إزالة كل الخصومات من جميع المنتجات؟'))return;
  DB.products.forEach(p=>Admin.clearDisc(p.id,true));
  Admin.save('تمت إزالة كل الخصومات');Admin.render()},

 /* ---- pages content ---- */
 vPages(){
  const C=DB.content,A=DB.aboutPage,F=Admin.F,ic=(v,fn)=>`<select onchange="${fn}">${Admin.ICS.map(k=>`<option value="${k}" ${v===k?'selected':''}>${k}</option>`).join('')}</select>`;
  return `
  <div class="ad-card"><h3>صفحة المنتجات</h3><div class="ad-grid2">
   ${F(C,'DB.content','prodAll','عنوان "جميع المنتجات"')}
   ${F(C,'DB.content','prodOffers','عنوان "العروض الخاصة"')}
   ${F(C,'DB.content','prodNew','عنوان "وصل حديثًا"')}
   ${F(C,'DB.content','prodSub','الوصف تحت العنوان')}
  </div><button class="btn gold sm" onclick="Admin.save('تم الحفظ ✓')">${I.check} حفظ</button></div>

  <div class="ad-card"><h3>صفحة المنتج</h3>
   <div class="ad-grid3">
    ${F(C,'DB.content','btnAdd','زر الإضافة للسلة')}
    ${F(C,'DB.content','btnBuy','زر الشراء الفوري')}
    ${F(C,'DB.content','specTitle','عنوان تفاصيل المنتج')}
    ${F(C,'DB.content','relTitle','عنوان "قد يعجبك"')}
    ${F(C,'DB.content','recTitle','عنوان "شاهدتيها مؤخرًا"')}
    ${F(C,'DB.content','sugTitle','عنوان "مقترحات لكِ"')}
   </div>
   <label style="font-size:12px;color:#A08B63;font-weight:700;display:block;margin:10px 0 8px">مزايا تحت زر الشراء — يمكنك استخدام {free} ليتحول تلقائيًا لقيمة الشحن المجاني</label>
   ${DB.perks.map((k,i)=>`<div class="rep-item"><div class="rep-h"><span>ميزة ${i+1}</span><button class="btn soft xs" onclick="DB.perks.splice(${i},1);Admin.render()">${I.trash} إزالة</button></div>
    <div class="ad-grid3">
     <div class="afld"><label>الأيقونة</label>${ic(k.ic,`DB.perks[${i}].ic=this.value`)}</div>
     <div class="afld"><label>العنوان</label><input value="${esc(k.t)}" oninput="DB.perks[${i}].t=this.value"></div>
     <div class="afld"><label>الوصف</label><input value="${esc(k.s)}" oninput="DB.perks[${i}].s=this.value"></div>
    </div></div>`).join('')}
   <button class="btn soft sm" onclick="DB.perks.push({ic:'gem',t:'ميزة',s:''});Admin.render()">${I.plus} إضافة ميزة</button>
   <label style="font-size:12px;color:#A08B63;font-weight:700;display:block;margin:14px 0 8px">صناديق الشحن والاسترجاع — التوكنز المتاحة: {fast} {std} {free}</label>
   <div class="ad-grid2">
    ${F(C,'DB.content','accShipT','عنوان الشحن')}
    ${F(C,'DB.content','accRetT','عنوان الاسترجاع')}
   </div>
   ${F(C,'DB.content','accShip','نص الشحن والتوصيل',1)}
   ${F(C,'DB.content','accRet','نص الاستبدال والاسترجاع',1)}
   <button class="btn gold sm" onclick="Admin.save('تم حفظ صفحة المنتج ✓')">${I.check} حفظ</button></div>

  <div class="ad-card"><h3>صفحة "عن أثير" بالكامل</h3>
   <div class="ad-grid2">
    ${F(A,'DB.aboutPage','eyebrow','النص الصغير العلوي')}
    ${F(A,'DB.aboutPage','t','العنوان الرئيسي')}
   </div>
   ${F(A,'DB.aboutPage','p','الفقرة التعريفية',1)}
   <div class="ad-grid2">
    ${F(A,'DB.aboutPage','btn','نص الزر')}
    <div class="afld"><label>الصورة الرئيسية</label>${uplBox('apImgU',A.img,'رفع الصورة')}</div>
   </div>
   <label style="font-size:12px;color:#A08B63;font-weight:700;display:block;margin:10px 0 8px">القيم</label>
   ${F(A,'DB.aboutPage','valsTitle','عنوان قسم القيم')}
   ${A.vals.map((v,i)=>`<div class="rep-item"><div class="rep-h"><span>قيمة ${i+1}</span><button class="btn soft xs" onclick="DB.aboutPage.vals.splice(${i},1);Admin.render()">${I.trash} إزالة</button></div>
    <div class="ad-grid3">
     <div class="afld"><label>الأيقونة</label>${ic(v.ic,`DB.aboutPage.vals[${i}].ic=this.value`)}</div>
     <div class="afld"><label>العنوان</label><input value="${esc(v.t)}" oninput="DB.aboutPage.vals[${i}].t=this.value"></div>
     <div class="afld"><label>الوصف</label><input value="${esc(v.s)}" oninput="DB.aboutPage.vals[${i}].s=this.value"></div>
    </div></div>`).join('')}
   <button class="btn soft sm" onclick="DB.aboutPage.vals.push({ic:'gem',t:'قيمة جديدة',s:''});Admin.render()">${I.plus} إضافة قيمة</button>
   <label style="font-size:12px;color:#A08B63;font-weight:700;display:block;margin:14px 0 8px">قسم "صناعتنا"</label>
   <div class="ad-grid2">
    ${F(A,'DB.aboutPage','craftEyebrow','النص الصغير')}
    ${F(A,'DB.aboutPage','craftT','العنوان')}
   </div>
   ${F(A,'DB.aboutPage','craftP','النص',1)}
   <div class="ad-grid2">
    ${F(A,'DB.aboutPage','craftLink','نص الرابط')}
    <div class="afld"><label>الصورة</label>${uplBox('apCraftU',A.craftImg,'رفع الصورة')}</div>
   </div>
   <label style="font-size:12px;color:#A08B63;font-weight:700;display:block;margin:14px 0 8px">قسم "رؤيتنا"</label>
   <div class="ad-grid2">
    ${F(A,'DB.aboutPage','visionEyebrow','النص الصغير')}
    ${F(A,'DB.aboutPage','visionT','العنوان')}
   </div>
   ${F(A,'DB.aboutPage','visionP','النص',1)}
   <div class="ad-grid2">
    ${F(A,'DB.aboutPage','visionLink','نص الرابط')}
    <div class="afld"><label>الصورة</label>${uplBox('apVisionU',A.visionImg,'رفع الصورة')}</div>
   </div>
   <button class="btn gold sm" onclick="Admin.save('تم حفظ صفحة عن أثير ✓')">${I.check} حفظ الصفحة</button></div>

  <div class="ad-card"><h3>صفحة المجموعات</h3><div class="ad-grid2">
   ${F(C,'DB.content','colPageTitle','العنوان')}
   ${F(C,'DB.content','colPageSub','الوصف')}
  </div><button class="btn gold sm" onclick="Admin.save('تم الحفظ ✓')">${I.check} حفظ</button></div>

  <div class="ad-card"><h3>صفحة تواصلي معنا</h3>
   <div class="ad-grid2">
    ${F(C,'DB.content','contactTitle','العنوان')}
    ${F(C,'DB.content','contactSub','الوصف')}
    ${F(C,'DB.content','formTitle','عنوان نموذج الرسالة')}
    ${F(C,'DB.content','formHint','النص تحت العنوان')}
   </div>
   ${F(C,'DB.content','formOk','رسالة نجاح الإرسال')}
   <div class="afld"><label>صورة الخريطة / موقعنا (اختياري)</label>${uplBox('mapU',C.mapImg,'رفع صورة الخريطة')}
    ${C.mapImg?`<button class="btn soft xs" style="margin-top:8px" onclick="DB.content.mapImg='';Admin.save('تمت إزالة الخريطة');Admin.render()">إزالة الصورة</button>`:''}</div>
   <button class="btn gold sm" onclick="Admin.save('تم حفظ صفحة التواصل ✓')">${I.check} حفظ</button></div>

  <div class="ad-card"><h3>عناوين صفحات أخرى</h3>
   <div class="ad-grid2">
    ${F(C,'DB.content','faqTitle','عنوان الأسئلة الشائعة')}
    ${F(C,'DB.content','faqSub','وصف الأسئلة الشائعة')}
    ${F(C,'DB.content','trackTitle','عنوان تتبع الطلب')}
    ${F(C,'DB.content','trackSub','وصف تتبع الطلب')}
    ${F(C,'DB.content','trackPh','نص خانة رقم الطلب')}
    ${F(C,'DB.content','wishTitle','عنوان المفضلة')}
    ${F(C,'DB.content','cartTitle','عنوان السلة')}
    ${F(C,'DB.content','cartSub','وصف السلة')}
    ${F(C,'DB.content','cartEmptyT','عنوان السلة الفارغة')}
    ${F(C,'DB.content','cartEmptyS','وصف السلة الفارغة')}
    ${F(C,'DB.content','cartEmptyBtn','زر السلة الفارغة')}
    ${F(C,'DB.content','navHome','رابط القائمة: الرئيسية')}
    ${F(C,'DB.content','navCols','رابط القائمة: المجموعات')}
    ${F(C,'DB.content','navOffers','رابط القائمة: العروض')}
    ${F(C,'DB.content','navSize','رابط القائمة: اعرفي مقاسك')}
    ${F(C,'DB.content','navAbout','رابط القائمة: عن أثير')}
    ${F(C,'DB.content','navContact','رابط القائمة: تواصلي معنا')}
   </div>
   <button class="btn gold sm" onclick="Admin.save('تم الحفظ ✓')">${I.check} حفظ</button></div>

  <div class="ad-card"><h3>صفحة "اعرفي مقاسك"</h3>
   <div class="ad-grid2">
    ${F(C,'DB.content','sizeTitle','العنوان الرئيسي')}
    ${F(C,'DB.content','sizeSub','الوصف')}
    ${F(C,'DB.content','convTitle','عنوان جدول التحويل')}
    ${F(C,'DB.content','tipsTitle','عنوان النصائح')}
   </div>
   ${DB.sizeTips.map((k,i)=>`<div class="rep-item"><div class="rep-h"><span>نصيحة ${i+1}</span><button class="btn soft xs" onclick="DB.sizeTips.splice(${i},1);Admin.render()">${I.trash} إزالة</button></div>
    <div class="ad-grid3">
     <div class="afld"><label>الأيقونة</label>${ic(k.ic,`DB.sizeTips[${i}].ic=this.value`)}</div>
     <div class="afld"><label>العنوان</label><input value="${esc(k.b)}" oninput="DB.sizeTips[${i}].b=this.value"></div>
     <div class="afld"><label>النص</label><input value="${esc(k.t)}" oninput="DB.sizeTips[${i}].t=this.value"></div>
    </div></div>`).join('')}
   <button class="btn soft sm" onclick="DB.sizeTips.push({ic:'ring',b:'نصيحة',t:''});Admin.render()">${I.plus} إضافة نصيحة</button>
   <button class="btn gold sm" style="margin-right:8px" onclick="Admin.save('تم حفظ صفحة المقاس ✓')">${I.check} حفظ</button></div>`;
 },

 /* ================= SECTION BUILDER ================= */
 CS_T:{rich:'نص وصورة',gallery:'معرض صور',products:'شبكة منتجات',banner:'بانر عريض',html:'HTML مخصص'},
 vSections(){
  if(Admin.cs)return Admin.vCsForm();
  const rows=DB.order.map((k,i)=>{
   const c=SECR[k]?null:DB.custom.find(x=>x.id===k);
   if(!SECR[k]&&!c)return'';
   const label=c?esc(c.data.title||c.data.code&&'قسم HTML'||'قسم مخصص'):Admin.SEC_L[k]||k;
   const on=c?c.on!==false:DB.sections[k]!==false;
   return `<div class="sb-row" draggable="true" data-k="${k}"
     ondragstart="Admin._sd=${i};this.classList.add('dragging')" ondragend="this.classList.remove('dragging')"
     ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')"
     ondrop="event.preventDefault();this.classList.remove('over');Admin.ordDrop(${i})">
    <span class="grip">⠿</span><b>${label}</b>
    ${c?`<span class="sb-badge">${Admin.CS_T[c.type]||c.type}</span>`:`<span class="sb-badge" style="background:#2c231733;color:#8A7757">أساسي</span>`}
    <div class="ad-act" style="display:flex;gap:6px">
     <button title="أعلى" onclick="Admin.ordMove(${i},-1)">${I.up}</button>
     <button title="أسفل" style="transform:rotate(180deg)" onclick="Admin.ordMove(${i},1)">${I.up}</button>
     ${c?`<button title="تعديل" onclick="Admin.csEdit('${k}')">${I.edit}</button><button class="dl" title="حذف" onclick="Admin.delCS('${k}')">${I.trash}</button>`
        :`<button title="تعديل المحتوى" onclick="Admin.go(${k==='hero'||k==='features'||k==='banners'||k==='about'||k==='reviews'?"'home'":k==='collections'?"'cats'":k==='featured'||k==='best'||k==='newArr'?"'products'":k==='instagram'||k==='newsletter'?"'home'":"'home'"})">${I.edit}</button>`}
    </div>
    <span class="tgl ${on?'on':''}" onclick="Admin.secTog('${k}')"></span>
   </div>`}).join('');
  return `<div class="ad-card"><h3>ترتيب أقسام الصفحة الرئيسية</h3>
   <p style="font-size:12.5px;color:#A08B63;margin-bottom:14px">اسحبي الأقسام لإعادة ترتيبها، أو استخدمي الأسهم. المفتاح الجانبي يُظهر/يُخفي القسم.</p>
   ${rows}</div>
  <div class="ad-card"><h3>ترتيب أقسام صفحة "عن أثير"</h3>
   ${DB.aboutPage.order.map((k,i)=>{
     const L={strip:'المقدمة والصورة',vals:'قيمنا',craft:'صناعتنا',vision:'رؤيتنا',stats:'الأرقام والإحصائيات'};
     return `<div class="sb-row" draggable="false">
      <span class="grip" style="cursor:default">✦</span><b>${L[k]||k}</b>
      <div class="ad-act" style="display:flex;gap:6px">
       <button title="أعلى" onclick="Admin.aordMove(${i},-1)">${I.up}</button>
       <button title="أسفل" style="transform:rotate(180deg)" onclick="Admin.aordMove(${i},1)">${I.up}</button>
      </div>
      <span class="tgl ${!DB.aboutPage.off[k]?'on':''}" onclick="Admin.aTog('${k}')"></span>
     </div>`}).join('')}
   <div class="ad-empty">صفحة "عن أثير" أيضًا قابلة للسحب والإخفاء من وضع التعديل المباشر.</div></div>

  <div class="ad-card"><h3>إضافة قسم جديد للصفحة</h3>
   <p style="font-size:12.5px;color:#A08B63">اختاري قالب القسم — كل قالب قابل للتخصيص بالكامل بعد الإضافة:</p>
   <div class="sb-type">
    <button onclick="Admin.csNew('rich')">${I.doc}نص + صورة<small style="color:#8A7757">عنوان وفقرة وصورة يمين/يسار أو بدون</small></button>
    <button onclick="Admin.csNew('gallery')">${I.img}معرض صور<small style="color:#8A7757">شبكة صور بعنوان اختياري</small></button>
    <button onclick="Admin.csNew('products')">${I.bag}شبكة منتجات<small style="color:#8A7757">منتجات قسم معين أو عروض</small></button>
    <button onclick="Admin.csNew('banner')">${I.tag}بانر عريض<small style="color:#8A7757">صورة كاملة بنص وزر</small></button>
    <button onclick="Admin.csNew('html')">${I.data}HTML مخصص<small style="color:#8A7757">للمحترفين — كود حر</small></button>
   </div></div>`;
 },
 aordMove(i,d){const o=DB.aboutPage.order,j=i+d;if(j<0||j>=o.length)return;[o[i],o[j]]=[o[j],o[i]];Admin.save('تم تغيير الترتيب ✓');Admin.render()},
 aTog(k){DB.aboutPage.off[k]=!DB.aboutPage.off[k];Admin.save();Admin.render()},
 secTog(k){const c=DB.custom.find(x=>x.id===k);
  if(c)c.on=c.on===false;else DB.sections[k]=DB.sections[k]===false;
  Admin.save();Admin.render()},
 ordMove(i,d){const o=DB.order,j=i+d;if(j<0||j>=o.length)return;
  [o[i],o[j]]=[o[j],o[i]];Admin.save('تم تغيير الترتيب ✓');Admin.render()},
 ordDrop(ti){const fi=Admin._sd;if(fi==null||fi===ti)return;
  const o=DB.order,k=o.splice(fi,1)[0];o.splice(ti,0,k);Admin._sd=null;
  Admin.save('تم إعادة ترتيب الأقسام ✓');Admin.render()},
 csNew(type){
  const d=type==='rich'?{eyebrow:'',title:'قسم جديد',sub:'',body:'اكتبي المحتوى هنا…',img:'',imgSide:'right',btn:'',link:'#/products'}
   :type==='gallery'?{title:'معرض أثير',sub:'',imgs:[]}
   :type==='products'?{title:'مختارات لكِ',sub:'',cat:'',flag:'',limit:4}
   :type==='banner'?{img:'',title:'عنوان البانر',sub:'نص فرعي',btn:'تسوقي الآن',link:'#/products',big:''}
   :{code:'<div style="text-align:center;padding:30px"><h2>قسم HTML مخصص</h2></div>'};
  Admin.cs={id:uid('c_x'),type,on:true,data:d,_new:true};Admin.render();
 },
 csEdit(id){Admin.cs=JSON.parse(JSON.stringify(DB.custom.find(x=>x.id===id)));Admin.render()},
 delCS(id){if(!confirm('حذف هذا القسم نهائيًا؟'))return;
  DB.custom=DB.custom.filter(x=>x.id!==id);DB.order=DB.order.filter(k=>k!==id);
  Admin.save('تم حذف القسم');Admin.render()},
 drawCsGal(){const g=$('#csGalList');if(!g||!Admin.cs)return;
  g.innerHTML=(Admin.cs.data.imgs||[]).map((s,i)=>`<div class="g"><img src="${img(s)}"><button onclick="Admin.cs.data.imgs.splice(${i},1);Admin.drawCsGal()">×</button></div>`).join('')||'<small style="color:#8A7757">لا توجد صور بعد</small>'},
 vCsForm(){
  const c=Admin.cs,d=c.data,t=c.type;
  const posSel=c._new?`<div class="afld"><label>يظهر في</label><select id="csPos">
    <option value="">نهاية الصفحة</option>
    ${DB.order.map((k,i)=>{const cc=SECR[k]?null:DB.custom.find(x=>x.id===k);const l=cc?(cc.data.title||'قسم مخصص'):Admin.SEC_L[k]||k;return `<option value="${i}">قبل: ${esc(l)}</option>`}).join('')}
   </select></div>`:'';
  let body='';
  if(t==='rich')body=`
   <div class="ad-grid2">
    <div class="afld"><label>النص الصغير العلوي (اختياري)</label><input value="${esc(d.eyebrow||'')}" oninput="Admin.cs.data.eyebrow=this.value"></div>
    <div class="afld"><label>العنوان</label><input value="${esc(d.title||'')}" oninput="Admin.cs.data.title=this.value"></div>
   </div>
   <div class="afld"><label>الوصف الصغير (يظهر عند اختيار "بدون صورة")</label><input value="${esc(d.sub||'')}" oninput="Admin.cs.data.sub=this.value"></div>
   <div class="afld"><label>النص / الفقرة</label><textarea style="min-height:120px" oninput="Admin.cs.data.body=this.value">${esc(d.body||'')}</textarea></div>
   <div class="ad-grid3">
    <div class="afld"><label>مكان الصورة</label><select onchange="Admin.cs.data.imgSide=this.value">
     ${[['right','يمين النص'],['left','يسار النص'],['none','بدون صورة']].map(([v,l])=>`<option value="${v}" ${d.imgSide===v?'selected':''}>${l}</option>`).join('')}</select></div>
    <div class="afld"><label>نص الزر (اختياري)</label><input value="${esc(d.btn||'')}" oninput="Admin.cs.data.btn=this.value"></div>
    <div class="afld"><label>رابط الزر</label><input dir="ltr" value="${esc(d.link||'')}" oninput="Admin.cs.data.link=this.value"></div>
   </div>
   <div class="afld"><label>الصورة</label>${uplBox('csImg',d.img,'رفع الصورة')}</div>`;
  if(t==='gallery')body=`
   <div class="ad-grid2">
    <div class="afld"><label>العنوان (اختياري)</label><input value="${esc(d.title||'')}" oninput="Admin.cs.data.title=this.value"></div>
    <div class="afld"><label>الوصف (اختياري)</label><input value="${esc(d.sub||'')}" oninput="Admin.cs.data.sub=this.value"></div>
   </div>
   <div class="afld"><label>الصور</label>
    <div class="gal-mini" id="csGalList"></div>
    <label class="upl-bt" style="display:inline-flex;margin-top:8px">${I.plus} إضافة صور<input type="file" accept="image/*" hidden multiple onchange="[...this.files].forEach(f=>fileToData(f,1000,d2=>{Admin.cs.data.imgs.push(d2);Admin.drawCsGal()}))"></label></div>`;
  if(t==='products')body=`
   <div class="ad-grid2">
    <div class="afld"><label>العنوان</label><input value="${esc(d.title||'')}" oninput="Admin.cs.data.title=this.value"></div>
    <div class="afld"><label>الوصف (اختياري)</label><input value="${esc(d.sub||'')}" oninput="Admin.cs.data.sub=this.value"></div>
   </div>
   <div class="ad-grid3">
    <div class="afld"><label>القسم</label><select onchange="Admin.cs.data.cat=this.value">
     <option value="">كل المنتجات</option>${DB.cats.map(cc=>`<option value="${cc.id}" ${d.cat===cc.id?'selected':''}>${esc(cc.name)}</option>`).join('')}</select></div>
    <div class="afld"><label>فلتر إضافي</label><select onchange="Admin.cs.data.flag=this.value">
     ${[['','بدون'],['offer','العروض فقط'],['new','وصل حديثًا'],['best','الأكثر مبيعًا']].map(([v,l])=>`<option value="${v}" ${d.flag===v?'selected':''}>${l}</option>`).join('')}</select></div>
    <div class="afld"><label>عدد المنتجات</label><input type="number" min="1" max="12" value="${d.limit||4}" oninput="Admin.cs.data.limit=+this.value||4"></div>
   </div>`;
  if(t==='banner')body=`
   ${uplBox('csImg',d.img,'صورة البانر')}
   <div class="ad-grid2" style="margin-top:10px">
    <div class="afld"><label>العنوان</label><input value="${esc(d.title||'')}" oninput="Admin.cs.data.title=this.value"></div>
    <div class="afld"><label>النص الفرعي</label><input value="${esc(d.sub||'')}" oninput="Admin.cs.data.sub=this.value"></div>
    <div class="afld"><label>نص الزر</label><input value="${esc(d.btn||'')}" oninput="Admin.cs.data.btn=this.value"></div>
    <div class="afld"><label>رابط الزر</label><input dir="ltr" value="${esc(d.link||'')}" oninput="Admin.cs.data.link=this.value"></div>
   </div>
   <div class="afld"><label>نص كبير بارز (اختياري)</label><input value="${esc(d.big||'')}" oninput="Admin.cs.data.big=this.value"></div>`;
  if(t==='html')body=`
   <div class="afld"><label>كود HTML (يعرض كما هو داخل الصفحة)</label>
    <textarea dir="ltr" style="min-height:200px;font-family:monospace;text-align:left" oninput="Admin.cs.data.code=this.value">${esc(d.code||'')}</textarea>
    <small>تنبيه: الكود يُنفذ مباشرةً — استخدميه بحذر.</small></div>`;
  return `<div class="ad-card"><h3>${c._new?'إضافة قسم: ':'تعديل قسم: '}${Admin.CS_T[t]}
    <button class="btn soft sm" onclick="Admin.cs=null;Admin.render()">→ رجوع</button></h3>
   ${body}${posSel}
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
    <button class="btn gold" style="padding:14px 34px" onclick="Admin.saveCS()">${I.check} حفظ القسم</button>
    <button class="btn soft" onclick="Admin.cs=null;Admin.render()">إلغاء</button>
    ${!c._new?`<button class="btn" style="background:#5c3325;color:#F3D9CE;margin-right:auto" onclick="Admin.delCS('${c.id}');Admin.cs=null">${I.trash} حذف القسم</button>`:''}
   </div></div>`;
 },
 saveCS(){
  const c=Admin.cs;
  if(c.type==='rich'&&!(c.data.title||'').trim()&&!(c.data.body||'').trim()){toast('اكتبي عنوانًا أو نصًا للقسم','warn');return}
  if(c.type==='gallery'&&!(c.data.imgs||[]).length){toast('أضيفي صورة واحدة على الأقل','warn');return}
  if(c.type==='banner'&&!c.data.img){toast('ارفعي صورة البانر','warn');return}
  if(c._new){
   const pos=$('#csPos')?$('#csPos').value:'';
   delete c._new;DB.custom.push(c);
   if(pos==='')DB.order.push(c.id);else DB.order.splice(+pos,0,c.id);
  }else{
   const i=DB.custom.findIndex(x=>x.id===c.id);DB.custom[i]=c;
  }
  Admin.cs=null;Admin.save('تم حفظ القسم ✓ وظهر في الصفحة الرئيسية');Admin.render();
 },

 /* ================= FOOTER & CUSTOM PAGES ================= */
 vFooter(){
  if(Admin.pg)return Admin.vPgForm();
  const F=DB.footer;
  const routes=['#/home','#/products','#/collections','#/offers','#/about','#/contact','#/faq','#/track','#/size','#/wishlist','#/cart',
   ...DB.cats.map(c=>'#/products?cat='+c.id),...DB.pages.map(p=>'#/page/'+p.id)];
  return `<datalist id="lnkList">${routes.map(r=>`<option value="${r}">`).join('')}</datalist>
  <div class="ad-card"><h3>أعمدة روابط الفوتر (${F.cols.length})
    <button class="btn gold sm" onclick="DB.footer.cols.push({t:'عمود جديد',links:[{t:'رابط',u:'#/home'}]});Admin.render()">${I.plus} إضافة عمود</button></h3>
   ${F.cols.map((col,ci)=>`<div class="rep-item"><div class="rep-h"><span>عمود ${ci+1}</span>
     <button class="btn soft xs" style="color:#F3B7A5" onclick="DB.footer.cols.splice(${ci},1);Admin.render()">${I.trash} حذف العمود</button></div>
    <div class="afld"><label>عنوان العمود</label><input value="${esc(col.t)}" oninput="DB.footer.cols[${ci}].t=this.value"></div>
    <label style="font-size:11.5px;color:#A08B63;font-weight:700;display:block;margin-bottom:6px">الروابط</label>
    ${col.links.map((l,li)=>`<div style="display:flex;gap:8px;margin-bottom:8px;align-items:center">
      <input style="flex:1" placeholder="نص الرابط" value="${esc(l.t)}" oninput="DB.footer.cols[${ci}].links[${li}].t=this.value">
      <input style="flex:1" dir="ltr" list="lnkList" placeholder="#/products" value="${esc(l.u)}" oninput="DB.footer.cols[${ci}].links[${li}].u=this.value">
      <button class="btn soft xs" style="color:#F3B7A5" onclick="DB.footer.cols[${ci}].links.splice(${li},1);Admin.render()">${I.trash}</button>
     </div>`).join('')}
    <button class="btn soft xs" onclick="DB.footer.cols[${ci}].links.push({t:'رابط جديد',u:'#/home'});Admin.render()">${I.plus} إضافة رابط</button>
   </div>`).join('')}
   <div class="ad-grid2" style="margin-top:12px">
    <div class="afld"><label>عنوان وسائل الدفع</label><input value="${esc(F.payTitle)}" oninput="DB.footer.payTitle=this.value"></div>
    <div class="afld"><label>نص الحقوق</label><input value="${esc(F.rights)}" oninput="DB.footer.rights=this.value"></div>
   </div>
   <button class="btn gold sm" onclick="Admin.save('تم حفظ الفوتر ✓')">${I.check} حفظ الفوتر</button></div>

  <div class="ad-card"><h3>الصفحات المخصصة (${DB.pages.length})
    <button class="btn gold sm" onclick="Admin.pgForm()">${I.plus} إضافة صفحة</button></h3>
   <p style="font-size:12.5px;color:#A08B63;margin-bottom:12px">صفحات كاملة (شروط، سياسات، أو أي محتوى) — اربطيها من الفوتر أو أي زر برابط <b dir="ltr">#/page/المعرّف</b></p>
   <div style="overflow-x:auto"><table class="ad-table"><tr><th>العنوان</th><th>الرابط</th><th>الحجم</th><th></th></tr>
   ${DB.pages.map(p=>`<tr>
     <td><b style="color:#F0E2C4">${esc(p.title)}</b></td>
     <td dir="ltr" style="font-size:11px;color:#A08B63">#/page/${p.id}</td>
     <td>${fmt(p.body.length)} حرف</td>
     <td><div class="ad-act">
       <button title="معاينة" onclick="Admin.close();go('#/page/${p.id}')">${I.eye}</button>
       <button title="تعديل" onclick="Admin.pgForm('${p.id}')">${I.edit}</button>
       <button class="dl" title="حذف" onclick="Admin.delPg('${p.id}')">${I.trash}</button>
     </div></td></tr>`).join('')}
   </table></div></div>`;
 },
 pgForm(id){Admin.pg=id?JSON.parse(JSON.stringify(DB.pages.find(x=>x.id===id))):{id:uid('pg'),title:'',body:'',_new:true};Admin.render()},
 vPgForm(){const p=Admin.pg;
  return `<div class="ad-card"><h3>${p._new?'صفحة جديدة':'تعديل: '+esc(p.title)}
    <button class="btn soft sm" onclick="Admin.pg=null;Admin.render()">→ رجوع</button></h3>
   <div class="afld"><label>عنوان الصفحة *</label><input id="pgT" value="${esc(p.title)}" placeholder="مثال: سياسة الضمان"></div>
   <div class="afld"><label>محتوى الصفحة * — اتركي سطرًا فارغًا بين الفقرات</label>
    <textarea id="pgB" style="min-height:280px">${esc(p.body)}</textarea></div>
   <div class="ad-empty" style="margin-bottom:14px">رابط الصفحة: <b dir="ltr">#/page/${p.id}</b> — استخدميه في الفوتر أو أزرار الأقسام.</div>
   <div style="display:flex;gap:10px;flex-wrap:wrap">
    <button class="btn gold" style="padding:14px 34px" onclick="Admin.savePg()">${I.check} حفظ الصفحة</button>
    <button class="btn soft" onclick="Admin.pg=null;Admin.render()">إلغاء</button>
    ${!p._new?`<button class="btn" style="background:#5c3325;color:#F3D9CE;margin-right:auto" onclick="Admin.delPg('${p.id}');Admin.pg=null">${I.trash} حذف الصفحة</button>`:''}
   </div></div>`;
 },
 savePg(){const p=Admin.pg;p.title=$('#pgT').value.trim();p.body=$('#pgB').value.trim();
  if(!p.title){toast('اكتبي عنوان الصفحة','warn');return}
  if(!p.body){toast('اكتبي محتوى الصفحة','warn');return}
  if(p._new){delete p._new;DB.pages.push(p)}
  else{const i=DB.pages.findIndex(x=>x.id===p.id);DB.pages[i]=p}
  Admin.pg=null;Admin.save('تم حفظ الصفحة ✓');Admin.render()},
 delPg(id){if(!confirm('حذف هذه الصفحة نهائيًا؟ تأكدي من إزالة روابطها من الفوتر.'))return;
  DB.pages=DB.pages.filter(p=>p.id!==id);Admin.save('تم حذف الصفحة');Admin.render()},

 /* ================= LIVE EDIT ================= */
 T:{},M:{},live:false,
 gtxt(el){return (el.innerText!=null?el.innerText:el.textContent)||''},
 buildIdx(){
  Admin.T={};Admin.M={};
  const reg=(o,p)=>{if(!o)return;
   for(const k in o){const v=o[k];const pp=Array.isArray(o)?p+'['+k+']':p+'.'+k;
    if(typeof v==='string'){
     if(v.startsWith('data:image')||v.startsWith('@')){const s=img(v);if(s)(Admin.M[s]=Admin.M[s]||[]).push(pp)}
     else if(v.trim()&&v.length<500&&!/^#\//.test(v)&&!/^\+?[\d\s-]{6,}$/.test(v)){
      const key=v.replace(/\s+/g,' ').trim();(Admin.T[key]=Admin.T[key]||[]).push(pp)}
    }else if(typeof v==='object'&&v)reg(v,pp);
   }};
  reg(DB.content,'DB.content');reg(DB.hero,'DB.hero');reg(DB.aboutStrip,'DB.aboutStrip');
  reg(DB.aboutPage,'DB.aboutPage');reg(DB.offersPage,'DB.offersPage');reg(DB.footer,'DB.footer');
  reg(DB.features,'DB.features');reg(DB.banners,'DB.banners');reg(DB.stats,'DB.stats');
  reg(DB.reviews,'DB.reviews');reg(DB.faqs,'DB.faqs');reg(DB.perks,'DB.perks');reg(DB.sizeTips,'DB.sizeTips');
  reg(DB.custom,'DB.custom');reg(DB.pages,'DB.pages');reg(DB.insta,'DB.insta');
  reg(DB.cats,'DB.cats');reg(DB.products,'DB.products');
  ['topbar','footerAbout','nameEn','nameAr','address','instagram','facebook','tiktok','email','vatNote','logo'].forEach(k=>{
   const v=DB.settings[k];if(typeof v!=='string'||!v)return;
   if(v.startsWith('data:image')){(Admin.M[v]=Admin.M[v]||[]).push('DB.settings.'+k)}
   else{const key=v.replace(/\s+/g,' ').trim();(Admin.T[key]=Admin.T[key]||[]).push('DB.settings.'+k)}
  });
 },
 setPath(p,v){(new Function('v',p+'=v'))(v)},
 startLive(){
  Admin.close();document.body.classList.add('live');Admin.live=true;Admin.buildIdx();
  if(!$('#liveBar')){const b=document.createElement('div');b.id='liveBar';
   const pgs=[['#/home','الرئيسية'],['#/products','المنتجات'],['#/product/'+(DB.products[0]||{}).id,'صفحة منتج'],['#/collections','المجموعات'],['#/offers','العروض'],['#/about','عن أثير'],['#/contact','تواصلي معنا'],['#/faq','الأسئلة'],['#/track','تتبع الطلب'],['#/size','اعرفي مقاسك'],['#/cart','السلة'],...DB.pages.map(p=>['#/page/'+p.id,p.title])];
   b.innerHTML=`<span>${I.edit} <b>التعديل المباشر</b> — اضغطي أي نص أو صورة أو سعر، واسحبي الأقسام بمقبض ⠿</span>
   <div><select id="lvGoto" style="max-width:170px;padding:9px 12px;border-radius:10px;border:1px solid #3B2F20;background:#2c2317;color:#EBDFC8" onchange="go(this.value)">${pgs.map(([u,t])=>`<option value="${u}">${esc(t)}</option>`).join('')}</select>
   <button class="btn soft sm" onclick="Admin.stopLive(1);setTimeout(()=>Admin.go('sections'),50)">${I.plus} قسم جديد</button>
   <button class="btn soft sm" onclick="Admin.stopLive(1)">${I.grid} فتح اللوحة</button>
   <button class="btn gold sm" onclick="Admin.stopLive()">${I.check} إنهاء وحفظ</button></div>`;
   document.body.appendChild(b)}
  document.addEventListener('click',Admin.liveClick,true);
  if(!location.hash||location.hash==='#')location.hash='#/home';
  render();toast('وضع التعديل المباشر مفعّل ✏️');
 },
 stopLive(open){
  document.body.classList.remove('live');Admin.live=false;
  const b=$('#liveBar');if(b)b.remove();
  document.removeEventListener('click',Admin.liveClick,true);
  $$('.lv-handle').forEach(h=>h.remove());
  const pe=$('#pePop');if(pe)pe.remove();
  render();if(open)Admin.open();else toast('تم حفظ كل تعديلاتك ✓');
 },
 liveClick(e){
  if(e.target.closest('#liveBar')||e.target.closest('.lv-handle')||e.target.closest('#toasts'))return;
  if(e.target.closest('.lv-edit'))return;
  e.preventDefault();e.stopPropagation();
  const pw=e.target.closest('.pprice,.pd-price');
  if(pw){const card=e.target.closest('[data-pid]');if(card){Admin.priceEd(card.dataset.pid);return}}
  const st=e.target.closest('.stat');
  if(st&&e.target.closest('b')){
   const i=$$('#app .stat').indexOf(st);
   if(i>-1){const b=st.querySelector('b');b.textContent=DB.stats[i].n+(DB.stats[i].x||'');
    Admin.editEl(b,`DB.stats[${i}].n`,DB.stats[i].n+(DB.stats[i].x||''));
    return}}
  if(e.target.tagName==='IMG'){
   const s=e.target.getAttribute('src'),ps=Admin.M[s];
   if(!ps||!ps.length){toast('هذه الصورة تُستبدل من اللوحة','warn');return}
   Admin.pickImg(ps[0],e.target,s);return;
  }
  let t=e.target,hit=null;
  for(let i=0;i<6&&t&&t.id!=='app'&&t!==document.body&&t.id!=='siteFooter'&&t.id!=='hd'&&t.id!=='topbar';i++,t=t.parentElement){
   const key=Admin.gtxt(t).replace(/\s+/g,' ').trim();
   if(key&&Admin.T[key]){hit=[t,Admin.T[key][0],key];break}
  }
  if(!hit){
   const key=Admin.gtxt(e.target).replace(/\s+/g,' ').trim();
   if(key&&Admin.T[key])hit=[e.target,Admin.T[key][0],key];
  }
  if(!hit){toast('هذا العنصر ديناميكي (مثل الأسعار) — يُعدل من اللوحة','warn');return}
  const paths=Admin.T[hit[2]]||[hit[1]];let path=paths[0];
  if(paths.length>1){
   const inFt=!!e.target.closest('#siteFooter'), inNav=!!e.target.closest('#mainnav,#mobNavLinks,#hd,#topbar');
   if(inFt)path=paths.find(p=>p.indexOf('DB.footer')===0)||path;
   else if(inNav)path=paths.find(p=>p.indexOf('DB.content.nav')===0||p.indexOf('DB.cats')===0||p.indexOf('DB.settings')===0)||paths.find(p=>p.indexOf('DB.footer')!==0)||path;
   else path=paths.find(p=>p.indexOf('DB.footer')!==0)||path;
  }
  Admin.editEl(hit[0],path,hit[2]);
 },
 editEl(el,path,oldKey){
  el.contentEditable='true';el.classList.add('lv-edit');el.focus();
  try{document.getSelection().selectAllChildren(el)}catch(x){}
  const done=()=>{
   el.removeEventListener('blur',done);
   el.contentEditable='false';el.classList.remove('lv-edit');
   const nv=Admin.gtxt(el).replace(/\s+/g,' ').trim();
   if(nv&&nv!==oldKey){
    let sv=Admin.gtxt(el).trim();
    if(/^DB\.stats\[\d+\]\.n$/.test(path))sv=sv.replace(/[+٪%]+$/,'').trim();
    Admin.setPath(path,sv);saveDB();
    if(Admin.T[oldKey]){Admin.T[oldKey]=Admin.T[oldKey].filter(x=>x!==path);if(!Admin.T[oldKey].length)delete Admin.T[oldKey]}
    (Admin.T[nv]=Admin.T[nv]||[]).push(path);
    toast('تم حفظ التعديل ✓');
   }else if(!nv){el.textContent=oldKey}
  };
  el.addEventListener('blur',done);
  el.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.shiftKey){ev.preventDefault();el.blur()}if(ev.key==='Escape'){el.textContent=oldKey;el.blur()}});
 },
 pickImg(path,imgEl,oldSrc){
  const inp=document.createElement('input');inp.type='file';inp.accept='image/*';
  inp.onchange=()=>{const f=inp.files[0];if(!f)return;
   fileToData(f,1400,d=>{
    Admin.setPath(path,d);saveDB();imgEl.src=d;
    if(Admin.M[oldSrc]){Admin.M[oldSrc]=Admin.M[oldSrc].filter(x=>x!==path);if(!Admin.M[oldSrc].length)delete Admin.M[oldSrc]}
    (Admin.M[d]=Admin.M[d]||[]).push(path);
    toast('تم استبدال الصورة وحفظها ✓');
   })};
  inp.click();
 },
 liveMark(){
  if(!document.body.classList.contains('live'))return;
  $$('.lv-handle').forEach(h=>h.remove());
  const sel=$('#lvGoto');if(sel)sel.value=hash();
  $$('#app [data-ord]').forEach(w=>{
   if(w.parentElement.closest('[data-ord]'))return;
   w.style.position='relative';
   const spec=w.dataset.ord;
   const h=document.createElement('div');h.className='lv-handle';
   h.innerHTML='⠿ اسحبي للترتيب <span class="lv-eye" title="إخفاء القسم">👁</span>';
   h.draggable=true;h.dataset.spec=spec;
   h.querySelector('.lv-eye').addEventListener('click',ev=>{ev.stopPropagation();Admin.hideKey(spec)});
   h.addEventListener('dragstart',()=>{Admin._dk=spec});
   w.addEventListener('dragover',ev=>{ev.preventDefault();w.classList.add('lv-over')});
   w.addEventListener('dragleave',()=>w.classList.remove('lv-over'));
   w.addEventListener('drop',ev=>{ev.preventDefault();w.classList.remove('lv-over');Admin.moveSec(Admin._dk,spec)});
   w.appendChild(h);
  });
 },
 ordList(path){return (new Function('return '+path))()},
 moveSec(from,to){
  if(!from||!to||from===to)return;
  const [lp1,k1]=from.split(':'),[lp2,k2]=to.split(':');
  if(lp1!==lp2){toast('لا يمكن نقل القسم بين صفحات مختلفة','warn');return}
  const o=Admin.ordList(lp1),fi=o.indexOf(k1),ti=o.indexOf(k2);
  if(fi<0||ti<0)return;
  o.splice(fi,1);o.splice(ti,0,k1);
  saveDB();render();toast('تم إعادة ترتيب الأقسام ✓');
 },
 hideKey(spec){
  const [lp,k]=spec.split(':');
  if(lp==='DB.order'){
   const c=DB.custom.find(x=>x.id===k);
   if(c)c.on=false;else DB.sections[k]=false;
  }else if(lp==='DB.aboutPage.order'){DB.aboutPage.off[k]=true}
  else return;
  saveDB();render();
  toast('تم إخفاء القسم — يمكنك إعادته من اللوحة ← منشئ الأقسام');
 },
 priceEd(pid){
  const p=P(pid);if(!p)return;
  const ex=$('#pePop');if(ex)ex.remove();
  const d=document.createElement('div');d.id='pePop';
  d.innerHTML=`<h5>تعديل سعر: <b style="color:var(--goldD)">${esc(p.name)}</b></h5>
   <div class="ad-grid2">
    <div><label>السعر (${esc(DB.settings.currency)})</label><input type="number" id="peP" value="${p.price}"></div>
    <div><label>قبل الخصم (اختياري)</label><input type="number" id="peO" value="${p.old||''}"></div>
   </div>
   <div class="row">
    <button class="btn gold sm" style="flex:1" onclick="Admin.peSave('${p.id}')">${I.check} حفظ</button>
    <button class="btn soft sm" onclick="$('#pePop').remove()">إلغاء</button>
   </div>`;
  document.body.appendChild(d);$('#peP').focus();
 },
 peSave(pid){
  const p=P(pid),np=+$('#peP').value||0,no=+$('#peO').value||0;
  if(!np){toast('اكتبي سعرًا صحيحًا','warn');return}
  p.price=np;p.old=no>np?no:0;if(p.old)p.flags.offer=true;
  $('#pePop').remove();saveDB();render();toast('تم تحديث السعر ✓');
 },

 /* ---- backup & data ---- */
 vData(){
  let kb=0;try{kb=Math.round((JSON.stringify(DB).length+JSON.stringify(orders).length)/1024)}catch(e){}
  return `<div class="ad-card" style="max-width:680px"><h3>نسخ احتياطي واستعادة</h3>
   <p style="font-size:12.5px;color:#C9BBA0;line-height:2;margin-bottom:16px">كل البيانات (المنتجات، الأقسام، الإعدادات، الطلبات) محفوظة داخل متصفحك تلقائيًا. حجم البيانات الحالي: <b style="color:#E7C88D">${fmt(kb)} كيلوبايت</b>.<br>ننصح بتصدير نسخة احتياطية بعد أي تعديلات كبيرة — يمكنك استيرادها على أي جهاز آخر.</p>
   <div style="display:flex;gap:10px;flex-wrap:wrap">
    <button class="btn gold" onclick="Admin.expData()">${I.data} تصدير نسخة احتياطية (JSON)</button>
    <label class="btn soft" style="cursor:pointer">${I.up} استيراد نسخة<input type="file" accept=".json,application/json" hidden onchange="Admin.impData(this)"></label>
   </div></div>
  <div class="ad-card" style="max-width:680px"><h3 style="color:#F3B7A5">منطقة الخطر</h3>
   <p style="font-size:12.5px;color:#C9BBA0;margin-bottom:14px">إعادة الضبط تمسح كل تعديلاتك وطلباتك وتعيد بيانات العرض الافتراضية.</p>
   <button class="btn" style="background:#5c3325;color:#F3D9CE" onclick="Admin.resetAll()">${I.trash} إعادة ضبط المتجر بالكامل</button></div>`;
 },
 expData(){
  const data=JSON.stringify({v:1,exported:new Date().toISOString(),db:DB,orders},null,1);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));
  a.download='atheer-backup-'+new Date().toISOString().slice(0,10)+'.json';
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast('تم تنزيل النسخة الاحتياطية ✓');
 },
 impData(inp){
  const f=inp.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{try{
    const j=JSON.parse(r.result);
    if(!j.db||!j.db.products)throw 0;
    store.set('atheer_db',j.db);store.set('atheer_orders',j.orders||[]);
    loadDB();orders=store.get('atheer_orders',[]);
    applyTheme();renderChrome();render();Admin.render();
    toast('تم استيراد النسخة بنجاح ✓');
   }catch(e){toast('ملف غير صالح — تأكدي أنه نسخة أثير الاحتياطية','warn')}};
  r.readAsText(f);
 },
 resetAll(){
  if(!confirm('سيتم مسح كل التعديلات والطلبات نهائيًا والعودة للوضع الافتراضي. متابعة؟'))return;
  ['atheer_db','atheer_orders','atheer_cart','atheer_wish','atheer_coupon','atheer_size','atheer_recent','atheer_recentq','atheer_addr','atheer_ship','atheer_pxmm'].forEach(k=>store.del(k));
  location.reload();
 }
};

/* ================= ROUTER & RENDER ================= */
function render(){
 clearInterval(cdTimer);clearInterval(revTimer);
 const h=hash().slice(2).split('?')[0].split('/');
 const key=h[0]||'home', pg=Pages[key]||Pages.home;
 const html=pg(h[1]);
 if(html==='')return; // page redirected
 renderChrome();
 $('#app').innerHTML=html;
 UI.badges();UI.renderDrawer();
 mountReviews();mountCountdown();mountCounters();
 if(key==='products')drawList();
 if(key==='size'){const r=$('#sizeRange');if(r)sizerDraw(r.value)}
 if(key==='account')acctTab(0);
 UI.reveal();
 if(document.body.classList.contains('live')&&Admin.liveMark)Admin.liveMark();
}

/* ---------- scroll effects ---------- */
let _tick=false;
addEventListener('scroll',()=>{
 if(_tick)return;_tick=true;
 requestAnimationFrame(()=>{
  const y=scrollY, dh=document.documentElement.scrollHeight-innerHeight;
  $('#progress').style.width=(dh>0?y/dh*100:0)+'%';
  $('#hd').classList.toggle('sc',y>10);
  $('#toTop').classList.toggle('show',y>520);
  const hi=$('#heroImg');if(hi)hi.style.transform=`translateY(${Math.min(y*.2,130)}px) scale(1.08)`;
  _tick=false;
 });
},{passive:true});

/* ---------- keyboard ---------- */
addEventListener('keydown',e=>{
 if(e.key==='Escape'){UI.closeAll();if($('#admin').classList.contains('show')&&!Admin.ep&&!Admin.ec)Admin.close()}
});


/* ---------- cross-tab sync (site <-> admin) ---------- */
addEventListener('storage',e=>{
 if(!e.key||e.key.indexOf('atheer_')!==0)return;
 if(e.key==='atheer_db')loadDB();
 else if(e.key==='atheer_orders')orders=store.get('atheer_orders',[]);
 else return;
 applyTheme();
 const adm=$('#admin');
 if(adm&&adm.classList.contains('show')){renderChrome();Admin.render()}
 else render();
});

/* ---------- boot ---------- */
loadDB();
applyTheme();
if(!location.hash)location.hash='#/home';
render();
setTimeout(()=>$('#preloader').classList.add('done'),700);
setTimeout(()=>$('#preloader').remove(),1700);
