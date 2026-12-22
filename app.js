'use strict';
const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
const dateKey = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today = () => dateKey(new Date());
const stamp = () => new Date().toISOString();
const locale = () => data.settings.language==='en'?'en':'ar';
const fmtDate = (s, time=false) => { if (!s) return 'غير محدد'; const d = new Date(s.length===10?s+'T12:00:00':s); return Number.isNaN(+d)?'غير محدد':new Intl.DateTimeFormat(locale(), {day:'numeric',month:'short',year:'numeric',...(time?{hour:'numeric',minute:'2-digit'}:{})}).format(d); };
const longDate = () => new Intl.DateTimeFormat(locale(),{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
const number = n => new Intl.NumberFormat(locale()).format(n);
const paths = {
 logo:'M4 16l5-9 4 7 4-7 4 9 M5 20h14',
 home:'M3 10l9-7 9 7v10h-6v-7H9v7H3z',
 device:'M3 4h18v13H3z M8 21h8 M12 17v4',
 project:'M3 7h7l2 2h9v11H3z M3 7V5h7l2 2h7v2',
 task:'M5 4h14v17H5z M8 9l2 2 5-5 M8 16h8',
 calendar:'M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18',
 assistant:'M12 3l2.1 6.9L21 12l-6.9 2.1L12 21l-2.1-6.9L3 12l6.9-2.1z',
 study:'M3 5c4-2 7-1 9 1 2-2 5-3 9-1v14c-4-2-7-1-9 1-2-2-5-3-9-1z M12 6v14',
 knowledge:'M4 4h13l3 3v14H4z M8 9h8 M8 13h8 M8 17h5',
 game:'M7 8h10c3 0 4 4 5 9 .4 2-2 3-4 1l-3-3H9l-3 3c-2 2-4 1-4-1 1-5 2-9 5-9z M7 10v5 M5 12h5 M16 11h.1 M19 14h.1',
 film:'M3 5h18v15H3z M7 5v15 M17 5v15 M3 10h4 M17 10h4 M3 15h4 M17 15h4',
 chart:'M4 20h17 M7 17v-5 M12 17V7 M17 17V3',
 settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M9 3h6l1 3 3 1 2 5-2 4-3 2-1 3H9l-1-3-3-2-2-4 2-5 3-1z',
 plus:'M12 5v14 M5 12h14', search:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M15 15l6 6',
 close:'M6 6l12 12 M18 6L6 18', check:'M4 12l5 5L20 6', edit:'M4 20l4-1L20 7l-4-4L4 15z M13 6l4 4',
 trash:'M4 7h16 M9 7V4h6v3 M7 7l1 14h8l1-14 M10 10v8 M14 10v8',
 arrow:'M19 12H5 M10 7l-5 5 5 5', menu:'M4 6h16 M4 12h16 M4 18h16',
 clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l4 2',
 download:'M12 3v12 M7 10l5 5 5-5 M4 17v4h16v-4',
 sliders:'M4 7h16 M4 17h16 M8 4v6 M16 14v6',
 bell:'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5z M10 20h4'
};
const ico = (name,size=20) => '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[name]||paths.knowledge)+'"/></svg>';
const sections = [
 ['home','الرئيسية','home'],['assistant','المساعد الشخصي','assistant'],['devices','أجهزتي','device'],
 ['projects','مشاريعي','project'],['tasks','المهام والتقويم','task'],['study','الدراسة والتعلم','study'],
 ['knowledge','مكتبتي المعرفية','knowledge'],['games','الألعاب','game'],['media','الأفلام والمسلسلات','film'],
 ['stats','الإحصائيات','chart'],['settings','الإعدادات','settings']
];
const field = (key,label,type='text',extra={}) => ({key,label,type,...extra});
const opts = (key,label,options) => field(key,label,'select',{options});
const common = [field('name','الاسم','text',{required:true}),field('notes','ملاحظات','textarea')];
const cfg = {
 devices:{sing:'جهاز',fields:[common[0],field('company','الشركة'),field('model','الموديل'),field('specs','المواصفات التقنية','textarea'),field('system','النظام والإصدار'),field('accessories','الملحقات','textarea'),common[1]],logs:['المشاكل والأعطال','الصيانة والإصلاحات','التحديثات','الحلول السابقة'],image:true},
 projects:{sing:'مشروع',fields:[common[0],field('description','الوصف','textarea'),field('start','تاريخ البدء','date'),opts('status','الحالة',['فكرة جديدة','قيد التخطيط','قيد التنفيذ','متوقف مؤقتاً','مكتمل']),field('progress','نسبة الإنجاز','number',{min:0,max:100}),field('goals','الأهداف','textarea'),field('ideas','أفكار مستقبلية','textarea'),field('links','الروابط','textarea'),common[1]],logs:['سجل التعديلات','الإنجازات'],image:true,files:true},
 tasks:{sing:'مهمة',fields:[common[0],field('date','تاريخ المهمة','date'),field('time','الوقت','time'),field('deadline','الموعد النهائي','date'),opts('priority','الأولوية',['عادية','عالية','منخفضة']),field('project','المشروع المرتبط','project'),opts('repeat','التكرار',['بدون','يومي','أسبوعي','شهري']),opts('status','الحالة',['待']),common[1]]},
 study:{sing:'عنصر دراسي',fields:[common[0],opts('type','النوع',['مادة','واجب','اختبار','ملاحظة','ملخص','مهارة']),field('date','الموعد','date'),opts('status','الحالة',['مخطط','قيد التعلم','مكتمل']),common[1]]},
 knowledge:{sing:'معلومة',fields:[common[0],field('category','التصنيف'),field('notes','المعلومة','textarea',{required:true}),field('source','المصدر')]},
 games:{sing:'لعبة',fields:[common[0],field('platform','المنصة'),opts('status','الحالة',['أمتلكها','ألعبها حالياً','مكتملة','أرغب بتجربتها']),field('progress','نسبة التقدم','number',{min:0,max:100}),field('goals','الأهداف','textarea'),common[1]],image:true},
 media:{sing:'عمل',fields:[common[0],opts('type','النوع',['فيلم','مسلسل']),opts('status','حالة المشاهدة',['أريد مشاهدته','أشاهده حالياً','مكتمل','متوقف']),field('episode','آخر حلقة'),field('rating','التقييم الشخصي من 10','number',{min:0,max:10,step:'0.5'}),common[1]],image:true}
};
cfg.tasks.fields.find(f=>f.key==='status').options=['متبقية','قيد التنفيذ','مكتملة','مؤرشفة'];
const collectionKeys = Object.keys(cfg);
const widgets = ['stats','tasks','projects','reminders','updates','shortcuts'];
const widgetNames = {stats:'الإحصائيات',tasks:'مهام اليوم',projects:'المشاريع النشطة',reminders:'المواعيد القادمة',updates:'آخر التحديثات',shortcuts:'الاختصارات'};
function fresh(){return {version:1,collections:Object.fromEntries(collectionKeys.map(k=>[k,[]])),settings:{theme:'dark',accent:'#45d58b',language:'ar',notifications:false,widgets:widgets.map(id=>({id,visible:true}))},events:[]};}
let data=fresh(), db, dbRevision=0, page='home', selectedDetail='', query='', taskView='list', month=new Date(new Date().getFullYear(),new Date().getMonth(),1), chat=[], modalState=null, widgetDraft=null, toastTimer, saveQueue=Promise.resolve(), lastReminder='';
function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open('M7Life',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
function readDB(){return new Promise((resolve,reject)=>{const tx=db.transaction('state','readonly'),r=tx.objectStore('state').get('main');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
function save(){const snapshot=structuredClone(data);const run=()=>new Promise((resolve,reject)=>{const tx=db.transaction('state','readwrite'),store=tx.objectStore('state'),r=store.get('main');let conflict=false;const revision=dbRevision+1;
 r.onsuccess=()=>{if((r.result?.revision||0)!==dbRevision){conflict=true;tx.abort();return;}snapshot.revision=revision;store.put(snapshot,'main');};
 tx.oncomplete=()=>{dbRevision=revision;resolve();};tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(conflict?Error('M7_CONFLICT'):tx.error);});const p=saveQueue.then(run);saveQueue=p.catch(()=>{});return p;}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3400);}
function applyTheme(){document.body.classList.toggle('light',data.settings.theme==='light');const c=/^#[0-9a-f]{6}$/i.test(data.settings.accent)?data.settings.accent:'#45d58b';document.documentElement.style.setProperty('--accent',c);document.documentElement.style.setProperty('--accent-rgb',[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)).join(','));}
function eventLog(key,name,action){data.events.unshift({key,name,action,at:stamp()});}
async function commit(){try{await save();return true;}catch(e){toast(e?.message==='M7_CONFLICT'?'تغيرت البيانات في نافذة أخرى. صدّر نسختك إن لزم ثم أعد تحميل الصفحة.':'تعذر حفظ البيانات. تحقق من مساحة التخزين وصدّر نسخة احتياطية.');return false;}}
function route(p,id=''){const hash='#/'+p+(id?'/'+encodeURIComponent(id):'');if(location.hash!==hash)history.pushState(null,'',hash);}
function go(p){if(!sections.some(s=>s[0]===p))return;page=p;selectedDetail='';query='';route(p);closeModal();render();window.scrollTo(0,0);}
function readRoute(){const [,p,id]=location.hash.split('/');let decoded='';try{decoded=decodeURIComponent(id||'');}catch{}page=sections.some(s=>s[0]===p)?p:'home';selectedDetail=['devices','projects'].includes(page)&&data.collections[page].some(i=>i.id===decoded)?decoded:'';query='';closeModal();render();}
function navButton(s){return '<button data-go="'+s[0]+'" class="'+(page===s[0]?'active':'')+'">'+ico(s[2])+'<span>'+s[1]+'</span></button>';}
function shell(){const sec=sections.find(s=>s[0]===page);return '<div class="shell"><aside class="sidebar"><div class="brand"><div class="brandmark">'+ico('logo',29)+'</div><div><div class="brandname">M7 LIFE</div><small>مركز حياتي الشخصي</small></div></div><div class="navlabel">مساحة العمل</div><nav class="nav">'+sections.slice(0,5).map(navButton).join('')+'</nav><div class="navlabel">المعرفة والترفيه</div><nav class="nav">'+sections.slice(5,9).map(navButton).join('')+'</nav><div class="navlabel">النظام</div><nav class="nav">'+sections.slice(9).map(navButton).join('')+'</nav><div class="sidefoot"><span class="localdot"></span> تخزين محلي · M7 LIFE</div></aside><main class="main"><header class="topbar"><div class="crumb">مساحتي &nbsp; / &nbsp; '+sec[1]+'</div><div class="topactions"><button class="iconbtn" data-act="search-all" title="بحث في جميع البيانات">'+ico('search')+'</button><button class="iconbtn" data-go="settings" title="الإعدادات">'+ico('settings')+'</button></div></header><header class="mobile-header"><div class="brand"><div class="brandmark" style="width:34px;height:34px;border-radius:10px">'+ico('logo',22)+'</div><div class="brandname">M7 LIFE</div></div><button class="iconbtn" data-act="menu" aria-label="القائمة">'+ico('menu')+'</button></header><div class="content" id="content"></div></main><nav class="mobile-nav">'+[sections[0],sections[4],sections[1],sections[3]].map(navButton).join('')+'<button data-act="menu">'+ico('menu')+'<span>المزيد</span></button></nav></div>';}
function render(){applyTheme();$('app').innerHTML=shell();const el=$('content');if(selectedDetail){const i=data.collections[page].find(x=>x.id===selectedDetail);el.innerHTML=i?'<div class="pagehead"><div><button class="textbtn" data-go="'+page+'">'+ico('arrow',16)+' العودة إلى القائمة</button><h1>'+esc(i.name)+'</h1></div></div><section class="panel">'+detailBody(page,i)+'</section>':collectionView(page);}else if(page==='home')el.innerHTML=dashboard();else if(page==='assistant')el.innerHTML=assistantView();else if(page==='stats')el.innerHTML=statsView();else if(page==='settings')el.innerHTML=settingsView();else el.innerHTML=collectionView(page);translateUI();}
function head(title,sub,button=''){return '<div class="pagehead"><div><h1>'+title+'</h1><p class="sub">'+sub+'</p></div>'+button+'</div>';}
function addButton(k){return '<button class="primary" data-add="'+k+'">'+ico('plus',18)+' إضافة '+cfg[k].sing+'</button>';}
function empty(icon,text,action=''){return '<div class="empty">'+ico(icon,27)+'<div>'+text+'</div>'+action+'</div>';}
function stat(icon,n,label){return '<div class="stat"><div class="ico">'+ico(icon,19)+'</div><strong>'+number(n)+'</strong><span>'+label+'</span></div>';}
const pending = t => !['مكتملة','مؤرشفة'].includes(t.status);
const activeProjects = () => data.collections.projects.filter(p=>p.status==='قيد التنفيذ');
function heroArt(){return '<svg class="hero-art" viewBox="0 0 280 240" fill="none" aria-hidden="true"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a1f8be"/><stop offset="1" stop-color="#2ba568"/></linearGradient></defs><g transform="translate(140 120) rotate(-22)" stroke="url(#g)"><ellipse rx="108" ry="42" stroke-width="1.2" opacity=".5"/><ellipse rx="96" ry="56" stroke-width="1.3" opacity=".55"/><ellipse rx="76" ry="72" stroke-width="1.4" opacity=".65"/><ellipse rx="52" ry="86" stroke-width="1.3" opacity=".7"/><ellipse rx="32" ry="96" stroke-width="1" opacity=".55"/><circle r="29" fill="#63de94" fill-opacity=".16" stroke-width="2"/><path d="M-19 10L-9-11 0 5 10-12 20 10" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="89" cy="-20" r="4" fill="#91efae"/><circle cx="-63" cy="46" r="3" fill="#91efae"/></g></svg>';}
function taskRow(t){return '<div class="listrow"><button class="check '+(!pending(t)?'done':'')+'" data-toggle="'+esc(t.id)+'" aria-label="تغيير حالة المهمة">'+(!pending(t)?ico('check',15):'')+'</button><div class="grow"><button class="detail-link" data-detail="tasks" data-id="'+esc(t.id)+'">'+esc(t.name)+'</button><div class="sub">'+esc(t.time||fmtDate(t.date))+'</div></div><span class="badge">'+esc(t.priority)+'</span></div>';}
function projectRow(p){return '<div class="listrow"><div class="tileico">'+ico('project')+'</div><div class="grow"><button class="detail-link" data-detail="projects" data-id="'+esc(p.id)+'">'+esc(p.name)+'</button><div class="progress"><i style="width:'+Number(p.progress||0)+'%"></i></div></div><span class="sub">'+number(p.progress||0)+'٪</span></div>';}
function panel(title,body,dest){return '<section class="panel"><div class="row"><h2>'+title+'</h2>'+(dest?'<button class="textbtn" data-go="'+dest+'">عرض الكل</button>':'')+'</div>'+body+'</section>';}
function upcoming(){return data.collections.tasks.filter(t=>pending(t)&&((t.deadline||t.date||'')>=today())).sort((a,b)=>(a.deadline||a.date).localeCompare(b.deadline||b.date));}
function dashboard(){
 const c=data.collections, todays=c.tasks.filter(t=>pending(t)&&t.date===today()), active=activeProjects();
 const blocks={
 stats:'<div class="stats">'+stat('task',c.tasks.filter(pending).length,'مهام متبقية')+stat('project',active.length,'مشاريع نشطة')+stat('device',c.devices.length,'أجهزة مسجلة')+stat('knowledge',c.knowledge.length,'معلومات محفوظة')+'</div>',
 tasks:panel('مهام اليوم',todays.length?todays.map(taskRow).join(''):empty('task','لا توجد مهام مجدولة اليوم.','<button class="textbtn" data-add="tasks">أضف مهمة</button>'),'tasks'),
 projects:panel('المشاريع النشطة',active.length?active.slice(0,5).map(projectRow).join(''):empty('project','لا توجد مشاريع قيد التنفيذ.','<button class="textbtn" data-add="projects">أضف مشروعاً</button>'),'projects'),
 reminders:panel('المواعيد القادمة',upcoming().length?upcoming().slice(0,5).map(taskRow).join(''):empty('calendar','لا توجد مواعيد قادمة.'),'tasks'),
 updates:panel('آخر التحديثات',data.events.length?data.events.slice(0,5).map(e=>'<div class="listrow"><div class="grow">'+esc(e.action)+' · '+esc(e.name)+'<div class="sub">'+fmtDate(e.at,true)+'</div></div></div>').join(''):empty('clock','ستظهر تحديثاتك هنا بعد إضافة البيانات.')),
 shortcuts:'<div class="section-title"><h2>اختصارات سريعة</h2></div><div class="quick">'+[sections[1],sections[2],sections[3],sections[5]].map(s=>'<button data-go="'+s[0]+'"><span class="tileico">'+ico(s[2])+'</span>'+s[1]+'</button>').join('')+'</div>'
 };
 let rendered='',group='';const flush=()=>{if(group){rendered+='<div class="grid2 dash-grid">'+group+'</div>';group='';}};
 for(const w of data.settings.widgets.filter(w=>w.visible)){if(['stats','shortcuts'].includes(w.id)){flush();rendered+=blocks[w.id];}else group+=blocks[w.id];}flush();
 return '<section class="hero"><div class="hero-copy"><div class="eyebrow">'+ico('calendar',15)+longDate()+'</div><h1>أهلاً بك في M7 LIFE</h1><p>مساحتك الشخصية لتنظيم يومك ومعرفتك ومشاريعك.</p></div>'+heroArt()+'</section>'+rendered+
 '<div class="section-title"><h2>لوحة التحكم</h2><button class="secondary small" data-act="widgets">'+ico('sliders',16)+' تخصيص اللوحة</button></div>';
}
function searchBox(placeholder){return '<div class="searchbox">'+ico('search',18)+'<input id="filter" type="search" placeholder="'+placeholder+'" value="'+esc(query)+'" aria-label="بحث"></div>';}
function searchable(item){return searchNorm([...(Object.entries(item).filter(([k,v])=>!['image','id','created','updated'].includes(k)&&(typeof v==='string'||typeof v==='number')).map(([,v])=>v)),...Object.values(item.logs||{}).flat().map(e=>e.text),...(item.files||[]).map(f=>f.name)].join(' '));}
function searchNorm(s){return norm(s).replace(/(?:ال)?(?:ايفون|ايفوني|iphone)/g,'iphone').replace(/(?:ال)?(?:ويندوز|windows)/g,'windows').replace(/(?:ال)?(?:كمبيوتري|كمبيوتر|حاسوب|حاسبي|desktop|\bpc\b)/g,'computer').replace(/(?:ال)?(?:لابتوبي|لابتوب|laptop)/g,'laptop').replace(/(?:ال)?(?:بلايستيشن|playstation)/g,'playstation');}
function matches(item,q){return !q || searchable(item).includes(searchNorm(q));}
function norm(s){return String(s).toLowerCase().replace(/[\u064B-\u065F\u0670]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim();}
function collectionView(k){const s=sections.find(x=>x[0]===k);return head(s[1],{devices:'مواصفات أجهزتك وسجلاتها في مكان واحد.',projects:'تابع أهدافك وتقدم مشاريعك.',tasks:'نظّم مهامك ومواعيدك.',study:'تابع موادك وواجباتك ومهاراتك.',knowledge:'معلوماتك التي تريد الرجوع إليها.',games:'مكتبة ألعابك وتقدمك فيها.',media:'قائمة مشاهداتك وتقييماتك.'}[k],addButton(k))+
 '<div class="toolbar">'+searchBox('ابحث في '+s[1])+(k==='tasks'?'<select class="control" id="task-view" style="width:auto">'+[['list','القائمة'],['day','اليوم'],['week','الأسبوع'],['month','الشهر'],['archive','الأرشيف']].map(([v,n])=>'<option value="'+v+'" '+(taskView===v?'selected':'')+'>'+n+'</option>').join('')+'</select>':'')+'</div><div id="results">'+collectionResults(k)+'</div>';}
function collectionResults(k){let items=data.collections[k].filter(i=>matches(i,query));
 if(k==='tasks'){
  if(taskView==='month')return calendarView(items);
  if(taskView==='archive')items=items.filter(t=>t.status==='مؤرشفة');
  else {items=items.filter(t=>t.status!=='مؤرشفة');if(taskView==='day')items=items.filter(t=>t.date===today());if(taskView==='week'){const d=new Date();d.setDate(d.getDate()-((d.getDay()+1)%7));const start=dateKey(d);d.setDate(d.getDate()+7);const end=dateKey(d);items=items.filter(t=>t.date>=start&&t.date<end);}}
  items.sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));
 }
 if(!items.length)return empty(sections.find(s=>s[0]===k)[2],query?'لا توجد نتائج مطابقة.':'لا توجد بيانات مسجلة بعد.',query?'':'<button class="secondary small" data-add="'+k+'">'+ico('plus',15)+' إضافة '+cfg[k].sing+'</button>');
 return '<div class="cards">'+items.map(i=>itemCard(k,i)).join('')+'</div>';
}
function itemCard(k,i){const f=cfg[k].fields;const secondary=k==='devices'?[i.company,i.model].filter(Boolean).join(' · '):k==='tasks'?fmtDate(i.date)+(i.time?' · '+i.time:''):k==='knowledge'?i.category:k==='study'?i.type:k==='games'?i.platform:k==='media'?i.type:i.description;
 const img=i.image&&/^data:image\/(png|jpeg|webp|gif);base64,/i.test(i.image)?'<img class="cover" src="'+esc(i.image)+'" alt="">':'';
 return '<article class="card">'+img+'<div class="cardtop"><div class="tileico">'+ico(sections.find(s=>s[0]===k)[2])+'</div>'+(i.status?'<span class="badge">'+esc(i.status)+'</span>':'')+'</div><h3>'+esc(i.name)+'</h3><p class="sub">'+esc(secondary||'')+'</p>'+
 (f.some(x=>x.key==='progress')?'<div class="progress"><i style="width:'+Number(i.progress||0)+'%"></i></div><span class="sub">'+number(i.progress||0)+'٪</span>':'')+
 '<div class="cardactions"><button class="secondary small" data-detail="'+k+'" data-id="'+esc(i.id)+'">التفاصيل</button><button class="secondary small" data-edit="'+k+'" data-id="'+esc(i.id)+'">'+ico('edit',14)+' تعديل</button></div></article>';
}
function calendarView(items){const y=month.getFullYear(),m=month.getMonth(),offset=(new Date(y,m,1).getDay()+1)%7,days=new Date(y,m+1,0).getDate();let cells=['سبت','أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة'].map(n=>'<div class="calname">'+n+'</div>').join('');for(let x=0;x<offset;x++)cells+='<div></div>';for(let n=1;n<=days;n++){const key=dateKey(new Date(y,m,n));cells+='<div class="calcell '+(key===today()?'today':'')+'"><button class="dayadd" data-day="'+key+'" title="إضافة مهمة لهذا اليوم">'+number(n)+' +</button>'+items.filter(t=>t.status!=='مؤرشفة'&&(t.date===key||t.deadline===key)).map(t=>'<button data-detail="tasks" data-id="'+esc(t.id)+'">'+esc(t.name)+'</button>').join('')+'</div>';}
 return '<div class="panel"><div class="section-title" style="margin-top:0"><button class="secondary small" data-month="-1">السابق</button><h2>'+new Intl.DateTimeFormat(locale(),{month:'long',year:'numeric'}).format(month)+'</h2><button class="secondary small" data-month="1">التالي</button></div><div class="calendar">'+cells+'</div></div>';
}
function modal(title,body,wide=false){$('overlay').innerHTML='<div class="overlay"><section class="modal '+(wide?'wide':'')+'" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="modalhead"><h2>'+esc(title)+'</h2><button class="iconbtn" data-act="close" aria-label="إغلاق">'+ico('close',18)+'</button></div>'+body+'</section></div>';translateUI();document.body.style.overflow='hidden';setTimeout(()=>$('overlay').querySelector('input:not([type=file]),textarea,select,button')?.focus(),30);}
function closeModal(){modalState=null;widgetDraft=null;$('overlay').innerHTML='';document.body.style.overflow='';}
function fieldHTML(f,v){const id='f-'+f.key, val=esc(v??'');let control;
 if(f.type==='textarea')control='<textarea id="'+id+'" name="'+f.key+'" '+(f.required?'required':'')+'>'+val+'</textarea>';
 else if(f.type==='select'||f.type==='project'){const options=f.type==='project'?[['','بدون مشروع'],...data.collections.projects.map(p=>[p.id,p.name])]:f.options.map(o=>[o,o]);control='<select id="'+id+'" name="'+f.key+'">'+options.map(([a,b])=>'<option value="'+esc(a)+'" '+(String(v??'')===a?'selected':'')+'>'+esc(b)+'</option>').join('')+'</select>';}
 else control='<input id="'+id+'" name="'+f.key+'" type="'+f.type+'" value="'+val+'" '+(f.required?'required':'')+' '+(f.min!=null?'min="'+f.min+'"':'')+' '+(f.max!=null?'max="'+f.max+'"':'')+' '+(f.step?'step="'+f.step+'"':'')+' autocomplete="off">';
 return '<div class="field '+(f.type==='textarea'?'full':'')+'"><label for="'+id+'">'+f.label+(f.required?' *':'')+'</label>'+control+'</div>';
}
function editItem(k,id='',defaults={}){const old=data.collections[k].find(i=>i.id===id), c=cfg[k];modalState={type:'edit',k,id};const initial={...(k==='tasks'?{date:today()}:{}),...defaults,...old};
 const mediaFields=(c.image?'<div class="field full"><label for="image-file">صورة الجهاز أو الغلاف</label><input id="image-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif">'+(old?.image?'<label><input type="checkbox" name="remove-image"> إزالة الصورة الحالية</label>':'')+'</div>':'')+
 (c.files?'<div class="field full"><label for="attach-file">إرفاق ملفات بالمشروع</label><input id="attach-file" type="file" multiple>'+((old?.files||[]).map((f,n)=>'<label><input type="checkbox" name="remove-file" value="'+n+'"> إزالة '+esc(f.name)+'</label>').join(''))+'</div>':'');
 modal((old?'تعديل ':'إضافة ')+c.sing,'<form id="item-form"><div class="formgrid">'+c.fields.map(f=>fieldHTML(f,initial[f.key])).join('')+mediaFields+'</div><div class="formactions"><button type="button" class="secondary" data-act="close">إلغاء</button><button class="primary" type="submit">'+ico('check',17)+' حفظ</button></div></form>',true);
}
function readFile(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.readAsDataURL(file);});}
async function submitItem(form){const st=modalState;if(st?.type!=='edit')return;const {k,id}=st, old=data.collections[k].find(i=>i.id===id), fd=new FormData(form), item={...(old?structuredClone(old):{}),id:id||uid(),created:old?.created||stamp(),updated:stamp()};
 for(const f of cfg[k].fields){let v=String(fd.get(f.key)??'').trim();if(f.type==='number')v=v===''?0:Number(v);item[f.key]=v;}
 if(!item.name){toast('أدخل اسماً صالحاً.');return;}
 try{
  const img=$('image-file')?.files[0];if(img){if(!['image/png','image/jpeg','image/webp','image/gif'].includes(img.type))throw Error('اختر صورة بصيغة مدعومة.');item.image=await readFile(img);}else if(fd.has('remove-image'))delete item.image;
  if(cfg[k].files){const removed=fd.getAll('remove-file').map(Number);item.files=(old?.files||[]).filter((_,i)=>!removed.includes(i));for(const f of $('attach-file').files)item.files.push({name:f.name,type:f.type,content:await readFile(f)});}
  if(k==='projects'&&old){item.logs??={};item.logs[0]??=[];item.logs[0].unshift({id:uid(),text:'تم تعديل بيانات المشروع',at:stamp()});}
  const before=structuredClone(data);if(old)data.collections[k]=data.collections[k].map(i=>i.id===id?item:i);else data.collections[k].unshift(item);
  if(k==='tasks'&&item.status==='مكتملة'&&old?.status!=='مكتملة'){createNext(item);eventLog(k,item.name,'تم إنجاز المهمة');}
  eventLog(k,item.name,old?'تم التعديل':'تمت الإضافة');if(!await commit()){data=before;return;}closeModal();render();toast('تم حفظ البيانات');
 }catch(e){toast(e.message||'تعذر قراءة الملف');}
}
function detail(k,id){const i=data.collections[k]?.find(x=>x.id===id);if(!i)return;if(['devices','projects'].includes(k)){page=k;selectedDetail=id;route(k,id);closeModal();render();window.scrollTo(0,0);return;}modalState={type:'detail',k,id};modal(i.name,detailBody(k,i),true);}
function detailBody(k,i){const id=i.id,c=cfg[k];
 let body=(i.image&&/^data:image\/(png|jpeg|webp|gif);base64,/i.test(i.image)?'<img class="detailimg" src="'+esc(i.image)+'" alt="">':'')+
 c.fields.filter(f=>f.key!=='name'&&i[f.key]!==''&&i[f.key]!=null).map(f=>{let v=i[f.key];if(f.type==='date')v=fmtDate(v);if(f.type==='project')v=data.collections.projects.find(p=>p.id===v)?.name||'بدون مشروع';return '<div class="detailblock"><h3>'+f.label+'</h3><div class="detailtext">'+esc(v)+'</div></div>';}).join('');
 if(k==='projects'){const tasks=data.collections.tasks.filter(t=>t.project===id&&t.status!=='مؤرشفة');body+='<div class="detailblock"><div class="row"><h3>المهام</h3><button class="textbtn" data-project-task="'+esc(id)+'">+ إضافة</button></div>'+(tasks.map(taskRow).join('')||'<p class="sub">لا توجد مهام مرتبطة.</p>')+'</div>';
 const links=(i.links||'').split(/\s+/).filter(s=>/^https?:\/\//i.test(s));if(links.length)body+='<div class="detailblock"><h3>الروابط</h3>'+links.map(l=>'<div><a href="'+esc(l)+'" target="_blank" rel="noopener noreferrer">'+esc(l)+'</a></div>').join('')+'</div>';}
 if(c.files&&(i.files||[]).length)body+='<div class="detailblock"><h3>الملفات</h3>'+(i.files||[]).map((f,n)=>'<button class="textbtn" data-file="'+n+'" data-k="'+k+'" data-id="'+esc(id)+'">'+ico('download',15)+' '+esc(f.name)+'</button>').join('')+'</div>';
 if(c.logs)body+=c.logs.map((label,n)=>'<div class="detailblock"><div class="row"><h3>'+label+'</h3><button class="textbtn" data-log-add="'+n+'" data-k="'+k+'" data-id="'+esc(id)+'">+ إضافة</button></div>'+((i.logs?.[n]||[]).map(e=>'<div class="entry"><div class="row"><span class="sub">'+fmtDate(e.at,true)+'</span><div><button class="textbtn" data-log-edit="'+esc(e.id)+'" data-n="'+n+'" data-k="'+k+'" data-id="'+esc(id)+'">تعديل</button><button class="textbtn" data-log-delete="'+esc(e.id)+'" data-n="'+n+'" data-k="'+k+'" data-id="'+esc(id)+'">حذف</button></div></div><p>'+esc(e.text)+'</p></div>').join('')||'<p class="sub">لا توجد سجلات بعد.</p>')+'</div>').join('');
 body+='<div class="formactions">'+(k==='tasks'?'<button class="secondary" data-calendar-task="'+esc(id)+'">'+ico('calendar',16)+' تذكير التقويم</button><button class="secondary" data-toggle="'+esc(id)+'">'+(!pending(i)?'إعادة فتح':'إنجاز')+'</button><button class="secondary" data-archive="'+esc(id)+'">'+(i.status==='مؤرشفة'?'استعادة':'أرشفة')+'</button>':'')+'<button class="danger" data-delete="'+k+'" data-id="'+esc(id)+'">'+ico('trash',16)+' حذف</button><button class="primary" data-edit="'+k+'" data-id="'+esc(id)+'">'+ico('edit',16)+' تعديل</button></div>';
 return body;
}
function logForm(k,id,n,entryId=''){const i=data.collections[k].find(x=>x.id===id), e=(i.logs?.[n]||[]).find(x=>x.id===entryId);modalState={type:'log',k,id,n:Number(n),entryId};modal(cfg[k].logs[n],'<form id="log-form"><div class="field"><label for="log-text">التفاصيل</label><textarea id="log-text" required>'+esc(e?.text||'')+'</textarea></div><div class="formactions"><button class="secondary" type="button" data-detail="'+k+'" data-id="'+esc(id)+'">عودة</button><button class="primary">حفظ</button></div></form>');}
async function saveLog(){const s=modalState,i=data.collections[s.k].find(x=>x.id===s.id), t=$('log-text').value.trim();if(!t)return;const before=structuredClone(data);i.logs??={};i.logs[s.n]??=[];const e=i.logs[s.n].find(x=>x.id===s.entryId);if(e){e.text=t;e.at=stamp();}else i.logs[s.n].unshift({id:uid(),text:t,at:stamp()});i.updated=stamp();eventLog(s.k,i.name,'تم تحديث السجل');if(!await commit()){data=before;return;}render();detail(s.k,s.id);toast('تم حفظ السجل');}
function confirmBox(title,msg,callback){modalState={type:'confirm',callback};modal(title,'<p>'+esc(msg)+'</p><div class="formactions"><button class="secondary" data-act="close">إلغاء</button><button class="danger" data-act="confirm">تأكيد</button></div>');}
async function removeItem(k,id){const before=structuredClone(data),i=data.collections[k].find(x=>x.id===id);if(!i)return;data.collections[k]=data.collections[k].filter(x=>x.id!==id);if(k==='projects')data.collections.tasks.forEach(t=>{if(t.project===id)t.project='';});eventLog(k,i.name,'تم الحذف');if(!await commit()){data=before;return;}if(selectedDetail===id){selectedDetail='';route(page);}closeModal();render();toast('تم الحذف');}
function shiftDate(s,repeat){const d=new Date((s||today())+'T12:00:00');if(repeat==='يومي')d.setDate(d.getDate()+1);else if(repeat==='أسبوعي')d.setDate(d.getDate()+7);else if(repeat==='شهري'){const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+1);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));}return dateKey(d);}
function createNext(t){if(!t.repeat||t.repeat==='بدون'||t.nextCreated)return;const next={...t,id:uid(),status:'متبقية',date:shiftDate(t.date,t.repeat),deadline:t.deadline?shiftDate(t.deadline,t.repeat):'',created:stamp(),updated:stamp()};delete next.nextCreated;delete next.previousStatus;t.nextCreated=true;data.collections.tasks.unshift(next);eventLog('tasks',next.name,'تم إنشاء التكرار');}
async function toggleTask(id,archive=false){const t=data.collections.tasks.find(x=>x.id===id);if(!t)return;const before=structuredClone(data);
 if(archive){if(t.status==='مؤرشفة'){t.status=t.previousStatus||'مكتملة';delete t.previousStatus;}else{t.previousStatus=t.status;t.status='مؤرشفة';}}
 else if(pending(t)){t.status='مكتملة';createNext(t);eventLog('tasks',t.name,'تم إنجاز المهمة');}
 else t.status='متبقية';t.updated=stamp();eventLog('tasks',t.name,'تم تحديث المهمة');if(!await commit()){data=before;return;}const wasDetail=modalState?.type==='detail';render();if(wasDetail)detail('tasks',id);toast('تم تحديث المهمة');
}
function assistantView(){return head('المساعد الشخصي','مساعد محلي يبحث في بياناتك وينفّذ أوامر محددة باللغة العربية.')+
 '<div class="panel"><div class="row"><span class="badge">يعمل محلياً</span><span class="sub">لا تُرسل بياناتك إلى نموذج خارجي</span></div><div class="chat" id="chat">'+
 (chat.length?chat.map(m=>'<div class="bubble '+m.role+'">'+esc(m.text)+(m.refs||[]).map(r=>'<button class="textbtn" data-detail="'+r.k+'" data-id="'+esc(r.id)+'">فتح '+esc(r.name)+'</button>').join('')+'</div>').join(''):'<div class="bubble bot">مرحباً، يمكنني البحث في أجهزتك ومشاريعك وملاحظاتك وعرض مهامك. جرّب أحد الأوامر التالية.</div>')+'</div>'+
 '<div class="chips">'+['ما مواصفات كمبيوتري؟','وش آخر مشروع اشتغلت عليه؟','اعرض لي المهام المتبقية','أضف مهمة جديدة','ابحث عن ويندوز'].map(t=>'<button data-prompt="'+esc(t)+'">'+esc(t)+'</button>').join('')+'</div>'+
 '<form id="chat-form" class="chatinput"><input class="control" id="chat-input" placeholder="اكتب أمراً أو سؤالاً…" required autocomplete="off"><button class="primary">إرسال</button></form></div>';}
const stopWords=new Set(['ما','ماذا','هي','هو','وش','ايش','عن','في','من','لي','عن','التي','الذي','سجلتها','سجلت','سجلته','سجل','ابحث','بحث','اعرض','ارني','معلومات','معلومه','المعلومه','بيانات','عندي','آخر','اخر','جديده','جديد','بخصوص','المحفوظه','المحفوظ','الخاصه','حول','عنها','بها','عليه','اشتغلت','علي','عليها','مواصفات','المتبقيه','المتبقي','مهام','المهام','مواصفاته','جهازي','جهاز','الجهاز','مشروع','المشروع','مشاريعي','اضف','اضافه','انشئ','مهمه','المهام','تفاصيل','اعطني','ورني']);
function terms(s){return searchNorm(s).replace(/[^\p{L}\p{N}\s]/gu,' ').split(/\s+/).filter(w=>w.length>1&&!stopWords.has(w));}
function findRecords(q,keys=collectionKeys){const ts=terms(q);if(!ts.length)return [];return keys.flatMap(k=>data.collections[k].map(i=>{const text=searchable(i);return {k,i,score:ts.reduce((n,t)=>n+(text.includes(t)?1:0),0)};})).filter(r=>r.score>0).sort((a,b)=>b.score-a.score);}
function describe(k,i){return i.name+'\n'+cfg[k].fields.filter(f=>f.key!=='name'&&i[f.key]!==''&&i[f.key]!=null).map(f=>f.label+' · '+(f.type==='project'?(data.collections.projects.find(p=>p.id===i[f.key])?.name||'بدون مشروع'):i[f.key])).join('\n')+Object.entries(i.logs||{}).map(([n,entries])=>'\n'+cfg[k].logs?.[n]+'\n'+entries.slice(0,3).map(e=>e.text).join('\n')).join('');}
function answer(raw){const q=norm(raw);
 if(/(اضف|انشئ|سجل|انشاء)\s+(لي\s+)?(مهمه|مهمه جديده)/.test(q)){return {text:'افتح نموذج المهمة لإكمال تفاصيلها وحفظها.',action:'task'};}
 if(/(المهام|مهامي|مهمات)/.test(q)&&/(متبقي|اعرض|قائمه|اليوم|عندي|كم)/.test(q)){const ts=data.collections.tasks.filter(t=>pending(t)&&(!q.includes('اليوم')||t.date===today()));return {text:ts.length?ts.map(t=>'• '+t.name+' · '+fmtDate(t.date)+' · '+t.priority).join('\n'):'لا توجد مهام متبقية مطابقة.',refs:ts.slice(0,8).map(t=>({k:'tasks',id:t.id,name:t.name}))};}
 if(/(اخر|احدث|اخير)/.test(q)&&/(مشروع|مشاريعي)/.test(q)){const p=[...data.collections.projects].sort((a,b)=>b.updated.localeCompare(a.updated))[0];return p?{text:describe('projects',p),refs:[{k:'projects',id:p.id,name:p.name}]}:{text:'لا توجد مشاريع مسجلة بعد.'};}
 if(/(اخر|احدث|اخير)/.test(q)&&/(مشكل|عطل)/.test(q)){let devices=data.collections.devices;const words=terms(raw);const named=devices.filter(i=>words.some(w=>searchNorm([i.name,i.company,i.model].join(' ')).includes(w)));if(named.length)devices=named;const logs=devices.flatMap(i=>(i.logs?.[0]||[]).map(e=>({...e,device:i}))).sort((a,b)=>b.at.localeCompare(a.at));return logs.length?{text:logs[0].device.name+' · '+fmtDate(logs[0].at,true)+'\n'+logs[0].text,refs:[{k:'devices',id:logs[0].device.id,name:logs[0].device.name}]}:{text:'لم أجد سجلاً للمشاكل يطابق السؤال.'};}
 if(/(مواصفات|كمبيوتري|حاسبي|لابتوبي|جهازي)/.test(q)){let found=findRecords(raw,['devices']);if(!found.length&&data.collections.devices.length===1)found=[{k:'devices',i:data.collections.devices[0]}];if(!found.length&&/(كمبيوتر|حاسب)/.test(q))found=data.collections.devices.filter(i=>/(كمبيوتر|حاسوب|desktop|pc|حاسب)/i.test([i.name,i.model,i.specs].join(' '))).map(i=>({k:'devices',i}));if(found.length){const r=found[0];return {text:describe(r.k,r.i),refs:[{k:r.k,id:r.i.id,name:r.i.name}]};}}
 const found=findRecords(raw);if(!found.length)return {text:'لم أجد بيانات مطابقة. جرّب اسم الجهاز أو المشروع أو كلمة من الملاحظة، أو اطلب عرض المهام المتبقية.'};
 return {text:'وجدت هذه النتائج في بياناتك\n\n'+found.slice(0,4).map(r=>describe(r.k,r.i)).join('\n\n'),refs:found.slice(0,6).map(r=>({k:r.k,id:r.i.id,name:r.i.name}))};
}
function sendChat(t){t=t.trim();if(!t)return;chat.push({role:'user',text:t});const a=answer(t);chat.push({role:'bot',text:a.text,refs:a.refs});render();const el=$('chat');if(el)el.scrollTop=el.scrollHeight;if(a.action==='task')editItem('tasks');}
function statsView(){const c=data.collections;const now=new Date();const months=Array.from({length:6},(_,i)=>new Date(now.getFullYear(),now.getMonth()-5+i,1));const counts=months.map(d=>{const key=dateKey(d).slice(0,7);return data.events.filter(e=>e.key==='tasks'&&e.action==='تم إنجاز المهمة'&&e.at.startsWith(key)).length;});const max=Math.max(1,...counts);
 return head('الإحصائيات','نظرة على بياناتك وتقدمك المسجل.')+'<div class="stats">'+stat('project',c.projects.length,'إجمالي المشاريع')+stat('check',c.projects.filter(p=>p.status==='مكتمل').length,'مشاريع مكتملة')+stat('task',c.tasks.filter(t=>['مكتملة','مؤرشفة'].includes(t.status)).length,'مهام منجزة أو مؤرشفة')+stat('clock',c.tasks.filter(pending).length,'مهام متبقية')+stat('device',c.devices.length,'أجهزة مسجلة')+stat('knowledge',c.knowledge.length,'معلومات محفوظة')+stat('study',c.study.filter(s=>s.type==='مهارة'&&s.status==='مكتمل').length,'مهارات مكتسبة')+'</div>'+
 '<div class="section-title"><h2>نشاط المهام</h2></div><div class="panel"><p class="sub">مرات إنجاز المهام المسجلة خلال آخر ٦ أشهر.</p>'+months.map((d,i)=>'<div class="barrow"><div class="row"><span>'+new Intl.DateTimeFormat(locale(),{month:'long',year:'numeric'}).format(d)+'</span><b>'+number(counts[i])+'</b></div><div class="progress"><i style="width:'+counts[i]/max*100+'%"></i></div></div>').join('')+'</div>'+
 '<div class="section-title"><h2>حالات المشاريع</h2></div><div class="panel">'+cfg.projects.fields.find(f=>f.key==='status').options.map(s=>{const n=c.projects.filter(p=>p.status===s).length;return '<div class="barrow"><div class="row"><span>'+s+'</span><b>'+number(n)+'</b></div><div class="progress"><i style="width:'+(c.projects.length?n/c.projects.length*100:0)+'%"></i></div></div>';}).join('')+'</div>';
}
function settingsView(){return head('الإعدادات','خصّص تجربتك وأدر بياناتك المحلية.')+
 '<div class="grid2"><section class="panel"><h2>المظهر</h2><div class="setting"><span>نمط العرض</span><select class="control" id="theme"><option value="dark" '+(data.settings.theme==='dark'?'selected':'')+'>داكن</option><option value="light" '+(data.settings.theme==='light'?'selected':'')+'>فاتح</option></select></div><div class="setting"><span>لون التطبيق</span><input type="color" id="accent" value="'+esc(data.settings.accent)+'" aria-label="لون التطبيق"></div>'+
 '<div class="setting"><span>لغة الواجهة</span><select class="control" id="language"><option value="ar">العربية</option><option value="en" '+(data.settings.language==='en'?'selected':'')+'>English</option></select></div></section>'+
 '<section class="panel"><h2>التذكيرات</h2><div class="setting"><div><div>تذكيرات أثناء فتح التطبيق</div><p class="sub">تظهر داخل التطبيق عند حلول وقت المهمة.</p></div><input type="checkbox" id="notifications" '+(data.settings.notifications?'checked':'')+' aria-label="تفعيل التذكيرات"></div><div class="setting"><div>تذكيرات تقويم الآيفون<p class="sub">صدّر المواعيد لاستيرادها إلى التقويم وفحص تنبيهاتها.</p></div><button class="secondary" data-act="calendar-all">تصدير المواعيد</button></div></section></div>'+
 '<div class="section-title"><h2>البيانات والنسخ الاحتياطي</h2></div><section class="panel"><p class="sub">تُحفظ بياناتك في هذا المتصفح على هذا الجهاز. احتفظ بنسخة احتياطية خارج المتصفح بانتظام.</p>'+
 '<div class="setting"><div>تصدير نسخة احتياطية<p class="sub">ملف JSON يتضمن جميع البيانات والإعدادات والمرفقات.</p></div><button class="secondary" data-act="export">'+ico('download',17)+' تصدير</button></div>'+
 '<div class="setting"><div>استعادة نسخة احتياطية<p class="sub">تستبدل البيانات الحالية بعد التأكيد.</p></div><button class="secondary" data-act="import">استيراد</button><input type="file" id="import-file" accept=".json,application/json" hidden></div>'+
 '<div class="setting"><div>تحديث النسخة الاحتياطية<p class="sub">آخر تصدير · '+(data.settings.lastExport?fmtDate(data.settings.lastExport,true):'لم يتم التصدير بعد')+'</p></div><button class="secondary" data-act="export">نسخة جديدة</button></div>'+
 '<div class="setting"><div>حذف جميع البيانات<p class="sub">عملية نهائية على هذا المتصفح.</p></div><button class="danger" data-act="reset">حذف البيانات</button></div></section>';
}
function widgetsModal(){widgetDraft??=structuredClone(data.settings.widgets);modalState={type:'widgets'};modal('تخصيص لوحة التحكم','<form id="widgets-form">'+widgetDraft.map((w,n)=>'<div class="setting"><label><input type="checkbox" name="visible" value="'+w.id+'" '+(w.visible?'checked':'')+'> '+widgetNames[w.id]+'</label><div><button type="button" class="secondary small" data-widget-move="'+n+'" data-dir="-1" '+(n===0?'disabled':'')+'>أعلى</button> <button type="button" class="secondary small" data-widget-move="'+n+'" data-dir="1" '+(n===widgetDraft.length-1?'disabled':'')+'>أسفل</button></div></div>').join('')+'<div class="formactions"><button class="primary">حفظ</button></div></form>');}
function download(content,name,type){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);}
function calendarModal(id=''){
 const t=id?data.collections.tasks.find(x=>x.id===id):null;
 if(id&&!t)return;
 const list=t?[t]:data.collections.tasks.filter(x=>pending(x)&&(x.date||x.deadline)&&(x.date||x.deadline)>=today());
 if(!list.length){toast('لا توجد مهام قادمة لها تاريخ.');return;}
 modalState={type:'calendar',id};
 modal('تذكير التقويم','<form id="calendar-form"><p class="sub">أنشئ ملف تقويم وافتحه على الآيفون لاستيراد الموعد. تحقق من ضبط التنبيه في تطبيق التقويم. التعديلات اللاحقة في M7 LIFE لا تحدّث الموعد المستورد تلقائياً.</p><div class="formgrid" style="margin-top:14px">'+
 (t?fieldHTML(field('calDate','تاريخ التذكير','date',{required:true}),t.date||t.deadline||today()):'<p class="field full">عدد المواعيد · '+number(list.length)+'</p>')+
 (t?fieldHTML(field('calTime','وقت التذكير','time',{required:true}),t.time||'09:00'):fieldHTML(field('defaultTime','الوقت للمهام التي لا وقت لها','time',{required:true}),'09:00'))+
 '<div class="field"><label for="lead">التنبيه قبل الموعد</label><select id="lead" class="control"><option value="0">عند الموعد</option><option value="5">٥ دقائق</option><option value="15" selected>١٥ دقيقة</option><option value="30">٣٠ دقيقة</option><option value="60">ساعة</option><option value="1440">يوم</option></select></div></div>'+
 '<div class="formactions"><button type="button" class="secondary" data-act="close">إلغاء</button><button class="primary" type="submit">تنزيل ملف التقويم</button>'+
 (navigator.canShare?'<button class="secondary" type="button" data-act="calendar-share">مشاركة الملف</button>':'')+'</div></form>');
}
const icsEscape = s => String(s??'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
function icsTime(d){return d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');}
function foldLine(line){const enc=new TextEncoder();let out='',part='',size=0;for(const c of line){const n=enc.encode(c).length;if(size+n>75){out+=part+'\r\n';part=' ';size=1;}part+=c;size+=n;}return out+part;}
function makeCalendar(tasks,opts){
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//M7 LIFE//Task Calendar//AR','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
 for(const t of tasks){
  const date=opts.date||t.date||t.deadline,time=opts.time||t.time||opts.defaultTime||'09:00';
  if(!date)continue;const start=new Date(date+'T'+time+':00');if(Number.isNaN(+start))continue;
  const end=new Date(+start+15*60000),lead=Number(opts.lead);
  lines.push('BEGIN:VEVENT','UID:'+icsEscape(t.id)+'@m7-life.local','DTSTAMP:'+icsTime(new Date()),'DTSTART:'+icsTime(start),'DTEND:'+icsTime(end),'SUMMARY:'+icsEscape(t.name));
  if(t.notes)lines.push('DESCRIPTION:'+icsEscape(t.notes));
  lines.push('BEGIN:VALARM','TRIGGER:'+(lead?'-PT'+lead+'M':'PT0M'),'ACTION:DISPLAY','DESCRIPTION:'+icsEscape(t.name),'END:VALARM','END:VEVENT');
 }
 lines.push('END:VCALENDAR');return lines.map(foldLine).join('\r\n')+'\r\n';
}
async function exportCalendar(share=false){
 const form=$('calendar-form');if(!form?.reportValidity())return;
 const id=modalState?.id,t=id?data.collections.tasks.find(x=>x.id===id):null;
 const tasks=t?[t]:data.collections.tasks.filter(x=>pending(x)&&(x.date||x.deadline)&&(x.date||x.deadline)>=today());
 const fd=new FormData(form),content=makeCalendar(tasks,{date:fd.get('calDate'),time:fd.get('calTime'),defaultTime:fd.get('defaultTime'),lead:$('lead').value});
 const name='M7-LIFE-reminders.ics',type='text/calendar;charset=utf-8';
 if(share){const file=new File([content],name,{type:'text/calendar'});try{if(!navigator.canShare({files:[file]})){toast('المشاركة غير متاحة لهذا الملف. استخدم التنزيل.');return;}await navigator.share({files:[file],title:'M7 LIFE'});}catch(e){if(e.name!=='AbortError')toast('تعذرت المشاركة. استخدم التنزيل.');}return;}
 download(content,name,type);closeModal();toast('تم تنزيل ملف التقويم');
}
async function exportData(){const snapshot=structuredClone(data);snapshot.settings.lastExport=stamp();download(JSON.stringify(snapshot,null,2),'M7-LIFE-backup-'+today()+'.json','application/json');data.settings.lastExport=snapshot.settings.lastExport;await commit();render();toast('تم تجهيز النسخة الاحتياطية');}
function validateBackup(o){if(!o||o.version!==1||!o.collections||!o.settings||!Array.isArray(o.events))throw Error('ملف النسخة غير صالح أو إصداره غير مدعوم.');const freshData=fresh();
 for(const k of collectionKeys){if(!Array.isArray(o.collections[k]))throw Error('بيانات النسخة غير مكتملة.');const ids=new Set();for(const i of o.collections[k]){if(!i||typeof i.id!=='string'||!i.id||typeof i.name!=='string'||ids.has(i.id))throw Error('تحتوي النسخة على عناصر غير صالحة.');ids.add(i.id);for(const f of cfg[k].fields){if(i[f.key]!=null&&!['string','number'].includes(typeof i[f.key]))throw Error('صيغة أحد الحقول غير صالحة.');}if(i.logs&&Object.values(i.logs).some(a=>!Array.isArray(a)||a.some(e=>!e||typeof e.text!=='string'||typeof e.at!=='string')))throw Error('صيغة السجلات غير صالحة.');if(i.files&&(!Array.isArray(i.files)||i.files.some(f=>typeof f.name!=='string'||typeof f.content!=='string'||!f.content.startsWith('data:'))))throw Error('صيغة المرفقات غير صالحة.');}}
 if(o.events.some(e=>!e||typeof e.name!=='string'||typeof e.action!=='string'||typeof e.at!=='string'))throw Error('صيغة التحديثات غير صالحة.');
 freshData.collections=o.collections;freshData.events=o.events;freshData.settings={...freshData.settings,theme:o.settings.theme==='light'?'light':'dark',accent:/^#[0-9a-f]{6}$/i.test(o.settings.accent)?o.settings.accent:'#45d58b',language:o.settings.language==='en'?'en':'ar',notifications:!!o.settings.notifications,lastExport:typeof o.settings.lastExport==='string'?o.settings.lastExport:''};
 if(Array.isArray(o.settings.widgets)){const valid=o.settings.widgets.filter((w,n,a)=>w&&widgets.includes(w.id)&&a.findIndex(x=>x?.id===w.id)===n);freshData.settings.widgets=[...valid.map(w=>({id:w.id,visible:!!w.visible})),...widgets.filter(id=>!valid.some(w=>w.id===id)).map(id=>({id,visible:true}))];}return freshData;
}
async function importData(file){try{const parsed=validateBackup(JSON.parse(await file.text()));confirmBox('استعادة النسخة','ستحل البيانات المستوردة محل جميع البيانات الحالية. هل تريد المتابعة؟',async()=>{const before=data;data=parsed;if(!await commit()){data=before;return;}chat=[];closeModal();render();toast('تمت استعادة النسخة');});}catch(e){toast(e.message||'تعذر قراءة النسخة');}}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.go){go(d.go);return;}
 if(d.add){editItem(d.add);return;}
 if(d.day){editItem('tasks','',{date:d.day});return;}
 if(d.calendarTask){calendarModal(d.calendarTask);return;}
 if(d.projectTask){editItem('tasks','',{project:d.projectTask});return;}
 if(d.detail){detail(d.detail,d.id);return;}
 if(d.edit){editItem(d.edit,d.id);return;}
 if(d.delete){const k=d.delete,id=d.id;confirmBox('حذف '+cfg[k].sing,'سيُحذف العنصر وسجلاته من هذا المتصفح.',()=>removeItem(k,id));return;}
 if(d.toggle){await toggleTask(d.toggle);return;}
 if(d.archive){await toggleTask(d.archive,true);return;}
 if(d.month){month=new Date(month.getFullYear(),month.getMonth()+Number(d.month),1);$('results').innerHTML=collectionResults('tasks');return;}
 if(d.logAdd!=null){logForm(d.k,d.id,Number(d.logAdd));return;}
 if(d.logEdit){logForm(d.k,d.id,Number(d.n),d.logEdit);return;}
 if(d.logDelete){const {k,id,n,logDelete}=d;confirmBox('حذف السجل','هل تريد حذف هذا السجل؟',async()=>{const before=structuredClone(data),i=data.collections[k].find(x=>x.id===id);i.logs[n]=i.logs[n].filter(x=>x.id!==logDelete);i.updated=stamp();eventLog(k,i.name,'تم تحديث السجل');if(!await commit()){data=before;return;}closeModal();render();detail(k,id);});return;}
 if(d.file!=null){const f=data.collections[d.k].find(i=>i.id===d.id)?.files?.[Number(d.file)];if(f){const a=document.createElement('a');a.href=f.content;a.download=f.name;a.click();}return;}
 if(d.prompt){sendChat(d.prompt);return;}
 if(d.widgetMove!=null){const form=$('widgets-form'),visible=new Set(new FormData(form).getAll('visible'));const w=widgetDraft;w.forEach(x=>x.visible=visible.has(x.id));const n=Number(d.widgetMove),to=n+Number(d.dir);[w[n],w[to]]=[w[to],w[n]];widgetsModal();return;}
 switch(d.act){
  case 'close':closeModal();break;
  case 'confirm':{const cb=modalState?.callback;closeModal();if(cb)await cb();break;}
  case 'menu':modal('الأقسام','<nav class="nav">'+sections.map(navButton).join('')+'</nav>');break;
  case 'search-all':go('assistant');$('chat-input')?.focus();toast('اكتب كلمة للبحث في جميع بياناتك');break;
  case 'widgets':widgetsModal();break;
  case 'calendar-all':calendarModal();break;
  case 'calendar-share':await exportCalendar(true);break;
  case 'export':await exportData();break;
  case 'import':$('import-file').click();break;
  case 'reset':confirmBox('حذف جميع البيانات','سيُحذف كل ما حفظته في M7 LIFE على هذا المتصفح. هل تؤكد الحذف النهائي؟',async()=>{const before=data;data=fresh();if(!await commit()){data=before;return;}chat=[];render();toast('تم حذف جميع البيانات');});break;
 }
});
document.addEventListener('submit',async e=>{
 const form=e.target;if(!['item-form','log-form','chat-form','widgets-form','calendar-form'].includes(form.id))return;e.preventDefault();
 if(form.id==='calendar-form'){await exportCalendar();return;}
 if(form.id==='item-form'){const btn=form.querySelector('[type=submit]');btn.disabled=true;try{await submitItem(form);}finally{btn.disabled=false;}return;}
 if(form.id==='log-form'){await saveLog();return;}
 if(form.id==='chat-form'){sendChat($('chat-input').value);return;}
 if(form.id==='widgets-form'){const before=structuredClone(data),visible=new Set(new FormData(form).getAll('visible'));data.settings.widgets=widgetDraft.map(w=>({...w,visible:visible.has(w.id)}));if(!await commit()){data=before;return;}closeModal();render();toast('تم حفظ اللوحة');}
});
document.addEventListener('input',e=>{if(e.target.id==='filter'){query=e.target.value;$('results').innerHTML=collectionResults(page);translateUI();}});
document.addEventListener('change',async e=>{
 const el=e.target,id=el.id;
 if(id==='task-view'){taskView=el.value;$('results').innerHTML=collectionResults('tasks');translateUI();return;}
 if(id==='import-file'&&el.files[0]){await importData(el.files[0]);el.value='';return;}
 const keys={theme:'theme',accent:'accent',language:'language',notifications:'notifications'};
 if(keys[id]){const before=structuredClone(data);data.settings[keys[id]]=id==='notifications'?el.checked:el.value;if(!await commit()){data=before;render();return;}render();toast('تم حفظ الإعدادات');}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('overlay').innerHTML)closeModal();});
$('overlay').addEventListener('click',e=>{if(e.target.classList.contains('overlay'))closeModal();});
function checkReminders(){if(!data.settings.notifications)return;const now=new Date(),key=dateKey(now)+'T'+String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');const due=data.collections.tasks.filter(t=>pending(t)&&t.date&&t.time&&t.date+'T'+t.time===key);if(due.length&&lastReminder!==key){lastReminder=key;toast('حان موعد: '+due.map(t=>t.name).join('، '));}}
window.addEventListener('popstate',readRoute);
async function start(){try{db=await openDB();const saved=await readDB();if(saved){data=validateBackup(saved);dbRevision=saved.revision||0;}readRoute();checkReminders();setInterval(checkReminders,15000);
 if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>toast('تعذر تفعيل العمل دون اتصال في هذا المتصفح.'));
 }catch(e){$('app').innerHTML='<div class="panel" style="margin:20px"><h2>تعذر فتح التخزين المحلي</h2><p>تحقق من سماح المتصفح بالتخزين المحلي ثم أعد فتح الموقع. لم يتم تغيير بياناتك.</p></div>';}}
const translations = Object.fromEntries(`
الرئيسية|Home
المساعد الشخصي|Personal assistant
أجهزتي|My devices
مشاريعي|My projects
المهام والتقويم|Tasks & calendar
الدراسة والتعلم|Study & learning
مكتبتي المعرفية|Knowledge library
الألعاب|Games
الأفلام والمسلسلات|Films & series
الإحصائيات|Statistics
الإعدادات|Settings
مركز حياتي الشخصي|Personal life hub
مساحة العمل|Workspace
المعرفة والترفيه|Knowledge & entertainment
النظام|System
تخزين محلي · M7 LIFE|Local storage · M7 LIFE
مساحتي|My space
المزيد|More
الأقسام|Sections
أهلاً بك في M7 LIFE|Welcome to M7 LIFE
مساحتك الشخصية لتنظيم يومك ومعرفتك ومشاريعك.|Your personal space for your day, knowledge and projects.
مهام متبقية|Tasks remaining
مشاريع نشطة|Active projects
أجهزة مسجلة|Registered devices
معلومات محفوظة|Saved information
مهام اليوم|Today's tasks
المشاريع النشطة|Active projects
المواعيد القادمة|Upcoming dates
آخر التحديثات|Recent updates
اختصارات سريعة|Quick shortcuts
عرض الكل|View all
لا توجد مهام مجدولة اليوم.|No tasks scheduled today.
لا توجد مشاريع قيد التنفيذ.|No projects in progress.
لا توجد مواعيد قادمة.|No upcoming dates.
ستظهر تحديثاتك هنا بعد إضافة البيانات.|Updates will appear here when you add data.
لوحة التحكم|Dashboard
تخصيص اللوحة|Customize dashboard
تخصيص لوحة التحكم|Customize dashboard
أضف مهمة|Add task
أضف مشروعاً|Add project
مواصفات أجهزتك وسجلاتها في مكان واحد.|Device specifications and records in one place.
تابع أهدافك وتقدم مشاريعك.|Track project goals and progress.
نظّم مهامك ومواعيدك.|Organize tasks and dates.
تابع موادك وواجباتك ومهاراتك.|Track courses, assignments and skills.
معلوماتك التي تريد الرجوع إليها.|Information you want to revisit.
مكتبة ألعابك وتقدمك فيها.|Your games and progress.
قائمة مشاهداتك وتقييماتك.|Your watchlist and ratings.
لا توجد بيانات مسجلة بعد.|No records yet.
لا توجد نتائج مطابقة.|No matching results.
التفاصيل|Details
تعديل|Edit
حذف|Delete
إضافة|Add
إلغاء|Cancel
حفظ|Save
إغلاق|Close
عودة|Back
تأكيد|Confirm
الاسم|Name
ملاحظات|Notes
الشركة|Company
الموديل|Model
المواصفات التقنية|Specifications
النظام والإصدار|System & version
الملحقات|Accessories
المشاكل والأعطال|Issues
الصيانة والإصلاحات|Maintenance & repairs
التحديثات|Updates
الحلول السابقة|Previous solutions
الوصف|Description
تاريخ البدء|Start date
الحالة|Status
نسبة الإنجاز|Progress
الأهداف|Goals
أفكار مستقبلية|Future ideas
الروابط|Links
سجل التعديلات|Change history
الإنجازات|Achievements
الملفات|Files
تاريخ المهمة|Task date
الوقت|Time
الموعد النهائي|Deadline
الأولوية|Priority
المشروع المرتبط|Linked project
التكرار|Repeat
النوع|Type
الموعد|Date
التصنيف|Category
المعلومة|Information
المصدر|Source
المنصة|Platform
نسبة التقدم|Progress
آخر حلقة|Last episode
التقييم الشخصي من 10|Personal rating out of 10
حفظ السجل|Save record
جهاز|Device
مشروع|Project
مهمة|Task
عنصر دراسي|Study item
معلومة|Information
لعبة|Game
عمل|Title
إضافة جهاز|Add device
إضافة مشروع|Add project
إضافة مهمة|Add task
إضافة عنصر دراسي|Add study item
إضافة معلومة|Add information
إضافة لعبة|Add game
إضافة عمل|Add title
تعديل جهاز|Edit device
تعديل مشروع|Edit project
تعديل مهمة|Edit task
تعديل عنصر دراسي|Edit study item
تعديل معلومة|Edit information
تعديل لعبة|Edit game
تعديل عمل|Edit title
فكرة جديدة|New idea
قيد التخطيط|Planning
قيد التنفيذ|In progress
متوقف مؤقتاً|Paused
مكتمل|Completed
مكتملة|Completed
متبقية|Pending
مؤرشفة|Archived
عادية|Normal
عالية|High
منخفضة|Low
بدون|None
يومي|Daily
أسبوعي|Weekly
شهري|Monthly
بدون مشروع|No project
مادة|Course
واجب|Assignment
اختبار|Exam
ملاحظة|Note
ملخص|Summary
مهارة|Skill
مخطط|Planned
قيد التعلم|Learning
أمتلكها|Owned
ألعبها حالياً|Playing
أرغب بتجربتها|Want to try
فيلم|Film
مسلسل|Series
أريد مشاهدته|Watch later
أشاهده حالياً|Watching
متوقف|Paused
القائمة|List
اليوم|Day
الأسبوع|Week
الشهر|Month
الأرشيف|Archive
السابق|Previous
التالي|Next
إنجاز|Complete
إعادة فتح|Reopen
أرشفة|Archive
استعادة|Restore
لا توجد سجلات بعد.|No entries yet.
صورة الجهاز أو الغلاف|Device image or cover
إزالة الصورة الحالية|Remove current image
إرفاق ملفات بالمشروع|Attach project files
التفاصيل|Details
يعمل محلياً|Runs locally
لا تُرسل بياناتك إلى نموذج خارجي|Your data is not sent to an external model
مرحباً، يمكنني البحث في أجهزتك ومشاريعك وملاحظاتك وعرض مهامك. جرّب أحد الأوامر التالية.|I can search your devices, projects and notes, and list your tasks. Try a command below.
إرسال|Send
إجمالي المشاريع|Total projects
مشاريع مكتملة|Completed projects
مهام منجزة أو مؤرشفة|Completed or archived tasks
مهام متبقية|Pending tasks
مهارات مكتسبة|Skills learned
نشاط المهام|Task activity
حالات المشاريع|Project statuses
المظهر|Appearance
نمط العرض|Display mode
داكن|Dark
فاتح|Light
لون التطبيق|App color
لغة الواجهة|Interface language
التذكيرات|Reminders
تذكيرات أثناء فتح التطبيق|Reminders while app is open
تظهر داخل التطبيق عند حلول وقت المهمة.|Shown in the app when a task is due.
البيانات والنسخ الاحتياطي|Data & backups
تصدير نسخة احتياطية|Export backup
تصدير|Export
استعادة نسخة احتياطية|Restore backup
استيراد|Import
تحديث النسخة الاحتياطية|Backup status
نسخة جديدة|New backup
حذف جميع البيانات|Delete all data
حذف البيانات|Delete data
خصّص تجربتك وأدر بياناتك المحلية.|Customize your experience and manage local data.
نظرة على بياناتك وتقدمك المسجل.|An overview of your recorded progress.
مساعد محلي يبحث في بياناتك وينفّذ أوامر محددة باللغة العربية.|A local assistant for searching records and running supported Arabic commands.
أعلى|Move up
أسفل|Move down
العودة إلى القائمة|Back to list
المهام|Tasks
لا توجد مهام مرتبطة.|No linked tasks.
غير محدد|Unspecified
المهام المكتملة أو المؤرشفة حسب شهر آخر تحديث خلال آخر ٦ أشهر.|Completed or archived tasks by last update over the past six months.
تُحفظ بياناتك في هذا المتصفح على هذا الجهاز. احتفظ بنسخة احتياطية خارج المتصفح بانتظام.|Your data is stored in this browser on this device. Keep regular backups outside the browser.
ملف JSON يتضمن جميع البيانات والإعدادات والمرفقات.|A JSON file containing all records, settings and attachments.
تستبدل البيانات الحالية بعد التأكيد.|Replaces current data after confirmation.
آخر تصدير · لم يتم التصدير بعد|Last export · No export yet
عملية نهائية على هذا المتصفح.|This is permanent on this browser.
تعديل السجل|Edit record
التفاصيل|Details
ابحث في جميع البيانات|Search all data
اكتب أمراً أو سؤالاً…|Type a command or question…
ابحث في أجهزتي|Search my devices
الأحد|Sunday
الاثنين|Monday
الثلاثاء|Tuesday
الأربعاء|Wednesday
الخميس|Thursday
الجمعة|Friday
السبت|Saturday
تذكير التقويم|Calendar reminder
تذكيرات تقويم الآيفون|iPhone Calendar reminders
صدّر المواعيد لاستيرادها إلى التقويم وفحص تنبيهاتها.|Export events to import into Calendar and check their alerts.
تصدير المواعيد|Export events
تاريخ التذكير|Reminder date
وقت التذكير|Reminder time
الوقت للمهام التي لا وقت لها|Time for tasks without a time
التنبيه قبل الموعد|Alert before event
عند الموعد|At event time
٥ دقائق|5 minutes
١٥ دقيقة|15 minutes
٣٠ دقيقة|30 minutes
ساعة|1 hour
يوم|1 day
تنزيل ملف التقويم|Download calendar file
مشاركة الملف|Share file
`.trim().split('\n').map(line=>line.split('|')));
function translated(text){if(translations[text])return translations[text];const suffix=text.endsWith(' *')?' *':'';const base=suffix?text.slice(0,-2):text;if(translations[base])return translations[base]+suffix;for(const [ar,en] of [['إضافة ','Add '],['تعديل ','Edit '],['حذف ','Delete '],['ابحث في ','Search in ']]){if(base.startsWith(ar)&&translations[base.slice(ar.length)])return en+translations[base.slice(ar.length)]+suffix;}return text;}
function translateUI(){
 const en=data.settings.language==='en';document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';
 if(!en)return;
 for(const root of [$('app'),$('overlay')]){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
  while((node=walker.nextNode())){if(node.parentElement?.closest('.detailtext,.bubble,.entry p,.card h3,.detail-link'))continue;const text=node.textContent.trim(),tr=translated(text);if(tr!==text)node.textContent=node.textContent.replace(text,tr);}
  for(const el of root.querySelectorAll('[placeholder],[title],[aria-label]'))for(const attr of ['placeholder','title','aria-label']){const t=el.getAttribute(attr);if(t)el.setAttribute(attr,translated(t));}
 }
}
start();
