{
const $=s=>document.querySelector(s);
/* polices chargées d'ici : dans la page, un réseau lent laissait l'écran vide */
{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600;700&display=swap';document.head.append(l)}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=JSON.parse($('#carnet').textContent);
const EX=H.exercises.map(e=>e[0]);
const SE=H.seances;
const COLORS=['#1f5fd6','#8b5cf6','#e8b400','#1f9d55','#e46a12','#0e9bb0','#d946ef','#64748b'];
const store={members:[{id:'alex',name:'Alex',owner:true}],sessions:{}};
const st={me:null,members:{},logs:{},names:{},metric:'top',hlimit:15};
const toast=(m,ms)=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),ms||2600)};
const undoable=(m,old)=>{toast(m,7000);const b=document.createElement('button');b.type='button';b.textContent='Annuler';b.onclick=()=>{draft=JSON.parse(old);openPick=null;persist();renderSheet();toast('Rétabli')};$('#toast').append(b)};
const status=(m,warn)=>{$('#status').innerHTML=m?`<div class="note${warn?' warn':''}">${esc(m)}</div>`:''};
const fmtD=d=>new Date(d+'T12:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});
const today=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const kg=v=>v==null||v===''?'':String(typeof v==='number'?Math.round(v*100)/100:v).replace('.',',');
/* 1 rep = vrai max ; sinon Epley, seulement jusqu'à 12 reps (au-delà la formule surestime) */
const e1=(r,w)=>!w?0:r===1?w:r<=12?w*(1+r/30):0;
const setTxt=s=>s[1]!=null?`${kg(s[0])} × ${kg(s[1])} kg`:`${kg(s[0])} reps`;
const r1=v=>Math.round(v*10)/10;

/* équipement Basic-Fit (Matrix) : piles en livres, étiquetées en kg */
const range=(a,b,s)=>{const o=[];for(let v=a;v<=b+1e-9;v+=s)o.push(r1(v));return o};
const EQ={
 machine:{label:'Pile machine',hint:'plaques de 15 lb',opts:[4.5,...range(25,340,15).map(lb=>Math.round(lb*.4536))],adds:true},
 cable:{label:'Pile poulie',hint:'plaques de 5 lb',opts:[...new Set(range(5,220,5).flatMap(lb=>[r1(lb*.45),Math.ceil(r1(lb*.45))]))] /* valeur exacte et valeur arrondie au supérieur, comme affiché en salle */,adds:true},
 plate:{label:'Disques par côté',hint:'disques 1,25 à 25 kg',opts:range(0,120,2.5),adds:false},
 dumbbell:{label:'Haltère',hint:'par main',opts:[...range(1,10,1),...range(12,50,2)],adds:false},
 barbell:{label:'Barre (total)',hint:'barre 20 kg + disques',opts:range(20,200,2.5),adds:false},
 body:{label:'Lest',hint:'poids du corps + lest',opts:range(2.5,40,2.5),adds:false,pdc:true}
};
const ADDS=[2,5,10,20];
/* illustrations : free-exercise-db (domaine public), départ / arrivée */
const IMG={"Élévations latérales": "Cable_Seated_Lateral_Raise", "Développé militaire machine": "Leverage_Shoulder_Press", "Développé militaire machine guidée": "Leverage_Shoulder_Press", "Développé militaire haltères": "Dumbbell_Shoulder_Press", "Face pull": "Face_Pull", "Butterfly arrière": "Reverse_Machine_Flyes", "Oiseau (haltères)": "Seated_Bent-Over_Rear_Delt_Raise", "Shrugs (trapèzes)": "Dumbbell_Shrug", "Avant-bras": "Palms-Up_Barbell_Wrist_Curl_Over_A_Bench", "Pompes": "Pushups", "Hack squat": "Hack_Squat", "Leg curl allongé": "Lying_Leg_Curls", "Leg curl assis": "Seated_Leg_Curl", "Leg extension": "Leg_Extensions", "Soulevé de terre jambes tendues haltères": "Stiff-Legged_Dumbbell_Deadlift", "Soulevé de terre jambes tendues barre": "Stiff-Legged_Barbell_Deadlift", "Soulevé de terre jambes tendues (step)": "Stiff-Legged_Barbell_Deadlift", "Mollets": "Standing_Calf_Raises", "Abducteurs": "Thigh_Abductor", "Adducteurs": "Thigh_Adductor", "Squat barre": "Barbell_Squat", "Abdos machine": "Ab_Crunch_Machine", "Chest press": "Chest_Press_Seated_illu", "Chest press incliné": "Leverage_Incline_Chest_Press", "Chest press poids libre": "Leverage_Chest_Press", "Développé couché barre": "Bench_Press_Barbell_illu", "Développé couché haltères": "Bench_Dumbbell_illu", "Butterfly (pec deck)": "Pec_Deck_illu", "Pushdown triceps poulie": "Triceps_Pushdown", "Extension triceps nuque": "Cable_Rope_Overhead_Triceps_Extension", "Dips machine": "Dip_Machine", "Supine press": "Close-Grip_Barbell_Bench_Press", "Lat pulldown": "Wide-Grip_Lat_Pulldown", "Pull-over poulie": "Straight-Arm_Pulldown", "Rowing assis": "Seated_Cable_Rows", "Tractions": "Pullups", "Curl poulie (dos à la poulie)": "Standing_Biceps_Cable_Curl", "Curl marteau": "Hammer_Curls", "Curl incliné haltères": "Incline_Dumbbell_Curl", "Curl machine": "Machine_Bicep_Curl", "Curl coude bloqué": "Preacher_Curl", "Curl debout": "Dumbbell_Bicep_Curl", "Curl inversé": "Reverse_Barbell_Curl", "Leg press": "Leg_Press", "Relevé d'avant-bras": "Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench"};
const PP={alex:'pp/alex.jpg',deyan:'pp/deyan.jpg',sael:'pp/sael.jpg'};
const ava=u=>PP[u]?`<img src="${PP[u]}" alt="">`:esc(nameOf(u)[0]||'?');
const imgOf=n=>IMG[n]?`ex/${IMG[n]}.jpg`:`img/${typeOf(n)}.svg`; /* photos d'exos (free-exercise-db, domaine public) hébergées sur le site, sinon illustration */
/* photos hors git (pp/, ex/, cover.jpg) : si absente, avatar générique, illustration du type d'exercice ou couverture masquée, jamais d'image cassée */
document.addEventListener('error',e=>{const i=e.target,s=i.tagName==='IMG'?i.getAttribute('src')||'':'';if(s==='cover.jpg'){i.hidden=true;return;}if(!/^(pp|ex)\//.test(s))return;const m=s.match(/^ex\/(.+)\.jpg$/),n=m&&Object.keys(IMG).find(k=>IMG[k]===m[1]);i.src=m?`img/${n?typeOf(n):'body'}.svg`:'img/avatar.svg';},true);
const TYPE={'Élévations latérales':'cable','Face pull':'cable','Pushdown triceps poulie':'cable','Extension triceps nuque':'cable','Curl poulie (dos à la poulie)':'cable','Pull-over poulie':'cable',
 'Hack squat':'plate','Chest press poids libre':'plate','Développé militaire machine guidée':'plate',
 'Développé militaire haltères':'dumbbell','Oiseau (haltères)':'dumbbell','Développé couché haltères':'dumbbell','Curl incliné haltères':'dumbbell','Curl marteau':'dumbbell','Curl debout':'dumbbell','Curl coude bloqué':'dumbbell','Soulevé de terre jambes tendues haltères':'dumbbell','Shrugs (trapèzes)':'dumbbell',
 'Développé couché barre':'barbell','Squat barre':'barbell','Soulevé de terre jambes tendues barre':'barbell','Soulevé de terre jambes tendues (step)':'barbell','Avant-bras':'barbell','Curl inversé':'barbell','Supine press':'barbell','Échauffement':'barbell',
 'Tractions':'body','Pompes':'body','Leg press':'machine',"Relevé d'avant-bras":'dumbbell'};
const typeOf=n=>TYPE[n]||(/poulie|c[âa]ble|face pull/i.test(n)?'cable':/halt[èe]re/i.test(n)?'dumbbell':/barre|squat/i.test(n)?'barbell':/traction|pompe/i.test(n)?'body':/par c[ôo]t[ée]|hack|poids libre/i.test(n)?'plate':'machine');
const subsets=(()=>{const o=[];for(let m=1;m<16;m++)o.push(ADDS.filter((_,i)=>m>>i&1));return o.filter(s=>s.length<=2).sort((a,b)=>a.length-b.length)})();
/* retrouve pile + plaques ajoutées à partir d'une charge notée (ex. 81 = 79 + 2) */
function decompose(w,t){const q=EQ[t];if(w==null||w==='')return{base:null,add:[]};w=+w;
 const near=v=>q.opts.find(o=>Math.abs(o-v)<.01); /* exact : arrondir au cran voisin changeait la charge notée et créait de faux records */
 if(near(w)!=null)return{base:near(w),add:[]};
 if(q.adds)for(const s of subsets){const b=near(w-s.reduce((a,c)=>a+c,0));if(b!=null)return{base:b,add:s}}
 return{base:w,add:[]}}
const optsFor=n=>{const t=typeOf(n),q=EQ[t];const o=q.opts.slice();const seen=new Set();
 for(const u of Object.keys(st.logs))for(const s of st.logs[u]||[])for(const e of s.ex)if(e.n===n)for(const x of e.sets)if(x[1]!=null&&!seen.has(x[1])){seen.add(x[1]);const d=decompose(x[1],t);if(d.base===x[1]&&!o.some(v=>Math.abs(v-x[1])<.35))o.push(x[1])}
 return o.sort((a,b)=>a-b)};
/* réglages machine : on garde les "pos N" notés par chacun */
const posTxt=d=>{const m=String(d||'').match(/pos\s*-?\d+/gi);return m?[...new Set(m.map(x=>x.toLowerCase().replace(/\s+/g,' ')))].join(' et '):''};
const lastPos=(u,n)=>{const a=sessOf(u);for(let i=a.length-1;i>=0;i--)for(const e of a[i].ex)if(e.n===n){const p=posTxt(e.d);if(p)return p}return ''};
const ICO={machine:'<path d="M4 3v18M20 3v18M4 4h16M12 4v7"/><rect x="8.5" y="11" width="7" height="2.2"/><rect x="8.5" y="14.5" width="7" height="2.2"/><rect x="8.5" y="18" width="7" height="2.2"/>',
 cable:'<path d="M5 3v18M5 4h9"/><circle cx="16" cy="5" r="2"/><path d="M18 5v10M15 15h6M3 21h4"/>',
 dumbbell:'<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>',
 barbell:'<path d="M2 12h20M5 7v10M8 8.5v7M16 8.5v7M19 7v10"/>',
 plate:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v2M12 18v2"/>',
 body:'<circle cx="12" cy="5" r="2"/><path d="M12 7v7M7 10h10M12 14l-3 6M12 14l3 6"/>'};
const EQL={machine:'Machine à pile',cable:'Poulie',dumbbell:'Haltères',barbell:'Barre',plate:'Machine à disques',body:'Poids du corps'};
const eqChip=n=>{const t=typeOf(n);return `<span class="eqchip"><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[t]}</svg>${EQL[t]}</span>`};
const posLine=n=>{const ps=people().map(u=>[u,lastPos(u,n)]).filter(x=>x[1]);return `<div class="pos">${eqChip(n)}${ps.length?`<span>Réglages</span>`:''}${ps.map(([u,p])=>`<span class="pchip" style="--c:${colorOf(u)}"><b>${esc(nameOf(u))}</b> utilise ${esc(p)}</span>`).join('')}</div>`};
const total=s=>s.base==null?'':String(r1(s.base+(s.add||[]).reduce((a,c)=>a+c,0)));

/* people and sessions */
const ownerUid=()=>Object.keys(st.members).find(u=>st.members[u].owner)||'alex';
const people=()=>Object.keys(st.members);
const nameOf=u=>st.names[u]||'Pote';
const colorOf=u=>COLORS[people().indexOf(u)%COLORS.length];
/* liste triée gardée en mémoire (vidée par sync() à chaque changement) : avant, chaque appel retriait tout, des centaines de fois par écran */
const SO=new Map();const sessOf=u=>{if(!SO.has(u))SO.set(u,(st.logs[u]||[]).slice().sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:0));return SO.get(u)};
const exStats=(sess,n)=>{const e=sess.ex.filter(x=>x.n===n);if(!e.length)return null;let top=0,b=0,vol=0,bs=null,real=0,heavy=null;
 for(const x of e)for(const s of x.sets){const w=s[1]||0;if(w>top)top=w;if(s[0]===1&&w>real)real=w;const v=e1(s[0],s[1]);if(v>b){b=v;bs=s}if(!heavy||w>heavy[1]||(w===heavy[1]&&s[0]>heavy[0]))heavy=s;vol+=s[0]*(w||1)}
 return{top,e1:b,vol,bs:bs||heavy,real,heavy}};
/* record = plus lourd qu'avant en kg, ou même charge avec plus de reps (comparé aux séances d'avant cette date) */
const prevBest=(u,n,before)=>{let b=null;for(const s of sessOf(u)){if(s.date>=before)continue;for(const e of s.ex)if(e.n===n)for(const z of e.sets){const w=z[1]||0,r=z[0]||0;if(!w)continue;if(!b||w>b.kg+1e-9||(Math.abs(w-b.kg)<1e-9&&r>b.r))b={kg:w,r}}}return b};
const recSet=(sets,pb)=>{if(!pb)return null;let best=null;for(const z of sets){const r=+z[0]||0,w=+z[1]||0;if(!r||!w)continue;if(w>pb.kg+1e-9||(Math.abs(w-pb.kg)<1e-9&&r>pb.r)){if(!best||w>best[1]||(w===best[1]&&r>best[0]))best=[r,w]}}return best};
const recsOf=(u,s)=>{const o={};for(const e of s.ex){if(o[e.n])continue;const x=recSet(e.sets,prevBest(u,e.n,s.date));if(x)o[e.n]=x}return o};
const lastWith=(u,n,before)=>{const a=sessOf(u);for(let i=a.length-1;i>=0;i--){if(before&&a[i].date>=before)continue;const e=a[i].ex.find(x=>x.n===n);if(e)return{s:a[i],e}}return null};
const bestE1=(u,n)=>{let b=0;for(const s of sessOf(u)){const x=exStats(s,n);if(x&&x.e1>b)b=x.e1}return b};
const allEx=()=>{const s=new Set(EX);for(const u in st.logs)for(const x of st.logs[u])for(const e of x.ex)s.add(e.n);return[...s].filter(n=>n!=='Échauffement').sort((a,b)=>a.localeCompare(b,'fr'))};

/* draft sheet */
const DKEY='carnet-draft-'+(new URLSearchParams(location.search).get('u')||'_');
let draft=null;
try{draft=JSON.parse(localStorage.getItem(DKEY))}catch(e){}
const persist=()=>{try{localStorage.setItem(DKEY,JSON.stringify(draft))}catch(e){}};
const me=()=>st.me||ownerUid();
function fromTemplate(si){
 const se=SE[si];const mine=sessOf(me()).filter(s=>s.seance===se);
 const base=mine.length?mine[mine.length-1].ex.filter(e=>e.n!=='Échauffement').map(e=>[e.n,Math.max(3,e.sets.length)]):H.templates[si];
 const seen=new Set();
 draft={seance:se,date:today(),ex:base.filter(([n])=>!seen.has(n)&&seen.add(n)).map(([n,c])=>mkEx(n,c))};
 persist();renderSheet();
}
function mkSet(w,t){const d=decompose(w,t);const s={r:'',base:d.base,add:d.add};s.kg=total(s);return s}
function mkEx(n,c=3){const t=typeOf(n);const l=lastWith(me(),n);const sets=[];const work=l?l.e.sets.filter(x=>x[0]!==1):[];const pool=work.length?work:(l?l.e.sets:[]);
 for(let i=0;i<c;i++){const ls=pool[Math.min(i,pool.length-1)];sets.push(mkSet(ls?ls[1]:null,t))}return{n,d:lastPos(me(),n),sets}}
const hasReps=d=>!!d&&!!d.ex&&d.ex.some(x=>x.sets.some(s=>+s.r>0));
if(!draft||!draft.ex)draft={seance:SE[0],date:today(),ex:[]};
if(!draft.edit&&!draft.fresh&&!draft.past&&!hasReps(draft))draft.date=today(); /* feuille vide d'un autre jour : on repart à aujourd'hui */
/* modifier une ancienne séance met la feuille en cours de côté ; elle revient ensuite */
const nextDraft=()=>{let d=null;try{d=JSON.parse(localStorage.getItem(DKEY+'-cote'));localStorage.removeItem(DKEY+'-cote')}catch(_){}return d&&d.ex?d:{seance:draft.seance,date:today(),ex:[]}};
/* après Épaules vient Jambes, etc. */
const nextSe=d=>{const p=sessOf(me()).filter(s=>(!d||s.date<d)&&s.seance!=='Abdos').pop(),R=SE.filter(x=>x!=='Abdos'),i=p?R.indexOf(p.seance):-1;return Math.max(0,SE.indexOf(i<0?R[0]:R[(i+1)%R.length]))};
for(const e of draft.ex)for(const s of e.sets)if(!('base' in s)){const d=decompose(s.kg,typeOf(e.n));s.base=d.base;s.add=d.add}
let openPick=null;

function renderTpl(){$('#tpl').innerHTML=SE.map((s,i)=>`<button class="chip" data-si="${i}" aria-pressed="${draft.seance===s}">${esc(s)}</button>`).join('')}
function editBar(){let el=$('#editbar');if(!el){el=document.createElement('div');el.id='editbar';$('#v-seance').prepend(el)}
 if(draft&&draft.edit){el.innerHTML=`<div class="note warn" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">✏️ Tu modifies la séance du <b>${esc(fmtD(draft.date))}</b>${draft.edit.u!==store.who?` de ${esc(nameOf(draft.edit.u))}`:''}. Enregistre pour remplacer l'ancienne version (elle reste dans le journal).<button class="ghost" id="editcancel">Annuler</button></div>`;$('#save').textContent='Enregistrer les modifications'}
 else{el.innerHTML=hasReps(draft)&&!draft.past&&draft.date<today()?`<div class="note warn">Séance commencée ${esc(fmtD(draft.date))} : vérifie la date avant d'enregistrer.</div>`:'';if(!$('#save').disabled)$('#save').textContent=saveTxt()}}
const saveTxt=()=>draft.edit?'Enregistrer les modifications':mode==='server'&&store.who&&st.me&&store.who!==st.me?`Enregistrer pour ${nameOf(st.me)}`:'Enregistrer la séance';
const count=()=>{const a=draft.ex.flatMap(e=>e.sets);$('#savecount').textContent=a.length?`${a.filter(s=>+s.r>0).length}/${a.length} séries`:''};
document.addEventListener('click',e=>{if(e.target.id==='editcancel'){draft=nextDraft();persist();renderSheet();toast('Modification annulée')}});
/* la feuille est réécrite à chaque action : on rend le focus au même bouton ou champ */
function focusKey(){const a=document.activeElement;if(!a)return null;if(a.closest('#tpl'))return`#tpl [data-si="${a.dataset.si}"]`;const c=a.closest('#sheet [data-ei]');if(!c)return null;const t=a.closest('[data-si]'),d=a.dataset;
 return`#sheet [data-ei="${c.dataset.ei}"] ${t?`[data-si="${t.dataset.si}"] `:''}`+(d.f?`[data-f="${d.f}"]`:d.act?`[data-act="${d.act}"]${d.v!=null?`[data-v="${d.v}"]`:''}`:'.exim')}
function refocus(k){if(!k||document.activeElement!==document.body)return;const n=$(k)||$(k.replace(/(\[data-ei="\d+"\]).*/,'$1 [data-act="addset"]'));if(n){n.focus({preventScroll:true});if(n.matches('input')){const v=n.value.length;try{n.setSelectionRange(v,v)}catch(_){}}}}
function renderSheet(){if(draft&&draft.fresh){const d=draft.date,si=Math.max(0,SE.indexOf(draft.seance));fromTemplate(si);draft.date=d;draft.past=1;persist();return renderSheet()}const fk=focusKey();editBar();count();
 renderTpl();$('#date').value=draft.date||today();
 if(!draft.ex.length){$('#sheet').innerHTML='<div class="note">Choisis une séance au-dessus pour charger tes exercices habituels, ou ajoute-les un par un.</div>';renderRecap();refocus(fk);return}
 $('#sheet').innerHTML=draft.ex.map((e,ei)=>{
  const l=lastWith(me(),e.n,draft.date);const best=bestE1(me(),e.n);
  const prs=recSet(e.sets.filter(s=>+s.r>0).map(s=>[+s.r,s.kg===''?null:+s.kg]),prevBest(me(),e.n,draft.date||today()));const pr=!!prs;
  const im=imgOf(e.n);
  return `<div class="card${pr?' pr':''}" data-ei="${ei}"><div class="top2${im?' hasimg':''}"><div>
   <div class="ehead"><input class="n" value="${esc(e.n)}" aria-label="Exercice" data-f="n"></div>
   <input class="d" value="${esc(e.d)}" placeholder="${l&&l.e.d?esc('Avant : '+l.e.d):'Réglage, position, notes…'}" aria-label="Notes" data-f="d" style="width:100%;margin-top:4px">
   <div class="last">${l?`Dernière fois (${esc(fmtD(l.s.date))}) : ${esc(l.e.sets.map(setTxt).join(' · '))}`:'Première fois sur cet exercice'}${pr?`<span class="badge">🏆 Record ${esc(setTxt(prs))}</span>`:''}</div>${posLine(e.n)}</div>
   ${im?`<button class="exim" data-zoom="${esc(im)}" aria-label="Agrandir l'illustration de ${esc(e.n)}"><img src="${esc(im)}" alt="${esc(e.n)} : ${esc(EQL[typeOf(e.n)])}" loading="lazy"></button>`:''}</div>
   <div class="sets">${e.sets.map((s,si)=>{const ls=l&&l.e.sets[si];const t=typeOf(e.n),q=EQ[t];const open=openPick===ei+'-'+si;
    const wl=s.base==null?(q.pdc?'Poids du corps':'Charge'):`${kg(total(s))} kg`;
    const det=s.base==null?'':(s.add&&s.add.length?`${kg(s.base)} + ${s.add.join(' + ')}`:(t==='plate'?'par côté':t==='dumbbell'?'par main':''));
    return `<div class="set" data-si="${si}"><span class="i">${si+1}</span>
    <label><input inputmode="numeric" enterkeyhint="next" data-f="r" value="${esc(s.r)}" placeholder="${ls?esc(kg(ls[0])):''}" aria-label="Reps série ${si+1}"><span>reps</span></label>
    <button class="wbtn${open?' open':''}${s.base==null?' empty':''}" data-act="pick" aria-expanded="${open}" aria-label="Charge série ${si+1} : ${esc(wl)}${det?` (${esc(det)})`:''}"><b>${esc(wl)}</b>${det?`<small>${esc(det)}</small>`:''}</button>
    <button class="ghost" data-act="rmset" aria-label="Retirer la série">✕</button>
    ${open?pickerHTML(e.n,s):''}</div>`}).join('')}</div>
   <div class="row xrow"><button data-act="addset">+ Série</button>${l?`<button data-act="same">Comme la dernière fois</button>`:''}<div class="eact"><button class="ghost mv" data-act="up" aria-label="Monter ${esc(e.n)}" title="Monter"${ei===0?' disabled':''}>▲</button><button class="ghost mv" data-act="down" aria-label="Descendre ${esc(e.n)}" title="Descendre"${ei===draft.ex.length-1?' disabled':''}>▼</button><button class="ghost" data-act="rmex" aria-label="Retirer l'exercice">Retirer</button></div></div></div>`}).join('');
 renderRecap();refocus(fk);
}
function pickerHTML(n,s){const t=typeOf(n),q=EQ[t];const tot=total(s);
 return `<div class="pick" role="group" aria-label="Choix de la charge">
  <div class="ph"><b>${esc(q.label)}</b> <span class="mutd">${esc(q.hint)}</span></div>
  <div class="opts">${q.pdc?`<button class="opt${s.base==null?' on':''}" data-act="base" data-v="">PDC</button>`:''}${optsFor(n).map(v=>`<button class="opt${s.base!=null&&Math.abs(s.base-v)<.01?' on':''}" data-act="base" data-v="${v}" aria-pressed="${s.base!=null&&Math.abs(s.base-v)<.01}">${kg(v)}</button>`).join('')}</div>
  ${q.adds?`<div class="ph"><b>Plaques en plus</b> <span class="mutd">ajoutées sur la machine</span></div><div class="adds">${ADDS.map(a=>`<button class="opt add${(s.add||[]).includes(a)?' on':''}" data-act="add" data-v="${a}" aria-pressed="${(s.add||[]).includes(a)}">+${a}</button>`).join('')}</div>`:''}
  <div class="pf"><span class="tot">${tot?`${kg(tot)} kg`:'Poids du corps'}</span>
   <label class="other">Autre <input inputmode="decimal" data-f="kg" value="" placeholder="kg" aria-label="Autre charge"></label>
   <button data-act="all">Toutes les séries</button><button class="go" data-act="ok">OK</button></div>
 </div>`}
function renderRecap(){
 const mine=sessOf(me()).filter(s=>s.seance===draft.seance);const l=mine[mine.length-1];
 $('#recap').innerHTML=l?`<b style="color:var(--ink)">${esc(l.seance)} · ${esc(fmtD(l.date))}</b><ul style="margin:6px 0 0;padding-left:18px">${l.ex.map(e=>`<li>${esc(e.n)} : ${esc(e.sets.map(setTxt).join(', '))}</li>`).join('')}</ul>`:'Pas encore de séance de ce type.';
}
$('#tpl').addEventListener('click',e=>{const b=e.target.closest('[data-si]');if(!b)return;const si=+b.dataset.si;if(hasReps(draft)&&!b.dataset.sure){b.dataset.sure=1;setTimeout(()=>delete b.dataset.sure,4000);toast('Feuille en cours : appuie encore pour la remplacer');return}const old=JSON.stringify(draft),had=hasReps(draft);fromTemplate(si);if(had)undoable('Feuille remplacée',old)});
$('#date').addEventListener('change',e=>{draft.date=e.target.value;draft.past=1;persist();renderSheet()});
$('#clear').addEventListener('click',()=>{if(!draft.ex.length)return;const old=JSON.stringify(draft);draft={seance:draft.seance,date:today(),ex:[]};openPick=null;persist();renderSheet();undoable('Feuille vidée',old)});
$('#sheet').addEventListener('input',e=>{const c=e.target.closest('[data-ei]');if(!c)return;const ex=draft.ex[+c.dataset.ei];const f=e.target.dataset.f;
 if(f==='kg')return;
 if(f==='n'||f==='d')ex[f]=e.target.value;else{const r=e.target.closest('[data-si]');ex.sets[+r.dataset.si][f]=e.target.value.replace(',','.')}persist();count();
 clearTimeout(renderSheet.t);if(f==='r')renderSheet.t=setTimeout(()=>{const a=document.activeElement;if(a&&a.closest('#sheet')&&a.matches('input')&&a.dataset.f!=='r')return;renderSheet()},900)});
$('#sheet').addEventListener('change',e=>{const f=e.target.dataset.f;if(f==='n'){setTimeout(renderSheet,300);return}
 if(f==='kg'){const c=e.target.closest('[data-ei]'),r=e.target.closest('[data-si]');const v=parseFloat(e.target.value.replace(',','.'));if(!c||!r||isNaN(v))return;if(v<0||v>=1000){e.target.value='';toast('Charge entre 0 et 999 kg');return}const s=draft.ex[+c.dataset.ei].sets[+r.dataset.si];s.base=v;s.add=[];s.kg=total(s);persist();
  /* pas de renderSheet ici : il avalait le tap sur « OK » ou « Toutes les séries » */
  r.querySelector('.wbtn b').textContent=r.querySelector('.tot').textContent=`${kg(v)} kg`;r.querySelector('.wbtn small')?.remove()}});
$('#sheet').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.f==='kg'){e.target.blur();openPick=null;renderSheet()}
 if(e.key==='Enter'&&e.target.dataset.f==='r'){e.preventDefault();const L=[...document.querySelectorAll('#sheet [data-f="r"]')],n=L[L.indexOf(e.target)+1];if(n)n.focus();else e.target.blur()}
if(e.key==='Escape'&&openPick){openPick=null;renderSheet()}});
$('#sheet').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const c=b.closest('[data-ei]');const ei=+c.dataset.ei;const ex=draft.ex[ei];
 const row=b.closest('[data-si]');const si=row?+row.dataset.si:-1;const s=row?ex.sets[si]:null;const act=b.dataset.act,old=JSON.stringify(draft);
 if(act==='rmex'){const x=draft.ex.splice(ei,1)[0];openPick=null;undoable(`${x.n} retiré`,old)}
 if(act==='up'||act==='down'){const to=ei+(act==='up'?-1:1);if(to<0||to>=draft.ex.length)return;const m=draft.ex.splice(ei,1)[0];draft.ex.splice(to,0,m);openPick=null;persist();renderSheet();
  const card=$(`#sheet [data-ei="${to}"]`);if(card){card.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});const nb=card.querySelector(`[data-act="${act}"]:not([disabled])`)||card.querySelector('[data-act="up"],[data-act="down"]');if(nb)nb.focus({preventScroll:true});card.classList.add('moved');setTimeout(()=>card.classList.remove('moved'),600)}return}
 if(act==='addset'){const p=ex.sets[ex.sets.length-1];ex.sets.push(p?{r:'',base:p.base,add:(p.add||[]).slice(),kg:p.kg}:mkSet(null,typeOf(ex.n)))}
 if(act==='rmset'){ex.sets.splice(si,1);openPick=null;undoable('Série retirée',old)}
 if(act==='same'){const l=lastWith(me(),ex.n,draft.date);if(l)ex.sets.forEach((x,i)=>{const z=l.e.sets[i];if(z&&!(+x.r>0))x.r=String(z[0])})}
 if(act==='pick'){const k=ei+'-'+si;openPick=openPick===k?null:k}
 if(act==='base'){s.base=b.dataset.v===''?null:+b.dataset.v;if(s.base==null)s.add=[];s.kg=total(s)}
 if(act==='add'){const v=+b.dataset.v;s.add=s.add||[];s.add=s.add.includes(v)?s.add.filter(x=>x!==v):[...s.add,v].sort((x,y)=>x-y);if(s.base==null)s.base=0;s.kg=total(s)}
 if(act==='all'){for(const x of ex.sets){x.base=s.base;x.add=(s.add||[]).slice();x.kg=total(x)}openPick=null;toast('Charge appliquée à toutes les séries')}
 if(act==='ok')openPick=null;
 persist();renderSheet();
 if(act==='pick'&&openPick){const o=document.querySelector('.pick .opts'),on=o&&o.querySelector('.on');if(on)o.scrollTop=on.offsetTop-o.offsetTop-o.clientHeight/2+20}});
/* catalogue des machines et exos courants Basic-Fit (Matrix / Technogym, poids libres, zone fonctionnelle) : proposés dans « Ajouter un exercice » même si personne ne les a encore faits */
const CAT=[
 ['Élévations latérales haltères','Épaules','dumbbell'],['Élévations latérales machine','Épaules','machine'],['Élévations frontales haltères','Épaules','dumbbell'],['Élévations frontales poulie','Épaules','cable'],
 ['Développé Arnold haltères','Épaules','dumbbell'],['Développé militaire barre','Épaules','barbell'],['Développé militaire Smith','Épaules','barbell'],['Rowing menton barre','Épaules','barbell'],['Oiseau poulie (vis-à-vis)','Épaules','cable'],
 ['Écarté poulie (vis-à-vis)','Pectoraux','cable'],['Écarté poulie basse','Pectoraux','cable'],['Écarté haltères','Pectoraux','dumbbell'],['Développé incliné haltères','Pectoraux','dumbbell'],['Développé incliné barre','Pectoraux','barbell'],
 ['Développé couché Smith','Pectoraux','barbell'],['Développé incliné Smith','Pectoraux','barbell'],['Chest press décliné','Pectoraux','machine'],['Dips (barres parallèles)','Pectoraux','body'],['Pull-over haltère','Pectoraux','dumbbell'],
 ['Tirage bras tendus poulie','Dos','cable'],['Tirage vertical prise serrée','Dos','machine'],['Tirage vertical unilatéral poulie','Dos','cable'],['Rowing machine (appui pectoral)','Dos','machine'],['Rowing poulie unilatéral','Dos','cable'],
 ['Rowing T-bar','Dos','plate'],['Tractions assistées (machine)','Dos','machine'],['Extensions lombaires (banc)','Dos','body'],['Lombaires machine','Dos','machine'],
 ['Curl pupitre barre EZ','Biceps','barbell'],['Curl pupitre machine','Biceps','machine'],['Curl poulie basse','Biceps','cable'],['Curl concentré haltère','Biceps','dumbbell'],['Curl barre EZ','Biceps','barbell'],['Curl poulie haute (vis-à-vis)','Biceps','cable'],
 ['Barre au front (EZ)','Triceps','barbell'],['Développé couché prise serrée','Triceps','barbell'],['Extension triceps machine','Triceps','machine'],['Kickback haltère','Triceps','dumbbell'],['Extension triceps haltère (nuque)','Triceps','dumbbell'],['Pushdown corde','Triceps','cable'],['Dips assistés (machine)','Triceps','machine'],
 ['Curl inversé barre','Avant-bras','barbell'],['Shrugs barre','Trapèzes','barbell'],
 ['Fentes haltères','Jambes','dumbbell'],['Fentes bulgares haltères','Jambes','dumbbell'],['Goblet squat haltère','Jambes','dumbbell'],['Squat Smith','Jambes','barbell'],['Hip thrust barre','Jambes','barbell'],['Machine fessiers (glute)','Jambes','machine'],
 ['Kickback fessiers poulie','Jambes','cable'],['Mollets assis','Jambes','machine'],['Mollets à la presse','Jambes','machine'],['Presse à cuisses horizontale','Jambes','machine'],['Soulevé de terre sumo','Jambes','barbell'],
 ['Crunch poulie (à genoux)','Abdos','cable'],['Relevé de jambes (chaise romaine)','Abdos','body'],['Gainage planche','Abdos','body'],['Rotation du buste machine','Abdos','machine'],['Roue abdominale','Abdos','body']
];
const CATIMG={'Tirage bras tendus poulie':'Straight-Arm_Pulldown','Tirage vertical prise serrée':'Wide-Grip_Lat_Pulldown','Curl pupitre barre EZ':'Preacher_Curl','Curl pupitre machine':'Preacher_Curl','Curl poulie basse':'Standing_Biceps_Cable_Curl',
 'Développé couché prise serrée':'Close-Grip_Barbell_Bench_Press','Curl inversé barre':'Reverse_Barbell_Curl','Pushdown corde':'Triceps_Pushdown','Tractions assistées (machine)':'Pullups','Dips assistés (machine)':'Dip_Machine','Dips (barres parallèles)':'Dip_Machine',
 'Crunch poulie (à genoux)':'Ab_Crunch_Machine','Squat Smith':'Barbell_Squat','Développé couché Smith':'Barbell_Bench_Press_-_Medium_Grip','Mollets à la presse':'Leg_Press','Presse à cuisses horizontale':'Leg_Press','Rowing poulie unilatéral':'Seated_Cable_Rows','Rowing machine (appui pectoral)':'Seated_Cable_Rows'};
for(const[n,,t]of CAT){if(!(n in TYPE))TYPE[n]=t;if(CATIMG[n]&&!IMG[n])IMG[n]=CATIMG[n]}
const exPool=()=>{const s=new Set(allEx());for(const[n]of CAT)s.add(n);return[...s]};
const CATG=Object.fromEntries(CAT.map(c=>[c[0],c[1]]));
/* ajout d'exercice : suggestions sans tenir compte des majuscules ni des accents */
const fold=t=>String(t).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const exMatches=q=>{const f=fold(q);if(!f)return[];const w=f.split(' ');const cnt={};for(const x of sessOf(me()))for(const e of x.ex)cnt[e.n]=(cnt[e.n]||0)+1;
 return exPool().map(n=>{const k=fold(n);if(!w.every(p=>k.includes(p)))return null;return{n,sc:(k===f?0:k.startsWith(f)?1:k.split(' ').some(t=>t.startsWith(w[0]))?2:3)*1e4-(cnt[n]||0),c:cnt[n]||0}}).filter(Boolean).sort((a,b)=>a.sc-b.sc||a.n.localeCompare(b.n,'fr')).slice(0,8)};
let sugSel=-1,sugList=[];
const hl=(n,q)=>{const w=fold(q).split(' ').filter(Boolean);const k=[...n].map(c=>fold(c)||' ');const on=new Array(n.length).fill(false);const kk=k.join('');for(const p of w){let i=kk.indexOf(p);if(i>=0)for(let j=i;j<i+p.length;j++)on[j]=true}let r='',m=false;[...n].forEach((c,i)=>{if(on[i]&&!m){r+='<mark>';m=true}if(!on[i]&&m){r+='</mark>';m=false}r+=esc(c)});return r+(m?'</mark>':'')};
const closeSug=()=>{const u=$('#exsug');u.hidden=true;u.innerHTML='';sugSel=-1;sugList=[];$('#newex').setAttribute('aria-expanded','false')};
const drawSug=()=>{const q=$('#newex').value,u=$('#exsug');if(!fold(q)){closeSug();return}sugList=exMatches(q);const exact=sugList.some(o=>fold(o.n)===fold(q));
 u.innerHTML=sugList.map((o,i)=>`<li role="option" data-i="${i}" aria-selected="${i===sugSel}">${imgOf(o.n)?`<img src="${esc(imgOf(o.n))}" alt="">`:''}<b>${hl(o.n,q)}</b>${o.c?`<small>${plu(o.c,'fois','fois')}</small>`:CATG[o.n]?`<small>${esc(CATG[o.n])} · nouveau</small>`:''}</li>`).join('')+(exact?'':`<li role="option" class="new" data-i="new" aria-selected="${sugSel===sugList.length}">+ Nouvel exercice « ${esc(q.trim())} »</li>`);
 u.hidden=false;$('#newex').setAttribute('aria-expanded','true')};
const pushEx=n=>{draft.ex.push(mkEx(n));$('#newex').value='';closeSug();persist();renderSheet();toast(`${n} ajouté`)};
const addEx=()=>{const v=$('#newex').value.trim();if(!v)return;const f=fold(v);const L=exMatches(v);
 if(sugSel>=0&&sugSel<sugList.length)return pushEx(sugList[sugSel].n);
 const ex=exPool().find(n=>fold(n)===f);if(ex)return pushEx(ex);
 if(sugSel===sugList.length&&sugList.length)return pushEx(v);
 if(L.length===1)return pushEx(L[0].n);
 if(L.length>1){drawSug();toast('Choisis dans la liste, ou « + Nouvel exercice »');return}
 pushEx(v)};
$('#addex').addEventListener('click',addEx);
$('#newex').addEventListener('input',()=>{sugSel=-1;drawSug()});
$('#newex').addEventListener('focus',drawSug);
$('#newex').addEventListener('keydown',e=>{const n=sugList.length+($('#exsug').querySelector('.new')?1:0);
 if(e.key==='ArrowDown'&&n){e.preventDefault();sugSel=(sugSel+1)%n;drawSug()}
 else if(e.key==='ArrowUp'&&n){e.preventDefault();sugSel=(sugSel-1+n)%n;drawSug()}
 else if(e.key==='Escape')closeSug();
 else if(e.key==='Enter'){e.preventDefault();addEx()}});
$('#exsug').addEventListener('pointerdown',e=>e.preventDefault());
$('#exsug').addEventListener('click',e=>{const li=e.target.closest('li');if(!li)return;if(li.dataset.i==='new')pushEx($('#newex').value.trim());else pushEx(sugList[+li.dataset.i].n)});
document.addEventListener('click',e=>{if(!e.target.closest('.addrow'))closeSug()});

$('#save').addEventListener('click',async()=>{
 if(readOnly()){toast('Lecture seule : tu ne peux noter que sur ta page');return}
 const ex=draft.ex.map(e=>({n:e.n.trim(),d:e.d.trim(),sets:e.sets.filter(s=>+s.r>0).map(s=>{const k=total(s);return[+s.r,k===''?null:+k]})})).filter(e=>e.n&&e.sets.length);
 if(!ex.length){toast('Remplis au moins une série (reps)');return}
 const b=$('#save'),vide=draft.ex.reduce((a,e)=>a+e.sets.filter(s=>!(+s.r>0)).length,0);
 if(vide&&!b.dataset.sure){b.dataset.sure=1;setTimeout(()=>delete b.dataset.sure,6000);toast(`${vide>1?vide+' séries sans reps ne seront pas notées':'1 série sans reps ne sera pas notée'}. Appuie encore pour enregistrer.`,6000);return}
 delete b.dataset.sure;$('#saveerr').textContent='';b.disabled=true;b.textContent='Enregistrement…';
 const E=draft.edit&&draft.edit.u===st.me?draft.edit:null;
 const RC=recsOf(st.me,{date:draft.date||today(),ex}),RT=Object.keys(RC).map(n=>`${n} ${setTxt(RC[n])}`);const recMsg=RT.length?`🏆 ${RT.length>1?RT.length+' records':'Record'} ! ${RT.join(' · ')}`:'';
 try{const retry=!!draft.sid;draft.sid=draft.sid||Date.now().toString(36)+Math.random().toString(36).slice(2,6);persist();const s={id:draft.sid,date:draft.date||today(),seance:draft.seance,tag:draft.tag||'',ex,at:Date.now()};
  if(E){await commit({a:'edit',u:st.me,id:E.id,s});toast(recMsg?`✏️ Séance modifiée · ${recMsg}`:`✏️ Séance du ${fmtD(draft.date)} modifiée`,recMsg?6000:4000);draft=nextDraft();persist();renderSheet();b.disabled=false;b.textContent=saveTxt();return}
  /* 2e essai : la séance est peut-être déjà écrite (réponse perdue), on vérifie pour éviter un doublon */
  if(retry&&mode==='server'){take(await api());sync()}
  if(!sessOf(st.me).some(x=>x.id===s.id))await commit({a:'add',u:st.me,s});
  {const dd=draft.date||today(),w=weekOf(daysOf(st.me),monOf(dd));const wm=(w.bonus.has(dd)?`⭐ Séance bonus ! ${w.n} cette semaine, bravo ${nameOf(st.me)} 🔥`:w.n===OBJ?`✅ Semaine validée (${OBJ}/${OBJ}), bien joué ${nameOf(st.me)} !`:`Séance enregistrée pour ${nameOf(st.me)} (${w.n}/${OBJ} cette semaine)`);toast(recMsg?recMsg+' — '+wm:wm,recMsg?6000:4000)}draft=nextDraft();persist();renderSheet()}
 catch(err){if(err.message==='pin')askPin();$('#saveerr').textContent=err.message==='pin'?'Connexion expirée : remets ton code en haut de la page. Ta séance est gardée sur ce téléphone.':err.message==='pin-autre'?`Il faut le code de ${nameOf(st.me)} pour noter sur sa page.`:'Pas encore enregistré : ta séance est gardée sur ce téléphone. Réessaie quand le réseau revient.'}
 b.disabled=false;b.textContent=saveTxt();
});

/* header + feed */
function renderTop(){
 const ids=people();const month=today().slice(0,7);
 $('#crew').innerHTML=ids.map(u=>{const n=sessOf(u).filter(s=>s.date.startsWith(month)).length;return `<a class="mate" href="?u=${encodeURIComponent(u)}${esc(location.hash)}" aria-current="${u===st.me?'page':'false'}" title="Page de ${esc(nameOf(u))}"><span class="dot" style="background:${colorOf(u)}">${ava(u)}</span>${esc(nameOf(u))} <small>${n} ce mois</small></a>`}).join('')+`<button class="mate add" id="addmate" aria-expanded="false">+ Ajouter un pote</button>`;
 const tot=ids.reduce((a,u)=>a+sessOf(u).length,0);
 $('#who').textContent=`${st.me?`Page ${deN(nameOf(st.me))} · `:''}${ids.length} ${ids.length>1?'membres':'membre'} · ${plu(tot,'séance')} · ${st.off?'hors ligne':mode==='server'?'en ligne':'sur cet appareil'}`;
 const all=[];for(const u of ids)for(const s of sessOf(u).slice(-6))all.push([u,s]);
 all.sort((a,b)=>a[1].date<b[1].date?1:-1);
 $('#feed').innerHTML=all.slice(0,6).map(([u,s])=>{let pr='';{const R=recsOf(u,s),k=Object.keys(R);if(k.length)pr=`${k[0]} ${setTxt(R[k[0]])}${k.length>1?` +${k.length-1}`:''}`}
  return `<li><span class="dot" style="background:${colorOf(u)}">${ava(u)}</span><div><b>${esc(nameOf(u))}</b> · ${esc(s.seance)} <span class="mutd">${esc(fmtD(s.date))}</span><br><span class="mutd">${s.ex.length} exos${pr?` · record ${esc(pr)}`:''}</span></div></li>`}).join('')||'<li class="mutd">Rien pour l\'instant.</li>';
}

/* progression */
const favEx=()=>{const c={};for(const s of sessOf(me()))for(const e of s.ex)c[e.n]=(c[e.n]||0)+1;return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]||'Développé militaire machine'};
function exOptions(){const cur=$('#pex').value||favEx();$('#pex').innerHTML=allEx().map(n=>`<option${n===cur?' selected':''}>${esc(n)}</option>`).join('')}
$('#pex').addEventListener('change',drawProg);
$('#metric').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;st.metric=b.dataset.m;for(const x of $('#metric').children)x.setAttribute('aria-pressed',x===b);drawProg()});
const series=()=>{const n=$('#pex').value;return people().map(u=>({u,pts:sessOf(u).map(s=>{const x=exStats(s,n);return x?{d:s.date,v:x[st.metric],x}:null}).filter(p=>p&&p.v>0)})).filter(s=>s.pts.length)};
function drawProg(){
 const n=$('#pex').value;const S=series();const svg=$('#chart');
 const mine=S.find(s=>s.u===me())||S[0];
 const reals=mine?mine.pts.filter(p=>p.x.real):[];
 if(mine&&reals.length&&st.metric!=='vol'){const f=reals[0],z=reals.reduce((m,p)=>p.x.real>m.x.real?p:m,reals[0]);
  $('#ptitle').textContent=reals.length>1?`${n} : ${nameOf(mine.u)} a testé ${kg(z.x.real)} kg en 1 rep, ${kg(r1(z.x.real-f.x.real))} kg de plus que le ${fmtD(f.d)}`:`${n} : 1RM testé ${deN(nameOf(mine.u))}, ${kg(z.x.real)} kg`}
 else if(mine){const p=mine.pts,k=Math.min(3,p.length),a=Math.max(...p.slice(0,k).map(x=>x.v)),z=Math.max(...p.slice(-k).map(x=>x.v)),dv=Math.round((z-a)*10)/10;
  $('#ptitle').textContent=p.length<2?`${n} : une seule séance pour l'instant`:dv>0?`${n} : ${nameOf(mine.u)} a pris ${kg(dv)} kg depuis le début`:dv<0?`${n} : ${nameOf(mine.u)} est ${kg(-dv)} kg sous ses débuts`:`${n} : ${nameOf(mine.u)} stable depuis le début`}else $('#ptitle').textContent=`${n} : pas encore de données`;
 $('#pkpi').innerHTML=S.map(s=>{const z=s.pts[s.pts.length-1],mx=Math.max(...s.pts.map(p=>p.v));const bf=bestFor(s.u,n);const rl=bf&&bf.real;return `<div class="kpi" style="border-color:${colorOf(s.u)}"><b>${kg(r1(z.v))} kg</b><span>${esc(nameOf(s.u))} · dernière séance${st.metric==='e1'?' (estimé)':''} · max ${kg(r1(mx))} · ${plu(s.pts.length,"séance")}</span></div>`}).join('')+recCard(n,S);
 $('#plegend').innerHTML=S.map(s=>`<span><i style="background:${colorOf(s.u)}"></i>${esc(nameOf(s.u))}</span>`).join('');
 const W=svg.clientWidth,Hh=svg.clientHeight;if(!W)return;
 if(!S.length){svg.innerHTML=`<text x="${W/2}" y="${Hh/2}" text-anchor="middle">Aucune donnée pour cet exercice</text>`;return}
 const all=S.flatMap(s=>s.pts);const t=d=>new Date(d).getTime();
 let x0=Math.min(...all.map(p=>t(p.d))),x1=Math.max(...all.map(p=>t(p.d)));if(x1===x0){x0-=864e5*7;x1+=864e5*7}
 let y0=Math.min(...all.map(p=>p.v)),y1=Math.max(...all.map(p=>p.v));const pad=(y1-y0)*.12||5;y0=Math.max(0,y0-pad);y1+=pad;
 const m={l:48,r:16,t:16,b:32};const X=v=>m.l+(t(v)-x0)/(x1-x0)*(W-m.l-m.r),Y=v=>m.t+(1-(v-y0)/(y1-y0))*(Hh-m.t-m.b);
 const step=[1,2,5,10,20,25,50,100,200,500].find(s=>(y1-y0)/s<=6)||1000;let g='';
 for(let v=Math.ceil(y0/step)*step;v<=y1;v+=step)g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${m.l-8}" y="${Y(v)+5}" text-anchor="end">${v}</text>`;
 const months=[];const d=new Date(x0);d.setDate(1);d.setMonth(d.getMonth()+1);for(;d.getTime()<=x1;d.setMonth(d.getMonth()+1))months.push(new Date(d));
 const every=W<520?2:1;months.forEach((d,i)=>{if(i%every)return;const x=m.l+(d.getTime()-x0)/(x1-x0)*(W-m.l-m.r);g+=`<text x="${x}" y="${Hh-8}" text-anchor="middle">${d.toLocaleDateString('fr-FR',{month:'short'})}</text>`});
 for(const s of S){const c=colorOf(s.u);const line=s.pts.map((p,i)=>`${i?'L':'M'}${X(p.d).toFixed(1)},${Y(p.v).toFixed(1)}`).join('');
  g+=`<path d="${line}" fill="none" stroke="${c}" stroke-width="${s.u===me()?3:2}" stroke-linejoin="round" opacity="${s.u===me()?1:.8}"/>`;
  g+=s.pts.filter(p=>p.x.real&&st.metric!=='vol').map(p=>`<circle cx="${X(p.d).toFixed(1)}" cy="${Y(st.metric==='top'?p.v:p.x.real).toFixed(1)}" r="8" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="${X(p.d).toFixed(1)}" y="${(Y(st.metric==='top'?p.v:p.x.real)-14).toFixed(1)}" text-anchor="middle" style="fill:var(--red);font-weight:700">1RM ${kg(p.x.real)}</text>`).join('');
  g+=s.pts.map(p=>`<circle cx="${X(p.d).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="${s.pts.length>40?2.5:3.5}" fill="${c}"><title>${esc(nameOf(s.u))} · ${esc(fmtD(p.d))} · ${p.x.bs?esc(setTxt(p.x.bs)):''} → ${kg(Math.round(p.v*10)/10)} kg</title></circle>`).join('')}
 svg.innerHTML=g;
}
const ro=new ResizeObserver(()=>{if($('#v-progression').classList.contains('on'))drawProg()});ro.observe($('#chart'));

/* records */
const declared=(u,n)=>((store.members.find(m=>m.id===u)||{}).maxis||[]).find(x=>x.n===n);
const maxTxt=x=>x.kg!=null?`${kg(x.kg)} kg`+(x.reps>1?` × ${x.reps}`:''):`${x.reps} reps`;
function heavyFor(u,n){let h=null;for(const x of sessOf(u)){const t=exStats(x,n);if(!t||!t.heavy||!(t.heavy[1]>0))continue;const w=t.heavy[1],r=t.heavy[0];if(!h||w>h.kg||(w===h.kg&&r>h.r))h={kg:w,r,d:x.date}}return h}
function recCard(n,S){const L=people().map(u=>({u,h:heavyFor(u,n)})).filter(o=>o.h).sort((a,b)=>b.h.kg-a.h.kg||b.h.r-a.h.r);if(!L.length)return'';
 return `<div class="kpi rec"><span class="rech">🏆 Records · plus lourd soulevé</span>${L.map((o,i)=>`<div class="recl"><i class="dot" style="background:${colorOf(o.u)}">${ava(o.u)}</i><em>${esc(nameOf(o.u))}</em><b>${kg(o.h.kg)} kg</b><small>× ${o.h.r} · ${esc(fmtD(o.h.d))}</small></div>`).join('')}</div>`}
function bestFor(u,n){let b=null,real=null;for(const s of sessOf(u)){const x=exStats(s,n);if(!x)continue;if(x.real&&(!real||x.real>real.kg))real={kg:x.real,d:s.date};if(x.bs&&(!b||x.e1>b.e1||(!b.e1&&x.top>b.top)))b={...x,d:s.date}}
 if(!b)return null;const one=real?Math.max(real.kg,b.e1):b.e1;return{...b,real,one}}
function renderRecords(){
 const u=me();const exs=allEx();
 const rows=exs.map(n=>{const c=bestFor(u,n),dx=declared(u,n);return{n,c,dx:dx&&c&&c.real&&c.real.kg>(dx.kg||0)?null:dx}}).filter(r=>r.c||r.dx);
 const reals=rows.filter(r=>r.c&&r.c.real).map(r=>[r.n,r.c.real]);
 const decl=((store.members.find(m=>m.id===u)||{}).maxis)||[];
 $('#rtitle').textContent='Maxis testés '+deN(nameOf(u));$('#rtitle2').textContent='Meilleures perfs '+deN(nameOf(u));
 $('#maxis').innerHTML=(reals.length||decl.length)?decl.map(x=>`<div class="kpi" style="border-color:${colorOf(u)}"><b>${esc(maxTxt(x))}</b><span>${esc(x.n)} · max perso</span></div>`).join('')+reals.sort((x,y)=>y[1].kg-x[1].kg).map(([n,rl])=>`<div class="kpi" style="border-color:${colorOf(u)}"><b>${kg(rl.kg)} kg</b><span>${esc(n)} · 1 rep le ${esc(fmtD(rl.d))}</span></div>`).join(''):'<p class="mutd">Aucun max testé pour l\'instant : note une série à 1 rep pour l\'enregistrer.</p>';
 const ed=$('#maxed');if(canEdit(u)){ed.hidden=false;const mx=decl;ed.innerHTML=`<summary>Noter un max testé</summary><div class="mxrow"><select id="mxn" aria-label="Exercice">${exs.map(n=>`<option>${esc(n)}</option>`).join('')}</select><input id="mxk" inputmode="decimal" placeholder="kg (vide si poids du corps)" aria-label="Charge"><input id="mxr" inputmode="numeric" placeholder="reps" aria-label="Répétitions"><button id="mxadd" class="go">Ajouter</button></div>${mx.length?`<ul class="mxl">${mx.map((x,i)=>`<li>${esc(x.n)} : <b>${esc(maxTxt(x))}</b> <button class="ghost" data-mxdel="${i}" aria-label="Retirer">✕</button></li>`).join('')}</ul>`:''}`}else{ed.hidden=true;ed.innerHTML=''}
 $('#rec').innerHTML=`<thead><tr><th>Exercice</th><th class="r">Record</th></tr></thead><tbody>${rows.map(({n,c,dx})=>`<tr><td><span class="rn">${imgOf(n)?`<button class="rim" data-zoom="${esc(imgOf(n))}" aria-label="Voir ${esc(n)}"><img src="${esc(imgOf(n))}" alt="" loading="lazy"></button>`:''}${esc(n)}</span></td>${dx?`<td class="r"><b>Max ${esc(maxTxt(dx))}</b><span class="e1">max perso${c?` · meilleure série notée ${esc(setTxt(c.bs))}`:''}</span></td>`:`<td class="r">${c.real?`<b>1RM ${kg(c.real.kg)} kg</b><span class="e1">testé le ${esc(fmtD(c.real.d))}${c.e1>c.real.kg+.5?` · meilleure série ${esc(setTxt(c.bs))}`:''}</span>`:`${esc(setTxt(c.bs))}<span class="e1">${c.e1?`1RM estimé ≈ ${kg(Math.round(c.e1))} kg · `:''}${esc(fmtD(c.d))}</span>`}</td>`}</tr>`).join('')}</tbody>`;
}

async function saveMaxis(list){try{await commit({a:'maxis',u:me(),maxis:list});toast('Max enregistré')}catch(_){toast('Enregistrement impossible')}}
$('#maxed').addEventListener('click',e=>{const u=me(),cur=[...(((store.members.find(m=>m.id===u)||{}).maxis)||[])];
 if(e.target.id==='mxadd'){const n=$('#mxn').value,k=parseFloat(($('#mxk').value||'').replace(',','.')),r=parseInt($('#mxr').value,10);if(!(k>0)&&!(r>0)){toast('Indique une charge ou des reps');return}
  const x={n};if(k>0)x.kg=k;if(r>0)x.reps=r;else if(k>0)x.reps=1;saveMaxis([...cur.filter(y=>y.n!==n),x]);return}
 const d=e.target.closest('[data-mxdel]');if(d){cur.splice(+d.dataset.mxdel,1);saveMaxis(cur)}});
/* classement global : compétition saine */
const MED=['🥇','🥈','🥉'];
function scoreOf(u,n){const dx=declared(u,n),c=bestFor(u,n);
 if(dx&&dx.kg!=null)return{v:dx.kg,unit:'kg',txt:maxTxt(dx),sub:'max perso'};
 if(c&&c.one>0){const dv=c.real&&c.real.kg>=c.e1-.01;return{v:Math.round(c.one*2)/2,unit:'kg',txt:`${kg(Math.round(c.one))} kg`,sub:dv?`1RM testé · ${fmtD(c.real.d)}`:`1RM estimé · ${setTxt(c.bs)}`}}
 const reps=dx?dx.reps:c&&c.bs?c.bs[0]:0;if(!reps)return null;return{v:reps,unit:'reps',txt:`${reps} reps`,sub:dx?'max perso':setTxt(c.bs)}}
const plu=(n,w,ws)=>`${n} ${n>1?(ws||w+'s'):w}`;const deN=n=>/^[aeiouyhàâéèêëîïôöûü]/i.test(n)?`d’${n}`:`de ${n}`;
/* assiduité : 4 séances par semaine (lundi → dimanche), au-delà = bonus */
const OBJ=4;const isoD=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;
const addD=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return isoD(x)};const monOf=d=>addD(d,-((new Date(d+'T12:00').getDay()+6)%7));
const daysOf=u=>{const by={};sessOf(u).forEach(s=>{(by[s.date]=by[s.date]||[]).push(s.seance)});return by};
function weekOf(by,mon){const ds=Array.from({length:7},(_,i)=>addD(mon,i));const done=ds.filter(d=>by[d]);return{ds,done,n:done.length,bonus:new Set(done.slice(OBJ))}}
function isBonusDay(u,d){return weekOf(daysOf(u),monOf(d)).bonus.has(d)}
function renderClassement(){
 const T=today(),cm=st.cm||(st.cm=T.slice(0,7));const [Y,M]=cm.split('-').map(Number);
 $('#cmlab').textContent=new Date(Y,M-1,15).toLocaleDateString('fr-FR',{month:'long',year:'numeric'});$('#cmnext').disabled=cm>=T.slice(0,7);
 const mons=[];for(let m=monOf(cm+'-01');m<=addD(cm+'-01',31);m=addD(m,7))if(addD(m,3).startsWith(cm))mons.push(m);
 const R=people().map(u=>{const by=daysOf(u),first=Object.keys(by).sort()[0];let ok=0,fin=0,miss=0,bonus=0,done=0;
  const W=mons.map(m=>{const w=weekOf(by,m),end=addD(m,6);let k;
   if(!first||end<first)k='na';else if(m>T)k='fut';else if(end>=T)k='cours';else{fin++;if(w.n>=OBJ){k='ok';ok++}else{k='ko';miss+=OBJ-w.n}}
   if(k!=='na'&&k!=='fut'){bonus+=w.bonus.size;done+=w.n}return{...w,m,k}});
  return{u,W,ok,fin,miss,bonus,done}}).filter(r=>r.W.some(w=>w.k!=='na'&&w.k!=='fut'));
 R.sort((a,b)=>b.ok-a.ok||a.miss-b.miss||b.bonus-a.bonus||b.done-a.done);
 const pl=(n,w)=>`${n} ${w}${n>1?'s':''}`;
 $('#podium').innerHTML=R.length?R.map((r,i)=>`<div class="pod p${i}" style="--c:${colorOf(r.u)}"><span class="pm">${MED[i]||(i+1)}</span><span class="dot big" style="background:${colorOf(r.u)}">${ava(r.u)}</span><b>${esc(nameOf(r.u))}</b><span class="mutd">${r.fin?`${r.ok}/${r.fin} ${r.fin>1?'semaines validées':'semaine validée'}`:'Première semaine en cours'}</span><span class="mutd">${r.miss?`${pl(r.miss,'séance')} ${r.miss>1?'manquées':'manquée'}`:'Aucune séance manquée 💪'}</span>${r.bonus?`<span class="bon">⭐ ${r.bonus} bonus</span>`:''}</div>`).join(''):'<p class="mutd">Personne n\'a encore de séance ce mois-ci.</p>';
 const head=['L','M','M','J','V','S','D'].map(x=>`<b>${x}</b>`).join('')+'<b>Sem.</b>';
 const stat=w=>w.k==='ok'?`<span class="ws ok">✅ ${w.n}/${OBJ}${w.bonus.size?`<small>+${w.bonus.size} ⭐</small>`:''}</span>`:w.k==='ko'?`<span class="ws ko">${w.n}/${OBJ}<small>${OBJ-w.n} en moins</small></span>`:w.k==='cours'?`<span class="ws cours">⏳ ${w.n}/${OBJ}<small>${w.n>=OBJ?(w.bonus.size?`+${w.bonus.size} ⭐`:'validée'):`reste ${OBJ-w.n}`}</small></span>`:'<span class="ws">–</span>';
 $('#boards').innerHTML=R.map(r=>{const by=daysOf(r.u);return `<article class="board"><header class="rn"><span class="dot" style="background:${colorOf(r.u)}">${ava(r.u)}</span><h3>${esc(nameOf(r.u))}</h3><span class="mutd" style="margin-left:auto">${plu(r.done,'séance')}${r.bonus?` · ⭐ ${r.bonus}`:''}</span></header><div class="cal wk">${head}${r.W.map(w=>w.ds.map(d=>{const k=by[d]?(w.bonus.has(d)?'bn':'ok'):d>T?'fut':'off';return `<span class="cd ${k}${d.startsWith(cm)?'':' out'}${d===T?' td':''}${d<=T?' clk':''}" style="--c:${colorOf(r.u)}"${d<=T?` role="button" tabindex="0" data-dv="${d}" data-du="${esc(r.u)}"`:''} aria-label="${esc(nameOf(r.u))}, ${esc(fmtD(d))}${by[d]?' : '+esc(by[d].join(', ')):''}" title="${esc(fmtD(d))}${by[d]?' · '+esc(by[d].join(', '))+(k==='bn'?' · bonus':''):''}"><em>${+d.slice(8)}</em>${by[d]?`<small>${k==='bn'?'⭐':esc((by[d][0]||'✓').slice(0,3))}</small>`:''}</span>`}).join('')+stat(w)).join('')}</div></article>`}).join('');
}
document.addEventListener('click',e=>{const b=e.target.closest('#cmprev,#cmnext');if(!b)return;const [y,m]=(st.cm||today().slice(0,7)).split('-').map(Number);const d=new Date(y,m-1+(b.id==='cmnext'?1:-1),15);st.cm=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;renderClassement()});

/* fenêtre d'un jour : voir, modifier, supprimer ou ajouter une séance */
function openDay(u,d){st.dv={u,d};const L=sessOf(u).filter(s=>s.date===d),ed=canEdit(u)&&mode==='server'||mode!=='server';
 $('#dvtitle').innerHTML=`<span class="dot" style="background:${colorOf(u)}">${ava(u)}</span><span><b>${esc(nameOf(u))}</b><br><span class="mutd">${esc(new Date(d+'T12:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</span></span>`;
 $('#dvbody').innerHTML=L.length?L.map(s=>`<article class="hs"><header><h3>${esc(s.seance||'Séance')}${s.tag?` <span class="mutd" style="font:500 15px Barlow,sans-serif">· ${esc(s.tag)}</span>`:''}${isBonusDay(u,d)?' <span class="ptag">⭐ bonus</span>':''}${s.by&&s.by!==u?` <span class="ptag">noté par ${esc(nameOf(s.by))}</span>`:''}</h3></header><ul>${s.ex.length?'':'<li class="mutd">Séance faite (détail non noté)</li>'}${(R=>s.ex.map(e=>`<li><b>${esc(e.n)}</b>${R[e.n]?` <span class="rtag">🏆 ${esc(setTxt(R[e.n]))}</span>`:''}${posTxt(e.d)?` <span class="ptag">${esc(posTxt(e.d))}</span>`:''}<br><span class="mutd">${esc(e.sets.map(setTxt).join(' · '))}</span></li>`).join(''))(recsOf(u,s))}</ul>${ed?`<div class="row" style="gap:8px;margin-top:10px"><button class="go" data-dvedit="${esc(s.id)}">✏️ Modifier</button><button class="ghost danger" data-dvdel="${esc(s.id)}">Supprimer</button></div>`:''}</article>`).join(''):'<p class="mutd" style="margin:6px 0 14px">Pas de séance ce jour-là.</p>';
 $('#dvadd').hidden=!ed;$('#dv').hidden=false;for(const x of document.querySelectorAll('main,.top'))x.inert=true;$('#dvclose').focus()}
function closeDay(){const v=st.dv;$('#dv').hidden=true;st.dv=null;for(const x of document.querySelectorAll('main,.top'))x.inert=false;if(v)$(`[data-dv="${v.d}"][data-du="${v.u}"]`)?.focus({preventScroll:true})}
function goSheet(u,dr){dr.past=1;try{const k='carnet-draft-'+u,c=JSON.parse(localStorage.getItem(k));if(c&&!c.edit&&hasReps(c)&&!localStorage.getItem(k+'-cote'))localStorage.setItem(k+'-cote',JSON.stringify(c));localStorage.setItem('carnet-draft-'+u,JSON.stringify(dr))}catch(_){}
 if(st.me===u){draft=dr;persist();closeDay();location.hash='#seance';route()}else location.href='?u='+encodeURIComponent(u)+'#seance'}
document.addEventListener('click',e=>{const c=e.target.closest('[data-dv]');if(c){openDay(c.dataset.du,c.dataset.dv);return}if(e.target.id==='dv'||e.target.closest('#dvclose'))closeDay()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&st.dv)closeDay();const c=e.target.closest&&e.target.closest('[data-dv]');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openDay(c.dataset.du,c.dataset.dv)}});
$('#dv').addEventListener('click',async e=>{if(!st.dv)return;const {u,d}=st.dv;
 const ed=e.target.closest('[data-dvedit]');if(ed){const s=sessOf(u).find(x=>x.id===ed.dataset.dvedit);if(!s)return;
  goSheet(u,{seance:s.seance,date:s.date,tag:s.tag||'',edit:{id:s.id,u},ex:s.ex.map(x=>{const t=typeOf(x.n);return{n:x.n,d:x.d||'',sets:x.sets.map(([r,w])=>{const z=mkSet(w,t);z.r=String(r);return z})}})});return}
 const dl=e.target.closest('[data-dvdel]');if(dl){if(!dl.dataset.sure){dl.dataset.sure=1;dl.textContent='Confirmer la suppression ?';return}
  try{await commit({a:'del',u,id:dl.dataset.dvdel});toast('Séance supprimée (restaurable dans le journal)');openDay(u,d)}catch(_){toast('Suppression impossible')}return}
 if(e.target.closest('#dvadd')){const prev=sessOf(u).filter(s=>s.date<d&&s.seance!=='Abdos').pop();const RO=SE.filter(x=>x!=='Abdos'),pi=prev?RO.indexOf(prev.seance):-1;const si=Math.max(0,SE.indexOf(pi<0?RO[0]:RO[(pi+1)%RO.length]));
  goSheet(u,{seance:SE[si],date:d,ex:[],fresh:1})}});

/* history */
function renderHist(){
 const ids=people();const w=$('#hwho').value||me();
 $('#hwho').innerHTML=ids.map(u=>`<option value="${esc(u)}"${u===w?' selected':''}>${esc(nameOf(u))}</option>`).join('');
 const se=$('#hse').value;$('#hse').innerHTML=`<option value="">Toutes les séances</option>`+SE.map(s=>`<option${s===se?' selected':''}>${esc(s)}</option>`).join('');
 const hu=$('#hwho').value;const list=sessOf(hu).filter(s=>!se||s.seance===se).reverse();
 $('#hcount').textContent=plu(list.length,'séance');
 $('#hist').innerHTML=list.slice(0,st.hlimit).map(s=>`<article class="hs"><header><h3>${esc(s.seance)} <span class="mutd" style="font:500 16px Barlow,sans-serif">${esc(fmtD(s.date))}${s.tag?' · '+esc(s.tag):''}</span>${isBonusDay($('#hwho').value,s.date)?' <span class="ptag">⭐ bonus</span>':''}${s.by&&s.by!==$('#hwho').value?` <span class="ptag">noté par ${esc(nameOf(s.by))}</span>`:''}</h3>${canEdit($('#hwho').value)?`<button class="ghost danger" data-del="${esc(s.id)}">Supprimer</button>`:''}</header><ul>${s.ex.length?'':'<li class="mutd">Séance faite (détail non noté)</li>'}${(R=>s.ex.map(e=>`<li><b>${esc(e.n)}</b>${R[e.n]?` <span class="rtag">🏆 ${esc(setTxt(R[e.n]))}</span>`:''}${posTxt(e.d)?` <span class="ptag">${esc(posTxt(e.d))}</span>`:''} <span class="mutd">${esc(e.sets.map(setTxt).join(' · '))}</span></li>`).join(''))(recsOf(hu,s))}</ul></article>`).join('')||'<div class="note">Aucune séance.</div>';
 $('#hmore').style.display=list.length>st.hlimit?'':'none';renderJournal();
}
$('#hwho').addEventListener('change',()=>{st.hlimit=15;renderHist()});$('#hse').addEventListener('change',()=>{st.hlimit=15;renderHist()});
$('#hmore').addEventListener('click',()=>{st.hlimit+=20;renderHist()});
$('#hist').addEventListener('click',async e=>{const b=e.target.closest('[data-del]');if(!b)return;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Confirmer ?';return}
 try{await commit({a:'del',u:$('#hwho').value,id:b.dataset.del});toast('Séance supprimée')}catch(_){toast('Suppression impossible')}});

/* journal des modifications (sauvegarde côté serveur) */
function renderJournal(){const el=$('#journal');if(!el)return;const J=store.journal||[];el.parentElement.hidden=mode!=='server';
 const done=new Set(J.filter(x=>x.a==='restore').map(x=>x.de));const V={add:'a ajouté',edit:'a modifié',del:'a supprimé',restore:'a restauré'};
 el.innerHTML=J.map(x=>{const s=x.s||{},page=x.u===x.qui?'sur sa page':`sur la page de ${esc(nameOf(x.u))}`;
  return `<li><span class="dot" style="background:${colorOf(x.qui)}">${ava(x.qui)}</span><div><b>${esc(nameOf(x.qui))}</b> ${V[x.a]||x.a} ${esc(s.seance||'une séance')} du ${esc(fmtD(s.date||''))} ${page}<br><span class="mutd">${esc(new Date(x.t).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'}))}</span></div>${!done.has(x.n)&&(x.a==='edit'||x.a==='del'&&!(store.sessions[x.u]||[]).some(y=>y.id===s.id))?`<button class="ghost" data-restore="${x.n}">${x.a==='edit'?'Remettre l’ancienne version':'Restaurer'}</button>`:''}</li>`}).join('')||'<li class="mutd">Aucune modification pour l\'instant.</li>'}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-restore]');if(!b)return;b.disabled=true;try{await commit({a:'restore',n:+b.dataset.restore});toast('Séance restaurée')}catch(_){toast('Restauration impossible');b.disabled=false}});

/* agrandir une illustration */
document.addEventListener('click',e=>{const z=e.target.closest('[data-zoom]');if(z){const b=$('#lb');$('#lbimg').src=z.dataset.zoom;$('#lbimg').alt=z.querySelector('img')?.alt||'';b.hidden=false;return}if(e.target.closest('#lb'))$('#lb').hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#lb').hidden=true});
/* routing */
const VIEWS=['seance','progression','records','classement','historique'];
function route(){document.body.classList.toggle('ro',readOnly());let v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'seance';if(readOnly()&&v==='seance')v='progression';for(const x of VIEWS)$('#v-'+x).classList.toggle('on',x===v);for(const a of $('#nav').children)a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');const cur=$('#nav a[aria-current]');if(cur){const n=$('#nav');n.scrollLeft=cur.offsetLeft-(n.clientWidth-cur.offsetWidth)/2}renderView(v)}
function renderView(v){v=v||VIEWS.find(x=>$('#v-'+x).classList.contains('on'));if(v==='seance')renderSheet();if(v==='progression'){exOptions();drawProg()}if(v==='records')renderRecords();if(v==='classement')renderClassement();if(v==='historique')renderHist()}
window.addEventListener('hashchange',route);
let rt;const refresh=()=>{clearTimeout(rt);rt=setTimeout(()=>{renderTop();if(!st.me){renderHome();return}const v=VIEWS.find(x=>$('#v-'+x).classList.contains('on'));if(v!=='seance')renderView(v);else renderRecap()},120)};

/* data layer : local (localStorage) ou en ligne (api.php sur InfinityFree) */
const SKEY='carnet-local-v1';
let mode='local';

/* le code n'est jamais gardé : il est échangé une fois contre un jeton aléatoire (90 jours, révocable) */
let pin='',tok='';try{tok=localStorage.getItem('carnet-token')||'';if(!tok)pin=localStorage.getItem('carnet-pin')||''}catch(_){} /* ancien code gardé : échangé une dernière fois contre un jeton, effacé dès que le jeton est reçu */
function sync(){SO.clear();if(store.who)try{localStorage.setItem('carnet-membres',JSON.stringify(store.members.map(m=>({id:m.id,name:m.name,owner:m.owner}))))}catch(_){}st.members=Object.fromEntries(store.members.map(m=>[m.id,{owner:!!m.owner}]));st.names=Object.fromEntries(store.members.map(m=>[m.id,m.name]));st.logs=store.sessions;
 const q=new URLSearchParams(location.search).get('u');st.me=store.members.some(m=>m.id===q)?q:null;document.body.classList.toggle('home',!st.me)}
function clean(s){return{id:String(s.id),by:String(s.by||''),date:String(s.date||'').slice(0,10),seance:String(s.seance||''),tag:String(s.tag||''),src:'db',ex:(Array.isArray(s.ex)?s.ex:[]).map(e=>({n:String(e.n||''),d:String(e.d||''),sets:(Array.isArray(e.sets)?e.sets:[]).filter(x=>Array.isArray(x)&&+x[0]>0).map(x=>[+x[0],x[1]==null?null:+x[1]])}))}}
function take(j){if('me' in j){store.who=j.me;store.admin=!!j.admin}if(j.h)store.h=j.h;if(Array.isArray(j.journal))store.journal=j.journal;if(Array.isArray(j.members)&&j.members.length)store.members=j.members.map(m=>({id:String(m.id),name:String(m.name||'Pote').slice(0,30),owner:!!m.owner,maxis:(Array.isArray(m.maxis)?m.maxis:[]).map(x=>({n:String(x.n||''),reps:x.reps!=null?+x.reps:null,kg:x.kg!=null?+x.kg:null}))}));store.sessions={};for(const u in(j.sessions||{}))store.sessions[u]=(j.sessions[u]||[]).map(clean).filter(s=>s.date)}
function apply(op){if(op.a==='edit'){const L=store.sessions[op.u]||[],i=L.findIndex(s=>s.id===op.id);if(i>=0)L[i]={...clean(op.s),id:op.id};return}if(op.a==='maxis'){const m=store.members.find(x=>x.id===op.u);if(m)m.maxis=op.maxis;return}if(op.a==='add')(store.sessions[op.u]=store.sessions[op.u]||[]).push(clean(op.s));
 if(op.a==='del')store.sessions[op.u]=(store.sessions[op.u]||[]).filter(s=>s.id!==op.id);
 if(op.a==='member')store.members.push(op.m);
 if(op.a==='import')take({members:op.members,sessions:op.sessions})}
async function api(body,have){if(!tok&&!pin)throw new Error('pin');const r=await fetch('api.php'+(body?'':'?a=all'),{method:body?'POST':'GET',cache:'no-store',headers:{'Content-Type':'application/json',...(tok?{'X-Token':tok}:{'X-Pin':pin}),...(have?{'X-Have':have}:{})},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(20000)});const j=await r.json();st.off=false;if(j.token){tok=j.token;pin='';try{localStorage.setItem('carnet-token',tok);localStorage.removeItem('carnet-pin')}catch(_){}}if(j.error==='jeton'){tok='';try{localStorage.removeItem('carnet-token')}catch(_){}throw new Error('pin')}if(!j.ok)throw new Error(j.error||'erreur');return j}
async function commit(op){
 if(mode==='server'){take(await api(op))}
 else{apply(op);try{localStorage.setItem(SKEY,JSON.stringify(store))}catch(_){toast('Stockage du navigateur indisponible')}}
 sync();refresh();renderSheet()}
async function load(){
 /* en ligne, jamais de repli sur le navigateur : une séance notée pendant une panne serait perdue sans prévenir */
 if(location.protocol.startsWith('http')){mode='server';try{take(await api())}catch(e){if(e.message==='pin')askPin();else if(e.message==='bloque')status('Trop de codes faux : réessaie dans 15 minutes.',true);else{st.off=true;try{const m=JSON.parse(localStorage.getItem('carnet-membres'));if(m)store.members=m}catch(_){}
  $('#status').innerHTML='<div class="note warn">Serveur injoignable. Tu peux continuer à noter : ta feuille est gardée sur ce téléphone, à enregistrer quand le réseau revient. <button id="retry">Réessayer</button></div>';$('#retry').onclick=()=>location.reload()}}}
 if(mode==='local'){try{const j=JSON.parse(localStorage.getItem(SKEY));if(j)take(j)}catch(_){}}
 sync()}
function askPin(){$('#status').innerHTML=`<form class="note warn" id="pinf" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">${pin?'Code incorrect. ':''}Ton code perso <input id="pinv" aria-label="Ton code perso" type="password" inputmode="numeric" autocomplete="off" style="width:140px"><button class="go">Valider</button></form>`;
 $('#pinv').focus();$('#pinf').addEventListener('submit',async e=>{e.preventDefault();pin=$('#pinv').value;status('');await load();renderTop();if(!store.who)return;whoNote();if(st.me){route();if(!draft.ex.length)fromTemplate(nextSe())}else renderHome()})}
/* changer de personne / ajouter un pote */
document.addEventListener('click',e=>{if(e.target.closest('#addmate')){const f=$('#mateform');f.hidden=!f.hidden;if(!f.hidden)$('#matename').focus()}});
$('#mateform').addEventListener('submit',async e=>{e.preventDefault();const n=$('#matename').value.trim().slice(0,30);if(!n)return;
 const id=n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'pote';let k=id,i=2;while(st.members[k])k=id+'-'+i++;
 const code=($('#matecode')?.value||'').replace(/\D/g,'');if(mode==='server'&&code.length<4){toast('Choisis un code de 4 chiffres minimum pour ce pote');return}
 try{await commit({a:'member',m:{id:k,name:n,owner:false,code}});location.href='?u='+encodeURIComponent(k)}catch(e){toast(e.message==='fondateurs'?'Seuls Alex, Deyan et Sael peuvent ajouter quelqu’un':"Impossible d'ajouter")}});
/* export / import */
$('#logout').addEventListener('click',async()=>{try{await api({a:'logout'})}catch(_){}tok='';pin='';try{localStorage.removeItem('carnet-token');localStorage.removeItem('carnet-pin')}catch(_){}location.reload()});
$('#exp').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({version:1,exported:new Date().toISOString(),members:store.members,sessions:store.sessions},null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`entrainement-des-demons-${today()}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)});
$('#imp').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(!Array.isArray(j.members))throw 0;await commit({a:'import',members:j.members,sessions:j.sessions||{}});toast('Sauvegarde importée')}catch(_){toast('Fichier invalide')}e.target.value=''});
function renderHome(){const month=today().slice(0,7);const cs=$('#covsub');if(cs)cs.textContent=['Basic-Fit',...store.members.map(m=>m.name)].join(' · ');
 $('#homegrid').innerHTML=people().map(u=>{const a=sessOf(u),l=a[a.length-1];const n=a.filter(s=>s.date.startsWith(month)).length;
  return `<a class="who" href="?u=${encodeURIComponent(u)}" style="--c:${colorOf(u)}"><span class="dot big" style="background:${colorOf(u)}">${ava(u)}</span><b>${esc(nameOf(u))}</b><span class="mutd">${plu(a.length,'séance')} · ${n} ce mois</span><span class="mutd">${l?`Dernière : ${esc(l.seance)}, ${esc(fmtD(l.date))}`:'Pas encore de séance'}</span></a>`}).join('')+`<button class="who add" id="addmate">+ Ajouter un pote</button>`}
const canEdit=u=>mode!=='server'||!!store.who;const readOnly=()=>!!(st.me&&!canEdit(st.me)&&!st.off);
function whoNote(){if(mode!=='server'||!st.me||!store.who)return;if(store.who!==st.me)$('#status').innerHTML=`<div class="note warn">✍️ Tu es sur la page de <b>${esc(nameOf(st.me))}</b> : ce que tu notes ou supprimes ici va dans son carnet, et c'est enregistré dans le journal (Historique). <a href="?u=${encodeURIComponent(store.who)}">Retour à ta page</a></div>`}
async function boot(){await load();renderTop();whoNote();if(!st.me){renderHome();return}route();if(mode==='server'){setInterval(async()=>{if(document.hidden||openPick!==null||!store.who)return;try{const j=await api(null,store.h);if(j.same)return;take(j);sync();refresh()}catch(_){}},30000)}}
boot().finally(()=>{if(st.me&&!draft.ex.length&&(store.who||mode!=='server'))fromTemplate(nextSe())});
}

/* effet 3D : les cartes s'inclinent sous le doigt / la souris */
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const SEL='.who,.pod,.board,.kpi,.cover';
 const reset=el=>{el.style.transform='';el.classList.remove('tilting')};
 const move=(e)=>{if(e.pointerType==='touch')return;const el=e.target.closest&&e.target.closest(SEL);if(!el)return;el.classList.add('tilt','tilting');const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  const m=el.classList.contains('cover')?4:8;el.style.transform=`perspective(800px) rotateX(${(.5-y)*m}deg) rotateY(${(x-.5)*m}deg) translateZ(6px)`;el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%')};
 document.addEventListener('pointermove',move,{passive:true});
 document.addEventListener('pointerout',e=>{const el=e.target.closest&&e.target.closest(SEL);if(el&&!el.contains(e.relatedTarget))reset(el)},{passive:true});
 document.addEventListener('pointerup',e=>{const el=e.target.closest&&e.target.closest(SEL);if(el&&e.pointerType!=='mouse')setTimeout(()=>reset(el),250)},{passive:true});
})();
