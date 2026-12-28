// i:id g:group n:name d:need s:steps m:minutes c:cut-out k:first ways to hand in (p photo, v video, a audio, f file, w web, t text)
const T=[
{i:'designer',c:'palette',n:'مصممة',m:30,k:'pf',d:'بطاقة تشجّع زميلاتك في أيام الاختبارات',s:['اكتبي عبارة قصيرة من عندك','صمّميها في أي تطبيق أو على ورق','احفظيها صورة']},
{i:'illustrator',c:'brushes',n:'رسامة',m:45,k:'p',d:'رسمة تعبّر عن نهاية الفصل',s:['اختاري لحظة تتذكرينها من هذا الفصل','ارسميها بأي أداة عندك','صوّري الرسمة في ضوء واضح']},
{i:'photographer',c:'camera',n:'مصورة',m:15,k:'p',d:'صورة لتفصيل جميل لا ينتبه له أحد',s:['ابحثي عن ضوء أو ظل أو شكل لافت','صوّريه دون وجوه أو أشخاص','اختاري أجمل لقطاتك']},
{i:'calligrapher',c:'crayon2',n:'خطاطة',m:25,k:'p',d:'حكمة بخط جميل تُعلّق في الممر',s:['اختاري حكمة عن العلم أو الصبر','اكتبيها بخطك على ورقة نظيفة','صوّريها من الأعلى دون ظل']},
{i:'comics',c:'crayon1',n:'راوية مصوّرة',m:45,k:'p',d:'قصة من أربعة مربعات عن موقف دراسي',s:['اختاري موقفًا طريفًا أو ملهمًا','ارسمي أربعة مربعات متتابعة','اكتبي حوارًا قصيرًا في كل مربع']},
{i:'video',c:'tickets',n:'صانعة أفلام',m:45,k:'vw',d:'مقطع قصير يرحّب بطالبة جديدة',s:['اكتبي ثلاث لقطات للمقطع','صوّريها دون وجوه أو موسيقى','رتّبيها في أقل من دقيقة']},
{i:'writer',c:'books',n:'كاتبة',m:30,k:'tf',d:'رسالة ختام للفصل من ٨٠ إلى ١٢٠ كلمة',s:['ابدئي بموقف حقيقي','اكتبي ما تعلّمتِه منه','اختمي بجملة تبقى في الذاكرة']},
{i:'poet',c:'flower',n:'شاعرة',m:40,k:'ta',d:'أبيات من تأليفك عن الوطن أو الطموح',s:['اختاري فكرة واحدة','اكتبي من ثلاثة إلى ستة أبيات','اقرئيها بصوتك وعدّلي الوزن']},
{i:'story',c:'boat',n:'قاصّة',m:35,k:'tf',d:'قصة قصيرة جدًا نهايتها غير متوقعة',s:['شخصية واحدة ومكان واحد','مشكلة تظهر في السطر الثاني','نهاية تفاجئ القارئة']},
{i:'translator',c:'world',n:'مترجمة',m:25,k:'tf',d:'ثلاث نصائح للاختبارات بالعربية والإنجليزية',s:['اكتبي ثلاث نصائح مجرّبة','ترجميها بنفسك إلى الإنجليزية','راجعي المعنى لا الكلمات فقط']},
{i:'english',c:'bouquet',n:'متحدثة إنجليزية',m:20,k:'at',d:'رسالة تحفيز بالإنجليزية في دقيقة',s:['اكتبي خمس جمل بسيطة','تدرّبي عليها مرتين','سجّليها بصوتك']},
{i:'speaker',c:'sun',n:'مُلقية',m:20,k:'a',d:'مقدمة إذاعية بصوتك في دقيقة',s:['اكتبي تحية وفكرة وختامًا','اختاري مكانًا هادئًا','سجّلي وأنتِ واقفة ليكون صوتك أقوى']},
{i:'reciter',c:'star',n:'مرتّلة',m:15,k:'a',d:'تلاوة آيات قصيرة عن الصبر أو العلم',s:['اختاري ثلاث إلى خمس آيات','راجعي أحكام التلاوة','سجّليها في مكان هادئ']},
{i:'podcaster',c:'headphones',n:'صانعة بودكاست',m:30,k:'a',d:'حلقة قصيرة تجيب عن سؤال واحد',s:['اختاري سؤالًا يهم زميلاتك','جهّزي ثلاث نقاط للإجابة','سجّليها في أقل من دقيقتين']},
{i:'explainer',c:'tree',n:'شارحة',m:35,k:'pf',d:'ملخص بصري لدرس صعب في صفحة واحدة',s:['اختاري درسًا فهمتِه جيدًا','حوّليه إلى أسهم ورسوم وكلمات قليلة','اختبريه: هل يُفهم في دقيقة؟']},
{i:'scientist',c:'ladybug',n:'باحثة علمية',m:40,k:'pvt',d:'تجربة منزلية آمنة وتفسيرها',s:['اختاري تجربة آمنة دون نار أو مواد كيميائية','صوّري الخطوات','فسّري النتيجة في ثلاثة أسطر']},
{i:'maths',c:'rain',n:'مبدعة رياضيات',m:20,k:'pt',d:'طريقة ذكية لحل مسألة قدرات',s:['اختاري مسألة حلّها طويل','بيّني طريقتك الأسرع','اكتبي متى تنجح هذه الطريقة']},
{i:'coder',c:'ink',n:'مبرمجة',m:45,k:'wpf',d:'فكرة تطبيق يخدم المدرسة',s:['حددي مشكلة واحدة يحلّها','ارسمي ثلاث شاشات أو برمجي نموذجًا','اشرحي الفكرة في سطرين']},
{i:'web',c:'web',n:'مصممة مواقع',m:45,k:'wfp',d:'صفحة ويب عن موضوع تحبينه',s:['اختاري موضوعًا مفيدًا لزميلاتك','رتّبي الصفحة: عنوان وصورة وثلاث معلومات','انسخي رابطها أو احفظي ملفها']},
{i:'analyst',c:'asters',n:'محللة بيانات',m:35,k:'pf',d:'رسم بياني عن عادات المذاكرة',s:['اسألي عشر زميلات سؤالًا واحدًا','حوّلي الإجابات إلى رسم بياني دون أسماء','اكتبي ما اكتشفتِه في جملة']},
{i:'ideas',c:'sunflower',n:'صاحبة فكرة',m:25,k:'tp',d:'حل لمشكلة صغيرة في المدرسة',s:['صفي المشكلة في سطر','اقترحي حلًا دون تكلفة','اكتبي أول خطوة لتنفيذه']},
{i:'organizer',c:'clip',n:'منظِّمة',m:20,k:'pf',d:'جدول مذاكرة ذكي لأسبوع الاختبارات',s:['وزّعي المواد حسب صعوبتها','أضيفي أوقات الراحة والصلاة والنوم','اجعليه صالحًا لأي طالبة']},
{i:'founder',c:'jebena',n:'رائدة أعمال',m:30,k:'tpf',d:'مشروع صغير تبدئينه من البيت',s:['ما المنتج أو الخدمة؟','من يحتاجه؟ ولماذا؟','ما اسمه؟ وكم سعره؟']},
{i:'quizzer',c:'quiz',n:'صانعة تحديات',m:25,k:'tfw',d:'لعبة أو مسابقة تراجع درسًا كاملًا',s:['اختاري الدرس','اكتبي خمسة أسئلة وإجاباتها','ضعي قاعدة لعب ممتعة']},
{i:'crafter',c:'basket',n:'حِرفية',m:45,k:'p',d:'قطعة جميلة من مواد مُعاد استخدامها',s:['اجمعي ما لديك في البيت','حوّليه إلى قطعة مفيدة','صوّريه قبل وبعد']},
{i:'cook',c:'pom',n:'طاهية',m:40,k:'pt',d:'وجبة خفيفة تناسب أيام المذاكرة',s:['اختاري وصفة سهلة','حضّريها ورتّبيها بأناقة','صوّريها واكتبي المقادير']},
{i:'own',c:'own',n:'موهبتي الخاصة',m:0,k:'pvaft',d:'موهبتك ليست في القائمة؟ اكتبيها وقدّميها بطريقتك',s:['اكتبي اسم موهبتك','نفّذي عملًا يُظهرها','أرفقيه بأي صيغة تناسبك']}
];
const TEACHER='الجوهرة بن رازن',HEAD='سلطانة الدويش',SCHOOL='الثانوية الرابعة والثلاثون بعد المئة';
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const tname=w=>w.talent=='own'?(w.own||'موهبة خاصة'):(T.find(t=>t.i==w.talent)||{}).n||'';
const serial=id=>'م م - ١٤٤٨ - '+ar(String(id).padStart(4,'0'));
const hij=d=>{try{return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Riyadh'}).format(d)}catch(e){return''}};
const B='https://gtgnekbrkczlszrwwuaz.supabase.co/',KEY='sb_publishable_hr0MOQOu8JEo3BcMnv1r8g_EyVjpb7_';
async function call(u,b){const r=await fetch(B+u,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b||{})});const t=await r.text();if(!r.ok){let m='';try{m=JSON.parse(t);m=m.message||m.e}catch(e){}throw new Error(m||r.status)}return t?JSON.parse(t):null}
const rpc=(f,b)=>call('rest/v1/rpc/'+f,b),fn=b=>call('functions/v1/mwh',b);
const $=(s,e)=>(e||document).querySelector(s);
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
const pic=(s,c,b='')=>{const i=el('img',c);i.src=b+s;i.alt='';return i};
const kind=n=>{const x=(n.split('.').pop()||'').toLowerCase();return /^(jpe?g|png|webp|gif|heic)$/.test(x)?'img':/^(mp4|mov|webm|m4v)$/.test(x)?'vid':/^(m4a|mp3|wav|aac|ogg)$/.test(x)?'aud':x=='pdf'?'pdf':/^html?$/.test(x)?'web':'doc'};
const KN={img:'صورة',vid:'فيديو',aud:'صوت',pdf:'ملف PDF',web:'صفحة ويب',doc:'ملف'};
// student files are untrusted: pages only run inside a sandboxed frame with no access to this site
function media(f){const b=el('figure');if(f.t=='img'){const i=pic(f.u);i.alt='العمل';b.append(i)}
 else if(f.t=='vid'){const v=el('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.src=f.u;b.append(v)}
 else if(f.t=='aud'){const a=el('audio');a.controls=true;a.src=f.u;b.append(a)}
 else if(f.t=='web'){const o=el('button','btn line full','عرض صفحة الويب');o.onclick=async()=>{o.disabled=true;try{const h=await(await fetch(f.u)).text();const i=el('iframe');i.setAttribute('sandbox','allow-scripts');i.title='صفحة الطالبة';i.srcdoc=h;o.replaceWith(i)}catch(e){o.disabled=false;o.textContent='تعذر العرض، حاولي مرة أخرى'}};b.append(o)}
 else{const a=el('a','btn line full','فتح: '+(f.n||KN[f.t]));a.href=f.u;a.target='_blank';a.rel='noopener noreferrer';b.append(a)}return b}
function safeLink(l){const a=el('a','btn line full','فتح الرابط');if(/^https:\/\//.test(l))a.href=l;a.target='_blank';a.rel='noopener noreferrer';return a}
function save(blob,name){const f=new File([blob],name,{type:blob.type});if(/iPhone|iPad|Android/.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){return navigator.share({files:[f]}).catch(e=>{if(e.name!='AbortError')dl(blob,name)})}dl(blob,name)}
function dl(blob,name){const a=el('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
const load=u=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=u});
// certificate: 2400x1697 (A4 landscape)
async function cert(w,base=''){await Promise.all(['400','600','800'].map(x=>document.fonts.load(x+' 40px A','شهادة ١')));
 const [hero,moe,ezz,sg]=await Promise.all(['hero.webp','moe.png','ezz.png','sign.png'].map(x=>load(base+'c/'+x)));
 const c=el('canvas');c.width=2400;c.height=1697;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,2400,1697);
 const hw=1010,hh=hw*hero.height/hero.width;x.drawImage(hero,72,1697-69-hh,hw,hh);
 x.strokeStyle='#15544A';x.lineWidth=10;x.strokeRect(48,48,2304,1601);x.lineWidth=3;x.strokeRect(68,68,2264,1561);
 const mh=170,mw=mh*moe.width/moe.height,eh=170,ew=eh*ezz.width/ezz.height;x.drawImage(moe,2250-mw,128,mw,mh);x.drawImage(ezz,150,128,ew,eh);
 x.direction='rtl';x.textAlign='center';const X=1690;const t=(s,y,z,wt=400,col='#111',mx=1120)=>{let q=z;do{x.font=wt+' '+q+'px A,Tahoma';q-=2}while(x.measureText(s).width>mx&&q>20);x.fillStyle=col;x.fillText(s,X,y)};
 x.textAlign='center';x.font='400 34px A,Tahoma';x.fillStyle='#15544A';x.fillText('إدارة تعليم الرياض',1200,190);x.font='600 38px A,Tahoma';x.fillText(SCHOOL,1200,250);
 t('شهادة إنجاز',500,118,800,'#15544A');t('تشهد المدرسة بأن الطالبة',620,42);t(w.name.trim(),755,88,800);t('الصف: '+w.klass.trim(),845,40,400,'#444');
 t('أنجزت مهمة',955,42);t('«'+tname(w)+'»',1060,66,800,'#15544A');t('ضمن مبادرة «موهبة مطلوبة» لدعم الموهوبات',1150,42);t('الفصل الدراسي الأول ١٤٤٨هـ، مع تمنياتنا لها بدوام التميز',1215,36,400,'#444');
 const S=(X2,a,b)=>{x.fillStyle='#444';x.font='400 34px A,Tahoma';x.fillText(a,X2,1345);x.fillStyle='#111';x.font='600 42px A,Tahoma';x.fillText('أ. '+b,X2,1405)};S(1985,'معلمة المبادرة',TEACHER);S(1400,'مديرة المدرسة',HEAD);
 const sw=250;x.drawImage(sg,1985-sw/2,1425,sw,sw*sg.height/sg.width);
 t('رقم الشهادة: '+serial(w.id)+'     التاريخ: '+hij(new Date(w.at||Date.now())),1585,29,400,'#444',1180);return c}
async function certPage(w,base=''){const c=await cert(w,base),bl=await new Promise(r=>c.toBlob(r,'image/png'));const d=el('div','cert');const i=pic(URL.createObjectURL(bl));i.alt='شهادة إنجاز باسم '+w.name;const b=el('button','btn full','حفظ الشهادة');b.onclick=()=>save(bl,'شهادة '+w.name.trim().replace(/[\\/:*?"<>|]/g,'')+'.png');d.append(i,b);return d}
