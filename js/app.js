'use strict';
/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K=n=>n>=1e6?(n/1e6).toFixed(1).replace('.0','')+'M':n>=1e4?Math.round(n/1e3)+'K':n>=1e3?(n/1e3).toFixed(1).replace('.0','')+'K':String(n);
const P={
home:'M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',
compass:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M15.5 8.5l-2 5-5 2 2-5z',
story:'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M10 9.5v5l4-2.5z',
motion:'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M10.5 9.5v5l4-2.5z',
users:'M9 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18 14.8c1.9.6 3.2 2.3 3.5 5.2',
layers:'M12 3 3 8l9 5 9-5z M3 12.5l9 5 9-5 M3 16.5l9 5 9-5',
calendar:'M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M4 10h16 M8 3v4 M16 3v4',
trend:'M3 17l6-6 4 4 8-8 M15 7h6v6',
search:'M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z m5 11.5 4.5 4.5',
plus:'M12 5v14M5 12h14',
bell:'M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z M10 21h4',
msg:'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
heart:'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10C19.5 15.4 12 20 12 20z',
comment:'M21 12a8 8 0 0 1-11.7 7L4 20l1.2-4.6A8 8 0 1 1 21 12z',
repost:'M17 3l4 4-4 4 M3 11V9a2 2 0 0 1 2-2h16 M7 21l-4-4 4-4 M21 13v2a2 2 0 0 1-2 2H3',
share:'M12 4v11 M7.5 8.5 12 4l4.5 4.5 M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6',
bookmark:'M6 4h12v17l-6-4.5L6 21z',
music:'M9 18V6l11-2v12 M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M17 13a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
pin:'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z M12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
image:'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M3 16l5-5 4 4 3-3 6 6 M9 9.5h.01',
video:'M3 6h12a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3z M16 10l5-3v10l-5-3',
poll:'M5 20V10 M12 20V4 M19 20v-7',
text:'M5 6h14 M5 11h14 M5 16h9',
x:'M6 6l12 12M18 6 6 18',
chevL:'m15 5-7 7 7 7',chevR:'m9 5 7 7-7 7',chevD:'m5 9 7 7 7-7',
more:'M5 12h.01M12 12h.01M19 12h.01',
check:'m5 12.5 4.5 4.5L19 7.5',
gear:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M12 2.5v3 M12 18.5v3 M2.5 12h3 M18.5 12h3 M5.3 5.3l2.1 2.1 M16.6 16.6l2.1 2.1 M5.3 18.7l2.1-2.1 M16.6 7.4l2.1-2.1',
lock:'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3',
shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2.5v2 M12 19.5v2 M2.5 12h2 M19.5 12h2 M5.3 5.3l1.4 1.4 M17.3 17.3l1.4 1.4 M5.3 18.7l1.4-1.4 M17.3 6.7l1.4-1.4',
moon:'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
sliders:'M4 7h9 M17 7h3 M4 17h3 M11 17h9 M15 4v6 M9 14v6',
ban:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M5.6 5.6l12.8 12.8',
db:'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21c.8-4 4-6 8-6s7.2 2 8 6',
mic:'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M5.5 11.5a6.5 6.5 0 0 0 13 0 M12 18v3',
clip:'m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7',
smile:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M8.5 14a4 4 0 0 0 7 0 M9 9.5h.01 M15 9.5h.01',
reply:'M9 7 4 12l5 5 M4 12h10a6 6 0 0 1 6 6',
play:'M7 4.5v15l12-7.5z',
pause:'M8 5v14 M16 5v14',
link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
arrowUR:'M7 17 17 7 M8 7h9v9',
filter:'M4 6h16 M7 12h10 M10 18h4',
eye:'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
send:'M21 3 10 14 M21 3l-7 18-4-7-7-4z',
trash:'M5 7h14 M9 7V4h6v3 M7 7l1 13h8l1-13',
edit:'M4 20h4L19 9l-4-4L4 16z',
hash:'M9 4 7 20 M17 4l-2 16 M4 9h16 M3.5 15h16',
download:'M12 4v11 M7.5 10.5 12 15l4.5-4.5 M5 20h14',
info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 11v5 M12 8h.01',
grid:'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
vol:'M4 9.5v5h4l5 4v-13l-5 4z M16.5 9a4 4 0 0 1 0 6',
dots:'M12 12h.01',
spark:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
verified:'M12 2.5l2.4 1.7 2.9-.1 1 2.7 2.4 1.7-.9 2.8.9 2.8-2.4 1.7-1 2.7-2.9-.1L12 21.5l-2.4-1.7-2.9.1-1-2.7L3.3 15.5l.9-2.8-.9-2.8 2.4-1.7 1-2.7 2.9.1z M8.5 12.2l2.4 2.4 4.6-4.8'
};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const ver=()=>`<svg class="verified" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-label="Verified"><path d="${P.verified}"/></svg>`;

/* seeded art: every image in KNIGHT is generated, so nothing is stock */
function rng(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const _art={};
function art(seed){
  if(_art[seed])return _art[seed];
  const r=rng(seed),h=r()*360,h2=(h+50+r()*90)%360,st=Math.floor(r()*5);
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},55%,16%)"/><stop offset="1" stop-color="hsl(${h2},60%,7%)"/></linearGradient><radialGradient id="b"><stop offset="0" stop-color="hsl(${h},90%,62%)" stop-opacity=".9"/><stop offset="1" stop-color="hsl(${h},90%,62%)" stop-opacity="0"/></radialGradient><radialGradient id="c"><stop offset="0" stop-color="hsl(${h2},85%,60%)" stop-opacity=".8"/><stop offset="1" stop-color="hsl(${h2},85%,60%)" stop-opacity="0"/></radialGradient></defs><rect width="400" height="500" fill="url(#a)"/>`;
  s+=`<circle cx="${r()*400}" cy="${r()*300}" r="${140+r()*120}" fill="url(#b)"/><circle cx="${r()*400}" cy="${200+r()*300}" r="${120+r()*140}" fill="url(#c)"/>`;
  if(st===0){for(let i=0;i<6;i++)s+=`<circle cx="${100+r()*200}" cy="${150+r()*250}" r="${30+i*28}" fill="none" stroke="hsl(${h},80%,75%)" stroke-opacity=".${2+i}" stroke-width="1.2"/>`}
  else if(st===1){for(let i=0;i<14;i++)s+=`<path d="M0 ${i*38+20} Q100 ${i*38-20+r()*40} 200 ${i*38+20} T400 ${i*38+20}" fill="none" stroke="hsl(${h2},80%,78%)" stroke-opacity=".18" stroke-width="1.3"/>`}
  else if(st===2){for(let i=0;i<7;i++){const w=30+r()*90,x=r()*340,y=80+r()*340;s+=`<rect x="${x}" y="${y}" width="${w}" height="${40+r()*160}" rx="6" fill="hsl(${h+i*14},70%,${40+r()*30}%)" fill-opacity=".${3+i%4}"/>`}}
  else if(st===3){for(let i=0;i<10;i++)s+=`<path d="M${r()*400} 500 L${r()*400} ${r()*200} " stroke="hsl(${h},85%,80%)" stroke-opacity=".25" stroke-width="${1+r()*3}"/>`;s+=`<path d="M0 ${380+r()*60} L140 ${260+r()*60} L260 ${340+r()*40} L400 ${220+r()*80} V500 H0z" fill="hsl(${h2},50%,6%)" fill-opacity=".7"/>`}
  else{for(let x=0;x<=400;x+=40)s+=`<path d="M${x} 0V500" stroke="#fff" stroke-opacity=".05"/>`;for(let y=0;y<=500;y+=40)s+=`<path d="M0 ${y}H400" stroke="#fff" stroke-opacity=".05"/>`;s+=`<path d="M${60+r()*60} 440 V${160+r()*40} H${240+r()*80}" fill="none" stroke="hsl(${h},90%,72%)" stroke-width="3" stroke-linecap="round"/><circle cx="${280+r()*40}" cy="${180}" r="9" fill="hsl(${h},90%,72%)"/>`}
  s+=`<rect width="400" height="500" fill="#000" fill-opacity=".08"/></svg>`;
  return _art[seed]="url('data:image/svg+xml,"+encodeURIComponent(s).replace(/'/g,'%27')+"')";
}
const bgOf=m=>m&&m.startsWith('blob:')?`url('${m}')`:art(m);
const artDiv=(seed,cls='',extra='')=>`<div class="art ${cls}" style="background-image:${bgOf(seed)};${extra}"></div>`;

/* ---------- brand marks ---------- */
const markSVG=(o={})=>`<svg viewBox="0 0 48 48" ${o.cls?`class="${o.cls}"`:''} role="img" aria-label="KNIGHT"><defs><linearGradient id="kg${o.id||''}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.a||'var(--accent)'}"/><stop offset="1" stop-color="${o.b||'var(--accent2)'}"/></linearGradient></defs>${o.tile===false?'':`<rect width="48" height="48" rx="14" fill="${o.bg||'var(--surface3)'}"/>`}<path d="M16 10v27h17" fill="none" stroke="${o.fg||'var(--fg)'}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 26 32 11" fill="none" stroke="url(#kg${o.id||''})" stroke-width="4.6" stroke-linecap="round"/><circle cx="34" cy="37" r="3.6" fill="url(#kg${o.id||''})"/></svg>`;
const monoSVG=(o={})=>`<svg viewBox="0 0 48 48" role="img" aria-label="KNIGHT monogram"><circle cx="24" cy="24" r="21" fill="none" stroke="${o.fg||'currentColor'}" stroke-width="1.6" stroke-dasharray="2 4.2"/><path d="M18 13v22M18 25l13-12M20.5 24.5 31 35" fill="none" stroke="${o.fg||'currentColor'}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* ---------- data ---------- */
const ME={id:'me',name:'Rowan Vale',handle:'rowan.vale',role:'Product designer · Lisbon',h:195,followers:12480,following:318,posts:164,bio:'Designing quiet software for loud people. Currently building a type system for motion. Sharing process, not polish.',loc:'Lisbon, Portugal',web:'rowanvale.studio'};
const USERS=[ME,
{id:'ayla',name:'Ayla Moreno',handle:'aylamoreno',role:'Motion designer',h:190,v:1,followers:218400,following:412,posts:392,bio:'Liquid type, chrome and light. Motion lead for studios you have heard of.',loc:'Mexico City',web:'ayla.motion'},
{id:'kenji',name:'Kenji Aoki',handle:'kenji.aoki',role:'Street photographer',h:265,v:1,followers:96200,following:140,posts:871,bio:'35mm after dark. Tokyo, Osaka, wherever it rains.',loc:'Tokyo',web:'kenjiaoki.photo'},
{id:'noor',name:'Noor Haddad',handle:'noorhaddad',role:'Fashion editor',h:330,v:1,followers:154000,following:610,posts:518,bio:'Editor at large. Tailoring, textiles and the slow end of fashion.',loc:'Beirut / Paris',web:'noorhaddad.com'},
{id:'ravi',name:'Ravi Menon',handle:'ravi.builds',role:'Indie hacker',h:150,followers:41800,following:290,posts:243,bio:'Building in public. Scheduling software, honest numbers.',loc:'Bengaluru',web:'ravi.build'},
{id:'sol',name:'Sol Ferreira',handle:'solferreira',role:'Producer',h:35,v:1,followers:72300,following:98,posts:204,bio:'Late-night records and long mixes.',loc:'Porto',web:'solferreira.fm'},
{id:'mika',name:'Mika Lindqvist',handle:'mika.l',role:'Travel writer',h:210,followers:63900,following:355,posts:330,bio:'Slow travel, small ferries, large coats.',loc:'Gothenburg',web:'mikalindqvist.com'},
{id:'dev',name:'Dev Patel',handle:'devpatel',role:'Design systems lead',h:285,followers:38700,following:221,posts:189,bio:'Tokens, taste and tooling.',loc:'London',web:'devpatel.design'},
{id:'ines',name:'Inès Marchand',handle:'ines.m',role:'Architect',h:20,followers:29100,following:410,posts:126,bio:'Concrete, light and the space between.',loc:'Lyon',web:'inesmarchand.fr'},
{id:'tariq',name:'Tariq Nasser',handle:'tariq.n',role:'Game designer',h:120,followers:51200,following:176,posts:158,bio:'Systems that teach themselves.',loc:'Dubai',web:'tariq.games'},
{id:'zoe',name:'Zoe Whitlock',handle:'zoew',role:'Coach · Fitness',h:350,followers:33800,following:260,posts:402,bio:'Strength first. Sleep second. Everything else third.',loc:'Melbourne',web:'zoewhitlock.fit'}];
const U=id=>USERS.find(u=>u.id===id)||ME;
const av=(u,s=40,st)=>{u=typeof u==='string'?U(u):u;return `<span class="av" style="--s:${s}px;--h:${u.h}" aria-hidden="true">${u.name.split(' ').map(x=>x[0]).join('').slice(0,2)}${st?`<i class="st ${st==='on'?'':st}"></i>`:''}</span>`};
const RX=[{k:'spark',g:'✦',n:'Spark',c:'#6fe3f5'},{k:'love',g:'♥',n:'Love',c:'#ff7a9c'},{k:'insight',g:'◆',n:'Insight',c:'#a79bff'},{k:'fire',g:'✺',n:'Fire',c:'#ffb35c'},{k:'laugh',g:'☺',n:'Laugh',c:'#ffe066'},{k:'wow',g:'✧',n:'Wow',c:'#7dffb0'}];
const rxOf=k=>RX.find(r=>r.k===k)||RX[0];

const POSTS=[
{id:'p1',u:'kenji',t:'portrait',time:'2h',loc:'Shinjuku, Tokyo',text:'Neon does not photograph rain. Rain photographs neon. 35mm, nothing edited except the grain I wanted back.',media:['kenji-rain'],rx:1832,cm:246,rp:84,tags:['street','35mm']},
{id:'p2',u:'ravi',t:'text',time:'3h',comm:'Startups',text:'We shipped v2 of our scheduling engine.\n\nNine months, three rewrites, one deleted feature nobody missed. The lesson I keep relearning: a roadmap is a list of things you are allowed to stop doing.',rx:2410,cm:318,rp:176},
{id:'p3',u:'noor',t:'editorial',time:'5h',title:'The quiet return of tailoring',text:'Deep drape, honest seams and nothing logo-shaped. Five studios making the case for clothes that last a decade.',media:['noor-tailor'],rx:5120,cm:402,rp:231,tags:['fashion','slowfashion']},
{id:'p4',u:'mika',t:'multi',time:'8h',loc:'Faroe Islands',text:'Six days, one rental Suzuki, zero cell signal. The ferry timetable was the itinerary.',media:['mika-1','mika-2','mika-3','mika-4','mika-5'],rx:3304,cm:189,rp:97,tags:['travel']},
{id:'p5',u:'dev',t:'poll',time:'10h',comm:'Design',text:'Which should the design system ship first?',opts:[['Motion tokens',412],['Density modes',286],['Charts kit',351],['Form patterns',198]],rx:962,cm:154,rp:31},
{id:'p6',u:'ravi',t:'link',time:'12h',text:'Worth reading before your next planning week.',link:{title:'Subtract: the case for doing less',site:'longform.studio',desc:'A field guide to cutting scope without cutting ambition.',seed:'link-sub'},rx:744,cm:63,rp:58},
{id:'p7',u:'sol',t:'music',time:'1d',text:'Finished the late-night mix. Sixteen minutes, one take.',track:{title:'Halogen Hours',artist:'Sol Ferreira',len:'16:04',seed:'sol-halo'},rx:2096,cm:141,rp:112,tags:['mix']},
{id:'p8',u:'ayla',t:'video',time:'1d',text:'Behind the loop: how the liquid chrome title sequence was built, frame by frame.',media:['ayla-chrome'],dur:'2:41',rx:4388,cm:276,rp:163,tags:['motion','process']},
{id:'p9',u:'noor',t:'product',time:'2d',text:'The coat from the shoot, restocked in charcoal.',media:['noor-coat'],prod:{name:'Mono Wool Overcoat',price:'€240',note:'Made in Porto · 4 sizes left'},rx:1284,cm:97,rp:40}];
const STORIES=[
{id:'s1',u:'ayla',cat:'Behind the Scenes',type:'Process reel',title:'Chrome title test, take 14',views:12400,n:5,seen:3,seed:'st-ayla'},
{id:'s2',u:'mika',cat:'Travel',type:'Photo set',title:'Last ferry to Mykines',views:8900,n:6,seen:0,seed:'st-mika'},
{id:'s3',u:'sol',cat:'Music',type:'Studio clip',title:'Four bars I cannot finish',views:15200,n:4,seen:1,seed:'st-sol'},
{id:'s4',u:'noor',cat:'Fashion',type:'Lookbook',title:'Fitting day, charcoal wool',views:21800,n:7,seen:0,seed:'st-noor'},
{id:'s5',u:'dev',cat:'Design',type:'Teardown',title:'Spacing scale, explained',views:6100,n:5,seen:5,seed:'st-dev'},
{id:'s6',u:'kenji',cat:'Daily',type:'Photo set',title:'Tuesday, 6:40 am, Ginza',views:9700,n:3,seen:2,seed:'st-kenji'},
{id:'s7',u:'ines',cat:'Design',type:'Site visit',title:'Concrete pour, level three',views:4300,n:4,seen:0,seed:'st-ines'},
{id:'s8',u:'zoe',cat:'Daily',type:'Routine',title:'5 am, same bar, new PR',views:7800,n:3,seen:0,seed:'st-zoe'}];
const CAPS=['Take one, the light was right.','Still figuring out the ending.','This is the version I kept.','Quiet before the rush.','One more, then we wrap.','Nobody was supposed to see this.'];
const VIDEOS=[
{id:'v1',u:'ayla',cat:'Creative',text:'Liquid chrome, built from one noise function and a lot of patience. #motion #process',audio:'Halogen Hours · Sol Ferreira',rx:48200,cm:1840,rp:2210,seed:'mv-1'},
{id:'v2',u:'sol',cat:'Music',text:'Four chords, one loop pedal, 2 am. Can you hear the ferry? #studio',audio:'Original audio · Sol Ferreira',rx:91400,cm:3120,rp:5400,seed:'mv-2'},
{id:'v3',u:'noor',cat:'Fashion',text:'How to tell a good coat from a great one in under ten seconds. #tailoring',audio:'Slow Fabric · Atelier Sound',rx:63100,cm:2290,rp:3800,seed:'mv-3'},
{id:'v4',u:'ravi',cat:'Tech',text:'My whole build pipeline in 30 seconds. Yes, it is four lines. #indiehacker',audio:'Original audio · Ravi Menon',rx:27400,cm:910,rp:1200,seed:'mv-4'},
{id:'v5',u:'mika',cat:'Travel',text:'The ferry to the end of the road. Bring a coat. #faroe',audio:'Northern Lights · Mika L.',rx:55800,cm:1420,rp:2600,seed:'mv-5'},
{id:'v6',u:'tariq',cat:'Comedy',text:'Playtesters when the tutorial is “optional”. #gamedev',audio:'Original audio · Tariq Nasser',rx:120300,cm:6800,rp:9100,seed:'mv-6'},
{id:'v7',u:'kenji',cat:'Creative',text:'Developing film at the kitchen sink. No darkroom, no problem. #35mm',audio:'Rain On Glass · Field Tapes',rx:38900,cm:1180,rp:1900,seed:'mv-7'},
{id:'v8',u:'zoe',cat:'Trending',text:'Three cues that fixed my deadlift. Number two is free. #strength',audio:'Heavy · Gym Radio',rx:77600,cm:2450,rp:4100,seed:'mv-8'}];
const MCATS=['Trending','For You','Music','Fashion','Comedy','Tech','Travel','Creative'];
const COMMS=[
{id:'photography',name:'Photography',h:265,m:482000,on:3420,desc:'Film, digital and everything in between. Critique weeks, gear talk and weekly assignments.',tags:['Film','Street','Portraits'],up:'+4.2K this week'},
{id:'streetwear',name:'Streetwear',h:350,m:318000,on:2210,desc:'Drops, archives and the people who wear them. Fit checks every Friday.',tags:['Drops','Archive','Fit check'],up:'+6.1K this week'},
{id:'gaming',name:'Gaming',h:140,m:1240000,on:18400,desc:'Indie darlings, speedruns and the design behind the games.',tags:['Indie','Speedrun','Dev'],up:'+11K this week'},
{id:'music',name:'Music',h:35,m:905000,on:9600,desc:'Producers, listeners and curators. Share a mix, get a note back.',tags:['Production','Mixes','Gear'],up:'+8.3K this week'},
{id:'tech',name:'Technology',h:200,m:772000,on:7100,desc:'What is shipping, what is broken and what is next.',tags:['AI','Hardware','Open source'],up:'+9.7K this week'},
{id:'startups',name:'Startups',h:155,m:264000,on:1980,desc:'Founders trading real numbers. No pitch decks, no fluff.',tags:['Founders','Growth','Hiring'],up:'+2.9K this week'},
{id:'travel',name:'Travel',h:215,m:611000,on:5300,desc:'Slow routes, small towns and honest itineraries.',tags:['Slow travel','Budget','Photo'],up:'+5.4K this week'},
{id:'art',name:'Art',h:300,m:398000,on:2760,desc:'Studio visits, works in progress and open critique.',tags:['Painting','Digital','3D'],up:'+3.8K this week'},
{id:'fitness',name:'Fitness',h:20,m:287000,on:3900,desc:'Strength, mobility and the boring habits that work.',tags:['Strength','Running','Mobility'],up:'+3.1K this week'},
{id:'cars',name:'Cars',h:5,m:356000,on:2640,desc:'Restorations, track days and quiet appreciation of good engineering.',tags:['Classics','EV','Track'],up:'+2.2K this week'}];
const EVENTS=[
{id:'e1',comm:'photography',t:'Night Walk: Neon and Rain',d:'12',mo:'Dec',place:'Shinjuku, Tokyo',going:214,time:'19:30'},
{id:'e2',comm:'tech',t:'Build Night: Ship Something Small',d:'14',mo:'Dec',place:'Online',going:880,time:'18:00'},
{id:'e3',comm:'music',t:'Listening Session: Halogen Hours',d:'18',mo:'Dec',place:'Porto + Online',going:360,time:'21:00'},
{id:'e4',comm:'streetwear',t:'Archive Swap Meet',d:'20',mo:'Dec',place:'Paris, 11e',going:149,time:'11:00'},
{id:'e5',comm:'startups',t:'Founders AMA: Pricing Without Fear',d:'03',mo:'Jan',place:'Online',going:512,time:'17:00'},
{id:'e6',comm:'travel',t:'Slow Travel Map Jam',d:'09',mo:'Jan',place:'Lisbon',going:96,time:'15:00'}];
const DISCS=[
{id:'d1',c:'Startups',u:'ravi',t:'What did you stop doing this year that made your product better?',r:318,v:'4.2K',time:'1h'},
{id:'d2',c:'Photography',u:'kenji',t:'35mm in 2026: still worth the cost per frame?',r:204,v:'2.9K',time:'3h'},
{id:'d3',c:'Technology',u:'dev',t:'Design tokens for motion: duration scales or semantic names?',r:167,v:'3.4K',time:'5h'},
{id:'d4',c:'Music',u:'sol',t:'Mixing at low volume: genius or crutch?',r:142,v:'1.9K',time:'7h'},
{id:'d5',c:'Travel',u:'mika',t:'Best ferry-only routes in Northern Europe, ranked by regret',r:96,v:'1.2K',time:'9h'},
{id:'d6',c:'Gaming',u:'tariq',t:'Tutorials that teach by removing options',r:231,v:'5.6K',time:'11h'}];
const TOPICS=[{t:'Slow fashion',p:'48.2K',d:[3,4,4,6,5,8,9]},{t:'Film photography',p:'31.7K',d:[2,3,5,4,6,6,8]},{t:'Motion design',p:'27.4K',d:[5,4,6,7,6,9,10]},{t:'Indie hacking',p:'22.9K',d:[4,3,5,5,7,6,7]},{t:'Lo-fi production',p:'19.5K',d:[2,2,3,5,4,6,6]},{t:'Slow travel',p:'17.1K',d:[3,3,4,4,5,5,7]},{t:'Design systems',p:'15.8K',d:[4,5,4,5,6,5,6]},{t:'Strength training',p:'14.2K',d:[3,4,3,5,4,6,5]}];
const AUDIO=[{t:'Halogen Hours',a:'Sol Ferreira',n:'86K uses'},{t:'Slow Fabric',a:'Atelier Sound',n:'41K uses'},{t:'Northern Lights',a:'Mika L.',n:'29K uses'},{t:'Rain On Glass',a:'Field Tapes',n:'57K uses'}];
const PLACES=[{t:'Shinjuku, Tokyo',n:'12.4K posts'},{t:'Faroe Islands',n:'8.1K posts'},{t:'Lisbon, Portugal',n:'21.3K posts'},{t:'Porto, Portugal',n:'9.7K posts'}];
const COLS=[
{id:'inspo',n:'Inspiration',c:48,seeds:['col-a1','col-a2','col-a3','col-a4','col-a5']},
{id:'fashion',n:'Fashion',c:31,seeds:['col-b1','col-b2','col-b3','col-b4']},
{id:'travel',n:'Travel',c:64,seeds:['col-c1','col-c2','col-c3','col-c4','col-c5']},
{id:'ui',n:'UI Ideas',c:92,seeds:['col-d1','col-d2','col-d3','col-d4']},
{id:'music',n:'Music',c:27,seeds:['col-e1','col-e2','col-e3','col-e4']},
{id:'later',n:'Watch Later',c:15,seeds:['col-f1','col-f2','col-f3','col-f4']}];
const NOTES=[
{id:'n1',g:'today',k:'reactions',u:'ayla',txt:'<b>Ayla Moreno</b> reacted <span class="tag">✦ Spark</span> to your post “Type that moves”',time:'4m',th:'np-1',un:1,ic:'spark'},
{id:'n2',g:'today',k:'comments',u:'kenji',txt:'<b>Kenji Aoki</b> commented: “The easing on that second curve is perfect.”',time:'22m',th:'np-2',un:1,ic:'comment'},
{id:'n3',g:'today',k:'followers',u:'ines',txt:'<b>Inès Marchand</b> started following you',time:'1h',un:1,ic:'user',follow:1},
{id:'n4',g:'today',k:'mentions',u:'dev',txt:'<b>Dev Patel</b> mentioned you in <b>Design</b>: “@rowan.vale has the best take on motion tokens.”',time:'2h',un:1,ic:'hash'},
{id:'n5',g:'today',k:'reposts',u:'noor',txt:'<b>Noor Haddad</b> and 14 others reposted your thread on tailoring',time:'3h',th:'np-3',ic:'repost'},
{id:'n6',g:'today',k:'community',u:'mika',txt:'<b>Photography</b>: your assignment entry is trending in the community',time:'5h',th:'np-4',ic:'users'},
{id:'n7',g:'earlier',k:'reactions',u:'sol',txt:'<b>Sol Ferreira</b> reacted <span class="tag">◆ Insight</span> to your motion “Easing, explained”',time:'1d',th:'np-5',ic:'spark'},
{id:'n8',g:'earlier',k:'followers',u:'tariq',txt:'<b>Tariq Nasser</b> started following you',time:'1d',ic:'user',follow:1},
{id:'n9',g:'earlier',k:'comments',u:'ravi',txt:'<b>Ravi Menon</b> replied to your comment in <b>Startups</b>',time:'2d',ic:'comment'},
{id:'n10',g:'earlier',k:'mentions',u:'zoe',txt:'<b>Zoe Whitlock</b> mentioned you in a discussion about habits',time:'2d',ic:'hash'},
{id:'n11',g:'earlier',k:'community',u:'dev',txt:'<b>Design</b> is hosting “Spacing Systems Live” on 14 Dec',time:'3d',ic:'calendar'},
{id:'n12',g:'earlier',k:'reposts',u:'mika',txt:'<b>Mika Lindqvist</b> reposted your collection “Slow routes”',time:'4d',th:'np-6',ic:'repost'}];
const CONVS=[
{id:'c1',u:'ayla',pre:'Sending the chrome files now',time:'2m',un:2,on:'on',msgs:[
 {id:1,f:'ayla',x:'Okay, your easing breakdown finally made the curve click for me.',t:'09:41'},
 {id:2,f:'me',x:'Ha, that was the whole point. Did the overshoot feel right?',t:'09:42',s:'read'},
 {id:3,f:'ayla',x:'Perfect. I want to build a token set out of it.',t:'09:44'},
 {id:4,f:'ayla',img:'dm-1',t:'09:44'},
 {id:5,f:'me',x:'Send me the files and I will wire them in tonight.',t:'09:46',s:'read',rep:3},
 {id:6,f:'ayla',x:'Sending the chrome files now',t:'09:47'}]},
{id:'c2',u:'kenji',pre:'Voice message · 0:24',time:'38m',un:0,on:'away',msgs:[
 {id:1,f:'kenji',x:'Back from Osaka. Shot four rolls in two nights.',t:'08:12'},
 {id:2,f:'me',x:'Four?! Which stock?',t:'08:15',s:'read'},
 {id:3,f:'kenji',voice:'0:24',t:'08:20'}]},
{id:'c3',g:1,name:'Motion Systems Crew',members:['ayla','dev','sol','me'],pre:'Dev: spacing proposal is up',time:'2h',un:5,msgs:[
 {id:1,f:'dev',x:'Spacing proposal is up for review. Feedback by Friday.',t:'07:02'},
 {id:2,f:'sol',x:'Reading it on the train. First impression: love the 4pt base.',t:'07:30'},
 {id:3,f:'me',x:'Same. I would cap the scale at 96 though.',t:'07:41',s:'delivered'}]},
{id:'c4',u:'noor',pre:'Thank you for the fitting notes!',time:'1d',un:0,on:'off',msgs:[
 {id:1,f:'me',x:'Fitting notes are in your inbox. The sleeve pitch is the one to fix.',t:'Yesterday',s:'read'},
 {id:2,f:'noor',x:'Thank you for the fitting notes!',t:'Yesterday'}]},
{id:'c5',u:'ravi',pre:'Can you review the onboarding flow?',time:'1d',un:1,on:'on',msgs:[{id:1,f:'ravi',x:'Can you review the onboarding flow? Five minutes, I promise.',t:'Yesterday'}]},
{id:'c6',g:1,name:'Lisbon Design Club',members:['mika','ines','me'],pre:'Inès: Thursday at the studio?',time:'3d',un:0,msgs:[{id:1,f:'ines',x:'Thursday at the studio?',t:'Mon'},{id:2,f:'me',x:'I am in. Bringing the prints.',t:'Mon',s:'read'}]}];
const REQS=[{id:'r1',u:'tariq',pre:'Loved your talk on motion tokens. Quick question?',time:'6h'},{id:'r2',u:'zoe',pre:'Hi! Found you through Design. Open to a collab?',time:'2d'}];
const BLOCKED=['spamfarm.io','growthgoblin','dm_me_for_crypto'];

/* ---------- state ---------- */
const ACCENTS={cyan:['#6fe3f5','#0b7a90'],violet:['#a99bff','#5a45e0'],blue:['#6ea8ff','#1f5fd1'],lime:['#c4f56a','#4f7a0a']};
const S={theme:'dark',accent:'cyan',state:'live',saved:new Set(['p3','p1']),react:{},rp:new Set(),follow:new Set(['ayla','kenji','noor']),joined:new Set(['photography','tech','music','travel']),votes:{},mine:[],q:'',status:'on',ptab:'Overview',ctab:'Feed',sf:'All',mf:'Trending',mi:0,topic:'Design',nf:'All',mtab:'Chats',activeConv:'c1',replyTo:null,rec:false,cols:COLS.map(c=>({...c})),setvals:{},loading:false,motionPaused:false,seenStory:new Set(),convSearch:''};
let route={base:'home',arg:''},rtoken=0;
function tryLS(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function applyTheme(){
  const r=document.documentElement;
  if(S.theme==='light')r.setAttribute('data-theme','light');else r.removeAttribute('data-theme');
  const a=ACCENTS[S.accent];const light=S.theme==='light';
  r.style.setProperty('--accent',light?a[1]:a[0]);
  r.style.setProperty('--accent-soft',`color-mix(in srgb, ${light?a[1]:a[0]} 13%, transparent)`);
  r.style.setProperty('--accent-ink',light?'#fff':'#04151a');
  tryLS('knight-theme',S.theme);
}
{const t=tryLS('knight-theme');if(t==='light')S.theme='light';}

/* ---------- toasts / modals ---------- */
function toast(msg,action){
  const el=document.createElement('div');el.className='toast';
  el.innerHTML=`<span>${msg}</span>${action?`<button type="button">${action.label}</button>`:''}`;
  if(action)$('button',el).onclick=()=>{action.fn();el.remove()};
  $('#toasts').appendChild(el);
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),260)},3400);
}
let lastFocus=null;
function openModal(html,cls='',sheet=true){
  closeModal(true);lastFocus=document.activeElement;
  const o=document.createElement('div');o.className='ov'+(sheet?' sheet':'');o.id='ov';
  o.innerHTML=`<div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div>`;
  o.addEventListener('mousedown',e=>{if(e.target===o)closeModal()});
  document.body.appendChild(o);
  const f=$('input,textarea,button,[tabindex]',$('.modal',o));if(f&&!$('.studio',o))f.focus();
  return o;
}
function closeModal(quiet){const o=$('#ov');if(o)o.remove();if(!quiet&&lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}
const mhead=(t,x=true)=>`<div class="mh"><h3 style="font-size:19px">${t}</h3>${x?`<button class="ib" data-act="close" aria-label="Close dialog">${ic('x')}</button>`:''}</div>`;

/* ---------- empty + skeleton ---------- */
const EMP={
 posts:['No posts yet','Your feed is waiting for its first move. Follow a few creators or publish something of your own.','plus','Create a post','create'],
 messages:['No messages yet','Start a conversation with a creator you follow. Replies show up here.','msg','New message','go:discover'],
 notifications:['All quiet','Reactions, mentions and new followers will land here. Nothing to catch up on.','bell','Discover creators','go:discover'],
 saved:['No collections yet','Save posts and Motion into collections to build your own reference library.','layers','Browse Discover','go:discover'],
 followers:['No followers yet','Post something worth following. The first follower is always the hardest.','user','Create a post','create'],
 search:['No results','Try a different spelling, or search a broader topic. You can also browse what is trending.','search','See trending','go:trending'],
 communities:['No communities joined','Communities are smaller worlds inside KNIGHT. Join one to see its posts here.','users','Browse communities','go:communities'],
 stories:['No stories right now','Stories from people you follow appear here for 24 hours.','story','Create a story','create'],
 motion:['No Motion in this category','Be the first to post a short vertical video here.','motion','Create Motion','create']};
function empty(k,extra=''){
  const e=EMP[k];const [t,d,i,l,a]=e;
  const board=Array.from({length:30},(_,n)=>{const x=n%6,y=Math.floor(n/6);return (x+y)%2?`<rect x="${20+x*30}" y="${y*0+10+y*24}" width="30" height="24" fill="var(--fg)" opacity=".05"/>`:''}).join('');
  return `<div class="empty">
  <svg class="art-e" viewBox="0 0 220 150" fill="none" aria-hidden="true"><rect x="20" y="10" width="180" height="120" rx="18" fill="var(--surface)" stroke="var(--line2)"/>${board}
  <path d="M50 108V58h60" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round"/><circle cx="50" cy="108" r="5" fill="var(--accent)"/><circle cx="110" cy="58" r="9" stroke="var(--accent)" stroke-width="2"/>
  <rect x="134" y="42" width="52" height="52" rx="16" fill="var(--surface3)" stroke="var(--line2)"/><svg x="146" y="54" width="28" height="28" viewBox="0 0 24 24" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${P[i]}"/></svg></svg>
  <h3>${t}</h3><p>${d}</p>${extra||`<button class="btn primary" style="margin-top:10px" data-act="${a.startsWith('go:')?'go':a}" ${a.startsWith('go:')?`data-to="${a.slice(3)}"`:''}>${l}</button>`}</div>`;
}
const sk=(w,h,c='')=>`<div class="sk ${c}" style="width:${w};height:${h}"></div>`;
const SKEL={
 feed:()=>`<div class="with-rail"><div class="col">${sk('100%','76px')}<div class="hs">${[1,2,3,4].map(()=>sk('236px','156px')).join('')}</div>${sk('100%','300px')}${[1,2].map(()=>`<div class="skc"><div class="row">${sk('42px','42px','c')}<div class="grow" style="display:flex;flex-direction:column;gap:8px">${sk('160px','12px')}${sk('90px','10px')}</div></div>${sk('100%','14px')}${sk('80%','14px')}${sk('100%','240px')}</div>`).join('')}</div><div class="rail">${sk('100%','240px')}${sk('100%','280px')}</div></div>`,
 discover:()=>`<div class="col">${sk('260px','40px')}<div class="trendgrid">${sk('100%','460px')}${sk('100%','220px')}${sk('100%','220px')}</div><div class="chips">${Array(8).fill(sk('100px','34px')).join('')}</div><div class="hs">${Array(5).fill(sk('196px','210px')).join('')}</div><div class="mstrip">${Array(5).fill(sk('100%','230px')).join('')}</div></div>`,
 profile:()=>`<div class="col">${sk('100%','240px')}<div class="row" style="margin-top:-56px;padding:0 24px">${sk('128px','128px','c')}<div class="grow" style="display:flex;flex-direction:column;gap:10px;margin-top:40px">${sk('240px','26px')}${sk('140px','14px')}</div></div>${sk('100%','44px')}<div class="masonry">${[220,300,180,260,340,200].map(h=>`<div style="margin-bottom:14px">${sk('100%',h+'px')}</div>`).join('')}</div></div>`,
 stories:()=>`<div class="stories-grid">${Array(8).fill(sk('100%','200px')).join('')}</div>`,
 motion:()=>`<div class="motion-stage">${sk('min(440px,92vw)','min(78vh,780px)')}</div>`,
 messages:()=>`<div class="msgs" style="grid-template-columns:330px minmax(0,1fr)"><div class="mlist" style="padding:16px;gap:14px;display:flex">${sk('100%','42px')}${Array(6).fill(`<div class="row">${sk('44px','44px','c')}<div class="grow" style="display:flex;flex-direction:column;gap:6px">${sk('70%','12px')}${sk('90%','10px')}</div></div>`).join('')}</div><div class="thread" style="padding:20px;gap:14px;display:flex;flex-direction:column">${sk('55%','44px')}${sk('40%','44px')}${sk('60%','60px')}${sk('35%','44px')}</div></div>`,
 communities:()=>`<div class="grid-c">${Array(6).fill(sk('100%','230px')).join('')}</div>`,
 generic:()=>`<div class="col">${sk('260px','40px')}<div class="grid-d">${Array(6).fill(sk('100%','150px')).join('')}</div></div>`
};
const pageHead=(t,s,r='')=>`<div class="ph"><div><h1>${t}</h1>${s?`<p class="sub">${s}</p>`:''}</div>${r}</div>`;
const secH=(t,link)=>`<div class="sec-h"><h2>${t}</h2>${link?`<a href="#${link[1]}">${link[0]}</a>`:''}</div>`;

/* ---------- chrome ---------- */
const NAV=[['home','home','Home'],['discover','compass','Discover'],['stories','story','Stories'],['motion','motion','Motion'],['communities','users','Communities'],['collections','layers','Collections'],['events','calendar','Events'],['trending','trend','Trending']];
function drawChrome(){
  $('#topbar').innerHTML=`<a href="#home" class="brand" aria-label="KNIGHT home">${markSVG({id:'t',tile:false,fg:'var(--fg)'})}<span class="wm">KNIGHT</span></a>
  <div class="sbox" id="sbox"><label class="field"><span class="sr">Search KNIGHT</span>${ic('search')}<input id="q" type="search" autocomplete="off" placeholder="Search people, posts, Motion, audio…" aria-label="Search KNIGHT" aria-expanded="false" aria-controls="sugg"><span class="kbd" aria-hidden="true">/</span></label><div id="sugg" class="sugg" hidden></div></div>
  <div class="tb-actions">
   <a class="btn hide-m" href="#discover">${ic('compass','sm')}Discover</a>
   <button class="btn primary hide-m" data-act="create">${ic('plus','sm')}Create</button>
   <a class="ib" href="#notifications" aria-label="Notifications">${ic('bell')}<span class="dot" id="nbadge"></span></a>
   <a class="ib" href="#messages" aria-label="Messages">${ic('msg')}<span class="dot" id="mbadge"></span></a>
   <div style="position:relative"><button class="ib" data-act="menu" aria-haspopup="menu" aria-label="Account menu" style="width:46px">${av(ME,36,S.status)}</button><div id="menu"></div></div>
  </div>`;
  $('#side').innerHTML=`<nav class="nav" aria-label="Discovery">${NAV.map(n=>`<a href="#${n[0]}" data-nav="${n[0]}">${ic(n[1])}<span class="lb">${n[2]}</span></a>`).join('')}</nav>
  <h5>Your Spaces</h5>${[...S.joined].map(id=>{const c=COMMS.find(x=>x.id===id);return `<a class="space" href="#community-${c.id}" title="${c.name}"><i class="sw" style="--h:${c.h}"></i><span class="nm2 trunc">${c.name}</span>${id==='tech'||id==='photography'?`<span class="n">${id==='tech'?3:7}</span>`:''}</a>`}).join('')}
  <a class="space" href="#communities" style="color:var(--accent)">${ic('plus','sm')}<span class="nm2">Find more</span></a>
  <div class="side-foot"><small>Preview UI state</small><div class="seg" role="group" aria-label="Preview UI state">${['live','loading','empty'].map(s=>`<button data-act="state" data-s="${s}" aria-pressed="${S.state===s}">${s[0].toUpperCase()+s.slice(1)}</button>`).join('')}</div><a class="link" href="#brand" style="display:inline-block;margin-top:10px">Brand kit</a></div>`;
  $('#bnav').innerHTML=`<a href="#home" data-nav="home">${ic('home')}Home</a><a href="#discover" data-nav="discover">${ic('compass')}Discover</a><button class="cr" data-act="create" aria-label="Create">${ic('plus','lg')}</button><a href="#motion" data-nav="motion">${ic('motion')}Motion</a><a href="#profile" data-nav="profile">${ic('user')}Me</a>`;
  updateBadges();
}
function updateBadges(){
  const n=NOTES.filter(x=>x.un).length,m=CONVS.reduce((a,c)=>a+(c.un||0),0);
  const nb=$('#nbadge'),mb=$('#mbadge');
  if(nb){nb.textContent=S.state==='empty'?'':n;nb.hidden=!n||S.state==='empty'}
  if(mb){mb.textContent=m;mb.hidden=!m||S.state==='empty'}
}
function setNav(){
  const b=route.base==='community'?'communities':route.base==='collection'?'collections':route.base==='profile'&&route.arg&&route.arg!=='me'?'':route.base;
  $$('[data-nav]').forEach(a=>{a.getAttribute('data-nav')===b?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
}
function menuHTML(){
  return `<div class="menu" role="menu"><a class="mi-row" role="menuitem" href="#profile">${av(ME,36)}<span><b style="color:var(--fg)">${ME.name}</b><br><small>@${ME.handle}</small></span></a><hr class="hr">
  <div style="padding:6px 10px"><small class="muted">Status</small><div class="seg" style="margin-top:6px">${[['on','Online'],['away','Away'],['dnd','Focus']].map(s=>`<button data-act="status" data-s="${s[0]}" aria-pressed="${S.status===s[0]}">${s[1]}</button>`).join('')}</div></div><hr class="hr">
  <a class="mi-row" role="menuitem" href="#collections">${ic('layers')}Collections</a><a class="mi-row" role="menuitem" href="#prefs">${ic('sliders')}Settings</a>
  <button class="mi-row" role="menuitem" data-act="theme">${ic(S.theme==='dark'?'sun':'moon')}${S.theme==='dark'?'Switch to light':'Switch to dark'}</button></div>`;
}

/* ---------- reusable cards ---------- */
function storyCard(s,i){
  const u=U(s.u);
  return `<button class="scard ${S.seenStory.has(s.id)||s.seen===s.n?'':'new'}" style="--bgi:${art(s.seed)}" data-act="story" data-i="${i}" aria-label="Open story: ${esc(s.title)} by ${u.name}">
  <span class="ring"></span><span class="top"><span class="badge">${s.cat}</span><span class="badge" style="background:rgba(0,0,0,.4)">${s.type}</span></span>
  <span class="bot"><span class="who">${av(u,24)}<span class="trunc">${u.name}</span></span><span class="ttl trunc" style="display:block">${esc(s.title)}</span>
  <span class="row" style="gap:0"><span class="segs grow">${Array.from({length:s.n},(_,k)=>`<i class="${k<(S.seenStory.has(s.id)?s.n:s.seen)?'f':''}"></i>`).join('')}</span><span class="vw">${ic('eye','sm')}${K(s.views)}</span></span></span></button>`;
}
const storiesRow=()=>`<div class="hs" role="list" aria-label="Stories"><button class="scard add" data-act="create" data-type="story" aria-label="Add your story"><span style="display:grid;gap:6px;place-items:center">${ic('plus','lg')}<b style="font-weight:500;font-size:13px">Add story</b></span></button>${STORIES.map(storyCard).join('')}</div>`;
function creatorCard(u){
  const f=S.follow.has(u.id);
  return `<div class="card crc hov"><div class="cv art" style="background-image:${art('cv-'+u.id)}"></div>${av(u,64,u.id==='ayla'||u.id==='sol'?'on':'')}<a class="nm" href="#profile-${u.id}">${u.name}${u.v?ver():''}</a><span class="rl">${u.role}</span><span class="rl num">${K(u.followers)} followers</span>
  <button class="btn sm ${f?'on':'primary'}" style="margin-top:8px" data-act="follow" data-id="${u.id}" aria-pressed="${f}">${f?'Following':'Follow'}</button></div>`;
}
const mCard=(v,i)=>`<button class="mcard" style="--bgi:${art(v.seed)}" data-act="openmotion" data-i="${i}" aria-label="Play Motion by ${U(v.u).name}"><span class="v badge">${ic('play','sm')}${K(v.rx*7)}</span><span class="b"><b>${U(v.u).name}</b><br>${esc(v.text.split('#')[0].slice(0,56))}</span></button>`;
const discCard=d=>`<article class="card disc hov" tabindex="0" data-act="toast" data-m="Opening discussion…"><div class="row"><span class="chip xs">${d.c}</span><span class="muted" style="font-size:12.5px">${d.time} ago</span></div><h3>${esc(d.t)}</h3><div class="m">${av(d.u,22)}<span>${U(d.u).name}</span><span>${ic('comment','sm')} ${d.r} replies</span><span>${ic('eye','sm')} ${d.v}</span></div></article>`;
function commCard(c){
  const j=S.joined.has(c.id);
  return `<article class="card cmc hov"><div class="bn art" style="background-image:${art('cb-'+c.id)}"></div><div class="bd"><div class="ic" style="--h:${c.h}">${c.name[0]}</div><h3><a href="#community-${c.id}">${c.name}</a></h3><p class="fg2" style="font-size:13.5px;min-height:40px">${c.desc.slice(0,80)}…</p><div class="row muted" style="font-size:13px"><span class="num"><b style="color:var(--fg)">${K(c.m)}</b> members</span><span style="color:var(--ok)">${c.up}</span></div><button class="btn sm ${j?'on':''}" style="margin-top:8px" data-act="join" data-id="${c.id}" aria-pressed="${j}">${j?'Joined':'Join community'}</button></div></article>`;
}
function spark(d){const mx=Math.max(...d),mn=Math.min(...d);const pts=d.map((v,i)=>`${(i/(d.length-1))*88+1},${28-((v-mn)/(mx-mn||1))*24-1}`);return `<svg class="spark" viewBox="0 0 90 30" fill="none" aria-hidden="true"><polyline points="${pts.join(' ')}" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${pts[pts.length-1].split(',')[0]}" cy="${pts[pts.length-1].split(',')[1]}" r="2.6" fill="var(--accent)"/></svg>`}

/* ---------- posts ---------- */
const hashtag=t=>esc(t).replace(/(#\w+)/g,'<span class="tag">$1</span>').replace(/(@[\w.]+)/g,'<span class="tag">$1</span>');
function postHTML(p,o={}){
  const u=U(p.u),r=S.react[p.id],rc=p.rx+(r?1:0),sv=S.saved.has(p.id),rp=S.rp.has(p.id);
  const tags=(p.tags||[]).map(t=>`<span class="tag">#${t}</span>`).join(' ');
  let body='';
  const metas=`${p.loc?`<span class="meta-chip">${ic('pin','sm')}${esc(p.loc)}</span>`:''}${p.musicTag?`<span class="meta-chip">${ic('music','sm')}${esc(p.musicTag)}</span>`:''}${p.comm?`<span class="meta-chip">${ic('users','sm')}${esc(p.comm)}</span>`:''}`;
  const meta=metas?`<div class="meta-row">${metas}</div>`:'';
  const img=m=>`style="background-image:${bgOf(m)}"`;
  switch(p.t){
   case 'text':body=`<div class="pbody"><p class="ptext big">${hashtag(p.text)}</p>${meta}</div>`;break;
   case 'portrait':body=`<div class="p-port"><div class="media port art" ${img(p.media[0])} role="img" aria-label="Photo by ${u.name}"></div><div class="side-t"><p class="ptext">${hashtag(p.text)}</p><div>${tags}</div>${meta}</div></div>`;break;
   case 'editorial':body=`<div class="p-edit"><div class="media art" ${img(p.media[0])} role="img" aria-label="${esc(p.title)}"></div><div class="cap"><div class="eyebrow">Editorial</div><h3>${esc(p.title)}</h3><p class="ptext fg2">${hashtag(p.text)}</p><div style="margin-top:8px">${tags}</div></div></div>`;break;
   case 'multi':{const n0=p.media.length,m=[...p.media];while(m.length<3)m.push(m[0]);body=`<div class="pbody"><p class="ptext">${hashtag(p.text)}</p>${meta}<div class="mosaic"><div class="art" ${img(m[0])}></div><div class="art" ${img(m[1])}></div><div class="art more" ${img(m[2])}>${n0>3?`<b>+${n0-3}</b>`:''}</div></div></div>`;break}
   case 'poll':{const tot=p.opts.reduce((a,b)=>a+b[1],0)+(S.votes[p.id]!=null?1:0);const v=S.votes[p.id];body=`<div class="pbody"><p class="ptext big">${esc(p.text)}</p>${meta}<div class="poll" role="group" aria-label="Poll options">${p.opts.map((o,i)=>{const c=o[1]+(v===i?1:0);const pc=Math.round(c/tot*100);return `<button class="opt ${v===i?'me':''}" data-act="vote" data-p="${p.id}" data-i="${i}"><i style="width:${v!=null?pc:0}%"></i><span>${esc(o[0])}</span><span class="num">${v!=null?pc+'%':''}</span></button>`}).join('')}</div><p class="muted" style="font-size:12.5px;margin-top:8px">${K(tot)} votes · ${v!=null?'Thanks for voting':'Tap to vote'}</p></div>`;break}
   case 'link':body=`<div class="pbody"><p class="ptext">${hashtag(p.text)}</p><a class="link-card" href="#home" data-act="toast" data-m="Link previews open in a new tab"><div class="art" ${img(p.link.seed)}></div><div class="b"><div class="eyebrow">${p.link.site}</div><h4 style="font-size:16px;margin:4px 0">${esc(p.link.title)}</h4><p class="fg2" style="font-size:13.5px">${esc(p.link.desc)}</p></div></a></div>`;break;
   case 'music':body=`<div class="pbody"><p class="ptext">${hashtag(p.text)}</p><div class="music"><div class="cov art" ${img(p.track.seed)}></div><div class="grow"><b>${p.track.title}</b><div class="muted" style="font-size:13px">${p.track.artist} · ${p.track.len}</div><div class="wave" aria-hidden="true" style="margin-top:8px">${Array.from({length:44},(_,i)=>`<i class="${i<16?'f':''}" style="--h:${6+Math.abs(Math.sin(i*1.3)*18+Math.sin(i*.4)*6)}px"></i>`).join('')}</div></div><button class="playb" data-act="toast" data-m="Playing “${p.track.title}”" aria-label="Play ${p.track.title}">${ic('play')}</button></div>${tags?`<div style="margin-top:8px">${tags}</div>`:''}</div>`;break;
   case 'video':body=`<div class="pbody"><p class="ptext">${hashtag(p.text)}</p>${meta}<div class="media land art" ${img(p.media[0])} role="img" aria-label="Video preview"><button class="vidplay" data-act="toast" data-m="Playing video" aria-label="Play video">${ic('play')}</button><span class="badge dur">${p.dur}</span></div></div>`;break;
   case 'product':body=`<div class="pbody"><p class="ptext">${hashtag(p.text)}</p><div class="media land art" ${img(p.media[0])} role="img" aria-label="Product photo"></div><div class="prod"><div class="th art" ${img(p.media[0])}></div><div class="grow"><b>${p.prod.name}</b><div class="muted" style="font-size:13px">${p.prod.note}</div></div><span class="num" style="font-weight:600">${p.prod.price}</span><button class="btn sm primary" data-act="toast" data-m="Added to your bag">Shop</button></div></div>`;break;
  }
  const top=RX.slice(0,3).map(x=>`<span style="--c:${x.c}">${x.g}</span>`).join('');
  return `<article class="card post" id="post-${p.id}" aria-label="Post by ${u.name}">
  <div class="ph-head">${av(u,42,u.id==='ayla'||u.id==='sol'?'on':'')}<div class="grow"><a class="nm" href="#profile-${u.id}">${u.name}${u.v?ver():''}</a><div class="hd trunc">@${u.handle} · ${p.time}</div></div>${S.follow.has(u.id)||u.id==='me'?'':`<button class="btn sm" data-act="follow" data-id="${u.id}">Follow</button>`}<button class="ib" aria-label="More options" data-act="toast" data-m="Post options are coming soon">${ic('more')}</button></div>
  ${body}
  <div class="eng"><span class="rxs" aria-hidden="true">${top}</span><span><b>${K(rc)}</b> reactions</span><span><b>${K(p.cm)}</b> discussions</span><span><b>${K(p.rp+(rp?1:0))}</b> reposts</span></div>
  <div class="bar" role="group" aria-label="Post actions">
   <div class="rxwrap"><div class="picker" role="group" aria-label="Choose a reaction">${RX.map(x=>`<button style="--c:${x.c}" data-n="${x.n}" data-act="react" data-p="${p.id}" data-r="${x.k}" aria-label="${x.n}">${x.g}</button>`).join('')}</div>
    <button class="ab ${r?'on':''}" data-act="react" data-p="${p.id}" data-r="${r||'spark'}" data-toggle="1" aria-pressed="${!!r}" style="${r?`color:${rxOf(r).c}`:''}"><span style="font-size:17px">${r?rxOf(r).g:'✦'}</span><span class="lbl">${r?rxOf(r).n:'React'}</span></button></div>
   <button class="ab" data-act="comments" data-p="${p.id}" aria-expanded="false">${ic('comment')}<span class="lbl">Discuss</span></button>
   <button class="ab ${rp?'on':''}" data-act="repost" data-p="${p.id}" aria-pressed="${rp}">${ic('repost')}<span class="lbl">Repost</span></button>
   <button class="ab" data-act="share" data-p="${p.id}">${ic('share')}<span class="lbl">Share</span></button>
   <span class="sp"></span>
   <button class="ab ${sv?'on':''}" data-act="save" data-p="${p.id}" aria-pressed="${sv}" aria-label="${sv?'Remove from collections':'Save to collections'}">${ic('bookmark')}</button></div>
  <div id="cm-${p.id}" hidden></div></article>`;
}
const allPosts=()=>[...S.mine,...POSTS];
const findPost=id=>allPosts().find(p=>p.id===id);

/* ---------- views ---------- */
const V={};
V.home=()=>{
  if(S.state==='empty')return `<div class="with-rail"><div class="col">${composerPrompt()}${empty('posts')}</div></div>`;
  const P=id=>postHTML(findPost(id));
  const hero=`<section class="hero" style="--bgi:${art('hero-future')}" aria-label="Featured"><div class="in"><span class="badge" style="align-self:flex-start">${ic('spark','sm')}Featured this week</span><h2>The Interface Is the Instrument</h2><p>Eleven designers on why motion is becoming the primary language of software, and the tokens making it practical.</p><div class="row"><div style="display:flex">${['ayla','dev','sol'].map(i=>`<span style="margin-left:-8px">${av(i,32)}</span>`).join('')}</div><span style="font-size:13px;opacity:.85">Ayla, Dev, Sol + 8 more</span></div><div class="row"><button class="btn primary" data-act="toast" data-m="Opening featured story">Read the feature</button><button class="btn" style="color:#fff;border-color:rgba(255,255,255,.4)" data-act="save" data-p="hero">${ic('bookmark','sm')}Save</button></div></div></section>`;
  return `<div class="with-rail"><div class="col">
   ${composerPrompt()}
   <section aria-label="Stories">${secH('Stories',['See all','stories'])}${storiesRow()}</section>
   ${hero}
   ${S.mine.map(p=>postHTML(p)).join('')}
   ${P('p1')}${P('p2')}
   <section aria-label="Motion">${secH('Motion for you',['Open Motion','motion'])}<div class="hs">${VIDEOS.slice(0,6).map(mCard).join('')}</div></section>
   ${P('p3')}
   <section aria-label="Creators">${secH('Creators worth following',['Discover more','discover'])}<div class="hs">${USERS.slice(1,7).filter(u=>!S.follow.has(u.id)||true).map(creatorCard).join('')}</div></section>
   ${P('p4')}${P('p5')}
   <section aria-label="Community discussions">${secH('From your communities',['All spaces','communities'])}<div class="grid-d">${DISCS.slice(0,4).map(discCard).join('')}</div></section>
   ${P('p6')}${P('p7')}${P('p8')}${P('p9')}
  </div>${rightRail()}</div>`;
};
const composerPrompt=()=>`<div class="card prompt">${av(ME,44,S.status)}<button class="fake" data-act="create" aria-label="Create a post">Share something with your people, ${ME.name.split(' ')[0]}…</button><div class="quick"><button class="ib" data-act="create" data-type="post" aria-label="Create post with media">${ic('image')}</button><button class="ib" data-act="create" data-type="motion" aria-label="Create Motion">${ic('video')}</button><button class="ib" data-act="create" data-type="poll" aria-label="Create poll">${ic('poll')}</button></div></div>`;
const rightRail=()=>`<aside class="rail" aria-label="Context">
 <div class="card pad"><div class="sec-h" style="margin-top:0"><h2 style="font-size:16px">Creators to follow</h2></div>${USERS.slice(4,8).map(u=>`<div class="mini-u">${av(u,40)}<div class="grow"><a class="t trunc" style="display:block" href="#profile-${u.id}">${u.name}</a><div class="s trunc">${u.role}</div></div><button class="btn sm ${S.follow.has(u.id)?'on':''}" data-act="follow" data-id="${u.id}">${S.follow.has(u.id)?'Following':'Follow'}</button></div>`).join('')}</div>
 <div class="card pad"><div class="sec-h" style="margin-top:0"><h2 style="font-size:16px">Trending topics</h2><a href="#trending">All</a></div>${TOPICS.slice(0,5).map((t,i)=>`<button class="mini-u" style="width:100%" data-act="topic" data-t="${t.t}"><span class="muted num" style="width:18px">${i+1}</span><div class="grow"><div class="t">${t.t}</div><div class="s">${t.p} posts</div></div>${spark(t.d)}</button>`).join('')}</div>
 <div class="card pad"><div class="eyebrow">Next up</div><h3 style="font-size:17px;margin:6px 0">${EVENTS[0].t}</h3><p class="muted" style="font-size:13px">${EVENTS[0].d} ${EVENTS[0].mo} · ${EVENTS[0].place}</p><a class="btn sm" style="margin-top:12px" href="#events">See events</a></div></aside>`;

V.discover=()=>{
  if(S.state==='empty')return empty('stories');
  const ts=['Design','Photography','Fashion','Music','Startups','Travel','Gaming','Film','Fitness','Architecture','Cars','AI'];
  const tc=[['Trending Now',null]];
  return `<div class="col">${pageHead('Discover','Stories, creators and conversations picked from across KNIGHT, refreshed through the day.')}
  <section>${secH('Trending now')}<div class="trendgrid"><button class="tcard big" style="--bgi:${art('tr-1')}" data-act="toast" data-m="Opening feature"><span class="in"><span class="badge" style="align-self:flex-start">Feature · Design</span><h3>Why every good app is becoming a little bit of a film</h3><span class="row" style="font-size:13px">${av('ayla',26)}Ayla Moreno · 12 min read · 48K reactions</span></span></button>
  <button class="tcard" style="--bgi:${art('tr-2')}" data-act="toast" data-m="Opening post"><span class="in"><span class="badge" style="align-self:flex-start">Photography</span><h3>Neon, rain and 35mm</h3><span style="font-size:13px">Kenji Aoki · 1.8K reactions</span></span></button>
  <button class="tcard" style="--bgi:${art('tr-3')}" data-act="toast" data-m="Opening post"><span class="in"><span class="badge" style="align-self:flex-start">Fashion</span><h3>The quiet return of tailoring</h3><span style="font-size:13px">Noor Haddad · 5.1K reactions</span></span></button></div></section>
  <section>${secH('Explore topics')}<div class="chips" role="group" aria-label="Topics">${ts.map(t=>`<button class="chip" aria-pressed="${S.topic===t}" data-act="topic-chip" data-t="${t}">${t}</button>`).join('')}</div>
   <div id="topic-out" style="margin-top:16px">${topicOut()}</div></section>
  <section>${secH('Creators to watch')}<div class="hs">${USERS.slice(1).map(creatorCard).join('')}</div></section>
  <section>${secH('Trending Motion',['Open Motion','motion'])}<div class="mstrip">${VIDEOS.slice(0,6).map(mCard).join('')}</div></section>
  <section>${secH('Popular discussions')}<div class="grid-d">${DISCS.map(discCard).join('')}</div></section>
  <section>${secH('Rising communities',['All communities','communities'])}<div class="grid-c">${[...COMMS].sort((a,b)=>b.m-a.m).slice(2,6).map(commCard).join('')}</div></section></div>`;
};
const topicOut=()=>`<div class="mstrip" style="grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">${[1,2,3,4].map(i=>`<button class="mcard" style="--bgi:${art('tp-'+S.topic+i)};aspect-ratio:4/3" data-act="toast" data-m="Opening ${S.topic} post"><span class="v badge">#${S.topic.toLowerCase()}</span><span class="b"><b>Top in ${S.topic}</b><br>${['A quiet masterclass in restraint','The tools we keep returning to','Process notes, unedited','What changed our minds this year'][i-1]}</span></button>`).join('')}</div>`;

V.stories=()=>{
  if(S.state==='empty')return empty('stories');
  const cats=['All','Daily','Travel','Music','Fashion','Design','Behind the Scenes'];
  const list=STORIES.filter(s=>S.sf==='All'||s.cat===S.sf);
  return `<div class="col">${pageHead('Stories','Short, cinematic moments that fade after 24 hours.',`<button class="btn primary" data-act="create" data-type="story">${ic('plus','sm')}Create story</button>`)}
  <div class="chips" role="group" aria-label="Story categories">${cats.map(c=>`<button class="chip" aria-pressed="${S.sf===c}" data-act="sfilter" data-c="${c}">${c}</button>`).join('')}</div>
  <div class="stories-grid">${list.map(s=>storyCard(s,STORIES.indexOf(s))).join('')||`<p class="muted">Nothing here yet.</p>`}</div></div>`;
};

V.trending=()=>`<div class="col">${pageHead('Trending','What is moving across KNIGHT right now.')}<div class="card pad" style="padding-block:6px">${TOPICS.map((t,i)=>`<button class="rank" style="width:100%" data-act="topic" data-t="${t.t}"><span class="no">${String(i+1).padStart(2,'0')}</span><div class="grow"><div style="font-weight:600;font-size:17px;font-family:var(--display)">${t.t}</div><div class="muted" style="font-size:13px">${t.p} posts this week</div></div>${spark(t.d)}</button>`).join('')}</div></div>`;

V.events=()=>`<div class="col">${pageHead('Events','Meetups, listening sessions and live critiques from your communities.')}<div class="grid-d" style="grid-template-columns:repeat(auto-fill,minmax(340px,1fr))">${EVENTS.map(e=>{const c=COMMS.find(x=>x.id===e.comm);return `<article class="card ev hov"><div class="d"><b>${e.d}</b><span>${e.mo}</span></div><div class="grow"><div class="eyebrow">${c.name}</div><h3 style="font-size:16px;margin:3px 0">${e.t}</h3><div class="muted" style="font-size:13px">${e.time} · ${e.place} · ${e.going} going</div></div><button class="btn sm" data-act="rsvp" aria-pressed="false">RSVP</button></article>`}).join('')}</div></div>`;

V.communities=()=>{
  if(S.state==='empty')return `<div class="col">${pageHead('Communities','Smaller worlds inside KNIGHT, built around what you love.')}${empty('communities')}</div>`;
  const mine=COMMS.filter(c=>S.joined.has(c.id)),rest=COMMS.filter(c=>!S.joined.has(c.id));
  return `<div class="col">${pageHead('Communities','Smaller worlds inside KNIGHT, built around what you love.')}${mine.length?`<section>${secH('Your spaces')}<div class="grid-c">${mine.map(commCard).join('')}</div></section>`:''}<section>${secH('Discover communities')}<div class="grid-c">${rest.map(commCard).join('')}</div></section></div>`;
};
V.community=id=>{
  const c=COMMS.find(x=>x.id===id)||COMMS[0],j=S.joined.has(c.id);
  const tabs=['Feed','Discussions','Events','Creators','Trending'];
  const cr=USERS.slice(1).filter((u,i)=>(i+c.h)%3!==0).slice(0,6);
  const body={
   Feed:`<div class="col">${postHTML(POSTS[(c.h)%4===0?0:3])}${postHTML(POSTS[1])}${postHTML(POSTS[2])}</div>`,
   Discussions:`<div class="grid-d">${DISCS.map(discCard).join('')}</div>`,
   Events:`<div class="grid-d" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">${EVENTS.slice(0,3).map(e=>`<article class="card ev"><div class="d"><b>${e.d}</b><span>${e.mo}</span></div><div class="grow"><h3 style="font-size:16px">${e.t}</h3><div class="muted" style="font-size:13px">${e.time} · ${e.place}</div></div><button class="btn sm" data-act="rsvp" aria-pressed="false">RSVP</button></article>`).join('')}</div>`,
   Creators:`<div class="hs" style="flex-wrap:wrap;overflow:visible">${cr.map(creatorCard).join('')}</div>`,
   Trending:`<div class="mstrip">${VIDEOS.map(mCard).join('')}</div>`}[S.ctab];
  return `<div class="col"><section class="cbanner" style="--bgi:${art('cb-'+c.id)};--h:${c.h}"><div class="in"><div class="ic">${c.name[0]}</div><div class="grow" style="min-width:220px"><div class="eyebrow" style="color:rgba(255,255,255,.75)">Community</div><h1 style="font-size:clamp(28px,4vw,42px)">${c.name}</h1></div><button class="btn ${j?'':'primary'}" data-act="join" data-id="${c.id}" aria-pressed="${j}">${j?'Joined':'Join community'}</button></div></section>
  <div class="with-rail" style="grid-template-columns:minmax(0,1fr) 300px"><div class="col"><div class="tabs" role="tablist" aria-label="Community sections">${tabs.map(t=>`<button role="tab" aria-selected="${S.ctab===t}" data-act="ctab" data-t="${t}">${t}</button>`).join('')}</div>${body}</div>
  <aside class="rail" style="position:static"><div class="card pad"><div class="eyebrow">About</div><p class="fg2" style="margin:8px 0 14px">${c.desc}</p><div class="chips">${c.tags.map(t=>`<span class="chip xs">${t}</span>`).join('')}</div><div class="row" style="margin-top:16px;gap:24px"><div><b class="num" style="font-size:20px;display:block">${K(c.m)}</b><span class="muted" style="font-size:12.5px">Members</span></div><div><b class="num" style="font-size:20px;display:block;color:var(--ok)">${K(c.on)}</b><span class="muted" style="font-size:12.5px">Online now</span></div></div></div>
  <div class="card pad"><div class="eyebrow">Featured creators</div>${cr.slice(0,3).map(u=>`<div class="mini-u">${av(u,38)}<div class="grow"><a class="t" href="#profile-${u.id}">${u.name}</a><div class="s">${u.role}</div></div></div>`).join('')}</div></aside></div></div>`;
};

V.collections=()=>{
  if(S.state==='empty')return `<div class="col">${pageHead('Collections','Everything you save, organised the way you think.')}${empty('saved')}</div>`;
  return `<div class="col">${pageHead('Collections','Everything you save, organised the way you think.',`<button class="btn primary" data-act="newcol">${ic('plus','sm')}New collection</button>`)}<div class="grid-c" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${S.cols.map(c=>`<a class="card colcard hov" href="#collection-${c.id}"><div class="mos">${c.seeds.slice(0,3).map(s=>`<div class="art" style="background-image:${art(s)}"></div>`).join('')}</div><div class="b"><h3 style="font-size:18px">${esc(c.n)}</h3><div class="muted" style="font-size:13px">${c.c} saved items</div></div></a>`).join('')}</div></div>`;
};
V.collection=id=>{
  const c=S.cols.find(x=>x.id===id)||S.cols[0];
  const ars=[1.25,.8,1,1.4,.9,1.1,.75,1.2,1,1.3,.85,1.15];
  return `<div class="col"><a class="link" href="#collections" style="display:inline-flex;gap:6px;align-items:center">${ic('chevL','sm')}All collections</a>${pageHead(esc(c.n),c.c+' saved items')}<div class="masonry">${Array.from({length:12},(_,i)=>`<button class="mas art" style="--ar:1/${ars[i]};background-image:${art(c.id+'-i'+i)}" data-act="toast" data-m="Opening saved item"><span class="cap">Saved from @${USERS[1+i%9].handle}</span></button>`).join('')}</div></div>`;
};

V.profile=id=>{
  const u=id&&id!=='me'?U(id):ME,mine=u.id==='me';
  const tabs=['Overview','Posts','Motion','Stories','Collections','Discussions'];
  const ars=[1.3,.8,1,1.5,.9,1.15,.7,1.25,1,1.4];
  const mas=(n,off=0)=>`<div class="masonry">${Array.from({length:n},(_,i)=>`<button class="mas art" style="--ar:1/${ars[(i+off)%10]};background-image:${art(u.id+'-m'+(i+off))}" data-act="toast" data-m="Opening post"><span class="cap">${['Process notes','Frame study','Unused cut','Behind the shot','Version 14'][i%5]}</span></button>`).join('')}</div>`;
  const f=S.follow.has(u.id);
  let body='';
  if(S.ptab==='Overview')body=`${secH('Featured')}<div class="feat">${[0,1,2].map(i=>`<button class="mas art" style="background-image:${art(u.id+'-f'+i)};--ar:auto" data-act="toast" data-m="Opening featured work"><span class="cap" style="opacity:1"><span class="badge" style="margin-bottom:6px">Featured</span><br>${['The long take','Systems, not screens','Notes from the studio'][i]}</span></button>`).join('')}</div>${secH('Recent work')}${S.state==='empty'?empty('posts'):mas(8)}`;
  else if(S.ptab==='Posts')body=S.state==='empty'?empty('posts'):mas(10,2);
  else if(S.ptab==='Motion')body=`<div class="mstrip">${VIDEOS.slice(0,6).map(mCard).join('')}</div>`;
  else if(S.ptab==='Stories')body=`<div class="stories-grid">${STORIES.slice(0,4).map(storyCard).join('')}</div>`;
  else if(S.ptab==='Collections')body=`<div class="grid-c">${S.cols.slice(0,3).map(c=>`<a class="card colcard hov" href="#collection-${c.id}"><div class="mos">${c.seeds.slice(0,3).map(s=>`<div class="art" style="background-image:${art(s)}"></div>`).join('')}</div><div class="b"><h3 style="font-size:18px">${esc(c.n)}</h3><div class="muted" style="font-size:13px">${c.c} items · public</div></div></a>`).join('')}</div>`;
  else body=`<div class="grid-d">${DISCS.slice(0,4).map(discCard).join('')}</div>`;
  const fc=S.state==='empty'?0:u.followers;
  return `<div class="col"><div class="cover art" style="background-image:${art('cover-'+u.id)}"></div>
  <div class="pinfo">${av(u,128,mine?S.status:'on')}<div style="padding-bottom:6px;min-width:0"><div class="eyebrow">@${u.handle}</div><h1>${u.name}${u.v?ver():''}</h1><p class="fg2" style="margin-top:6px;max-width:60ch">${u.bio}</p><div class="pmeta"><span>${ic('pin','sm')}${u.loc}</span><span>${ic('link','sm')}<a class="link" href="#profile">${u.web}</a></span><span>${ic('user','sm')}${u.role}</span></div>
   <div class="stats"><button data-act="followers" data-id="${u.id}"><b class="num">${K(fc)}</b><span>Followers</span></button><button data-act="followers" data-id="${u.id}" data-k="following"><b class="num">${K(u.following)}</b><span>Following</span></button><div><b class="num">${u.posts}</b><span>Posts</span></div></div></div>
   <div class="pact">${mine?`<button class="btn" data-act="toast" data-m="Profile editor opens in Settings">${ic('edit','sm')}Edit profile</button><a class="btn" href="#prefs-profile">${ic('gear','sm')}Settings</a>`:`<button class="btn ${f?'on':'primary'}" data-act="follow" data-id="${u.id}" aria-pressed="${f}">${f?'Following':'Follow'}</button><button class="btn" data-act="dm" data-id="${u.id}">${ic('msg','sm')}Message</button>`}</div></div>
  <div class="tabs" role="tablist" aria-label="Profile sections">${tabs.map(t=>`<button role="tab" aria-selected="${S.ptab===t}" data-act="ptab" data-t="${t}">${t}</button>`).join('')}</div>${body}</div>`;
};

V.notifications=()=>{
  const fs=['All','Mentions','Reactions','Comments','Followers','Reposts','Community'];
  const list=S.state==='empty'?[]:NOTES.filter(n=>S.nf==='All'||n.k===S.nf.toLowerCase());
  const grp=g=>{const l=list.filter(n=>n.g===g);return l.length?`<h2 class="gh">${g==='today'?'Today':'Earlier'}</h2><div class="notes">${l.map(noteHTML).join('')}</div>`:''};
  return `<div class="col" style="max-width:820px">${pageHead('Notifications','',`<button class="btn sm" data-act="readall">${ic('check','sm')}Mark all read</button>`)}
  <div class="chips" role="group" aria-label="Filter notifications">${fs.map(f=>`<button class="chip" aria-pressed="${S.nf===f}" data-act="nfilter" data-f="${f}">${f}</button>`).join('')}</div>
  ${list.length?grp('today')+grp('earlier'):(S.state==='empty'?empty('notifications'):`<div class="empty"><h3>Nothing under “${S.nf}”</h3><p>Try another filter.</p></div>`)}</div>`;
};
const noteHTML=n=>`<article class="note ${n.un?'unread':''}" data-nid="${n.id}">${av(n.u,48)}<span class="ty">${ic(n.ic)}</span><div class="grow" style="font-size:14.5px;line-height:1.45"><div>${n.txt}</div><div class="muted" style="font-size:12.5px;margin-top:2px">${n.time} ago</div></div>${n.th?`<div class="th art" style="background-image:${art(n.th)}"></div>`:''}${n.follow?`<button class="btn sm ${S.follow.has(n.u)?'on':'primary'}" data-act="follow" data-id="${n.u}">${S.follow.has(n.u)?'Following':'Follow back'}</button>`:''}</article>`;

/* messages */
function convName(c){return c.g?c.name:U(c.u).name}
function convList(){
  const q=S.convSearch.toLowerCase();
  if(S.mtab==='Requests')return REQS.length?REQS.map(r=>`<div class="conv">${av(r.u,46)}<div class="grow"><div class="t"><span>${U(r.u).name}</span><time>${r.time}</time></div><div class="p"><span class="trunc">${esc(r.pre)}</span></div><div class="row" style="margin-top:8px"><button class="btn sm primary" data-act="req" data-id="${r.id}" data-ok="1">Accept</button><button class="btn sm" data-act="req" data-id="${r.id}">Decline</button></div></div></div>`).join(''):`<div class="empty" style="padding:30px 10px"><p>No pending requests.</p></div>`;
  const l=CONVS.filter(c=>(S.mtab==='Groups'?c.g:true)&&(!q||convName(c).toLowerCase().includes(q)||c.pre.toLowerCase().includes(q)));
  return l.length?l.map(c=>`<button class="conv ${c.id===S.activeConv?'act':''}" data-act="conv" data-id="${c.id}" aria-label="Conversation with ${convName(c)}">${c.g?`<span class="av" style="--s:46px;--h:${c.members.length*60}">${ic('users')}</span>`:av(c.u,46,c.on)}<div class="grow"><div class="t"><span class="trunc">${convName(c)}</span><time>${c.time}</time></div><div class="p"><span class="trunc">${esc(c.pre)}</span>${c.un?`<span class="u">${c.un}</span>`:''}</div></div></button>`).join(''):`<div class="empty" style="padding:30px 10px"><p>No conversations match “${esc(S.convSearch)}”.</p></div>`;
}
function bubHTML(c,m){
  const me=m.f==='me';
  const rep=m.rep?c.msgs.find(x=>x.id===m.rep):null;
  const st=me?(m.s==='read'?`<svg class="i sm" viewBox="0 0 24 24" style="width:14px;height:14px"><path d="m2 13 4 4L14 8 M10 15l2 2L21 7"/></svg>`:m.s==='delivered'?`<svg class="i sm" viewBox="0 0 24 24" style="width:14px;height:14px"><path d="m2 13 4 4L14 8 M10 15l2 2L21 7"/></svg>`:`<svg class="i sm" viewBox="0 0 24 24" style="width:14px;height:14px"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`):'';
  const who=c.g&&!me?`<div class="eyebrow" style="margin-bottom:2px">${U(m.f).name.split(' ')[0]}</div>`:'';
  let inner=m.img?`<div class="im art" style="background-image:${art(m.img)}"></div>`:m.voice?`<div class="voice"><button class="playb" style="width:36px;height:36px;${me?'background:var(--accent-ink);color:var(--accent)':''}" data-act="toast" data-m="Playing voice message" aria-label="Play voice message">${ic('play','sm')}</button><div class="wave" aria-hidden="true">${Array.from({length:26},(_,i)=>`<i class="${i<9?'f':''}" style="--h:${5+Math.abs(Math.sin(i*1.7)*16)}px"></i>`).join('')}</div><span style="font-size:12px">${m.voice}</span></div>`:`<span>${esc(m.x)}</span>`;
  return `<div class="bub ${me?'me':''} ${m.img?'img':''}" style="${m.r?'margin-bottom:10px':''}">${who}${rep?`<div class="rp">${esc(rep.x||'Media')}</div>`:''}${inner}<div class="mt"><span>${m.t}</span>${st?`<span style="${m.s==='read'?'':'opacity:.7'}" title="${m.s||'sent'}">${st}</span>`:''}</div>${m.r?`<span class="rx" style="color:${rxOf(m.r).c}">${rxOf(m.r).g}</span>`:''}<span class="act"><button data-act="mreply" data-id="${m.id}" aria-label="Reply to message">${ic('reply','sm')}</button><button data-act="mreact" data-id="${m.id}" aria-label="React to message">${ic('smile','sm')}</button></span></div>`;
}
function threadHTML(){
  const c=CONVS.find(x=>x.id===S.activeConv)||CONVS[0];
  const head=c.g?`<span class="av" style="--s:42px;--h:${c.members.length*60}">${ic('users')}</span>`:av(c.u,42,c.on);
  const sub=c.g?c.members.map(i=>U(i).name.split(' ')[0]).join(', '):({on:'Online now',away:'Away',off:'Last seen 2h ago'}[c.on]);
  const rep=S.replyTo?c.msgs.find(x=>x.id===S.replyTo):null;
  return `<div class="th-h"><button class="ib mback" data-act="mback" aria-label="Back to conversations">${ic('chevL')}</button>${head}<div class="grow"><b>${convName(c)}</b><div class="muted" style="font-size:12.5px">${sub}</div></div><button class="ib" data-act="toast" data-m="Voice calls are coming soon" aria-label="Call">${ic('mic')}</button><button class="ib" data-act="toast" data-m="Conversation options" aria-label="More">${ic('more')}</button></div>
  <div class="tmsgs" id="tmsgs" tabindex="0" aria-label="Messages">${c.msgs.map(m=>bubHTML(c,m)).join('')}<div id="typing" hidden><div class="bub typing" aria-label="Typing"><i></i><i></i><i></i></div></div></div>
  <div class="composer">${rep?`<div class="rbar"><span class="grow trunc">Replying to: ${esc(rep.x||'media')}</span><button class="ib" style="width:28px;height:28px" data-act="mreply-x" aria-label="Cancel reply">${ic('x','sm')}</button></div>`:''}
  <div class="line">${S.rec?`<div class="rec"><span class="pulse"></span><span class="num" id="rt">0:00</span><div class="wave grow" aria-hidden="true">${Array.from({length:30},(_,i)=>`<i style="--h:${4+Math.abs(Math.sin(i*.9)*18)}px;background:var(--bad)"></i>`).join('')}</div></div><button class="ib" data-act="rec-x" aria-label="Cancel recording">${ic('trash')}</button><button class="btn primary" data-act="rec-send">${ic('send','sm')}Send</button>`:`<button class="ib" data-act="attach" aria-label="Share media">${ic('clip')}</button><input id="mi" type="text" placeholder="Write a message…" aria-label="Message" autocomplete="off"><button class="ib" data-act="mic" aria-label="Record voice message">${ic('mic')}</button><button class="btn primary" data-act="msend" aria-label="Send">${ic('send','sm')}</button>`}</div></div>`;
}
function infoHTML(){
  const c=CONVS.find(x=>x.id===S.activeConv)||CONVS[0];
  return `${c.g?`<span class="av" style="--s:84px;--h:${c.members.length*60};margin:0 auto">${ic('users','lg')}</span>`:`<div style="margin:0 auto">${av(c.u,84,c.on)}</div>`}<div style="text-align:center"><b style="font-family:var(--display);font-size:18px">${convName(c)}</b><div class="muted" style="font-size:13px">${c.g?c.members.length+' members':'@'+U(c.u).handle}</div></div>
  <div><div class="eyebrow" style="margin-bottom:8px">Shared media</div><div class="shared">${Array.from({length:6},(_,i)=>`<div class="art" style="background-image:${art('sh-'+c.id+i)}"></div>`).join('')}</div></div>
  <button class="btn sm" data-act="toast" data-m="Muted for 8 hours">Mute notifications</button><button class="btn sm danger" data-act="toast" data-m="User blocked">Block</button>`;
}
V.messages=()=>{
  if(S.state==='empty')return `<div class="col">${pageHead('Messages','')}<div class="card">${empty('messages')}</div></div>`;
  return `<div class="msgs" id="msgs" data-pane="list"><div class="mlist"><div class="hd"><div class="row"><h1 style="font-size:24px;flex:1">Messages</h1><button class="ib" data-act="toast" data-m="New group conversation" aria-label="New group">${ic('edit')}</button></div>
  <label style="display:flex;align-items:center;gap:10px;height:40px;padding:0 12px;border:1px solid var(--line);border-radius:12px;background:var(--surface2);color:var(--fg3)">${ic('search','sm')}<span class="sr">Search conversations</span><input id="cs" value="${esc(S.convSearch)}" placeholder="Search conversations" style="flex:1;background:none;border:0;outline:0;color:var(--fg);min-width:0"></label>
  <div class="online" aria-label="Online now">${USERS.filter(u=>['ayla','sol','ravi','dev','ines'].includes(u.id)).map(u=>`<button data-act="dm" data-id="${u.id}" aria-label="Message ${u.name}">${av(u,46,'on')}<span class="trunc" style="max-width:52px">${u.name.split(' ')[0]}</span></button>`).join('')}</div>
  <div class="seg" role="tablist">${['Chats','Groups','Requests'].map(t=>`<button role="tab" aria-selected="${S.mtab===t}" data-act="mtab" data-t="${t}">${t}${t==='Requests'?` (${REQS.length})`:''}</button>`).join('')}</div></div><div class="sc" id="clist">${convList()}</div></div>
  <section class="thread" id="thread" aria-label="Conversation">${threadHTML()}</section><aside class="minfo" id="minfo">${infoHTML()}</aside></div>`;
};

V.search=()=>{
  const q=S.q.trim().toLowerCase();
  const match=s=>!q||s.toLowerCase().includes(q);
  const R={
   People:USERS.slice(1).filter(u=>match(u.name+u.handle+u.role)),
   Posts:allPosts().filter(p=>match(p.text+(p.title||'')+U(p.u).name)),
   Motion:VIDEOS.filter(v=>match(v.text+U(v.u).name)),
   Communities:COMMS.filter(c=>match(c.name+c.desc+c.tags.join(' '))),
   Topics:TOPICS.filter(t=>match(t.t)),
   Audio:AUDIO.filter(a=>match(a.t+a.a)),
   Locations:PLACES.filter(p=>match(p.t))};
  if(S.sverified)R.People=R.People.filter(u=>u.v);
  const cats=Object.keys(R);const tot=cats.reduce((a,k)=>a+R[k].length,0);
  const show=S.stab==='All'||!S.stab?cats:[S.stab];
  const sec=k=>{const l=R[k];if(!l.length)return '';
   const items=l.slice(0,S.stab&&S.stab!=='All'?50:4).map(x=>{
    if(k==='People')return `<a class="res" href="#profile-${x.id}">${av(x,52)}<div class="grow"><b>${x.name}${x.v?ver():''}</b><div class="muted" style="font-size:13px">@${x.handle} · ${K(x.followers)} followers</div></div><span class="btn sm">View</span></a>`;
    if(k==='Posts')return `<a class="res" href="#home"><div class="art" style="width:58px;height:58px;border-radius:12px;flex:none;background-image:${art(x.media?x.media[0]:'tx-'+x.id)}"></div><div class="grow"><div class="trunc" style="max-width:520px">${esc(x.title||x.text.slice(0,90))}</div><div class="muted" style="font-size:13px">${U(x.u).name} · ${K(x.rx)} reactions</div></div></a>`;
    if(k==='Motion')return `<button class="res" data-act="openmotion" data-i="${VIDEOS.indexOf(x)}"><div class="art" style="width:46px;height:64px;border-radius:10px;flex:none;background-image:${art(x.seed)}"></div><div class="grow"><div class="trunc" style="max-width:520px">${esc(x.text.slice(0,80))}</div><div class="muted" style="font-size:13px">${U(x.u).name} · ${K(x.rx*7)} views</div></div></button>`;
    if(k==='Communities')return `<a class="res" href="#community-${x.id}"><span class="av" style="--s:52px;--h:${x.h};border-radius:16px">${x.name[0]}</span><div class="grow"><b>${x.name}</b><div class="muted" style="font-size:13px">${K(x.m)} members</div></div></a>`;
    if(k==='Topics')return `<button class="res" data-act="topic" data-t="${x.t}"><span class="av" style="--s:52px;--h:200;border-radius:16px">${ic('hash')}</span><div class="grow"><b>${x.t}</b><div class="muted" style="font-size:13px">${x.p} posts</div></div></button>`;
    if(k==='Audio')return `<button class="res" data-act="toast" data-m="Playing ${x.t}"><span class="av" style="--s:52px;--h:300;border-radius:16px">${ic('music')}</span><div class="grow"><b>${x.t}</b><div class="muted" style="font-size:13px">${x.a} · ${x.n}</div></div></button>`;
    return `<button class="res" data-act="toast" data-m="Opening ${x.t}"><span class="av" style="--s:52px;--h:140;border-radius:16px">${ic('pin')}</span><div class="grow"><b>${x.t}</b><div class="muted" style="font-size:13px">${x.n}</div></div></button>`}).join('');
   return `<section>${secH(k+` <span class="muted num" style="font-size:14px">${l.length}</span>`,S.stab&&S.stab!=='All'?null:null)}${items}</section>`};
  const none=S.state==='empty'||tot===0;
  return `<div class="col">${pageHead(q?`Results for “${esc(S.q)}”`:'Search','Live results across KNIGHT.')}
  <div class="tabs" role="tablist" aria-label="Result categories">${['All',...cats].map(t=>`<button role="tab" aria-selected="${(S.stab||'All')===t}" data-act="stab" data-t="${t}">${t}${t!=='All'?` <span class="muted num">${R[t].length}</span>`:''}</button>`).join('')}</div>
  <div class="sresults"><aside class="filters" aria-label="Filters"><div class="fgrp"><label class="eyebrow" for="fsort">Sort by</label><select class="sel" id="fsort"><option>Most relevant</option><option>Latest</option><option>Most reactions</option></select></div>
   <div class="fgrp"><span class="eyebrow">Time</span><div class="chips">${['Any time','Today','This week','This month'].map((t,i)=>`<button class="chip xs" aria-pressed="${i===0}" data-act="chip1">${t}</button>`).join('')}</div></div>
   <div class="fgrp"><div class="setrow" style="padding:0;border:0"><span style="font-size:14px">Verified only</span><button class="tg" role="switch" aria-checked="${!!S.sverified}" aria-label="Verified only" data-act="sverified"></button></div></div></aside>
  <div class="col" style="gap:14px">${none?empty('search'):show.map(sec).join('')}</div></div></div>`;
};

V.motion=()=>{
  if(S.state==='empty')return empty('motion');
  const l=motionList();
  return `<div class="motion-head"><div class="motion-top" role="tablist" aria-label="Motion categories">${MCATS.map(c=>`<button class="chip" role="tab" aria-selected="${S.mf===c}" aria-pressed="${S.mf===c}" data-act="mcat" data-c="${c}">${c}</button>`).join('')}</div></div>
  <div class="mtop-m" role="tablist" aria-label="Motion categories">${MCATS.map(c=>`<button class="chip" role="tab" aria-pressed="${S.mf===c}" data-act="mcat" data-c="${c}">${c}</button>`).join('')}</div>
  <div class="motion-stage">${l.length?`<div class="reels" id="reels" tabindex="0" aria-label="Motion videos. Scroll or use arrow keys">${l.map(reelHTML).join('')}</div>
  <aside class="nextup" aria-label="Up next"><div class="eyebrow">Up next</div>${l.map((v,i)=>`<button class="nu ${i===S.mi?'act':''}" data-act="jump" data-i="${i}"><div class="th art" style="background-image:${art(v.seed)}"></div><div class="grow"><b style="font-size:14px">${U(v.u).name}</b><div class="muted trunc" style="font-size:12.5px;max-width:170px">${esc(v.text.split('#')[0])}</div><div class="muted" style="font-size:12px">${K(v.rx*7)} views</div></div></button>`).join('')}</aside>`:empty('motion')}</div>`;
};
function motionList(){
  if(S.mf==='Trending')return [...VIDEOS].sort((a,b)=>b.rx-a.rx);
  if(S.mf==='For You')return VIDEOS;
  return VIDEOS.filter(v=>v.cat===S.mf);
}
function reelHTML(v,i){
  const u=U(v.u),f=S.follow.has(u.id),r=S.react[v.id],sv=S.saved.has(v.id),rp=S.rp.has(v.id);
  return `<div class="reel ${i===0?'active':''} playing" data-i="${i}" data-id="${v.id}"><div class="bgv" style="--bgi:${art(v.seed)}"></div><div class="prog"><i></i></div><div class="pauseov">${ic('play')}</div>
  <div class="info"><a class="who" href="#profile-${u.id}">${av(u,38)}<span>@${u.handle}${u.v?ver():''}</span></a><p>${hashtag(v.text)}</p><div class="audio"><i class="disc-i"></i>${ic('music','sm')}<span class="trunc">${esc(v.audio)}</span></div></div>
  <div class="rail-r"><button class="fol" data-act="follow" data-id="${u.id}" aria-label="${f?'Unfollow':'Follow'} ${u.name}" aria-pressed="${f}">${av(u,48)}${f?'':`<span class="plus">${ic('plus')}</span>`}</button>
  <button class="${r?'on':''}" data-act="react" data-p="${v.id}" data-r="${r||'spark'}" data-toggle="1" aria-pressed="${!!r}"><span class="rb" style="font-size:22px">${r?rxOf(r).g:'✦'}</span>${K(v.rx+(r?1:0))}</button>
  <button data-act="mcomments" data-id="${v.id}"><span class="rb">${ic('comment')}</span>${K(v.cm)}</button>
  <button class="${rp?'on':''}" data-act="repost" data-p="${v.id}"><span class="rb">${ic('repost')}</span>${K(v.rp+(rp?1:0))}</button>
  <button data-act="share" data-p="${v.id}"><span class="rb">${ic('share')}</span>Share</button>
  <button class="${sv?'on':''}" data-act="save" data-p="${v.id}"><span class="rb">${ic('bookmark')}</span>Save</button></div></div>`;
}

V.prefs=sec=>{
  const secs=[['account','user','Account'],['profile','edit','Profile'],['privacy','lock','Privacy'],['security','shield','Security'],['notifications','bell','Notifications'],['appearance','sun','Appearance'],['content','sliders','Content preferences'],['community','users','Community preferences'],['blocked','ban','Blocked users'],['data','db','Data controls']];
  const cur=secs.find(s=>s[0]===sec)||secs[0];
  const tg=(k,t,d,def=true)=>{const v=S.setvals[k]!=null?S.setvals[k]:def;return `<div class="setrow"><div><div class="t">${t}</div>${d?`<div class="d">${d}</div>`:''}</div><button class="tg" role="switch" aria-checked="${v}" aria-label="${t}" data-act="tg" data-k="${k}" data-def="${def}"></button></div>`};
  const sel=(t,d,opts)=>`<div class="setrow"><div><div class="t">${t}</div><div class="d">${d}</div></div><select class="sel" style="width:190px" aria-label="${t}">${opts.map(o=>`<option>${o}</option>`).join('')}</select></div>`;
  const P2={
   account:`<div class="form-s"><label class="lab">Email<input class="inp" value="rowan@rowanvale.studio" type="email"></label><label class="lab">Username<input class="inp" value="${ME.handle}"></label><label class="lab">Language<select class="sel"><option>English</option><option>Español</option><option>Português</option><option>日本語</option></select></label><button class="btn primary" style="align-self:flex-start" data-act="toast" data-m="Account details saved">Save changes</button></div>`,
   profile:`<div class="form-s"><label class="lab">Display name<input class="inp" value="${ME.name}"></label><label class="lab">Bio<textarea class="inp">${ME.bio}</textarea></label><label class="lab">Location<input class="inp" value="${ME.loc}"></label><label class="lab">Website<input class="inp" value="${ME.web}"></label><button class="btn primary" style="align-self:flex-start" data-act="toast" data-m="Profile updated">Save profile</button></div>`,
   privacy:tg('pv1','Private account','Only approved followers see your posts and Motion.',false)+tg('pv2','Show online status','Let people see when you are active.')+tg('pv3','Allow message requests','From people you do not follow.')+sel('Who can mention you','Controls @mentions in posts and discussions.',['Everyone','People I follow','No one']),
   security:tg('sc1','Two-factor authentication','Use an authenticator app when you sign in.',true)+tg('sc2','Login alerts','Get notified of sign-ins from new devices.')+`<div class="setrow"><div><div class="t">Active sessions</div><div class="d">Lisbon · Chrome on macOS (this device) · 2 others</div></div><button class="btn sm" data-act="toast" data-m="Signed out of other sessions">Sign out others</button></div>`,
   notifications:tg('nt1','Reactions','When someone reacts to your content.')+tg('nt2','Discussions and replies','Comments on your posts and replies to you.')+tg('nt3','New followers','')+tg('nt4','Community activity','Events and highlights from your spaces.')+tg('nt5','Email digest','A weekly summary of what you missed.',false),
   appearance:`<div class="setrow"><div><div class="t">Theme</div><div class="d">Dark is the default. Light keeps the same contrast and accent.</div></div><div class="seg" style="width:200px">${['dark','light'].map(t=>`<button data-act="themeset" data-t="${t}" aria-pressed="${S.theme===t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('')}</div></div>
   <div class="setrow"><div><div class="t">Accent colour</div><div class="d">Used for buttons, focus rings and highlights.</div></div><div class="swatches" role="group" aria-label="Accent colour">${Object.entries(ACCENTS).map(([k,v])=>`<button style="--c:${v[0]}" data-act="accent" data-k="${k}" aria-pressed="${S.accent===k}" aria-label="${k}"></button>`).join('')}</div></div>
   ${tg('ap1','Reduce motion','Minimise animation and parallax across the app.',false)}${tg('ap2','Autoplay Motion','Play videos as soon as they scroll into view.')}
   <div class="setrow"><div><div class="t">Preview UI state</div><div class="d">Switch the whole app between live data, loading skeletons and empty states.</div></div><div class="seg" style="width:240px">${['live','loading','empty'].map(s=>`<button data-act="state" data-s="${s}" aria-pressed="${S.state===s}">${s[0].toUpperCase()+s.slice(1)}</button>`).join('')}</div></div>`,
   content:sel('Default feed','What you see first on Home.',['Following + suggested','Following only','Communities first'])+tg('ct1','Sensitive content filter','Blur potentially sensitive media.')+tg('ct2','Show reaction counts','Hide counts to focus on the work.')+sel('Muted topics','Topics hidden from your feeds.',['None','Politics','Crypto','Sports']),
   community:tg('cm1','Highlights from joined spaces','Surface top discussions on Home.')+tg('cm2','Suggest new communities','Based on what you save and react to.')+tg('cm3','Event reminders','One day before events you RSVP to.'),
   blocked:`<div>${BLOCKED.map(b=>`<div class="setrow" data-b="${b}"><div class="row">${av({name:b,h:b.length*30},40)}<b>@${b}</b></div><button class="btn sm" data-act="unblock" data-b="${b}">Unblock</button></div>`).join('')}</div><p class="muted" id="bl-empty" hidden style="padding:20px 0">No blocked accounts.</p>`,
   data:`<div class="setrow"><div><div class="t">Download your data</div><div class="d">A copy of your posts, Motion, messages and collections. Ready in about 10 minutes.</div></div><button class="btn sm" data-act="toast" data-m="Export requested. We will notify you.">${ic('download','sm')}Request export</button></div>
   ${tg('dt1','Personalised recommendations','Use your activity to tune Discover.')}<div class="setrow"><div><div class="t">Delete account</div><div class="d">Permanently removes your profile and content. This cannot be undone.</div></div><button class="btn sm danger" data-act="delacct">Delete account</button></div>`};
  return `<div class="col">${pageHead('Settings','Control how KNIGHT looks, who sees what, and how your data is handled.')}<div class="setl"><nav class="setnav" aria-label="Settings sections">${secs.map(s=>`<a href="#prefs-${s[0]}" ${s[0]===cur[0]?'aria-current="page"':''}>${ic(s[1])}${s[2]}</a>`).join('')}</nav><section class="card pad" aria-labelledby="sh"><h2 id="sh" style="font-size:22px;margin-bottom:8px">${cur[2]}</h2>${P2[cur[0]]}</section></div></div>`;
};

V.brand=()=>`<div class="col">${pageHead('KNIGHT brand kit','A knight moves in an L: two steps forward, one to the side. The mark is that move, drawn as a K.')}
 <div class="bgrid"><div class="bpanel d"><div class="row" style="gap:14px">${markSVG({id:'b1',bg:'#171a23',fg:'#f3f2ee',a:'#6fe3f5',b:'#8d7bff'})}<span style="font:700 34px var(--display);letter-spacing:.26em">KNIGHT</span></div><span class="eyebrow" style="color:#80859a">Full logo · dark</span></div>
 <div class="bpanel l"><div class="row" style="gap:14px">${markSVG({id:'b2',bg:'#0c0e14',fg:'#f3f2ee',a:'#0b7a90',b:'#5a45e0'})}<span style="font:700 34px var(--display);letter-spacing:.26em">KNIGHT</span></div><span class="eyebrow" style="color:#5f6575">Full logo · light</span></div></div>
 <div class="bgrid"><div class="bpanel d"><div style="width:96px">${markSVG({id:'b3',bg:'#171a23',fg:'#f3f2ee',a:'#6fe3f5',b:'#8d7bff'})}</div><span class="eyebrow" style="color:#80859a">Compact icon</span></div>
 <div class="bpanel d"><div style="width:96px;color:#6fe3f5">${monoSVG({fg:'#6fe3f5'})}</div><span class="eyebrow" style="color:#80859a">Monogram</span></div>
 <div class="bpanel a"><div style="width:96px">${markSVG({id:'b4',bg:'#04151a',fg:'#6fe3f5',a:'#ffffff',b:'#ffffff'})}</div><span class="eyebrow">App icon · accent</span></div>
 <div class="bpanel d"><div class="row" style="align-items:flex-end;gap:18px"><div style="width:16px">${markSVG({id:'b5',bg:'#171a23',fg:'#f3f2ee'})}</div><div style="width:32px">${markSVG({id:'b6',bg:'#171a23',fg:'#f3f2ee'})}</div><div style="width:48px">${markSVG({id:'b7',bg:'#171a23',fg:'#f3f2ee'})}</div></div><span class="eyebrow" style="color:#80859a">Favicon concept · 16 / 32 / 48</span></div></div>
 <div class="card pad"><div class="eyebrow">Palette and type</div><div class="row" style="margin:14px 0;flex-wrap:wrap;gap:12px">${[['Night','#0a0b0f'],['Surface','#13151c'],['Paper','#f3f2ee'],['Silver','#a9adba'],['Ice','#6fe3f5'],['Violet','#8d7bff']].map(c=>`<div style="text-align:center"><div style="width:72px;height:72px;border-radius:18px;background:${c[1]};border:1px solid var(--line2)"></div><div style="font-size:12px;margin-top:6px">${c[0]}</div><div class="muted num" style="font-size:11px">${c[1]}</div></div>`).join('')}</div><p style="font:600 28px var(--display)">Space Grotesk <span class="fg2" style="font:400 18px var(--body)">for display, Inter for reading.</span></p></div></div>`;

/* ---------- router ---------- */
const SKMAP={home:'feed',discover:'discover',profile:'profile',stories:'stories',motion:'motion',messages:'messages',communities:'communities',community:'communities'};
function parseHash(){
  const h=(location.hash||'#home').slice(1)||'home';const i=h.indexOf('-');
  return {base:i<0?h:h.slice(0,i),arg:i<0?'':h.slice(i+1)};
}
function paint(){
  const main=$('#main');
  const f=V[route.base]||V.home;
  main.innerHTML=f(route.arg);
  main.classList.remove('enter');void main.offsetWidth;main.classList.add('enter');
  afterPaint();
}
function afterPaint(){
  if(route.base==='motion')setupMotion();
  if(route.base==='messages'){const m=$('#msgs');if(m)m.dataset.pane=S.pane||'list';scrollThread()}
}
function go(h){if(location.hash==='#'+h)route_();else location.hash=h}
function route_(){
  route=parseHash();const tok=++rtoken;
  document.body.classList.toggle('immersive',route.base==='motion'&&S.state!=='empty');
  setNav();closeSugg();
  const main=$('#main');
  const skf=SKEL[SKMAP[route.base]||'generic'];
  main.innerHTML=skf();main.setAttribute('aria-busy','true');
  if(S.state==='loading')return;
  setTimeout(()=>{if(tok!==rtoken)return;main.removeAttribute('aria-busy');paint();window.scrollTo({top:0,behavior:'auto'});if(document.activeElement===document.body)main.focus({preventScroll:true})},340);
}
window.addEventListener('hashchange',route_);

/* ---------- burst + comments ---------- */
function burst(el,glyph,color){
  if(document.documentElement.classList.contains('rm'))return;
  const b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
  for(let i=0;i<7;i++){const s=document.createElement('span');s.className='burst';s.textContent=glyph;s.style.cssText=`left:${x}px;top:${y}px;--c:${color};--x:${(Math.random()-.5)*110}px;--y:${-30-Math.random()*90}px;--rot:${(Math.random()-.5)*120}deg`;document.body.appendChild(s);setTimeout(()=>s.remove(),850)}
}
const SAMPLE_CM=[['dev','The easing on that second curve is doing so much work.'],['ines','Saving this for the studio wall.'],['zoe','More of this please. Process posts are the best posts.']];
function commentsHTML(){return SAMPLE_CM.map(c=>`<div class="cmt">${av(c[0],32)}<div><b>${U(c[0]).name}</b> <span class="muted" style="font-size:12px">· 1h</span><div>${c[1]}</div></div></div>`).join('')+`<div class="cin"><input placeholder="Join the discussion…" aria-label="Write a comment" data-cin><button class="btn sm primary" data-act="cpost">Post</button></div>`}
function refreshPost(id){const a=$('#post-'+id),p=findPost(id);if(a&&p){const t=document.createElement('div');t.innerHTML=postHTML(p);a.replaceWith(t.firstElementChild)}}
function refreshReel(id){const i=VIDEOS.findIndex(v=>v.id===id);const old=$(`.reel[data-id="${id}"] .rail-r`);if(old){const t=document.createElement('div');t.innerHTML=reelHTML(VIDEOS[i],i);old.replaceWith($('.rail-r',t))}}
function refreshFollow(id){
  const f=S.follow.has(id);
  $$(`[data-act="follow"][data-id="${id}"]`).forEach(b=>{
    if(b.classList.contains('fol')){b.setAttribute('aria-pressed',f);const p=$('.plus',b);if(f&&p)p.remove();else if(!f&&!p)b.insertAdjacentHTML('beforeend',`<span class="plus">${ic('plus')}</span>`);return}
    b.textContent=f?'Following':(b.closest('.note')?'Follow back':'Follow');b.classList.toggle('on',f);if(b.classList.contains('primary')||!f)b.classList.toggle('primary',!f&&b.classList.contains('btn')&&!b.closest('.post')&&!b.closest('.mini-u'));b.setAttribute('aria-pressed',f);
  });
}

/* ---------- actions ---------- */
const A={
 go(el){go(el.dataset.to)},
 toast(el){toast(el.dataset.m)},
 close(){closeModal()},
 create(el){openStudio(el.dataset.type||'post')},
 menu(el){const m=$('#menu');if(m.innerHTML){m.innerHTML='';return}m.innerHTML=menuHTML();$('[role=menuitem]',m).focus()},
 status(el){S.status=el.dataset.s;drawChrome();$('#menu').innerHTML=menuHTML();toast('Status set to '+({on:'Online',away:'Away',dnd:'Focus'}[S.status]))},
 theme(){S.theme=S.theme==='dark'?'light':'dark';applyTheme();$('#menu').innerHTML=''},
 themeset(el){S.theme=el.dataset.t;applyTheme();if(route.base==='prefs')paint()},
 accent(el){S.accent=el.dataset.k;applyTheme();if(route.base==='prefs')paint()},
 state(el){S.state=el.dataset.s;drawChrome();setNav();route_();toast('Showing '+S.state+' state')},
 follow(el){const id=el.dataset.id;if(S.follow.has(id)){S.follow.delete(id)}else{S.follow.add(id);toast('Following '+U(id).name)}refreshFollow(id)},
 join(el){const id=el.dataset.id,c=COMMS.find(x=>x.id===id);if(S.joined.has(id)){S.joined.delete(id);toast('Left '+c.name)}else{S.joined.add(id);toast('Joined '+c.name)}drawChrome();setNav();if(route.base==='communities'||route.base==='community')paint()},
 react(el){const id=el.dataset.p;if(el.dataset.toggle&&S.react[id])delete S.react[id];else{S.react[id]=el.dataset.r;const r=rxOf(el.dataset.r);burst(el,r.g,r.c)}id[0]==='v'?refreshReel(id):refreshPost(id)},
 save(el){const id=el.dataset.p;if(S.saved.has(id)){S.saved.delete(id);toast('Removed from Collections')}else{S.saved.add(id);toast('Saved to Inspiration',{label:'Change',fn:()=>openColPicker()})}const on=S.saved.has(id);el.classList.toggle('on',on);el.setAttribute('aria-pressed',on)},
 repost(el){const id=el.dataset.p;if(S.rp.has(id)){S.rp.delete(id)}else{S.rp.add(id);toast('Reposted to your followers')}id[0]==='v'?refreshReel(id):refreshPost(id)},
 share(el){
  openModal(`${mhead('Share')}<div class="mb" style="display:grid;gap:6px">${[['link','Copy link','copy'],['msg','Send in a message','dm'],['repost','Repost with a thought','toast|Quote reposts are coming soon'],['users','Share to a community','toast|Shared to Photography']].map(x=>`<button class="mi-row" data-act="${x[2].split('|')[0]}" data-m="${x[2].split('|')[1]||''}" data-id="ayla" data-close="1">${ic(x[0])}${x[1]}</button>`).join('')}</div>`,'',false);
 },
 copy(){const url='https://knight.app/p/'+Math.random().toString(36).slice(2,8);const done=()=>toast('Link copied');try{navigator.clipboard.writeText(url).then(done,()=>toast(url))}catch(e){toast(url)}closeModal()},
 comments(el){const id=el.dataset.p,box=$('#cm-'+id);const open=box.hidden;box.hidden=!open;box.className=open?'cmts':'';box.innerHTML=open?commentsHTML():'';el.setAttribute('aria-expanded',open);if(open)$('[data-cin]',box).focus()},
 cpost(el){const i=$('[data-cin]',el.closest('.cin')||el.parentNode);if(!i.value.trim())return;const d=document.createElement('div');d.className='cmt';d.innerHTML=`${av(ME,32)}<div><b>${ME.name}</b> <span class="muted" style="font-size:12px">· now</span><div>${esc(i.value)}</div></div>`;el.closest('.cin').before(d);i.value='';toast('Comment posted')},
 vote(el){S.votes[el.dataset.p]=+el.dataset.i;refreshPost(el.dataset.p)},
 story(el){svOpen(+el.dataset.i)},
 topic(el){S.q=el.dataset.t;$('#q').value=S.q;S.stab='All';go('search')},
 'topic-chip'(el){S.topic=el.dataset.t;$$('[data-act="topic-chip"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===S.topic));$('#topic-out').innerHTML=topicOut()},
 sfilter(el){S.sf=el.dataset.c;paint()},
 ctab(el){S.ctab=el.dataset.t;paint()},
 ptab(el){S.ptab=el.dataset.t;paint()},
 stab(el){S.stab=el.dataset.t;paint()},
 nfilter(el){S.nf=el.dataset.f;paint()},
 mtab(el){S.mtab=el.dataset.t;$('#clist').innerHTML=convList();$$('[data-act="mtab"]').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===S.mtab))},
 readall(){NOTES.forEach(n=>n.un=0);updateBadges();paint();toast('All caught up')},
 sverified(){S.sverified=!S.sverified;paint()},
 chip1(el){$$('.chip.xs',el.parentNode).forEach(b=>b.setAttribute('aria-pressed',b===el))},
 rsvp(el){const on=el.getAttribute('aria-pressed')!=='true';el.setAttribute('aria-pressed',on);el.textContent=on?'Going':'RSVP';el.classList.toggle('on',on);if(on)toast('You are going. Reminder set.')},
 tg(el){const k=el.dataset.k;const cur=S.setvals[k]!=null?S.setvals[k]:el.dataset.def==='true';S.setvals[k]=!cur;el.setAttribute('aria-checked',!cur);if(k==='ap1')document.documentElement.classList.toggle('rm',!cur)},
 unblock(el){el.closest('.setrow').remove();toast('Unblocked @'+el.dataset.b);if(!$('[data-b]'))$('#bl-empty').hidden=false},
 delacct(){openModal(`${mhead('Delete account')}<div class="mb" style="display:grid;gap:14px"><p class="fg2">This is a demo, so nothing will be deleted. In the live product you would confirm by typing your username.</p><input class="inp" placeholder="Type ${ME.handle} to confirm" aria-label="Confirm username"><div class="row" style="justify-content:flex-end"><button class="btn" data-act="close">Cancel</button><button class="btn danger" data-act="close">Delete permanently</button></div></div>`,'',false)},
 newcol(){openModal(`${mhead('New collection')}<div class="mb" style="display:grid;gap:14px"><label class="lab">Name<input class="inp" id="ncn" placeholder="e.g. Reference shots"></label><div class="row" style="justify-content:flex-end"><button class="btn" data-act="close">Cancel</button><button class="btn primary" data-act="mkcol">Create</button></div></div>`,'',false)},
 mkcol(){const n=$('#ncn').value.trim()||'Untitled';S.cols.unshift({id:'u'+Date.now(),n,c:0,seeds:['nc-1','nc-2','nc-3']});closeModal();paint();toast('Collection “'+esc(n)+'” created')},
 followers(el){
  const u=U(el.dataset.id),fol=el.dataset.k==='following';
  const list=S.state==='empty'&&!fol?[]:USERS.filter(x=>x.id!==u.id).slice(fol?2:0,fol?9:8);
  openModal(`${mhead(fol?'Following':'Followers')}<div class="mb">${list.length?list.map(x=>`<div class="mini-u">${av(x,44)}<div class="grow"><a class="t" href="#profile-${x.id}" data-act="close">${x.name}</a><div class="s">@${x.handle}</div></div><button class="btn sm ${S.follow.has(x.id)?'on':''}" data-act="follow" data-id="${x.id}">${S.follow.has(x.id)?'Following':'Follow'}</button></div>`).join(''):empty('followers')}</div>`,'',false);
 },
 dm(el){const id=el.dataset.id;let c=CONVS.find(x=>x.u===id);if(!c){c={id:'c'+Date.now(),u:id,pre:'New conversation',time:'now',un:0,on:'on',msgs:[]};CONVS.unshift(c)}S.activeConv=c.id;S.pane='thread';if(el.dataset.close)closeModal();if(route.base==='messages'){paint()}else go('messages')},
 conv(el){S.activeConv=el.dataset.id;const c=CONVS.find(x=>x.id===S.activeConv);c.un=0;S.replyTo=null;S.pane='thread';$('#clist').innerHTML=convList();$('#thread').innerHTML=threadHTML();$('#minfo').innerHTML=infoHTML();$('#msgs').dataset.pane='thread';scrollThread();updateBadges()},
 mback(){S.pane='list';$('#msgs').dataset.pane='list'},
 req(el){const i=REQS.findIndex(r=>r.id===el.dataset.id),r=REQS[i];REQS.splice(i,1);if(el.dataset.ok){CONVS.unshift({id:'c'+Date.now(),u:r.u,pre:r.pre,time:'now',un:0,on:'on',msgs:[{id:1,f:r.u,x:r.pre,t:nowT()}]});toast('Request accepted')}else toast('Request declined');paint()},
 msend(){sendMsg()},
 attach(){pushMsg({img:'dm-'+Date.now()%7});},
 mic(){S.rec=true;S.recT=0;$('#thread').innerHTML=threadHTML();clearInterval(S.recI);S.recI=setInterval(()=>{S.recT++;const e=$('#rt');if(e)e.textContent=Math.floor(S.recT/60)+':'+String(S.recT%60).padStart(2,'0')},1000)},
 'rec-x'(){S.rec=false;clearInterval(S.recI);$('#thread').innerHTML=threadHTML();scrollThread()},
 'rec-send'(){const d=Math.max(S.recT,1);S.rec=false;clearInterval(S.recI);pushMsg({voice:Math.floor(d/60)+':'+String(d%60).padStart(2,'0')})},
 mreply(el){S.replyTo=+el.dataset.id;$('#thread').innerHTML=threadHTML();scrollThread();$('#mi').focus()},
 'mreply-x'(){S.replyTo=null;$('#thread').innerHTML=threadHTML();scrollThread()},
 mreact(el){const b=el.closest('.bub');$$('.picker',$('#tmsgs')).forEach(p=>p.remove());const p=document.createElement('div');p.className='picker';p.style.cssText='opacity:1;visibility:visible;transform:none;top:-52px;bottom:auto;'+(b.classList.contains('me')?'right:0;left:auto':'left:0');p.innerHTML=RX.map(x=>`<button style="--c:${x.c}" data-n="${x.n}" data-act="mrx" data-id="${el.dataset.id}" data-r="${x.k}" aria-label="${x.n}">${x.g}</button>`).join('');b.appendChild(p)},
 mrx(el){const c=CONVS.find(x=>x.id===S.activeConv),m=c.msgs.find(x=>x.id===+el.dataset.id);m.r=m.r===el.dataset.r?null:el.dataset.r;$('#thread').innerHTML=threadHTML();scrollThread()},
 mcat(el){S.mf=el.dataset.c;S.mi=0;paint()},
 jump(el){const r=$$('.reel')[+el.dataset.i];if(r)r.scrollIntoView({behavior:'smooth',block:'start'})},
 openmotion(el){S.mf='For You';S.pendingMotion=+el.dataset.i;S.mi=+el.dataset.i;go('motion')},
 mcomments(el){const reel=el.closest('.reel');if($('.drawer',reel)){$('.drawer',reel).remove();return}const d=document.createElement('div');d.className='drawer';d.innerHTML=`<div class="row"><h3 class="grow" style="font-size:17px">${K(VIDEOS.find(v=>v.id===el.dataset.id).cm)} comments</h3><button class="ib" data-act="dclose" aria-label="Close comments">${ic('x')}</button></div><div class="l">${commentsHTML().replace(/<div class="cin">.*$/,'')}</div><div class="cin"><input placeholder="Add a comment…" aria-label="Add a comment" data-cin><button class="btn sm primary" data-act="cpost">Post</button></div>`;reel.appendChild(d)},
 dclose(el){el.closest('.drawer').remove()},
 /* studio */
 stype(el){C.type=el.dataset.t;C.step=0;studio()},
 snext(){C.step++;studio()},
 sback(){C.step--;studio()},
 sample(){C.media.push('up-'+(Date.now()%9999));studio()},
 rmmedia(el){C.media.splice(+el.dataset.i,1);studio()},
 sopt(el){C[el.dataset.k]=el.dataset.v;studio()},
 stg(el){C[el.dataset.k]=!C[el.dataset.k];studio()},
 sadd(el){C.caption=(C.caption?C.caption+' ':'')+el.dataset.v;studio()},
 popt(){if(C.opts.length<5){C.opts.push('');studio()}},
 pdel(el){if(C.opts.length>2){C.opts.splice(+el.dataset.i,1);studio()}},
 publish(){publish()},
 /* story viewer */
 svclose(){svClose()},svnext(){svNext()},svprev(){svPrev()},
 svpause(){const sv=$('#sv');sv.classList.toggle('paused');SV.manual=sv.classList.contains('paused')},
 svreact(el){const r=rxOf(el.dataset.r);burst(el,r.g,r.c);toast('Sent '+r.n)},
 svsend(){const i=$('#svr');if(i.value.trim()){i.value='';toast('Reply sent')}}
};
const nowT=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
function scrollThread(){const t=$('#tmsgs');if(t)t.scrollTop=t.scrollHeight}
function pushMsg(extra){
  const c=CONVS.find(x=>x.id===S.activeConv);const m={id:c.msgs.length+1+Math.random(),f:'me',t:nowT(),s:'sent',rep:S.replyTo,...extra};
  c.msgs.push(m);c.pre=extra.x||(extra.voice?'Voice message · '+extra.voice:'Photo');c.time='now';S.replyTo=null;
  $('#thread').innerHTML=threadHTML();$('#clist').innerHTML=convList();scrollThread();$('#mi')&&$('#mi').focus();
  const upd=s=>{m.s=s;const b=$('#thread');if(b&&S.activeConv===c.id&&route.base==='messages'){const y=$('#tmsgs').scrollTop;b.innerHTML=threadHTML();$('#tmsgs').scrollTop=y}};
  setTimeout(()=>upd('delivered'),700);
  setTimeout(()=>{upd('read');if(c.g||!c.u)return;const t=$('#typing');if(t&&S.activeConv===c.id)t.hidden=false;scrollThread()},1500);
  if(!c.g)setTimeout(()=>{c.msgs.push({id:Math.random(),f:c.u,x:['Love it.','Makes sense. Let me think on it.','Ha, yes. Sending something over soon.','Perfect, thank you!'][Math.floor(Math.random()*4)],t:nowT()});c.pre=c.msgs[c.msgs.length-1].x;if(S.activeConv===c.id&&route.base==='messages'){$('#thread').innerHTML=threadHTML();scrollThread();$('#clist').innerHTML=convList()}},3200);
}
function sendMsg(){const i=$('#mi');if(!i||!i.value.trim())return;const x=i.value.trim();i.value='';pushMsg({x})}

/* ---------- create studio ---------- */
let C={type:'post',step:0,media:[],caption:'',loc:'',music:'',aud:'Everyone',comments:true,reacts:true,q:'',opts:['',''],dur:'24h',title:'',body:'',comm:'Design',kind:'Daily',draft:true};
const STUDIO_TYPES=[['post','image','Create Post','Photos, video, text'],['story','story','Create Story','Gone in 24 hours'],['motion','motion','Create Motion','Vertical video'],['discussion','comment','Start Discussion','Ask your spaces'],['poll','poll','Create Poll','Let people vote']];
const STEPS={post:['Media','Details','Audience','Preview'],story:['Media','Details','Preview'],motion:['Video','Details','Preview'],discussion:['Write','Space','Preview'],poll:['Question','Settings','Preview']};
function openStudio(t){C={type:t,step:0,media:[],caption:'',loc:'',music:'',aud:'Everyone',comments:true,reacts:true,q:'',opts:['',''],dur:'24h',title:'',body:'',comm:'Design',kind:'Daily'};studio(true)}
function draftPost(){
  const m=C.media;
  if(C.type==='poll')return {id:'draft',u:'me',t:'poll',time:'now',text:C.q||'Your question appears here',opts:C.opts.map((o,i)=>[o||'Option '+(i+1),0]),rx:0,cm:0,rp:0};
  if(C.type==='discussion')return {id:'draft',u:'me',t:'text',time:'now',comm:C.comm,text:(C.title||'Your discussion title')+(C.body?'\n\n'+C.body:''),rx:0,cm:0,rp:0};
  return {id:'draft',u:'me',t:m.length>1?'multi':m.length===1?'portrait':'text',time:'now',loc:C.loc,musicTag:C.music,text:C.caption||'Your caption appears here.',media:m,rx:0,cm:0,rp:0,tags:[]};
}
function canNext(){
  const s=STEPS[C.type][C.step];
  if(C.type==='post'&&s==='Media')return true;
  if(C.type==='motion'&&s==='Video')return C.media.length>0;
  if(C.type==='story'&&s==='Media')return C.media.length>0;
  if(C.type==='poll'&&s==='Question')return C.q.trim().length>2&&C.opts.filter(o=>o.trim()).length>=2;
  if(C.type==='discussion'&&s==='Write')return C.title.trim().length>2;
  return true;
}
function studioBody(){
  const s=STEPS[C.type][C.step];
  const drop=lbl=>`<div class="drop" id="drop" tabindex="0" role="button" aria-label="Upload media. Drop files or press Enter" data-act="pick">${ic('download','lg')}<b style="font-family:var(--display);font-size:18px">${lbl}</b><span class="muted" style="font-size:13.5px">Drag and drop, or browse. JPG, PNG, MP4 up to 200 MB.</span><span class="row" style="gap:8px;margin-top:6px"><span class="btn sm primary">Browse files</span><button class="btn sm" type="button" data-act="sample">Use sample media</button></span></div><input type="file" id="fin" multiple accept="image/*,video/*" hidden>
   ${C.media.length?`<div class="thumbs">${C.media.map((m,i)=>`<div class="t art" style="background-image:${bgOf(m)}"><button data-act="rmmedia" data-i="${i}" aria-label="Remove media ${i+1}">${ic('x','sm')}</button></div>`).join('')}</div>`:''}`;
  const aud=()=>`<div class="fgrp"><span class="eyebrow">Audience</span><div class="opts" role="group" aria-label="Audience">${[['Everyone','Public on KNIGHT'],['Followers','People who follow you'],['Close circle','Your closest 40'],['Community','Posts to a space']].map(a=>`<button data-act="sopt" data-k="aud" data-v="${a[0]}" aria-pressed="${C.aud===a[0]}">${a[0]}<span>${a[1]}</span></button>`).join('')}</div></div>
   <div style="margin-top:6px">${[['comments','Allow discussions','Anyone in your audience can comment.'],['reacts','Allow reactions','Show reactions and counts on this post.']].map(t=>`<div class="setrow"><div><div class="t">${t[1]}</div><div class="d">${t[2]}</div></div><button class="tg" role="switch" aria-checked="${C[t[0]]}" aria-label="${t[1]}" data-act="stg" data-k="${t[0]}"></button></div>`).join('')}</div>`;
  if(C.type==='post'){
   if(s==='Media')return drop('Add photos or video');
   if(s==='Details')return `<div class="two"><div style="display:grid;gap:14px"><label class="lab">Caption<textarea class="inp" id="cap" data-c="caption" placeholder="What is the story? Use #hashtags and @mentions">${esc(C.caption)}</textarea></label><div class="chips">${['#process','#studio','@ayla.motion','@dev'].map(t=>`<button class="chip xs" data-act="sadd" data-v="${t}">${t}</button>`).join('')}</div></div>
    <div style="display:grid;gap:14px;align-content:start"><label class="lab">Location<div class="row" style="position:relative"><input class="inp" data-c="loc" value="${esc(C.loc)}" placeholder="Add a place" style="padding-left:38px"><span style="position:absolute;left:12px;color:var(--fg3)">${ic('pin','sm')}</span></div></label>
    <div class="fgrp"><span class="eyebrow">Music</span><div class="opts" role="group" aria-label="Music">${['Halogen Hours · Sol','Rain On Glass · Field Tapes','None'].map(m=>`<button data-act="sopt" data-k="music" data-v="${m==='None'?'':m}" aria-pressed="${C.music===(m==='None'?'':m)}">${m}</button>`).join('')}</div></div></div></div>`;
   if(s==='Audience')return aud();
  }
  if(C.type==='story'){
   if(s==='Media')return drop('Add a photo or clip for your story');
   if(s==='Details')return `<div style="display:grid;gap:16px;max-width:560px"><label class="lab">Caption on story<input class="inp" data-c="caption" value="${esc(C.caption)}" placeholder="Short and cinematic"></label><div class="fgrp"><span class="eyebrow">Category</span><div class="chips">${['Daily','Travel','Music','Fashion','Design','Behind the Scenes'].map(k=>`<button class="chip" aria-pressed="${C.kind===k}" data-act="sopt" data-k="kind" data-v="${k}">${k}</button>`).join('')}</div></div><div class="fgrp"><span class="eyebrow">Visible for</span><div class="seg">${['6h','24h','48h'].map(d=>`<button aria-pressed="${C.dur===d}" data-act="sopt" data-k="dur" data-v="${d}">${d}</button>`).join('')}</div></div></div>`;
  }
  if(C.type==='motion'){
   if(s==='Video')return drop('Add a vertical video')+`<p class="muted" style="font-size:13px;margin-top:12px">Best at 9:16, up to 3 minutes.</p>`;
   if(s==='Details')return `<div style="display:grid;gap:16px;max-width:560px"><label class="lab">Caption<textarea class="inp" data-c="caption" placeholder="Describe your Motion. #hashtags help people find it">${esc(C.caption)}</textarea></label><div class="fgrp"><span class="eyebrow">Audio</span><div class="opts">${['Original audio','Halogen Hours · Sol','Slow Fabric · Atelier'].map(m=>`<button data-act="sopt" data-k="music" data-v="${m}" aria-pressed="${C.music===m}">${m}</button>`).join('')}</div></div></div>`;
  }
  if(C.type==='discussion'){
   if(s==='Write')return `<div style="display:grid;gap:16px;max-width:640px"><label class="lab">Title<input class="inp" data-c="title" value="${esc(C.title)}" placeholder="Ask a question or start a topic"></label><label class="lab">Details<textarea class="inp" data-c="body" style="min-height:160px" placeholder="Add context so people can answer well">${esc(C.body)}</textarea></label></div>`;
   if(s==='Space')return `<div class="fgrp" style="max-width:640px"><span class="eyebrow">Post to</span><div class="opts">${COMMS.slice(0,6).map(c=>`<button data-act="sopt" data-k="comm" data-v="${c.name}" aria-pressed="${C.comm===c.name}">${c.name}<span>${K(c.m)} members</span></button>`).join('')}</div></div>`;
  }
  if(C.type==='poll'){
   if(s==='Question')return `<div style="display:grid;gap:14px;max-width:560px"><label class="lab">Question<input class="inp" data-c="q" value="${esc(C.q)}" placeholder="What do you want to ask?"></label><div class="fgrp"><span class="eyebrow">Options</span>${C.opts.map((o,i)=>`<div class="row"><input class="inp" data-copt="${i}" value="${esc(o)}" placeholder="Option ${i+1}" aria-label="Option ${i+1}">${C.opts.length>2?`<button class="ib" data-act="pdel" data-i="${i}" aria-label="Remove option ${i+1}">${ic('x','sm')}</button>`:''}</div>`).join('')}${C.opts.length<5?`<button class="btn sm" style="align-self:flex-start" data-act="popt">${ic('plus','sm')}Add option</button>`:''}</div></div>`;
   if(s==='Settings')return `<div style="display:grid;gap:16px;max-width:560px"><div class="fgrp"><span class="eyebrow">Poll length</span><div class="seg">${['6h','24h','3 days','7 days'].map(d=>`<button aria-pressed="${C.dur===d}" data-act="sopt" data-k="dur" data-v="${d}">${d}</button>`).join('')}</div></div>${aud()}</div>`;
  }
  /* preview */
  const dp=draftPost();
  if(C.type==='story')return `<div style="display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start"><div class="scard" style="--bgi:${bgOf(C.media[0]||'x')};width:300px;height:200px;pointer-events:none" aria-hidden="true"><span class="top"><span class="badge">${C.kind}</span><span class="badge" style="background:rgba(0,0,0,.4)">Story</span></span><span class="bot"><span class="who">${av(ME,24)}${ME.name}</span><span class="ttl" style="display:block">${esc(C.caption||'Your caption')}</span><span class="segs"><i></i><i></i></span></span></div><div class="fg2" style="font-size:14px;max-width:34ch">Visible for <b style="color:var(--fg)">${C.dur}</b> in <b style="color:var(--fg)">${C.kind}</b>. Followers see it at the top of Stories.</div></div>`;
  if(C.type==='motion')return `<div style="display:flex;gap:22px;flex-wrap:wrap"><div class="mcard" style="--bgi:${bgOf(C.media[0]||'x')};width:190px;pointer-events:none" aria-hidden="true"><span class="b"><b>${ME.name}</b><br>${esc((C.caption||'Your caption').slice(0,60))}</span></div><div class="fg2" style="font-size:14px;max-width:34ch">Audio: <b style="color:var(--fg)">${C.music||'Original audio'}</b><br>It appears in Motion and on your profile.</div></div>`;
  return `<div inert>${postHTML(dp)}</div><p class="muted" style="font-size:13px;margin-top:12px">Audience: ${C.aud} · Discussions ${C.comments?'on':'off'} · Reactions ${C.reacts?'on':'off'}</p>`;
}
function studio(first){
  const steps=STEPS[C.type],last=C.step===steps.length-1;
  const html=`<div class="studio modal" role="dialog" aria-modal="true" aria-label="Create"><div class="tl" role="group" aria-label="Content type"><div class="row" style="padding:6px 10px 14px;justify-content:space-between"><b style="font:600 18px var(--display)">Studio</b><button class="ib" data-act="close" aria-label="Close studio" style="width:34px;height:34px">${ic('x')}</button></div>${STUDIO_TYPES.map(t=>`<button data-act="stype" data-t="${t[0]}" aria-pressed="${C.type===t[0]}">${ic(t[1])}<span><b style="font-weight:600;display:block">${t[2]}</b><small class="muted">${t[3]}</small></span></button>`).join('')}</div>
  <div class="rt"><div class="steps" aria-label="Steps">${steps.map((s,i)=>`${i?'<span class="ln"></span>':''}<span class="s ${i===C.step?'cur':i<C.step?'done':''}" ${i===C.step?'aria-current="step"':''}><b>${i<C.step?ic('check','sm'):i+1}</b>${s}</span>`).join('')}</div>
  <div class="sbody">${studioBody()}</div>
  <div class="sfoot"><button class="btn" data-act="${C.step?'sback':'close'}">${C.step?'Back':'Cancel'}</button><button class="btn primary" data-act="${last?'publish':'snext'}" ${canNext()?'':'disabled style="opacity:.45;pointer-events:none"'}>${last?'Publish':'Continue'}</button></div></div></div>`;
  const old=$('#ov');
  if(old&&!first){old.firstElementChild.outerHTML=html}
  else{closeModal(true);lastFocus=document.activeElement;const o=document.createElement('div');o.className='ov sheet';o.id='ov';o.innerHTML=html;o.addEventListener('mousedown',e=>{if(e.target===o)closeModal()});document.body.appendChild(o)}
  const d=$('#drop');
  if(d){['dragenter','dragover'].forEach(e=>d.addEventListener(e,ev=>{ev.preventDefault();d.classList.add('over')}));['dragleave','drop'].forEach(e=>d.addEventListener(e,ev=>{ev.preventDefault();d.classList.remove('over')}));d.addEventListener('drop',ev=>addFiles(ev.dataTransfer.files));d.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();$('#fin').click()}})}
  const fi=$('#fin');if(fi)fi.addEventListener('change',()=>addFiles(fi.files));
}
function addFiles(fl){
  [...fl].forEach(f=>{if(f.type.startsWith('image/')){try{C.media.push(URL.createObjectURL(f))}catch(e){C.media.push('up-'+f.name)}}else C.media.push('vid-'+f.name)});
  if(fl.length)toast(fl.length+' file'+(fl.length>1?'s':'')+' added');studio();
}
function publish(){
  const t=C.type;closeModal(true);
  if(t==='post'||t==='poll'||t==='discussion'){const p=draftPost();p.id='m'+Date.now();p.time='now';S.mine.unshift(p);go('home');if(route.base==='home')paint();toast(t==='poll'?'Poll published':t==='discussion'?'Discussion started':'Post published',{label:'View',fn:()=>window.scrollTo({top:0,behavior:'smooth'})})}
  else if(t==='story'){STORIES.unshift({id:'s'+Date.now(),u:'me',cat:C.kind,type:'Photo',title:C.caption||'My story',views:0,n:1,seen:0,seed:'mine-'+Date.now()});if(route.base==='home'||route.base==='stories')paint();toast('Story is live for '+C.dur)}
  else toast('Motion published. It will appear in Motion shortly.');
}
function openColPicker(){openModal(`${mhead('Save to collection')}<div class="mb" style="display:grid;gap:6px">${S.cols.map(c=>`<button class="mi-row" data-act="toast" data-m="Moved to ${esc(c.n)}" data-close="1"><span class="art" style="width:40px;height:40px;border-radius:10px;background-image:${art(c.seeds[0])}"></span><span class="grow"><b style="color:var(--fg)">${esc(c.n)}</b><br><small class="muted">${c.c} items</small></span></button>`).join('')}</div>`,'',false)}

/* ---------- story viewer ---------- */
let SV={g:0,s:0};
function svOpen(i){
  SV={g:i,s:0};const o=document.createElement('div');o.className='sv';o.id='sv';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Story viewer');
  o.innerHTML=`<button class="nv l" data-act="svprev" aria-label="Previous story">${ic('chevL')}</button><div class="frame" id="svf"></div><button class="nv r" data-act="svnext" aria-label="Next">${ic('chevR')}</button>`;
  lastFocus=document.activeElement;document.body.appendChild(o);document.body.style.overflow='hidden';
  const f=$('#svf');
  f.addEventListener('animationend',e=>{if(e.target.matches('.tp .segs i b'))svNext()});
  f.addEventListener('pointerdown',e=>{if(e.target.closest('input,.cbtn,.rxrow'))return;o.classList.add('paused')});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>f.addEventListener(ev,()=>{if(!SV.manual&&document.activeElement!==$('#svr'))o.classList.remove('paused')}));
  f.addEventListener('focusin',e=>{if(e.target.id==='svr')o.classList.add('paused')});f.addEventListener('focusout',e=>{if(e.target.id==='svr'&&!SV.manual)o.classList.remove('paused')});
  let tx=0,ty=0;f.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
  f.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)){svGroup(dx<0?1:-1)}else if(dy>100)svClose()},{passive:true});
  svRender('init');
}
function svRender(dir){
  const st=STORIES[SV.g],u=U(st.u),n=Math.min(st.n,5),sl=SV.s,f=$('#svf');if(!f)return;
  const cap=CAPS[(SV.g+sl)%CAPS.length];
  f.innerHTML=`<div class="stage ${dir}"><div class="bgx k" style="--bgi:${art(st.seed+'-'+sl)}"></div>
  <div class="tp"><div class="segs">${Array.from({length:n},(_,k)=>k<sl?'<i class="f"></i>':k===sl?'<i><b></b></i>':'<i></i>').join('')}</div><div class="who">${av(u,38)}<div class="grow"><div class="nm">${u.name}</div><small>${st.cat} · ${st.type} · ${sl+1} of ${n}</small></div><button class="cbtn" data-act="svpause" aria-label="Pause or resume">${ic('pause','sm')}</button><button class="cbtn" data-act="svclose" aria-label="Close story">${ic('x','sm')}</button></div></div>
  <button class="tapl" data-act="svprev" aria-label="Previous"></button><button class="tapr" data-act="svnext" aria-label="Next"></button>
  <div class="cap">${sl===0?esc(st.title):cap}</div>
  <div class="bt"><div class="rxrow" role="group" aria-label="React">${RX.map(x=>`<button style="--c:${x.c}" data-act="svreact" data-r="${x.k}" aria-label="${x.n}">${x.g}</button>`).join('')}</div>
  <div class="reply"><input id="svr" placeholder="Reply to ${u.name.split(' ')[0]}…" aria-label="Reply to story" autocomplete="off"><button class="cbtn" data-act="svsend" aria-label="Send reply">${ic('send','sm')}</button><button class="cbtn" data-act="share" data-p="${st.id}" aria-label="Share story">${ic('share','sm')}</button><button class="cbtn" data-act="save" data-p="${st.id}" aria-label="Save story" aria-pressed="${S.saved.has(st.id)}">${ic('bookmark','sm')}</button></div></div></div>`;
  $('#sv').classList.toggle('paused',!!SV.manual);
}
function svNext(){const st=STORIES[SV.g],n=Math.min(st.n,5);if(SV.s<n-1){SV.s++;svRender('next')}else{S.seenStory.add(st.id);svGroup(1)}}
function svPrev(){if(SV.s>0){SV.s--;svRender('prev')}else if(SV.g>0){svGroup(-1)}else svRender('init')}
function svGroup(d){const ng=SV.g+d;if(ng<0)return svRender('init');if(ng>=STORIES.length)return svClose();SV.g=ng;SV.s=0;svRender(d>0?'next':'prev')}
function svClose(){const o=$('#sv');if(o)o.remove();document.body.style.overflow='';SV.manual=false;if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}if(['home','stories'].includes(route.base))paint()}

/* ---------- motion behavior ---------- */
function setupMotion(){
  const sc=$('#reels');if(!sc)return;
  const reels=$$('.reel',sc);
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6){const i=+e.target.dataset.i;reels.forEach(r=>r.classList.toggle('active',r===e.target));e.target.classList.add('playing');S.mi=i;$$('.nu').forEach((n,k)=>n.classList.toggle('act',k===i))}})},{root:sc,threshold:[.6]});
  reels.forEach(r=>io.observe(r));
  if(S.pendingMotion!=null){const id=VIDEOS[S.pendingMotion].id;const t=reels.findIndex(r=>r.dataset.id===id);if(t>=0)sc.scrollTop=t*sc.clientHeight;S.pendingMotion=null}
  else if(S.mi)sc.scrollTop=S.mi*sc.clientHeight;
  sc.addEventListener('click',e=>{if(e.target.closest('button,a,.drawer,input'))return;const r=e.target.closest('.reel');r.classList.toggle('playing')});
  sc.addEventListener('dblclick',e=>{const r=e.target.closest('.reel');if(!r||e.target.closest('button,a,.drawer'))return;r.classList.add('playing');const id=r.dataset.id;S.react[id]=S.react[id]||'love';burst(r,'♥','#ff7a9c');refreshReel(id)});
  sc.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sc.scrollBy({top:(e.key==='ArrowDown'?1:-1)*sc.clientHeight,behavior:'smooth'})}if(e.key===' '&&e.target===sc){e.preventDefault();const a=$('.reel.active',sc);a&&a.classList.toggle('playing')}});
}

/* ---------- search suggestions ---------- */
function suggHTML(q){
  q=q.trim().toLowerCase();
  const row=(i,t,s,act)=>`<button class="sg" ${act}>${i}<span class="grow"><span class="t">${t}</span><br><span class="s">${s}</span></span></button>`;
  if(!q)return `<h6>Recent</h6>${['motion tokens','35mm film','Lisbon'].map(r=>row(`<span class="av" style="--s:34px;--h:200;border-radius:10px">${ic('search','sm')}</span>`,r,'Recent search',`data-act="topic" data-t="${r}"`)).join('')}<h6>Trending</h6>${TOPICS.slice(0,3).map(t=>row(`<span class="av" style="--s:34px;--h:150;border-radius:10px">${ic('trend','sm')}</span>`,t.t,t.p+' posts',`data-act="topic" data-t="${t.t}"`)).join('')}`;
  const m=s=>s.toLowerCase().includes(q);
  const ppl=USERS.slice(1).filter(u=>m(u.name+u.handle+u.role)).slice(0,3),cm=COMMS.filter(c=>m(c.name+c.tags.join(' '))).slice(0,2),tp=TOPICS.filter(t=>m(t.t)).slice(0,2),au=AUDIO.filter(a=>m(a.t+a.a)).slice(0,1),lc=PLACES.filter(p=>m(p.t)).slice(0,1);
  let h='';
  if(ppl.length)h+='<h6>People</h6>'+ppl.map(u=>row(av(u,34),u.name,'@'+u.handle,`data-href="profile-${u.id}"`)).join('');
  if(cm.length)h+='<h6>Communities</h6>'+cm.map(c=>row(`<span class="av" style="--s:34px;--h:${c.h};border-radius:10px">${c.name[0]}</span>`,c.name,K(c.m)+' members',`data-href="community-${c.id}"`)).join('');
  if(tp.length)h+='<h6>Topics</h6>'+tp.map(t=>row(`<span class="av" style="--s:34px;--h:150;border-radius:10px">${ic('hash','sm')}</span>`,t.t,t.p+' posts',`data-act="topic" data-t="${t.t}"`)).join('');
  if(au.length)h+='<h6>Audio</h6>'+au.map(a=>row(`<span class="av" style="--s:34px;--h:300;border-radius:10px">${ic('music','sm')}</span>`,a.t,a.a,`data-act="topic" data-t="${a.t}"`)).join('');
  if(lc.length)h+='<h6>Locations</h6>'+lc.map(p=>row(`<span class="av" style="--s:34px;--h:30;border-radius:10px">${ic('pin','sm')}</span>`,p.t,p.n,`data-act="topic" data-t="${p.t}"`)).join('');
  return (h||`<p class="muted" style="padding:14px">No instant matches. Press Enter to search everything.</p>`)+`<button class="sg" data-act="seeall" style="color:var(--accent);margin-top:6px">${ic('search','sm')}<span>See all results for “${esc(q)}”</span></button>`;
}
function openSugg(){const s=$('#sugg');s.innerHTML=suggHTML($('#q').value);s.hidden=false;$('#q').setAttribute('aria-expanded','true')}
function closeSugg(){const s=$('#sugg');if(s){s.hidden=true;$('#q').setAttribute('aria-expanded','false')}}
A.seeall=()=>{S.q=$('#q').value;S.stab='All';closeSugg();go('search')};

/* ---------- global events ---------- */
document.addEventListener('click',e=>{
  const h=e.target.closest('[data-href]');if(h){closeSugg();go(h.dataset.href);return}
  const el=e.target.closest('[data-act]');
  if(!e.target.closest('#menu,[data-act="menu"]')){const m=$('#menu');if(m&&m.innerHTML)m.innerHTML=''}
  if(!e.target.closest('#sbox'))closeSugg();
  if(!e.target.closest('.picker,[data-act="mreact"]'))$$('.bub .picker').forEach(p=>p.remove());
  if(!el)return;
  if(el.tagName==='A'&&el.getAttribute('href')&&el.getAttribute('href')!=='#home'){if(el.dataset.act==='close')closeModal();return}
  if(el.dataset.act==='pick'){if(!e.target.closest('button'))$('#fin').click();return}
  const f=A[el.dataset.act];if(f){if(el.tagName==='A')e.preventDefault();f(el,e);if(el.dataset.close&&el.dataset.act!=='copy')closeModal()}
});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='q'){S.q=t.value;openSugg();if(route.base==='search')paint();return}
  if(t.id==='cs'){S.convSearch=t.value;$('#clist').innerHTML=convList();return}
  if(t.dataset.c){C[t.dataset.c]=t.value;const nb=$('.sfoot .primary');if(nb){const ok=canNext();nb.style.opacity=ok?'':'.45';nb.style.pointerEvents=ok?'':'none'}return}
  if(t.dataset.copt!=null){C.opts[+t.dataset.copt]=t.value;const nb=$('.sfoot .primary');if(nb){const ok=canNext();nb.style.opacity=ok?'':'.45';nb.style.pointerEvents=ok?'':'none'}}
});
document.addEventListener('focusin',e=>{if(e.target.id==='q')openSugg()});
document.addEventListener('keydown',e=>{
  const t=e.target,typing=/INPUT|TEXTAREA|SELECT/.test(t.tagName);
  if(e.key==='Escape'){if($('#sv'))return svClose();if($('#ov'))return closeModal();closeSugg();const m=$('#menu');if(m)m.innerHTML=''}
  if(e.key==='Enter'&&t.id==='q'){S.q=t.value;S.stab='All';closeSugg();go('search');t.blur()}
  if(e.key==='Enter'&&t.id==='mi'){e.preventDefault();sendMsg()}
  if(e.key==='Enter'&&t.id==='svr'){A.svsend()}
  if(e.key==='Enter'&&t.matches('[data-cin]')){const b=t.parentNode.querySelector('[data-act="cpost"]');b&&b.click()}
  if(e.key==='/'&&!typing&&!$('#ov')&&!$('#sv')){e.preventDefault();$('#q').focus()}
  if($('#sv')&&!typing){if(e.key==='ArrowRight')svNext();if(e.key==='ArrowLeft')svPrev();if(e.key===' '){e.preventDefault();A.svpause()}}
  if($('#ov')&&e.key==='Tab'){const m=$('#ov');const f=$$('button:not([disabled]),input:not([hidden]),textarea,select,a[href],[tabindex="0"]',m).filter(x=>x.offsetParent!==null);if(f.length){const a=f[0],b=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}}}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.card.disc')){e.preventDefault();e.target.click()}});

/* ---------- boot ---------- */
applyTheme();
drawChrome();
route_();
