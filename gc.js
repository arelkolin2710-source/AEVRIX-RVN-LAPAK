/* v24: VC grup (mesh WebRTC, sampai 6 orang) + invite. Sinyal lewat Firestore gcalls/{id}/sig */
import {getDocs,limit,doc,getDoc,setDoc,updateDoc,addDoc,deleteDoc,collection,query,where,onSnapshot,arrayUnion,arrayRemove,serverTimestamp} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";
export function install3(X){
const {S,db,$,$$,esc,toast,errMsg,sheet,closeSheet,go,getUser,pushNotif,av,nameOf,ic,I,card,back}=X;
const A={},views={};let G=null,INV=null,unInv=null;
const ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443','turn:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}]};
const MAX=6;
/* ---- pilih peserta ---- */
A.gcnew=async e=>{const pre=(e&&e.dataset&&e.dataset.m||'').split(',').filter(Boolean);
const ids=[...new Set([...(S.following||[])])].slice(0,60);await Promise.all(ids.map(getUser));
sheet(`<h3>${ic('phone')} VC Grup</h3><p class="mut" style="margin:4px 0 8px">Pilih sampai ${MAX-1} orang (dari yang kamu ikuti). Mereka dapat undangan di notifikasi.</p><div class="gcl">${ids.length?ids.map(id=>{const u=S.users[id];return `<label class="gcrw">${av(u)}<span class="sp">${nameOf(u)}<small class="un">@${esc(u.username)}</small></span><input type="checkbox" class="gck" value="${id}" ${pre.includes(id)?'checked':''}></label>`}).join(''):'<div class="mut c pad">Ikuti beberapa orang dulu.</div>'}</div>
<div class="seg" style="margin:10px 0"><button class="on" data-act="gct" data-t="video">Video</button><button data-act="gct" data-t="voice">Suara</button></div><button class="btn block" data-act="gcgo">Mulai VC</button>`);S.gct='video'};
A.gct=e=>{S.gct=e.dataset.t;$$('.seg button',e.parentNode).forEach(b=>b.classList.toggle('on',b==e))};
A.gcgo=async()=>{const m=$$('.gck:checked').map(c=>c.value);if(!m.length)return toast('Pilih minimal 1 orang');if(m.length>MAX-1)return toast('Maksimal '+(MAX-1)+' orang');
closeSheet();const id=doc(collection(db,'gcalls')).id;
try{await setDoc(doc(db,'gcalls',id),{host:S.uid,type:S.gct||'video',invited:m,joined:[],active:true,createdAt:serverTimestamp()})}catch(x){return toast(errMsg(x))}
m.forEach(u=>pushNotif(u,'gcall','mengundangmu VC grup','gc_'+id,{lid:id}));join(id)};
A.gcjoin=e=>{closeSheet();join(e.dataset.id)};
A.gcdecl=()=>{INV=null;closeSheet()};
/* ---- gabung ---- */
async function join(id){if(G)return toast('Kamu sedang dalam VC');
let d;try{d=await getDoc(doc(db,'gcalls',id))}catch(x){return toast(errMsg(x))}
if(!d.exists()||!d.data().active)return toast('VC sudah selesai');const c=d.data();
if((c.joined||[]).length>=MAX&&!(c.joined||[]).includes(S.uid))return toast('VC penuh');
if(!navigator.mediaDevices?.getUserMedia)return toast('Perangkat belum mendukung VC');
let st;const vid=c.type=='video';try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:vid?{facingMode:'user'}:false})}catch{return toast('Izin mikrofon'+(vid?' dan kamera':'')+' dibutuhkan')}
G={id,st,vid,pcs:{},buf:{},un:[],host:c.host,cam:vid,mic:true,spk:true};
const others=(c.joined||[]).filter(x=>x!=S.uid);
await updateDoc(doc(db,'gcalls',id),{joined:arrayUnion(S.uid)}).catch(x=>toast(errMsg(x)));
ui();tile(S.uid,st,true);
G.un.push(onSnapshot(query(collection(db,'gcalls',id,'sig'),where('to','==',S.uid)),s=>s.docChanges().forEach(ch=>{if(ch.type=='added')onSig(ch.doc)}),()=>{}));
G.un.push(onSnapshot(doc(db,'gcalls',id),s=>{if(!G)return;const x=s.data();if(!x||x.active===false){toast('VC berakhir');return leave(false)}
Object.keys(G.pcs).forEach(u=>{if(!(x.joined||[]).includes(u))drop(u)});head(x)}));
for(const u of others)call(u)}
function mkpc(u){if(G.pcs[u])return G.pcs[u];const pc=new RTCPeerConnection(ICE);G.pcs[u]=pc;G.st.getTracks().forEach(t=>pc.addTrack(t,G.st));
pc.ontrack=e=>tile(u,e.streams[0],false);
pc.onicecandidate=e=>e.candidate&&addDoc(collection(db,'gcalls',G.id,'sig'),{from:S.uid,to:u,kind:'ice',d:JSON.stringify(e.candidate.toJSON()),at:Date.now()}).catch(()=>{});
pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState))untile(u)};return pc}
async function call(u){const pc=mkpc(u);const of=await pc.createOffer();await pc.setLocalDescription(of);await addDoc(collection(db,'gcalls',G.id,'sig'),{from:S.uid,to:u,kind:'offer',d:JSON.stringify({type:of.type,sdp:of.sdp}),at:Date.now()}).catch(()=>{})}
async function onSig(d){if(!G)return;const x=d.data(),u=x.from;let o;try{o=JSON.parse(x.d)}catch{return}
try{if(x.kind=='offer'){const pc=mkpc(u);await pc.setRemoteDescription(o);await flush(u);const an=await pc.createAnswer();await pc.setLocalDescription(an);await addDoc(collection(db,'gcalls',G.id,'sig'),{from:S.uid,to:u,kind:'answer',d:JSON.stringify({type:an.type,sdp:an.sdp}),at:Date.now()})}
else if(x.kind=='answer'){const pc=G.pcs[u];if(pc&&!pc.currentRemoteDescription){await pc.setRemoteDescription(o);await flush(u)}}
else if(x.kind=='ice'){const pc=G.pcs[u];if(pc&&pc.remoteDescription)await pc.addIceCandidate(o).catch(()=>{});else(G.buf[u]=G.buf[u]||[]).push(o)}}catch{}
deleteDoc(d.ref).catch(()=>{})}
async function flush(u){const pc=G.pcs[u];for(const c of G.buf[u]||[])await pc.addIceCandidate(c).catch(()=>{});G.buf[u]=[]}
function drop(u){try{G.pcs[u]?.close()}catch{}delete G.pcs[u];untile(u)}
/* ---- UI ---- */
function ui(){const r=document.createElement('div');r.id='gcr';r.className='gcr';r.innerHTML=`<div class="gch"><button class="gcb" data-act="gcmin" aria-label="Kecilkan">⌄</button><b id="gct_t">VC Grup</b><span class="sp"></span><button class="gcb" data-act="gcspk" aria-label="Speaker">${I.vol||'🔊'}</button></div><div class="gcg" id="gcg"></div><div class="gcbar"><button data-act="gccam" id="gc_c" aria-label="Kamera">${I.video||'📹'}</button><button data-act="gcmic" id="gc_m" aria-label="Mikrofon">${I.mic}</button><button data-act="gcadd" aria-label="Undang">${I.plus||'+'}</button><button class="end" data-act="gcend" aria-label="Akhiri">${I.x}</button></div>`;document.body.appendChild(r)}
async function head(x){const el=$('#gct_t');if(!el)return;const h=await getUser(x.host);el.textContent='VC '+(h.displayName||h.username)+' · '+(x.joined||[]).length}
async function tile(u,stream,me){const g=$('#gcg');if(!g)return;let t=$(`.gct[data-u="${u}"]`,g);const usr=await getUser(u);
if(!t){t=document.createElement('div');t.className='gct';t.dataset.u=u;t.innerHTML=`<video autoplay playsinline ${me?'muted':''}></video><div class="gca">${av(usr,'xl')}</div><span class="gcn">${esc(me?'Kamu':(usr.displayName||usr.username))}</span>`;g.appendChild(t)}
const v=$('video',t);v.srcObject=stream;v.play?.().catch(()=>{});const has=stream.getVideoTracks().length>0;t.classList.toggle('novid',!has);g.dataset.n=g.children.length}
function untile(u){const t=$(`.gct[data-u="${u}"]`);t&&t.remove();const g=$('#gcg');g&&(g.dataset.n=g.children.length)}
A.gccam=e=>{const t=G?.st.getVideoTracks()[0];if(!t)return toast('Ini VC suara');t.enabled=!t.enabled;e.classList.toggle('off',!t.enabled);$(`.gct[data-u="${S.uid}"]`)?.classList.toggle('novid',!t.enabled)};
A.gcmic=e=>{const t=G?.st.getAudioTracks()[0];if(t){t.enabled=!t.enabled;e.classList.toggle('off',!t.enabled)}};
A.gcspk=e=>{if(!G)return;G.spk=!G.spk;$$('#gcg .gct:not([data-u="'+S.uid+'"]) video').forEach(v=>v.muted=!G.spk);e.classList.toggle('off',!G.spk)};
A.gcmin=()=>{$('#gcr')?.classList.toggle('mini')};
A.gcadd=async()=>{if(!G)return;const d=await getDoc(doc(db,'gcalls',G.id));const c=d.data(),inv=new Set(c.invited||[]);const ids=[...(S.following||[])].filter(x=>!inv.has(x)&&x!=S.uid).slice(0,40);await Promise.all(ids.map(getUser));
sheet(`<h3>Undang ke VC</h3><div class="gcl">${ids.length?ids.map(id=>{const u=S.users[id];return `<label class="gcrw">${av(u)}<span class="sp">${nameOf(u)}</span><input type="checkbox" class="gck" value="${id}"></label>`}).join(''):'<div class="mut c pad">Tidak ada lagi yang bisa diundang.</div>'}</div><button class="btn block" data-act="gcinv">Undang</button>`)};
A.gcinv=async()=>{if(!G)return;const m=$$('.gck:checked').map(c=>c.value);if(!m.length)return;const d=await getDoc(doc(db,'gcalls',G.id));const c=d.data();if((c.invited||[]).length+m.length>MAX+6)return toast('Terlalu banyak undangan');
if((c.joined||[]).length+m.length>MAX)return toast('VC maksimal '+MAX+' orang');
await updateDoc(doc(db,'gcalls',G.id),{invited:arrayUnion(...m)}).catch(x=>toast(errMsg(x)));m.forEach(u=>pushNotif(u,'gcall','mengundangmu VC grup','gc_'+G.id+'_'+u,{lid:G.id}));closeSheet();toast('Undangan terkirim')};
A.gcend=()=>leave(true);
async function leave(upd){const C=G;if(!C)return;G=null;C.un.forEach(f=>f());Object.values(C.pcs).forEach(p=>{try{p.close()}catch{}});C.st.getTracks().forEach(t=>t.stop());$('#gcr')?.remove();
if(upd){try{const d=await getDoc(doc(db,'gcalls',C.id));const c=d.data();const left=(c.joined||[]).filter(x=>x!=S.uid);await updateDoc(doc(db,'gcalls',C.id),left.length?{joined:arrayRemove(S.uid)}:{joined:[],active:false})}catch{}}}
/* ---- undangan masuk ---- */
function listen(){if(unInv)unInv();unInv=onSnapshot(query(collection(db,'gcalls'),where('invited','array-contains',S.uid),where('active','==',true)),s=>s.docChanges().forEach(async ch=>{if(ch.type!='added'||G||INV)return;const c=ch.doc.data();if(c.host==S.uid||(c.joined||[]).includes(S.uid))return;
const t=c.createdAt?.toMillis?.()||Date.now();if(Date.now()-t>120000)return;INV=ch.doc.id;const h=await getUser(c.host);
sheet(`<div class="c"><div style="margin:6px 0">${av(h,'xl')}</div><h3>${esc(h.displayName||h.username)} mengundangmu</h3><p class="mut">VC grup ${c.type=='video'?'video':'suara'}</p><div class="row" style="gap:10px;margin-top:12px"><button class="btn soft sp" data-act="gcdecl">Tolak</button><button class="btn sp" data-act="gcjoin" data-id="${ch.doc.id}">Gabung</button></div></div>`)}),()=>{})}
/* ---- hashtag, mention, repost cerita ---- */
A.htag=e=>go('tag',(e.dataset.t||'').toLowerCase());
A.mention=async e=>{const u=(e.dataset.u||'').toLowerCase().replace(/\.$/,'');try{const s=await getDoc(doc(db,'usernames',u));if(!s.exists())return toast('Akun @'+u+' tidak ditemukan');go('profile',s.data().uid)}catch(x){toast(errMsg(x))}};
views.tag=async function(t){const m=$('#main');t=String(t||'').toLowerCase();const tok=S.tok;S.tagT=t;S.tagK=S.tagK||'post';
m.innerHTML=`${back('home')}#${esc(t)}</h3></div><div class="seg" style="margin:8px 14px"><button data-act="tagtab" data-k="post" class="${S.tagK=='post'?'on':''}">Postingan</button><button data-act="tagtab" data-k="reel" class="${S.tagK=='reel'?'on':''}">Reels</button></div><div id="tgl"><div class="mut c pad">Memuat…</div></div>`;
let ps=[];try{const s=await getDocs(query(collection(db,'posts'),where('tags','array-contains',t),limit(60)));ps=s.docs.map(d=>({id:d.id,...d.data()}))}catch(x){}
if(tok!==S.tok)return;await Promise.all([...new Set(ps.map(p=>p.uid))].map(u=>getUser(u).catch(()=>0)));S.tagPs=ps.filter(p=>S.users[p.uid]&&!p.archived).sort((a,b)=>(b.createdAt?.toMillis?.()||0)-(a.createdAt?.toMillis?.()||0));S.tagPs.forEach(p=>S.pc[p.id]=p);drawTag()};
function drawTag(){const el=$('#tgl');if(!el)return;const l=(S.tagPs||[]).filter(p=>(p.type=='reel')==(S.tagK=='reel'));el.innerHTML=l.length?l.map(card).join(''):`<div class="mut c pad">Belum ada ${S.tagK=='reel'?'reels':'postingan'} dengan #${esc(S.tagT)}.</div>`}
A.tagtab=e=>{S.tagK=e.dataset.k;$$('.seg button',e.parentNode).forEach(b=>b.classList.toggle('on',b==e));drawTag()};
A.strepost=async e=>{const x=(S.sv?.list||[])[S.sv.i];if(!x)return;e.disabled=true;try{await setDoc(doc(collection(db,'stories')),{uid:S.uid,image:x.image,text:('via @'+(S.users[x.uid]?.username||'')).slice(0,120),ref:x.id,createdAt:serverTimestamp()});toast('Ditambahkan ke ceritamu')}catch(er){toast(errMsg(er));e.disabled=false}};
return {ACT:A,views,listen,leave:()=>leave(true),inCall:()=>!!G}}
