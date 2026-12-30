const SCHOOL='الثانوية الرابعة والثلاثون بعد المئة',EDU='إدارة تعليم الرياض',OWN=[['الجوهرة بن رازن','معلمة'],['حبيبة الخريف','وكيلة الشؤون الطلابية']];
const API='https://gtgnekbrkczlszrwwuaz.supabase.co/rest/v1/rpc/',KEY='sb_publishable_hr0MOQOu8JEo3BcMnv1r8g_EyVjpb7_';
async function rpc(f,b){const r=await fetch(API+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b||{})}),t=await r.text();if(!r.ok){let m='';try{m=JSON.parse(t).message}catch(e){}throw new Error(m||r.status)}return t?JSON.parse(t):null}
const $=(s,e)=>(e||document).querySelector(s);
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'],GR=['','أول ثانوي','ثاني ثانوي','ثالث ثانوي'];
const kl=s=>GR[s.grade]+' '+ar(s.room);
const D=s=>new Date(s+'T12:00:00Z'),plus=(s,n)=>new Date(+D(s)+n*864e5).toISOString().slice(0,10),dow=s=>D(s).getUTCDay();
const fmt=(s,o)=>new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab',{timeZone:'UTC',...o}).format(D(s));
const hij=s=>fmt(s,{day:'numeric',month:'long',year:'numeric'}),hs=s=>fmt(s,{day:'numeric',month:'long'});
const ls={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
let tt;function toast(m){clearTimeout(tt);$('.toast')?.remove();const t=el('div','toast',m);t.setAttribute('role','status');document.body.append(t);tt=setTimeout(()=>t.remove(),3200)}
async function copy(t,m){try{await navigator.clipboard.writeText(t);toast(m||'نُسخ')}catch(e){prompt('النص',t)}}
async function share(t,u){if(navigator.share){try{await navigator.share({text:t+'\n'+u});return}catch(e){if(e.name=='AbortError')return}}copy(t+'\n'+u,'نُسخ الرابط')}
function dl(b,n){const a=el('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove()}
async function save(b,n){const f=new File([b],n,{type:b.type});if(/iPhone|iPad|Android/.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name=='AbortError')return}}dl(b,n)}
const load=u=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=u});
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.400 2.600L12 23l-2.600-8.400L1 12l8.400-2.600z"/></svg>';
function foot(){const f=el('footer'),d=el('div');f.append(el('h3','','المبادرتان'),d);OWN.forEach(([n,r])=>{const p=el('p');p.append(el('b','','أ. '+n),el('span','',r));d.append(p)});return f}
// official certificate, A4 landscape
async function cert(name,klass,w,base=''){await Promise.all(['700 90px K','400 40px P','600 40px P','700 40px P'].map(f=>document.fonts.load(f,'شهادة ١')));const moe=await load(base+'moe.png'),c=el('canvas');c.width=2400;c.height=1697;const x=c.getContext('2d'),G='#15544A';
 x.fillStyle='#fff';x.fillRect(0,0,2400,1697);x.direction='rtl';
 // bridge along the foot of the page
 x.fillStyle=G;x.fillRect(0,1560,2400,137);x.fillStyle='#fff';for(let i=0;i<20;i++){const a=i*120+60;x.beginPath();x.arc(a,1660,46,Math.PI,0);x.lineTo(a+46,1697);x.lineTo(a-46,1697);x.fill()}x.fillStyle=G;x.fillRect(0,1530,2400,8);for(let i=0;i<=40;i++)x.fillRect(i*60-3,1530,6,32);
 const star=(a,b,r,col)=>{x.fillStyle=col;x.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.27:r,t=i*Math.PI/4;x.lineTo(a+q*Math.sin(t),b-q*Math.cos(t))}x.fill()};
 x.drawImage(moe,2230-210*moe.width/moe.height,95,210*moe.width/moe.height,210);
 const T=(s,X,y,z,wt,col,al,mx,fam='P')=>{let q=z;x.textAlign=al;do{x.font=wt+' '+q+'px '+fam+',Tahoma';q-=2}while(x.measureText(s).width>mx&&q>20);x.fillStyle=col;x.fillText(s,X,y)};
 T('المملكة العربية السعودية',170,140,34,400,G,'left',800);T('وزارة التعليم',170,192,34,400,G,'left',800);T(EDU,170,244,34,400,G,'left',800);T(SCHOOL,170,300,38,700,G,'left',900);
 star(1200,400,64,'#D9A441');star(1090,425,26,'#D9A441');star(1310,425,26,'#D9A441');
 T('شهادة التزام',1200,590,130,700,G,'center',1800,'K');T('تشهد المدرسة بأن الطالبة',1200,715,44,400,'#222','center',1800);T(name,1200,850,92,700,'#111','center',1900);T('الصف: '+klass,1200,930,40,400,'#444','center',1500);
 T('أتمّت تحدي «'+w.title+'»',1200,1045,58,700,G,'center',2000);T('من '+hs(w.start)+' إلى '+hij(plus(w.start,4)),1200,1120,40,400,'#222','center',1800);T('ضمن مبادرة «جسر» بين البيت والمدرسة، مع الشكر لأسرتها على دعمها',1200,1190,42,400,'#222','center',2000);
 T('المبادرتان',1200,1310,34,400,'#555','center',600);OWN.forEach(([n,r],i)=>{const X=i?760:1640;T('أ. '+n,X,1375,48,700,'#111','center',800);T(r,X,1432,34,400,'#555','center',800)});return c}
async function certBox(n,k,w,base){const c=await cert(n,k,w,base),b=await new Promise(r=>c.toBlob(r,'image/png')),d=el('div','cert'),i=el('img');i.src=URL.createObjectURL(b);i.alt='شهادة التزام باسم '+n;const s=el('button','btn','حفظ الشهادة');s.onclick=()=>save(b,'شهادة '+n+'.png');d.append(i,s);return d}
