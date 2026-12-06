/* AEVRIX fitur tambahan: chat, grup, stiker, game match, reels, sorotan, pengaturan, komentar berbalas, live suara, keamanan */
import {runTransaction,getCountFromServer,doc,getDoc,setDoc,updateDoc,deleteDoc,addDoc,collection,query,where,orderBy,limit,onSnapshot,getDocs,serverTimestamp,writeBatch,increment,arrayUnion,arrayRemove} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";
import {EmailAuthProvider,GoogleAuthProvider,reauthenticateWithCredential,reauthenticateWithPopup,deleteUser,sendPasswordResetEmail,sendEmailVerification} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";

export function install(X){
const {S,db,auth,$,$$,esc,fmt,ago,toast,errMsg,shrink,shrinkSq,cutout,sheet,closeSheet,back,ic,I,av,nameOf,getUser,go,SK,BLUE,isBlue,kfmt,nv,pushNotif,card,hydrate,ACT,ADM,mkind,qd,purgeUser,CLOUD,sendMoney,getCat,catIcon,TIER}=X;
const views={},A={};
const sv=p=>`<svg viewBox="0 0 24 24">${p}</svg>`;
const addI=(k,p)=>{if(!I[k])I[k]=sv(p)};
addI('cam','<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>');
addI('share','<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>');
addI('menu','<path d="M4 7h16M4 12h16M4 17h16"/>');
addI('users','<circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 14c2 .5 3.5 2.2 3.5 5"/>');
addI('game','<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M8 10.5v4M6 12.5h4"/><circle cx="15.5" cy="11.5" r=".6"/><circle cx="17.5" cy="13.5" r=".6"/>');
addI('micoff','<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M4 4l16 16"/>');
addI('play','<path d="M7 4l13 8-13 8z"/>');
addI('pin','<path d="M9 3h6l-1 6 3 3v1.5H7V12l3-3z"/><path d="M12 14v7"/>');
addI('flag','<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>');
addI('trash','<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>');
addI('reply','<path d="M9 7 4 12l5 5"/><path d="M4 12h9a7 7 0 0 1 7 7"/>');
addI('vol','<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>');
addI('mute','<path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9 4 6M21 9l-4 6"/>');
addI('sticker','<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8l-6 6H6a2 2 0 0 1-2-2z"/><path d="M14 20v-4a2 2 0 0 1 2-2h4"/><circle cx="9" cy="10" r=".8"/><circle cx="14" cy="10" r=".8"/>');
addI('palette','<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2.2-.6-1.4.2-2.8 1.8-2.8H18a3 3 0 0 0 3-3C21 6.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15.5" cy="7.5" r="1"/>');
addI('shield','<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>');
addI('lock','<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>');
addI('mail','<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/>');
addI('refresh','<path d="M20 11a8 8 0 0 0-14-4L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14 4l2-2"/><path d="M20 20v-5h-5"/>');
addI('upload','<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>');
addI('play','<path d="M8 5v14l11-7z"/>');
addI('gear','<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>');
addI('heart2','<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>');
addI('archive','<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>');
addI('inbox','<path d="M4 13 6.5 5h11L20 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 13h4l1 2h6l1-2h4"/>');
addI('check2','<path d="m5 12.5 4.5 4.5L19 7.5"/>');

/* ---------- util ---------- */
const hm=t=>{const d=t?.toDate?t.toDate():new Date();return d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace(':','.')};
const dayLbl=t=>{const d=t?.toDate?t.toDate():new Date(),n=new Date(),y=new Date(Date.now()-864e5),same=(a,b)=>a.toDateString()==b.toDateString();return same(d,n)?'Hari ini':same(d,y)?'Kemarin':d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})};
const ms=t=>t?.toMillis?t.toMillis():Date.now();
const jbtn=(a,i,extra='')=>`<button class="ib" data-act="${a}" ${extra}>${I[i]}</button>`;
const toBlob=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)});

/* ---------- KEAMANAN: filter kata kasar otomatis ---------- */
const BAD_LONG=['kontol','memek','ngentot','bangsat','bajingan','jancok','jancuk','pepek','anjing','pelacur','bokep','ngewe','fuck','shit','bitch','asshole','pussy','nigger','nigga','whore','cunt','porn','goblok','tolol','kampret','brengsek','sialan','lonte','jablay','keparat','cabul','titit'];
const BAD_SHORT=['asu','tai','babi','coli','dick','slut','rape','anjg','bgst','kntl','mmk','pantek','perek','jembut','itil'];
const LEET={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s','!':'i','8':'b'};
const norm=s=>String(s||'').toLowerCase().replace(/[013457@$!8]/g,c=>LEET[c]||c).replace(/(.)\1{2,}/g,'$1$1');
const squash=s=>norm(s).replace(/[^a-z]/g,'').replace(/(.)\1+/g,'$1');
const reTok=new RegExp('(^|[^a-z])('+[...BAD_LONG,...BAD_SHORT].join('|')+')(?=$|[^a-z])','gi');
const isBad=s=>{if(!s)return false;const n=norm(s);reTok.lastIndex=0;if(reTok.test(n))return true;const q=squash(s);return BAD_LONG.some(w=>q.includes(w.replace(/(.)\1+/g,'$1')))};
const tokHit=s=>{const n=norm(s);reTok.lastIndex=0;return reTok.test(n)};
const mask=s=>{s=String(s||'');if(!isBad(s))return s;return s.replace(/[\p{L}\p{N}@$!]+/gu,w=>isBad(' '+w+' ')?'*'.repeat(Math.min(w.length,6)):w)};
function logMod(area,text){try{addDoc(collection(db,'modLog'),{uid:S.uid||'',area,sample:String(text).slice(0,80),at:serverTimestamp()}).catch(()=>{})}catch{}}
function guard(text,area,hard=false){if(!isBad(text))return true;logMod(area,text);toast(hard?'Kata tidak pantas terdeteksi. Ganti dulu ya.':'Pesan mengandung kata terlarang dan tidak dikirim');return false}
const safe=s=>fmt(mask(s));

/* ---------- CHAT ---------- */
async function loadPrefs(){try{const s=await getDocs(collection(db,'users',S.uid,'chatPrefs'));S.cpref=Object.fromEntries(s.docs.map(d=>[d.id,d.data()]))}catch{S.cpref=S.cpref||{}}}
const chatOther=c=>c.isGroup?null:c.members.find(x=>x!=S.uid);
views.chats=async function(){const t=S.tok,m=$('#main'),tab=S.ctab||'all';
m.innerHTML=`${back('home')}Pesan</h3><span class="sp"></span><button class="ib" data-act="gamehub" aria-label="Game">${I.game}</button><button class="ib" data-act="newgroup" aria-label="Grup baru">${I.users}</button><button class="btn sm" data-act="newchat">+ Baru</button></div><div class="seg" id="ctabs"></div><div id="cl2" class="card">${'<div class="chat-item"><div class="sk av"></div><div class="sk" style="height:14px;width:50%"></div></div>'.repeat(3)}</div>`;
if(!S.cpref)await loadPrefs();
const all=S.chats.filter(c=>c.lastAt||c.isGroup).sort((a,b)=>ms(b.lastAt||b.createdAt)-ms(a.lastAt||a.createdAt));
const arch=c=>!!S.cpref?.[c.id]?.archived,reqIn=c=>!c.isGroup&&c.req===true&&c.reqFrom&&c.reqFrom!=S.uid;
const lists={all:all.filter(c=>!arch(c)&&!reqIn(c)),grp:all.filter(c=>c.isGroup&&!arch(c)),req:all.filter(c=>!arch(c)&&reqIn(c)),arc:all.filter(arch)};
await Promise.all(all.flatMap(c=>c.isGroup?[]:[getUser(chatOther(c))]));if(t!==S.tok)return;
$('#ctabs').innerHTML=[['all','Semua',0],['grp','Grup',0],['req','Permintaan',lists.req.length],['arc','Arsip',0]].map(([k,l,n])=>`<button class="${tab==k?'on':''}" data-act="ctab" data-t="${k}">${l}${n?` <span class="pill b">${n}</span>`:''}</button>`).join('');
const L=lists[tab];$('#cl2').innerHTML=L.length?L.map(c=>{const g=c.isGroup,u=g?null:S.users[chatOther(c)],a=g?(c.photo?`<img class="av" src="${esc(c.photo)}" alt="">`:`<div class="av">${esc((c.name||'G')[0].toUpperCase())}</div>`):av(u);
return`<div class="chat-item" data-act="go" data-v="thread" data-a="${g?'g:'+c.id:u.uid}">${a}<div class="sp"><div>${g?`<span class="nm">${esc(c.name)}</span> <span class="pill b">${c.kind=='family'?'Family':'Grup'}</span>`:nameOf(u)+(streakOf(c)>=2?` <span class="sfl">${I.flame}${streakOf(c)}</span>`:'')}</div><div class="un">${c.lastFrom==S.uid?'Kamu: ':''}${esc(mask((c.last||'').slice(0,50)))}${!g&&c.req&&c.reqFrom==S.uid?' · menunggu diterima':''}</div></div><div style="text-align:right"><div class="un">${c.lastAt?hm(c.lastAt):''}</div><button class="ib" data-act="carch" data-id="${c.id}" aria-label="${tab=='arc'?'Keluarkan dari arsip':'Arsipkan'}">${tab=='arc'?I.inbox:I.archive}</button></div></div>`}).join(''):`<p class="mut c pad">${tab=='req'?'Tidak ada permintaan pesan.':tab=='arc'?'Arsip kosong.':'Belum ada percakapan. Tekan “+ Baru” atau buat grup.'}</p>`;if(tab=='all'||tab=='grp'){$('#cl2').insertAdjacentHTML('afterend',`<div class="sec"><i></i><h3>Mini Games</h3></div><div class="card mg">${GAMES.map((g,i)=>`<button class="chat-item" style="width:100%;text-align:left;background:none" data-act="go" data-v="${g[0]}"><span class="ic gi" style="width:38px;height:38px">${ico(GI[i]||'game')}</span><div class="sp"><b>${g[2]}</b><div class="un">${g[3].slice(0,52)}</div></div></button>`).join('')}</div>`)}};
A.ctab=e=>{S.ctab=e.dataset.t;views.chats()};
A.carch=async e=>{const id=e.dataset.id,on=!S.cpref?.[id]?.archived;S.cpref=S.cpref||{};S.cpref[id]={archived:on};await setDoc(doc(db,'users',S.uid,'chatPrefs',id),{archived:on});toast(on?'Chat diarsipkan':'Dikeluarkan dari arsip');views.chats()};
A.newchat=async()=>{const n=(prompt('Username tujuan:')||'').trim().toLowerCase().replace('@','');if(!n)return;const s=await getDoc(doc(db,'usernames',n));if(!s.exists())return toast('Username tidak ditemukan');if(s.data().uid==S.uid)return toast('Itu kamu sendiri');go('thread',s.data().uid)};

views.thread=async function(arg){const t=S.tok,isG=String(arg).startsWith('g:');let cid,o=null,g=null,cd=null;
if(isG){cid=arg.slice(2);const s=await getDoc(doc(db,'chats',cid)).catch(()=>null);if(!s||!s.exists()){toast('Grup tidak ditemukan');return go('chats')}g={id:cid,...s.data()};cd=g;await Promise.all(g.members.map(getUser))}
else{o=await getUser(arg);cid=[S.uid,arg].sort().join('_');const s=await getDoc(doc(db,'chats',cid)).catch(()=>null);cd=s&&s.exists()?{id:cid,...s.data()}:null}
if(t!==S.tok)return;S.cid=cid;S.rt=null;
const head=isG?`<span data-act="ginfo" data-id="${cid}">${g.photo?`<img class="av" src="${esc(g.photo)}" alt="">`:`<div class="av">${esc((g.name||'G')[0].toUpperCase())}</div>`}</span><div data-act="ginfo" data-id="${cid}"><span class="nm">${esc(g.name)}</span><div class="un">${g.members.length} anggota · ${g.kind=='family'?'Family':'Grup'}</div></div>`:`<span data-act="go" data-v="profile" data-a="${arg}">${av(o)}</span><div>${nameOf(o)}<div class="un">@${esc(o.username)}</div></div>`;
$('#main').innerHTML=`<div class="row pad glass" style="position:sticky;top:60px;z-index:10;border-radius:0 0 20px 20px"><button class="ib" data-act="go" data-v="chats">${I.back}</button>${head}<span class="sp"></span>${isG?'':`<button class="ib" data-act="callto" data-t="voice" data-u="${arg}" aria-label="Panggilan suara">${I.phone}</button><button class="ib" data-act="callto" data-t="video" data-u="${arg}" aria-label="Panggilan video">${I.video}</button>`}<button class="ib" data-act="boxsheet" aria-label="Kotak kejutan">${I.box}</button><button class="ib" data-act="cthm" aria-label="Tema chat">${I.palette}</button>${isG?'':`<button class="ib" data-act="carch" data-id="${cid}" aria-label="Arsipkan">${I.archive}</button>`}</div><div id="rq"></div><div class="msgs" id="ms"><p class="mut c">${cd?'Memuat…':'Belum ada pesan. Sapa duluan!'}</p></div>
<div class="compose glass"><label class="ib" style="margin:0;cursor:pointer">${ic('clip')}<input id="m_im" type="file" accept="image/*" hidden></label><button class="ib" data-act="stkopen" aria-label="Stiker">${I.sticker}</button><button class="ib" data-act="vnrec" aria-label="Pesan suara">${I.mic}</button><input id="m_in" placeholder="Tulis pesan…" maxlength="1000"><button class="btn sm" data-act="sendmsg" data-o="${arg}">${I.send.replace('<svg','<svg style="width:20px;height:20px;stroke:#fff"')}</button></div>`;
const showReq=()=>{const r=$('#rq');if(!r)return;r.innerHTML=(!isG&&streakOf(cd)>=2?`<div class="strk">${I.flame} Streak ${streakOf(cd)} hari bersama @${esc(o.username)}</div>`:'')+(cd&&!isG&&cd.req&&cd.reqFrom&&cd.reqFrom!=S.uid?`<div class="card pad" style="margin:8px 12px"><b>Permintaan pesan</b><p class="mut" style="margin:4px 0 10px">@${esc(o.username)} belum saling follow denganmu. Terima untuk membalas.</p><div class="row"><button class="btn sm" data-act="reqok">Terima</button><button class="btn sm soft" data-act="carch" data-id="${cid}">Abaikan</button></div></div>`:'')};showReq();
S.rt={cid,isG,arg,cd,o,g,showReq,started:false};
const start=()=>{if(S.rt.started)return;S.rt.started=true;S.vu.push(onSnapshot(query(collection(db,'chats',cid,'messages'),orderBy('createdAt','asc'),limit(300)),async s=>{const l=$('#ms');if(!l)return;const ids=[...new Set(s.docs.map(d=>d.data().from))];await Promise.all(ids.map(getUser));let last='',h='';
s.docs.forEach(d=>{const x=d.data(),dl=dayLbl(x.createdAt);if(dl!==last){h+=`<div class="dsep"><span>${dl}</span></div>`;last=dl}const me=x.from==S.uid,sn=isG&&!me?`<div class="sn">${esc(S.users[x.from]?.displayName||S.users[x.from]?.username||'')}</div>`:'';
if(x.kind=='sticker'||x.kind=='gif')h+=`<div class="stk ${me?'me':'th'}">${sn}<img src="${esc(x.img)}" alt=""><span class="tm">${hm(x.createdAt)}</span></div>`;
else if(x.kind=='post')h+=`<div class="shp ${me?'me':'th'}" data-act="go" data-v="post" data-a="${esc(x.ref)}" data-ref="${esc(x.ref)}">${sn}<div class="shpb"><span class="mut">Memuat postingan…</span></div><span class="tm">${hm(x.createdAt)}</span></div>`;
else if(x.kind=='vn'&&x.aud)h+=vnHtml(x,me,sn);
else if(x.kind=='box')h+=boxHtml(d.id,x,me,sn);
else h+=`<div class="bub ${me?'me':'th'}${bigE(x.text)&&!x.img?' big':''}">${sn}${x.img?`<img src="${esc(x.img)}" alt="">`:''}${esc(mask(x.text))}<span class="tm">${hm(x.createdAt)}</span></div>`});
l.innerHTML=h||'<p class="mut c">Belum ada pesan. Sapa duluan!</p>';fillShp(l);requestAnimationFrame(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:'auto'}))},e=>toast(errMsg(e))))};
S.rt.start=start;if(cd)start();ctApply();
$('#m_in').addEventListener('keydown',e=>{if(e.key=='Enter')$('[data-act=sendmsg]').click()});
$('#m_im').addEventListener('change',async e=>{const f=e.target.files[0];if(f)sendAny({img:await shrink(f,700,.7)})})};
async function sendAny({text='',img='',kind='',aud='',dur=0,ref=''}){const R=S.rt;if(!R)return;text=(text||'').trim();if(!text&&!img&&!aud&&!ref)return;if(text&&!guard(text,'chat'))return;
try{if(!R.isG&&!R.cd){const mutual=S.following.has(R.arg)&&await getDoc(doc(db,'follows',R.arg+'_'+S.uid)).then(d=>d.exists()).catch(()=>false);
if(R.o?.privacy?.dm=='mutual'&&!mutual)return toast('Pengguna ini hanya menerima pesan dari teman yang saling follow');
const data={members:[S.uid,R.arg].sort(),req:!mutual,reqFrom:S.uid};await setDoc(doc(db,'chats',R.cid),data);R.cd={id:R.cid,...data};R.start()}
const b=writeBatch(db);b.set(doc(collection(db,'chats',R.cid,'messages')),{from:S.uid,text,img,kind:kind||(img?'img':'text'),...(aud?{aud,dur}:{}),...(ref?{ref}:{}),createdAt:serverTimestamp()});
const up={last:kind=='sticker'?'Stiker':kind=='gif'?'GIF':kind=='vn'?'Pesan suara':kind=='box'?'Kotak kejutan':img?'Foto':text.slice(0,80),lastAt:serverTimestamp(),lastFrom:S.uid};if(!R.isG&&R.cd&&!(R.cd.req&&R.cd.reqFrom!=S.uid))Object.assign(up,streakUp(R.cd));if(R.cd?.req&&R.cd.reqFrom!=S.uid){up.req=false;R.cd.req=false;R.showReq()}
b.update(doc(db,'chats',R.cid),up);await b.commit()}catch(e){toast(errMsg(e))}}
A.sendmsg=()=>{const i=$('#m_in');const t=i.value;i.value='';sendAny({text:t})};
A.reqok=async()=>{const R=S.rt;if(!R)return;await updateDoc(doc(db,'chats',R.cid),{req:false});R.cd.req=false;R.showReq();toast('Permintaan diterima')};

/* ---------- STIKER & GIF ---------- */
async function loadStk(){try{const s=await getDocs(collection(db,'users',S.uid,'stickers'));S.stk=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>ms(b.at)-ms(a.at))}catch{S.stk=S.stk||[]}}
async function stkSheet(){if(!S.stk)await loadStk();const st=S.stk.filter(x=>x.kind!='gif'),gf=S.stk.filter(x=>x.kind=='gif');
const grid=l=>l.length?`<div class="stkgrid">${l.map(x=>`<div class="stkc"><button data-act="stksend" data-id="${x.id}"><img src="${esc(x.img)}" alt=""></button><button class="stkx" data-act="stkdel" data-id="${x.id}" aria-label="Hapus">${I.x}</button></div>`).join('')}</div>`:'<p class="mut">Belum ada.</p>';
sheet(`<h3>Stiker &amp; GIF</h3><div class="row" style="flex-wrap:wrap;margin:8px 0"><label class="btn sm soft" style="cursor:pointer">${I.plus.replace('<svg','<svg style="width:16px;height:16px"')} Buat stiker<input id="sk_f" type="file" accept="image/*" hidden></label><label class="btn sm soft" style="cursor:pointer">${I.plus.replace('<svg','<svg style="width:16px;height:16px"')} Tambah GIF<input id="gf_f" type="file" accept="image/gif" hidden></label></div><label class="row" style="gap:8px;margin:0 0 8px"><input id="sk_bg" type="checkbox" checked style="width:auto"> Hapus background polos otomatis</label><div class="sec"><i></i><h3>Stiker</h3></div>${grid(st)}<div class="sec"><i></i><h3>GIF</h3></div>${grid(gf)}<p class="mut">Stiker dipotong persegi. GIF maksimal 550 KB agar muat di database gratis.</p>`);
$('#sk_f').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const img=$('#sk_bg').checked?await cutout(f):await shrinkSq(f,256,.8);if(img.length>380000)throw Error('Gambar terlalu besar');const r=await addDoc(collection(db,'users',S.uid,'stickers'),{img,kind:'sticker',at:serverTimestamp()});S.stk.unshift({id:r.id,img,kind:'sticker'});toast('Stiker ditambahkan');stkSheet()}catch(x){toast(errMsg(x))}});
$('#gf_f').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;if(f.type!='image/gif')return toast('Pilih file .gif');if(f.size>550*1024)return toast('GIF maksimal 550 KB');try{const img=await toBlob(f);const r=await addDoc(collection(db,'users',S.uid,'stickers'),{img,kind:'gif',at:serverTimestamp()});S.stk.unshift({id:r.id,img,kind:'gif'});toast('GIF ditambahkan');stkSheet()}catch(x){toast(errMsg(x))}})}
A.stkopen=stkSheet;
A.stksend=e=>{const x=S.stk.find(y=>y.id==e.dataset.id);if(!x)return;closeSheet();sendAny({img:x.img,kind:x.kind})};
A.stkdel=async e=>{await deleteDoc(doc(db,'users',S.uid,'stickers',e.dataset.id)).catch(x=>toast(errMsg(x)));S.stk=S.stk.filter(y=>y.id!=e.dataset.id);stkSheet()};

/* ---------- GRUP & FAMILY ---------- */
A.newgroup=()=>{S.gnew={members:[],kind:'group'};const draw=()=>{const el=$('#gm_l');if(el)el.innerHTML=S.gnew.members.map(m=>`<span class="pill b" style="margin:2px">@${esc(m.username)} <button class="mut" data-act="gmrm" data-u="${m.uid}" style="padding:0 2px">${I.x.replace('<svg','<svg style="width:12px;height:12px"')}</button></span>`).join('')||'<span class="mut">Belum ada anggota</span>'};
sheet(`<h3>Buat grup / family</h3><div class="seg" style="margin:8px 0"><button class="on" data-act="gkind" data-k="group">Grup</button><button data-act="gkind" data-k="family">Family</button></div><label>Foto (opsional)</label><input id="g_ph" type="file" accept="image/*"><label>Nama</label><input id="g_nm" maxlength="40" placeholder="Nama grup"><label>Tambah anggota (username)</label><div class="row"><input id="g_us" placeholder="username"><button class="btn sm" data-act="gmadd">Tambah</button></div><div id="gm_l" style="margin-top:8px"></div><div style="height:12px"></div><button class="btn block" data-act="gcreate">Buat</button>`);draw();S.gdraw=draw};
A.gkind=e=>{S.gnew.kind=e.dataset.k;$$('[data-act=gkind]').forEach(b=>b.classList.toggle('on',b==e))};
A.gmadd=async()=>{const n=$('#g_us').value.trim().toLowerCase().replace('@','');if(!n)return;const s=await getDoc(doc(db,'usernames',n));if(!s.exists())return toast('Username tidak ditemukan');const uid=s.data().uid;if(uid==S.uid||S.gnew.members.some(m=>m.uid==uid))return toast('Sudah ada');const u=await getUser(uid);S.gnew.members.push({uid,username:u.username});$('#g_us').value='';S.gdraw()};
A.gmrm=e=>{S.gnew.members=S.gnew.members.filter(m=>m.uid!=e.dataset.u);S.gdraw()};
A.gcreate=async e=>{const nm=$('#g_nm').value.trim();if(!nm)return toast('Isi nama grup');if(!guard(nm,'group',true))return;e.disabled=true;try{const ph=$('#g_ph').files[0],photo=ph?await shrinkSq(ph,200,.8):'';const mem=[S.uid,...S.gnew.members.map(m=>m.uid)];
const r=await addDoc(collection(db,'chats'),{members:mem,isGroup:true,name:nm,photo,kind:S.gnew.kind,owner:S.uid,last:'Grup dibuat',lastAt:serverTimestamp(),lastFrom:S.uid,createdAt:serverTimestamp()});closeSheet();go('thread','g:'+r.id)}catch(x){toast(errMsg(x));e.disabled=false}};
A.ginfo=async e=>{const id=e.dataset.id,s=await getDoc(doc(db,'chats',id)).catch(()=>null);if(!s||!s.exists())return;const g={id,...s.data()},owner=g.owner==S.uid;await Promise.all(g.members.map(getUser));
sheet(`<h3>${esc(g.name)}</h3><p class="mut">${g.kind=='family'?'Family':'Grup'} · ${g.members.length} anggota</p>${owner?`<label>Ganti nama</label><div class="row"><input id="gi_nm" value="${esc(g.name)}" maxlength="40"><button class="btn sm" data-act="grename" data-id="${id}">Simpan</button></div><label>Tambah anggota</label><div class="row"><input id="gi_us" placeholder="username"><button class="btn sm" data-act="gadd" data-id="${id}">Tambah</button></div>`:''}<div style="margin-top:10px">${g.members.map(m=>{const u=S.users[m];return`<div class="chat-item" data-act="go" data-v="profile" data-a="${m}">${av(u)}<div class="sp">${nameOf(u)}<div class="un">@${esc(u.username)}${m==g.owner?' · pembuat':''}</div></div></div>`}).join('')}</div><div style="height:10px"></div><button class="btn soft block" data-act="gleave" data-id="${id}">Keluar dari grup</button>`)};
A.grename=async e=>{const n=$('#gi_nm').value.trim();if(!n||!guard(n,'group',true))return;await updateDoc(doc(db,'chats',e.dataset.id),{name:n}).catch(x=>toast(errMsg(x)));closeSheet();views.thread('g:'+e.dataset.id)};
A.gadd=async e=>{const n=$('#gi_us').value.trim().toLowerCase().replace('@','');const s=await getDoc(doc(db,'usernames',n));if(!s.exists())return toast('Username tidak ditemukan');await updateDoc(doc(db,'chats',e.dataset.id),{members:arrayUnion(s.data().uid)}).catch(x=>toast(errMsg(x)));toast('Anggota ditambahkan');A.ginfo({dataset:{id:e.dataset.id}})};
A.gleave=async e=>{if(!confirm('Keluar dari grup ini?'))return;const s=await getDoc(doc(db,'chats',e.dataset.id));await updateDoc(doc(db,'chats',e.dataset.id),{members:s.data().members.filter(m=>m!=S.uid)}).catch(x=>toast(errMsg(x)));closeSheet();go('chats')};

/* ---------- GAME: Soulmate Radar ---------- */
const MODES={pacar:['Cari Pacar','heart2'],besti:['Cari Besti','users'],relasi:['Cari Relationship','star']};
const HOB=[['gaming','🎮','Gaming'],['musik','🎵','Musik'],['film','🎬','Film'],['baca','📚','Baca buku'],['olahraga','⚽','Olahraga'],['seni','🎨','Seni'],['foto','📷','Fotografi'],['travel','✈️','Traveling'],['kuliner','🍜','Kuliner'],['hewan','🐱','Pecinta hewan'],['dance','💃','Dance'],['hiking','🏔️','Mendaki'],['karaoke','🎤','Karaoke'],['coding','💻','Coding'],['tanaman','🌱','Tanaman'],['kopi','☕','Ngopi'],['diy','🧶','DIY'],['band','🎸','Main musik'],['otomotif','🏍️','Otomotif'],['belanja','🛍️','Belanja'],['masak','🍳','Masak'],['anime','📺','Anime/K-drama'],['yoga','🧘','Yoga'],['nulis','✍️','Menulis']];
const VIBE=[['introvert','🌙','Introvert'],['ambivert','⚖️','Ambivert'],['ekstrovert','🔥','Ekstrovert']];
const WKND=[['rumah','🏠','Rebahan di rumah'],['campur','🌤️','Campur'],['keluar','🎉','Jalan-jalan']];
const LOVE=[['kata','💬','Kata-kata manis'],['waktu','⏳','Waktu bersama'],['hadiah','🎁','Hadiah'],['bantu','🤝','Perhatian & bantuan'],['sentuh','🤗','Sentuhan/peluk']];
const labelOf=(L,k)=>{const x=L.find(a=>a[0]==k);return x?x[1]+' '+x[2]:''};
const chipsG=(g,L,sel,multi)=>L.map(a=>`<button type="button" class="tch ${(multi?sel.has(a[0]):sel==a[0])?'on':''}" data-act="mmt" data-g="${g}" data-k="${a[0]}">${a[1]} ${a[2]}</button>`).join('');
A.mmt=e=>{const g=e.dataset.g,k=e.dataset.k,T=S.mmT;if(g=='hob'){if(T.hob.has(k))T.hob.delete(k);else{if(T.hob.size>=8)return toast('Maksimal 8 hobi');T.hob.add(k)}e.classList.toggle('on',T.hob.has(k))}else{T[g]=k;$$(`.tch[data-g="${g}"]`).forEach(b=>b.classList.toggle('on',b.dataset.k==k))}};
function mmForm(me){S.mmT={hob:new Set(me?.hobbies||[]),vibe:me?.vibe||'',wk:me?.weekend||'',ll:me?.love||''};S.mmode=me?.mode||'pacar';
$('#mt').innerHTML=`<div class="card pad"><h3>${me?'Ubah':'Bikin'} profil match</h3><p class="mut">Profilmu hanya tampil di Soulmate Radar. Kamu bisa menghapusnya kapan saja.</p><label>Aku mencari</label><div class="seg" id="mm_s">${Object.entries(MODES).map(([k,v])=>`<button class="${S.mmode==k?'on':''}" data-act="mmode" data-k="${k}">${v[0].replace('Cari ','')}</button>`).join('')}</div>
<label>Pilih hobimu (maks 8)</label><div class="tchs">${chipsG('hob',HOB,S.mmT.hob,true)}</div>
<label>Kamu tipe yang mana?</label><div class="tchs">${chipsG('vibe',VIBE,S.mmT.vibe)}</div>
<label>Akhir pekan idealmu</label><div class="tchs">${chipsG('wk',WKND,S.mmT.wk)}</div>
<label>Bahasa cintamu</label><div class="tchs">${chipsG('ll',LOVE,S.mmT.ll)}</div>
<label>Umur (opsional)</label><input id="mm_ag" type="number" min="13" max="99" value="${me?.age||''}"><label>Tentang aku</label><textarea id="mm_ab" maxlength="160" placeholder="Sifat, vibes kamu…">${esc(me?.about||'')}</textarea><label>Yang kucari</label><textarea id="mm_lk" maxlength="160" placeholder="Tipe orang yang kamu cari…">${esc(me?.looking||'')}</textarea><div style="height:12px"></div><button class="btn block" data-act="mmsave">${me?'Simpan':'Mulai'}</button></div>`}
A.gamehub=()=>go('games');
A.matchopen=()=>{closeSheet();go('match')};
views.match=async function(){const t=S.tok;$('#main').innerHTML=`${back('games')}Soulmate Radar</h3></div><div id="mt">${SK}</div>`;
const me=await getDoc(doc(db,'matchPool',S.uid)).then(d=>d.exists()?d.data():null).catch(()=>null);if(t!==S.tok)return;S.mm=me;
if(!me||S.mmEdit){mmForm(me);return}
S.mmode=S.mmode||me.mode;deck()};
A.mmode=e=>{S.mmode=e.dataset.k;$$('#mm_s button').forEach(b=>b.classList.toggle('on',b==e))};
A.mmsave=async e=>{const ab=$('#mm_ab').value.trim(),lk=$('#mm_lk').value.trim(),T=S.mmT;if(!ab)return toast('Isi tentang aku');if(!T.hob.size)return toast('Pilih minimal 1 hobi');if(!T.vibe)return toast('Pilih introvert / ekstrovert');if(!guard(ab+' '+lk,'match',true))return;const ag=Math.floor(+$('#mm_ag').value)||0;if(ag&&ag<13)return toast('Umur minimal 13 tahun');e.disabled=true;
try{await setDoc(doc(db,'matchPool',S.uid),{uid:S.uid,mode:S.mmode,age:ag,about:ab.slice(0,160),looking:lk.slice(0,160),hobbies:[...T.hob],vibe:T.vibe,weekend:T.wk,love:T.ll,at:serverTimestamp()});S.mmEdit=false;views.match()}catch(x){toast(errMsg(x));e.disabled=false}};
function compat(a,b){if(!a||!b)return 0;const h1=new Set(a.hobbies||[]),h2=new Set(b.hobbies||[]);const inter=[...h1].filter(x=>h2.has(x)).length,uni=new Set([...h1,...h2]).size||1;let sc=Math.round(inter/uni*45);
const v1=a.vibe,v2=b.vibe;if(v1&&v2)sc+=v1==v2?20:(v1=='ambivert'||v2=='ambivert')?15:8;if(a.weekend&&a.weekend==b.weekend)sc+=15;else if(a.weekend&&b.weekend&&(a.weekend=='campur'||b.weekend=='campur'))sc+=8;if(a.love&&a.love==b.love)sc+=20;else if(a.love&&b.love)sc+=6;return Math.min(99,Math.max(8,sc+(inter?0:0)+10))}
async function deck(){const t=S.tok,el=$('#mt');if(!el)return;const mode=S.mmode;
el.innerHTML=`<div class="seg">${Object.entries(MODES).map(([k,v])=>`<button class="${mode==k?'on':''}" data-act="mmtab" data-k="${k}">${v[0]}</button>`).join('')}</div><div id="mdk">${SK}</div><div class="row pad" style="justify-content:center"><button class="btn sm soft" data-act="mmedit">Ubah profil match</button><button class="btn sm soft" data-act="mmdel">Hapus profil match</button></div>`;
const [pool,sw]=await Promise.all([getDocs(query(collection(db,'matchPool'),limit(80))).catch(()=>null),getDocs(query(collection(db,'matchSwipes'),where('from','==',S.uid))).catch(()=>null)]);if(t!==S.tok)return;
const done=new Set((sw?sw.docs:[]).map(d=>d.data().to));const cands=(pool?pool.docs:[]).map(d=>d.data()).filter(x=>x.uid!=S.uid&&!done.has(x.uid)&&x.mode==mode);await Promise.all(cands.map(c=>getUser(c.uid)));if(t!==S.tok)return;
S.mdeck=cands.map(c=>({c,s:compat(S.mm,c)+Math.random()*6})).sort((x,y)=>y.s-x.s).map(x=>x.c);showCand()}
function showCand(){const el=$('#mdk');if(!el)return;const c=S.mdeck[0];if(!c){el.innerHTML=`<div class="card pad c mut">Belum ada kandidat di kategori ini. Coba lagi nanti atau ajak temanmu.</div>`;return}const u=S.users[c.uid];
el.innerHTML=`<div class="card pad c"><div style="display:flex;justify-content:center">${av(u,'xl')}</div><div style="font-size:20px;margin-top:8px">${nameOf(u)}${c.age?` <span class="mut">· ${c.age}</span>`:''}</div><div class="un">@${esc(u.username)}</div><div class="cmp">${ic('heart')} Kecocokan ${compat(S.mm,c)}%</div><div class="tchs ro" style="justify-content:center">${(c.vibe?[`<span class="tch on">${labelOf(VIBE,c.vibe)}</span>`]:[]).concat((c.hobbies||[]).map(h=>`<span class="tch">${labelOf(HOB,h)}</span>`)).join('')}</div>${c.weekend||c.love?`<div class="mut" style="font-size:12px;margin-top:6px">${[c.weekend?'Weekend: '+labelOf(WKND,c.weekend):'',c.love?'Love language: '+labelOf(LOVE,c.love):''].filter(Boolean).join(' · ')}</div>`:''}<p style="margin:12px 0 4px"><b>Tentang</b><br>${safe(c.about)}</p>${c.looking?`<p style="margin:8px 0"><b>Mencari</b><br>${safe(c.looking)}</p>`:''}<div class="row" style="justify-content:center;margin-top:12px"><button class="btn soft" data-act="mmskip" data-u="${c.uid}">Lewati</button><button class="btn pink" data-act="mmlike" data-u="${c.uid}">${I.heart2.replace('<svg','<svg style="width:18px;height:18px;stroke:#fff"')} Suka</button></div></div>`}
A.mmtab=e=>{S.mmode=e.dataset.k;deck()};
A.mmedit=()=>{S.mmEdit=true;views.match()};
A.mmdel=async()=>{if(!confirm('Hapus profil match?'))return;await deleteDoc(doc(db,'matchPool',S.uid)).catch(x=>toast(errMsg(x)));S.mm=null;views.match()};
async function swipe(uid,like){const c=S.mdeck.shift();try{await setDoc(doc(db,'matchSwipes',S.uid+'_'+uid),{from:S.uid,to:uid,like,mode:S.mmode,at:serverTimestamp()});
if(like){const r=await getDoc(doc(db,'matchSwipes',uid+'_'+S.uid)).catch(()=>null);if(r&&r.exists()&&r.data().like){const cid=[S.uid,uid].sort().join('_');const ex=await getDoc(doc(db,'chats',cid)).catch(()=>null);if(!ex||!ex.exists())await setDoc(doc(db,'chats',cid),{members:[S.uid,uid].sort(),req:false,last:'Kalian saling suka di Soulmate Radar',lastAt:serverTimestamp(),lastFrom:S.uid});pushNotif(uid,'follow','cocok denganmu di Soulmate Radar');
const u=await getUser(uid);sheet(`<div class="c"><h3>${ic('heart')} It's a Match!</h3><p>Kamu dan <b>@${esc(u.username)}</b> saling suka.</p><button class="btn block" data-act="go" data-v="thread" data-a="${uid}">Kirim pesan</button></div>`)}else pushNotif(uid,'follow','ada yang menyukaimu di Soulmate Radar')}}catch(e){toast(errMsg(e))}showCand()}
A.mmlike=e=>swipe(e.dataset.u,true);A.mmskip=e=>swipe(e.dataset.u,false);

/* ---------- HUB GAME ---------- */
const GAMES=[['match','heart2','Soulmate Radar','Cari pacar, besti, atau relationship. Pilih hobi, introvert/ekstrovert, dapat % kecocokan.'],['confess','comment','Tembok Rahasia','Curhat dan rahasia anonim. Identitasmu tidak tampil.'],['wordle','star','Kata AEVRIX','Tebak kata 5 huruf setiap hari, 6 kesempatan.'],['tod','game','Spin Berani','Putar roda, dapat kebenaran atau tantangan seru.'],['quiz','users','Kuis Spirit Animal','Kamu tipe hewan apa? 6 pertanyaan singkat.'],['emoji','game','Emoji Detektif','Tebak arti rangkaian emoji, kumpulkan skor.']];
views.games=function(){$('#main').innerHTML=`${back('chats')}Arcade AEVRIX</h3></div><div class="pad"><p class="mut" style="margin:0 0 10px">Pilih game untuk dimainkan bareng teman.</p>${GAMES.map(g=>`<button class="chat-item gcard" style="width:100%;text-align:left" data-act="go" data-v="${g[0]}"><span class="ic gi" style="width:48px;height:48px">${I[g[1]]||I.game}</span><div class="sp"><b>${g[2]}</b><div class="un">${g[3]}</div></div></button>`).join('')}</div>`};
const gtop=t=>`${back('games')}${t}</h3></div>`;
const shareTxt=t=>{try{navigator.share?navigator.share({text:t}).catch(()=>{}):navigator.clipboard.writeText(t).then(()=>toast('Disalin, tempel ke chat temanmu'))}catch{toast('Tidak bisa membagikan')}};
A.gshare=e=>shareTxt(e.dataset.t);

/* Tembok Rahasia (anonim; identitas hanya terbaca admin) */
views.confess=async function(){const t=S.tok;$('#main').innerHTML=`${gtop('Tembok Rahasia')}<div class="pad"><div class="card pad"><textarea id="cf_t" maxlength="300" placeholder="Tulis curhat atau rahasiamu. Tampil anonim."></textarea><div style="height:8px"></div><button class="btn block" data-act="cfpost">Kirim anonim</button><p class="mut" style="font-size:12px;margin:8px 0 0">Kata kasar otomatis diblokir. Staf dapat menghapus konten yang melanggar.</p></div><div id="cf_l">${SK}</div></div>`;
let ds=[];try{const s=await getDocs(query(collection(db,'confess'),orderBy('at','desc'),limit(40)));ds=s.docs.map(d=>({id:d.id,...d.data()}))}catch(e){toast(errMsg(e))}if(t!==S.tok)return;
$('#cf_l').innerHTML=ds.length?ds.map(c=>`<div class="card pad" style="margin-top:10px"><div style="white-space:pre-wrap">${safe(c.text)}</div><div class="mut" style="font-size:12px;margin-top:6px;display:flex;justify-content:space-between"><span>Anonim · ${ago(c.at)}</span>${S.isAdmin?`<button class="btn sm soft" data-act="cfdel" data-id="${c.id}">Hapus</button>`:''}</div></div>`).join(''):'<div class="card pad c mut" style="margin-top:10px">Belum ada yang curhat. Jadilah yang pertama.</div>'};
A.cfpost=async e=>{const tx=$('#cf_t').value.trim();if(tx.length<3)return toast('Tulis dulu isinya');if(!guard(tx,'confess'))return;const last=+(localStorage.getItem('rvn_cf')||0);if(Date.now()-last<30000)return toast('Tunggu sebentar sebelum kirim lagi');e.disabled=true;
try{const r=doc(collection(db,'confess')),b=writeBatch(db);b.set(r,{text:tx,at:serverTimestamp()});b.set(doc(db,'confessMeta',r.id),{uid:S.uid,at:serverTimestamp()});await b.commit();try{localStorage.setItem('rvn_cf',Date.now())}catch{}toast('Terkirim anonim');views.confess()}catch(x){toast(errMsg(x));e.disabled=false}};
A.cfdel=async e=>{if(!confirm('Hapus curhat ini?'))return;await deleteDoc(doc(db,'confess',e.dataset.id)).catch(x=>toast(errMsg(x)));views.confess()};

/* Kata AEVRIX (Wordle harian) */
const WL='cinta bunga kapal hujan malam rumah tidur makan minum bulan jalan pulau sayap tanah angin darah lidah kunci batik sabun gelas pagar kebun kursi lampu kelas tulis dosen murid ujian nilai juara musik gitar drama mimpi senja fajar surya hutan danau pasir bukit kabut salju petir bakso tempe gulai nasib harta perak sutra pintu lantai dapur kamar teman kawan kakak nenek kakek paman balon mobil motor becak rakit jarak waktu jumat tahun detik menit sapi kuda kerbau tikus semut ikan rindu sedih marah ramah sabar jujur cerah gelap hangat dingin pedas manis asam pahit segar lezat cantik tampan imut lucu gemas bahagia santai libur pesta kado hadiah pelukan'.split(' ').filter(w=>/^[a-z]{5}$/.test(w));
const KB=['qwertyuiop','asdfghjkl','⏎zxcvbnm⌫'];
function wDay(){const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function wEval(g,w){const r=Array(5).fill('x'),c={};for(let i=0;i<5;i++)if(g[i]==w[i])r[i]='g';else c[w[i]]=(c[w[i]]||0)+1;for(let i=0;i<5;i++)if(r[i]!='g'&&c[g[i]]>0){r[i]='y';c[g[i]]--}return r}
views.wordle=function(){const k=wDay(),w=WL[(k*7+3)%WL.length];let rows=[];try{rows=JSON.parse(localStorage.getItem('rvn_wd_'+k)||'[]')}catch{}S.wd={k,w,rows,cur:''};
$('#main').innerHTML=`${gtop('Kata AEVRIX')}<div class="pad c"><p class="mut" style="margin:0 0 8px">Tebak kata 5 huruf bahasa Indonesia. Hijau = tepat, kuning = ada tapi salah posisi.</p><div id="wg"></div><div id="wk"></div><div id="wm" style="margin-top:10px"></div></div>`;wDraw();
const kd=e=>{if(!document.getElementById('wg'))return;if(e.key=='Enter')wKey('⏎');else if(e.key=='Backspace')wKey('⌫');else if(/^[a-z]$/i.test(e.key)&&!e.ctrlKey&&!e.metaKey&&document.activeElement.tagName!='INPUT'&&document.activeElement.tagName!='TEXTAREA')wKey(e.key.toLowerCase())};document.addEventListener('keydown',kd);S.vu.push(()=>document.removeEventListener('keydown',kd))};
function wState(){const W=S.wd,last=W.rows[W.rows.length-1];return last==W.w?'win':W.rows.length>=6?'lose':'play'}
function wDraw(){const W=S.wd,st=wState(),ev=W.rows.map(g=>wEval(g,W.w));let h='';for(let i=0;i<6;i++){const g=i<W.rows.length?W.rows[i]:i==W.rows.length&&st=='play'?W.cur:'';h+='<div class="wr">'+[0,1,2,3,4].map(j=>`<span class="wc ${i<W.rows.length?ev[i][j]:''}">${(g[j]||'').toUpperCase()}</span>`).join('')+'</div>'}$('#wg').innerHTML=h;
const best={};W.rows.forEach((g,i)=>[...g].forEach((ch,j)=>{const v=ev[i][j];if(v=='g'||(v=='y'&&best[ch]!='g')||!best[ch])best[ch]=v}));
$('#wk').innerHTML=KB.map(r=>`<div class="wkr">${[...r].map(ch=>`<button class="wkey ${best[ch]||''}" data-act="wkey" data-k="${ch}">${ch=='⏎'?'OK':ch=='⌫'?'⌫':ch.toUpperCase()}</button>`).join('')}</div>`).join('');
$('#wm').innerHTML=st=='win'?`<b>Benar! 🎉</b> Kamu menebak dalam ${W.rows.length} percobaan.<br><button class="btn sm" data-act="gshare" data-t="${esc(`Kata AEVRIX #${W.k%1000} ${W.rows.length}/6\n`+ev.map(r=>r.map(x=>x=='g'?'🟩':x=='y'?'🟨':'⬛').join('')).join('\n')+'\nMain di AEVRIX')}">Bagikan hasil</button>`:st=='lose'?`Yah, kata hari ini: <b>${W.w.toUpperCase()}</b>. Coba lagi besok!`:''}
function wKey(k){const W=S.wd;if(!W||wState()!='play')return;if(k=='⌫')W.cur=W.cur.slice(0,-1);else if(k=='⏎'){if(W.cur.length<5)return toast('Harus 5 huruf');W.rows.push(W.cur);W.cur='';try{localStorage.setItem('rvn_wd_'+W.k,JSON.stringify(W.rows))}catch{}}else if(W.cur.length<5)W.cur+=k;wDraw()}
A.wkey=e=>wKey(e.dataset.k);

/* Spin Berani */
const TRUTH=['Siapa orang terakhir yang kamu stalk di media sosial?','Apa hal paling memalukan yang pernah terjadi padamu di sekolah?','Lagu apa yang diam-diam kamu suka tapi malu mengakuinya?','Kapan terakhir kali kamu menangis dan kenapa?','Kalau bisa tukar hidup sehari dengan seseorang, siapa?','Apa kebohongan kecil yang paling sering kamu bilang?','Siapa crush pertamamu?','Apa kebiasaan anehmu yang tidak diketahui banyak orang?','Pesan apa yang ingin kamu kirim ke dirimu 5 tahun lalu?','Apa ketakutan terbesarmu?','Aplikasi apa yang paling lama kamu buka tiap hari?','Hal apa yang bikin kamu ilfeel dengan cepat?'];
const DARE=['Kirim emoji 🐸 ke 3 chat teratasmu.','Ganti foto profil jadi foto lucu selama 1 jam.','Nyanyikan satu bait lagu favoritmu lewat voice note.','Tulis pantun untuk orang di sebelahmu.','Tirukan suara hewan pilihan temanmu.','Pakai emoji saja untuk bicara selama 3 menit.','Kirim selfie dengan ekspresi paling jelek.','Ceritakan lelucon, kalau tidak ada yang tertawa, ulangi.','Joget 15 detik tanpa musik.','Puji tiga orang secara tulus hari ini.','Tulis status "Aku cinta AEVRIX" di profilmu.','Telepon temanmu dan bilang "halo, ini ayam goreng".'];
views.tod=function(){$('#main').innerHTML=`${gtop('Spin Berani')}<div class="pad c"><div id="wheel" class="wheel"><span>🎡</span></div><div class="row" style="justify-content:center;margin:12px 0"><button class="btn" data-act="todgo" data-k="t">Truth</button><button class="btn pink" data-act="todgo" data-k="d">Dare</button><button class="btn soft" data-act="todgo" data-k="r">Acak</button></div><div id="todr" class="card pad" style="min-height:90px;display:grid;place-items:center"><span class="mut">Pilih Truth, Dare, atau Acak.</span></div></div>`};
A.todgo=e=>{let k=e.dataset.k;if(k=='r')k=Math.random()<.5?'t':'d';const w=$('#wheel');w.style.transition='transform 1.4s cubic-bezier(.2,.8,.2,1)';w.style.transform=`rotate(${(+w.dataset.r||0)+720+Math.floor(Math.random()*360)}deg)`;w.dataset.r=(+w.dataset.r||0)+1080;const L=k=='t'?TRUTH:DARE;const x=L[Math.floor(Math.random()*L.length)];
$('#todr').innerHTML='<span class="mut">Memutar…</span>';setTimeout(()=>{const r=$('#todr');if(r)r.innerHTML=`<div><div class="pill ${k=='t'?'b':''}">${k=='t'?'TRUTH':'DARE'}</div><p style="font-size:18px;margin:10px 0 0">${esc(x)}</p></div>`},1400)};

/* Kuis Spirit Animal */
const QZ=[['Akhir pekan paling enak?',['Rebahan sambil nonton','Jalan-jalan ke tempat baru','Kumpul bareng banyak teman','Ngerjain hobi sendirian']],['Kalau ada masalah, kamu...',['Mikir lama dulu','Langsung cari solusi','Curhat ke teman','Tidur dulu, besok baru dipikir']],['Pilih makanan:',['Camilan manis','Makanan pedas','Makan bareng rame-rame','Kopi dan roti']],['Chat favoritmu:',['Balasnya santai','Cepat dan singkat','Panjang dan penuh emoji','Voice note']],['Warna favorit:',['Biru langit','Merah','Kuning','Ungu']],['Liburan impian:',['Penginapan sepi di gunung','Petualangan ekstrem','Pesta di pantai','Museum & kafe estetik']]];
const QR=[['🐱','Kucing Santai','Tenang, mandiri, dan punya dunia sendiri. Orang nyaman di dekatmu karena kamu tidak memaksa.'],['🦊','Rubah Cerdik','Cepat tanggap, penuh ide, dan jago mencari jalan keluar. Kamu suka tantangan.'],['🐶','Anjing Setia','Hangat, ramah, dan jadi pusat keceriaan. Sahabat setia yang selalu ada.'],['🐰','Kelinci Kreatif','Lembut, imajinatif, dan penuh rasa seni. Kamu melihat keindahan di hal kecil.']];
views.quiz=function(){S.qz={i:0,a:[0,0,0,0]};qzShow()};
function qzShow(){const q=S.qz,i=q.i;if(i>=QZ.length){const m=q.a.indexOf(Math.max(...q.a)),r=QR[m];$('#main').innerHTML=`${gtop('Kuis Spirit Animal')}<div class="pad c"><div class="card pad"><div style="font-size:64px">${r[0]}</div><h2>${r[1]}</h2><p>${r[2]}</p><div class="row" style="justify-content:center"><button class="btn" data-act="gshare" data-t="${esc(`Aku ${r[1]} ${r[0]} di Kuis Spirit Animal AEVRIX! Kamu tipe hewan apa?`)}">Bagikan</button><button class="btn soft" data-act="go" data-v="quiz">Ulangi</button></div></div></div>`;return}
$('#main').innerHTML=`${gtop('Kuis Spirit Animal')}<div class="pad"><div class="mut">Pertanyaan ${i+1} dari ${QZ.length}</div><div class="prog" style="margin:8px 0"><i style="width:${i/QZ.length*100}%"></i></div><div class="card pad"><h3 style="margin-top:0">${QZ[i][0]}</h3>${QZ[i][1].map((o,j)=>`<button class="btn soft block" style="margin-top:8px;text-align:left" data-act="qzans" data-j="${j}">${esc(o)}</button>`).join('')}</div></div>`}
A.qzans=e=>{S.qz.a[+e.dataset.j]++;S.qz.i++;qzShow()};

/* Emoji Detektif */
const EM=[['🏫📚✏️',['sekolah']],['🎂🎈🎉',['ulang tahun','ultah']],['✈️🏝️',['liburan','piknik','pantai']],['🎤🎶',['karaoke']],['⚽🥅',['gol','sepak bola']],['🍳🥓',['sarapan']],['💍👰',['nikah','pernikahan','menikah']],['🎓👨‍🎓',['wisuda']],['🌋🌏',['gunung berapi','vulkan']],['📷🤳',['selfie','swafoto']],['🍉☀️',['semangka']],['🌧️☔',['hujan']],['🌙😴',['tidur','malam']],['🎮👾',['game','gaming']],['🍕🧀',['pizza']],['🐒🍌',['monyet','pisang']],['🚗⛽',['mobil','bensin']],['💻⌨️',['laptop','komputer','coding']],['🎬🍿',['film','bioskop','nonton']],['❤️💌',['surat cinta','cinta','love letter']]];
views.emoji=function(){S.em={q:[...EM].sort(()=>Math.random()-.5).slice(0,8),i:0,s:0};emShow()};
function emShow(msg){const E=S.em;if(E.i>=E.q.length){$('#main').innerHTML=`${gtop('Emoji Detektif')}<div class="pad c"><div class="card pad"><div style="font-size:48px">🏆</div><h2>Skor ${E.s} / ${E.q.length}</h2><div class="row" style="justify-content:center"><button class="btn" data-act="gshare" data-t="${esc(`Skor Emoji Detektif AEVRIX: ${E.s}/${E.q.length}. Berani coba?`)}">Bagikan</button><button class="btn soft" data-act="go" data-v="emoji">Main lagi</button></div></div></div>`;return}
$('#main').innerHTML=`${gtop('Emoji Detektif')}<div class="pad c"><div class="mut">Soal ${E.i+1} / ${E.q.length} · Skor ${E.s}</div><div class="card pad"><div style="font-size:54px;letter-spacing:6px">${E.q[E.i][0]}</div><input id="em_a" placeholder="Ketik jawabanmu" autocomplete="off" style="margin-top:12px;text-align:center"><div class="mut" style="min-height:20px;margin:6px 0">${msg||''}</div><div class="row" style="justify-content:center"><button class="btn" data-act="emok">Jawab</button><button class="btn soft" data-act="emskip">Lewati</button></div></div></div>`;$('#em_a')?.addEventListener('keydown',ev=>{if(ev.key=='Enter')A.emok()})}
A.emok=()=>{const E=S.em,a=($('#em_a').value||'').trim().toLowerCase();if(!a)return;if(E.q[E.i][1].some(x=>a.includes(x))){E.s++;E.i++;toast('Benar! 🎉');emShow()}else emShow('Belum tepat, coba lagi. Petunjuk: '+E.q[E.i][1][0][0].toUpperCase()+'…')};
A.emskip=()=>{S.em.i++;emShow()};

/* ---------- REELS ---------- */
const poster=u=>/res\.cloudinary\.com/.test(u||'')?u.replace('/upload/','/upload/so_0,w_480,f_jpg,q_auto/').replace(/\.\w+$/,'.jpg'):'';
const direct=u=>/^https?:\/\/.+\.(mp4|webm|mov)(\?.*)?$/i.test(u||'')||/res\.cloudinary\.com/.test(u||'');
views.reels=async function(){const t=S.tok,m=$('#main');S.reelMuted=S.reelMuted!==false;S.rtab=S.rtab||'fy';
m.innerHTML=`<div class="rtop"><button class="rb" data-act="go" data-v="home" aria-label="Kembali">${I.back||'‹'}</button><div class="rtabs"><button data-act="rtab" data-k="fol" class="${S.rtab=='fol'?'on':''}">Mengikuti</button><button data-act="rtab" data-k="fy" class="${S.rtab=='fy'?'on':''}">Untuk Kamu</button></div><button class="rb" data-act="reelup" aria-label="Unggah video">${I.plus}</button></div><div id="rl" class="rvw"><div class="reel"><div class="sk" style="height:100%"></div></div></div>`;
if(!S.rall){try{const s=await getDocs(query(collection(db,'posts'),where('type','==','reel'),limit(40)));S.rall=s.docs.map(d=>({id:d.id,...d.data()}))}catch(e){S.rall=[];toast(errMsg(e))}
const seen=seenP();S.rall=S.rall.map(p=>({p,s:Math.exp(-(Date.now()-ms(p.createdAt))/864e5/3)*2+(seen.has('r'+p.id)?0:1)+Math.random()*1.2})).sort((a,b)=>b.s-a.s).map(x=>x.p);
await Promise.all(S.rall.map(p=>getUser(p.uid)));S.rall.forEach(p=>S.pc[p.id]=p);S.posts=[...(S.posts||[]).filter(x=>!S.rall.some(p=>p.id==x.id)),...S.rall]}
if(t!==S.tok)return;drawReels()};
A.rtab=e=>{S.rtab=e.dataset.k;$$('.rtabs button').forEach(b=>b.classList.toggle('on',b==e));drawReels()};
function drawReels(){const rl=$('#rl');if(!rl)return;S.vu.forEach(f=>{try{f.__reel&&f()}catch{}});
let ps=S.rall||[];if(S.rtab=='fol')ps=ps.filter(p=>S.following.has(p.uid)||p.uid==S.uid);
rl.innerHTML=ps.length?ps.map(p=>{const u=S.users[p.uid],lk=!!S.liked[p.id],sv=!!S.saved[p.id],self=p.uid==S.uid,fo=S.following.has(p.uid);
return`<div class="reel" data-rid="${p.id}">${direct(p.video)?`<video src="${esc(p.video)}" poster="${esc(poster(p.video))}" playsinline loop ${S.reelMuted?'muted':''} preload="metadata" data-act="rtap"></video>`:X.embed(p.video)}<div class="rpause">${I.play||'▶'}</div>
<div class="rrail"><div class="rav" data-act="go" data-v="profile" data-a="${p.uid}">${av(u)}${self||fo?'':`<button class="rplus" data-act="rfollow" data-id="${p.uid}" aria-label="Ikuti">+</button>`}</div>
<button class="lk ${lk?'on':''}" data-act="like" data-id="${p.id}">${I.heart}<span>${(p.likeCount||0)+(p.boost||0)}</span></button><button data-act="cmt" data-id="${p.id}">${I.comment}<span>${p.commentCount||0}</span></button><button class="sv ${sv?'on':''}" data-act="save" data-id="${p.id}">${I.save}<span>Simpan</span></button><button data-act="share" data-id="${p.id}">${I.send}<span>Bagikan</span></button><button data-act="rmore" data-id="${p.id}" data-u="${p.uid}" aria-label="Lainnya">${I.more||'⋯'}</button></div>
<div class="cap"><div class="row" data-act="go" data-v="profile" data-a="${p.uid}"><b>${nameOf(u)}</b></div><div class="un" style="color:#ffffffcc">@${esc(u.username)}</div><div style="margin-top:6px">${safe(p.text)}</div><div class="rvc" data-vc="${p.id}" style="margin-top:6px;opacity:.8;font-size:12px">&nbsp;</div></div><div class="rmute" data-act="rmute">${S.reelMuted?I.mute:I.vol}</div></div>`}).join(''):`<div class="rempty">${S.rtab=='fol'?'Belum ada reels dari orang yang kamu ikuti.<br>Ikuti kreator di tab Untuk Kamu.':'Belum ada reels. Ketuk + di atas untuk jadi yang pertama.'}</div>`;
const vc={};const io=new IntersectionObserver(es=>es.forEach(en=>{const r=en.target,v=$('video',r);if(en.isIntersecting&&en.intersectionRatio>.6){const id=r.dataset.rid;if(v){v.muted=S.reelMuted;v.play().catch(()=>{if(!v.muted){v.muted=true;S.reelMuted=true;$$('.rmute').forEach(b=>b.innerHTML=I.mute);v.play().catch(()=>{})}})}markP('r'+id);countView(id,r)}else if(v)v.pause()}),{root:rl,threshold:[.6]});
$$('.reel',rl).forEach(r=>{io.observe(r);const v=$('video',r);v&&v.addEventListener('loadedmetadata',()=>v.classList.toggle('land',v.videoWidth>v.videoHeight))});
const off=()=>{io.disconnect();$$('video',rl).forEach(v=>v.pause())};off.__reel=1;S.vu.push(off);if(!S.rv)S.rv={}}
async function countView(id,r){const el=$('[data-vc]',r);S.rv=S.rv||{};if(S.rv[id]==null){try{const c=await getCountFromServer(collection(db,'posts',id,'rviews'));S.rv[id]=c.data().count}catch{S.rv[id]=0}}
if(!S.rseen)S.rseen=new Set();if(!S.rseen.has(id)){S.rseen.add(id);try{const ref=doc(db,'posts',id,'rviews',S.uid),ex=await getDoc(ref).catch(()=>null);if(!ex||!ex.exists()){await setDoc(ref,{at:serverTimestamp()});S.rv[id]++}}catch{}}
if(el)el.textContent=kfmt(S.rv[id])+' tayangan'}
A.rfollow=async e=>{const id=e.dataset.id;if(S.following.has(id))return;await ACT.follow({dataset:{id},textContent:'',classList:{toggle(){}}});$$(`.rplus[data-id="${id}"]`).forEach(b=>b.remove())};
A.rmore=e=>{const id=e.dataset.id,u=e.dataset.u,own=u==S.uid||S.isAdmin;sheet(`<h3>Lainnya</h3><button class="chat-item" style="width:100%;text-align:left;background:none" data-act="gift" data-to="${u}">${ic('gift')}<div class="sp"><b>Kirim hadiah</b></div></button>${own?`<button class="chat-item" style="width:100%;text-align:left;background:none" data-act="delpost" data-id="${id}">${ic('trash')}<div class="sp"><b>Hapus reels</b></div></button>`:`<button class="chat-item" style="width:100%;text-align:left;background:none" data-act="report" data-t="post" data-id="${id}" data-u="${u}">${ic('flag')}<div class="sp"><b>Laporkan</b></div></button>`}`)};
A.rtap=e=>{const r=e.closest('.reel');if(e.paused){e.play().catch(()=>{});r?.classList.remove('paused')}else{e.pause();r?.classList.add('paused')}if(S.reelMuted){S.reelMuted=false;e.muted=false;$$('.rmute').forEach(b=>b.innerHTML=I.vol)}};
A.rmute=()=>{S.reelMuted=!S.reelMuted;$$('#rl video').forEach(v=>v.muted=S.reelMuted);$$('.rmute').forEach(b=>b.innerHTML=S.reelMuted?I.mute:I.vol)};
A.reelup=()=>{const ok=CLOUD&&CLOUD.cloud&&CLOUD.preset;
sheet(`<h3>Unggah video</h3>${ok?`<label>Pilih video (maks 20 MB)</label><input id="rv_f" type="file" accept="video/*"><label>Caption</label><textarea id="rv_tx" maxlength="300" placeholder="Tulis caption…"></textarea><div id="rv_p" class="prog" hidden style="margin:10px 0"><i style="width:0%"></i></div><div id="rv_s" class="mut"></div><div style="height:10px"></div><button class="btn block" data-act="reelsave">Unggah &amp; posting</button>`:`<div class="card pad" style="margin:8px 0"><b>Penyimpanan video belum disambungkan</b><p class="mut">Admin perlu mengisi <code>CLOUDINARY</code> di app.js (nama cloud dan upload preset). Langkahnya ada di README.</p></div><label>Sementara: tempel link video (.mp4 atau YouTube)</label><input id="rv_u" placeholder="https://…/video.mp4"><label>Caption</label><textarea id="rv_tx" maxlength="300"></textarea><div style="height:10px"></div><button class="btn block" data-act="reelsave">Posting</button>`}`)};
function upCloud(file,onP){return new Promise((res,rej)=>{const fd=new FormData();fd.append('file',file);fd.append('upload_preset',CLOUD.preset);fd.append('folder','rvnoise');const x=new XMLHttpRequest();x.open('POST',`https://api.cloudinary.com/v1_1/${CLOUD.cloud}/video/upload`);x.upload.onprogress=e=>e.lengthComputable&&onP(e.loaded/e.total);x.onload=()=>{try{const j=JSON.parse(x.responseText);if(x.status>=200&&x.status<300&&j.secure_url)res(j.secure_url);else rej(Error(j.error?.message||'Upload gagal'))}catch{rej(Error('Upload gagal'))}};x.onerror=()=>rej(Error('Koneksi terputus saat upload'));x.send(fd)})}
A.reelsave=async e=>{const text=($('#rv_tx')?.value||'').trim();if(text&&!guard(text,'reel'))return;e.disabled=true;
try{let url='';const ok=CLOUD&&CLOUD.cloud&&CLOUD.preset;
if(ok){const f=$('#rv_f').files[0];if(!f)throw Error('Pilih video dulu');if(!/^video\//.test(f.type))throw Error('File harus berupa video');if(f.size>20*1024*1024)throw Error('Ukuran video maksimal 20 MB');
$('#rv_p').hidden=false;url=await upCloud(f,p=>{$('#rv_p i').style.width=Math.round(p*100)+'%';$('#rv_s').textContent='Mengunggah '+Math.round(p*100)+'%'})}
else{url=($('#rv_u').value||'').trim();if(!X.embed(url))throw Error('Link harus .mp4 atau YouTube')}
await setDoc(doc(collection(db,'posts')),{uid:S.uid,type:'reel',text,images:[],music:'',video:url,repostOf:'',likeCount:0,commentCount:0,createdAt:serverTimestamp()});closeSheet();toast('Reels terposting');if(S.view=='reels'){S.rall=null;views.reels()}}catch(x){toast(errMsg(x));e.disabled=false}};

/* ---------- FEED: urutan acak-berbobot, tandai sudah dilihat ---------- */
function seenP(){try{return new Set(JSON.parse(localStorage.getItem('rvn_seenp')||'[]'))}catch{return new Set()}}
function markP(id){try{const s=seenP();if(s.has(id))return;s.add(id);localStorage.setItem('rvn_seenp',JSON.stringify([...s].slice(-500)))}catch{}}
function rankFeed(ps){const seen=seenP(),now=Date.now();return ps.map(p=>({p,s:Math.exp(-(now-ms(p.createdAt))/36e5/18)*3+(seen.has(p.id)?0:1.6)+Math.random()*1.4+Math.min(2,(p.likeCount||0)/20)+(p.uid==S.uid?.3:0)+(promoLive(p)?3.2:0)})).sort((a,b)=>b.s-a.s).map(x=>x.p)}
function watchSeen(root){if(!('IntersectionObserver'in window))return;const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting&&en.intersectionRatio>.5){markP(en.target.dataset.pid);io.unobserve(en.target)}}),{threshold:[.5]});$$('.card[data-pid]',root).forEach(c=>io.observe(c));S.vu.push(()=>io.disconnect())}

/* ---------- KOMENTAR BERBALAS (postingan, tweet, carousel, story) ---------- */
function cmtSheet(kind,id,ownerUid){S.cm={kind,id,ownerUid,reply:null};const title=kind=='post'?'Komentar':'Komentar cerita';
sheet(`<h3>${title}</h3><div id="cl" style="min-height:120px;margin:10px 0"><div class="sk" style="height:40px"></div></div><div id="cm_rp"></div><div class="row"><input id="cm_in" placeholder="Tambah komentar…" maxlength="500"><button class="btn sm" data-act="sendcmt">Kirim</button></div>`);
const path=kind=='post'?['posts',id,'comments']:['stories',id,'replies'];$('#cm_in').addEventListener('keydown',e=>{if(e.key=='Enter')$('[data-act=sendcmt]').click()});
S.su=onSnapshot(query(collection(db,...path),orderBy('createdAt','asc'),limit(300)),async s=>{const cs=s.docs.map(d=>({id:d.id,...d.data()}));await Promise.all(cs.map(c=>getUser(c.uid)));const l=$('#cl');if(!l)return;
const top=cs.filter(c=>!c.parent),rep=p=>cs.filter(c=>c.parent==p);
const row=(c,sub)=>{const u=S.users[c.uid]||{};return`<div class="row" style="align-items:flex-start;margin:0 0 10px ${sub?36:0}px">${av(u)}<div class="sp"><div>${nameOf(u)} <span class="un">${ago(c.createdAt)}</span></div><div>${c.toUser?`<b class="tagx">@${esc(c.toUser)}</b> `:''}${safe(c.text)}</div><button class="un" style="background:none;padding:2px 0;font-weight:700" data-act="cmreply" data-p="${c.parent||c.id}" data-u="${esc(u.username||'')}" data-t="${c.uid}">Balas</button></div>${c.uid==S.uid||S.isAdmin||ownerUid==S.uid?`<button class="mut" data-act="delcmt" data-id="${c.id}">${ic('x')}</button>`:`<button class="mut" data-act="report" data-t="comment" data-id="${c.id}" data-u="${c.uid}" data-p="${id}">${I.flag}</button>`}</div>`};
l.innerHTML=top.length?top.map(c=>row(c,0)+rep(c.id).map(r=>row(r,1)).join('')).join(''):'<p class="mut c">Belum ada komentar. Jadilah yang pertama.</p>'})}
A.cmt=e=>{const p=S.posts?.find(x=>x.id==e.dataset.id)||S.pc[e.dataset.id];cmtSheet('post',e.dataset.id,p?.uid)};
A.scmts=()=>{const x=S.sv?.list[S.sv.i];if(!x)return;clearTimeout(S.stt);cmtSheet('story',x.id,x.uid)};
A.cmreply=e=>{S.cm.reply={parent:e.dataset.p,toUser:e.dataset.u,toUid:e.dataset.t};$('#cm_rp').innerHTML=`<div class="un" style="margin-bottom:6px">Membalas <b>@${esc(e.dataset.u)}</b> <button data-act="cmcancel" style="background:none">${I.x.replace('<svg','<svg style="width:12px;height:12px"')}</button></div>`;$('#cm_in').focus()};
A.cmcancel=()=>{S.cm.reply=null;$('#cm_rp').innerHTML=''};
A.sendcmt=async()=>{const C=S.cm,i=$('#cm_in');if(!C||!i)return;const t=i.value.trim();if(!t)return;if(!guard(t,'comment'))return;i.value='';const r=C.reply;
const data={uid:S.uid,text:mask(t),createdAt:serverTimestamp()};if(r){data.parent=r.parent;data.toUser=r.toUser}
try{const b=writeBatch(db),path=C.kind=='post'?['posts',C.id,'comments']:['stories',C.id,'replies'];b.set(doc(collection(db,...path)),data);if(C.kind=='post')b.update(doc(db,'posts',C.id),{commentCount:increment(1)});await b.commit();A.cmcancel();
if(r&&r.toUid!=S.uid)pushNotif(r.toUid,'comment','membalas komentarmu: '+t.slice(0,60),undefined,C.kind=='post'?{pid:C.id}:{sid:C.id});if(C.ownerUid&&C.ownerUid!=S.uid&&!(r&&r.toUid==C.ownerUid))pushNotif(C.ownerUid,C.kind=='post'?'comment':'story','mengomentari: '+t.slice(0,60),undefined,C.kind=='post'?{pid:C.id}:{sid:C.id})}catch(e){toast(errMsg(e))}};
A.delcmt=async e=>{const C=S.cm;if(!C)return;try{const b=writeBatch(db),path=C.kind=='post'?['posts',C.id,'comments']:['stories',C.id,'replies'];b.delete(doc(db,...path,e.dataset.id));if(C.kind=='post')b.update(doc(db,'posts',C.id),{commentCount:increment(-1)});await b.commit()}catch(x){toast(errMsg(x))}};



/* ---------- TEMA WARNA ---------- */
const PRESETS=[['Biru','#2b4a86'],['Pink','#c2417d'],['Ungu','#6d3fb0'],['Hijau','#1f7a55'],['Tosca','#0f7a8a'],['Oranye','#c2570c'],['Merah','#b42332'],['Hitam','#1f2937']];
function applyTheme(hex){const r=document.documentElement.style,K=['--navy','--steel','--pink','--pink2','--blue','--sky','--b1','--b2','--bs'];
if(!hex||!/^#[0-9a-f]{6}$/i.test(hex)){K.forEach(k=>r.removeProperty(k));applyBg();return}
const [R,G,B]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)),mix=w=>`rgb(${[R,G,B].map(v=>Math.round(v*(1-w)+255*w)).join(',')})`,dark=w=>`rgb(${[R,G,B].map(v=>Math.round(v*(1-w))).join(',')})`;
r.setProperty('--navy',hex);r.setProperty('--steel',mix(.45));r.setProperty('--sky',mix(.8));r.setProperty('--blue',mix(.92));r.setProperty('--pink',mix(.85));r.setProperty('--pink2',mix(.6));r.setProperty('--b1',mix(.2));r.setProperty('--b2',mix(.35));r.setProperty('--bs',dark(.3));
try{document.querySelector('meta[name=theme-color]')?.setAttribute('content',mix(.92))}catch{}applyBg()}
try{applyTheme(localStorage.getItem('rvn_theme'))}catch{}

/* ---------- SOROTAN (HIGHLIGHT) & ARSIP STORY ---------- */
async function myStories(uid){const s=await getDocs(query(collection(db,'stories'),where('uid','==',uid))).catch(()=>null);return(s?s.docs:[]).map(d=>({id:d.id,...d.data()})).sort((a,b)=>ms(b.createdAt)-ms(a.createdAt))}
async function drawHighlights(uid,own){const el=$('#hls');if(!el)return;const s=await getDocs(collection(db,'users',uid,'highlights')).catch(()=>null);const hs=(s?s.docs:[]).map(d=>({id:d.id,...d.data()})).sort((a,b)=>ms(a.at)-ms(b.at));S.hl=Object.fromEntries(hs.map(h=>[h.id,h]));
if(!own&&!hs.length){el.innerHTML='';return}
el.innerHTML=`<div class="hs2">${own?`<button class="hl" data-act="hlnew"><span class="hring none">${I.plus}</span><span class="nm2">Sorotan</span></button><button class="hl" data-act="sarchive"><span class="hring none">${I.archive}</span><span class="nm2">Arsip</span></button>`:''}${hs.map(h=>`<button class="hl" data-act="hlopen" data-id="${h.id}"><span class="hring">${h.cover?`<img src="${esc(h.cover)}" alt="">`:I.film}</span><span class="nm2">${esc(h.title)}</span></button>`).join('')}</div>`}
async function openIds(ids){const ds=await Promise.all(ids.map(id=>getDoc(doc(db,'stories',id)).then(d=>d.exists()?{id,...d.data()}:null).catch(()=>null)));const l=ds.filter(Boolean);if(!l.length)return toast('Cerita sudah tidak tersedia');closeSheet();X.openStoryList(l)}
A.hlopen=e=>{const h=S.hl?.[e.dataset.id];if(h)openIds(h.sids||[])};
A.sarchive=async()=>{sheet(`<h3>Arsip cerita</h3><div id="sa">${SK}</div>`);const l=await myStories(S.uid);S.sarc=l;const el=$('#sa');if(!el)return;el.innerHTML=l.length?`<div class="stkgrid">${l.map((x,i)=>`<button class="stkc" data-act="saopen" data-i="${i}" style="aspect-ratio:9/16;padding:0"><img src="${esc(x.image)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:12px"><span class="un" style="position:absolute;left:6px;bottom:4px;color:#fff">${new Date(ms(x.createdAt)).toLocaleDateString('id-ID',{day:'numeric',month:'short'})}</span></button>`).join('')}</div>`:'<p class="mut c">Belum ada cerita.</p>'};
A.saopen=e=>{const l=S.sarc;closeSheet();S.sv={list:l.slice().reverse(),i:l.length-1-(+e.dataset.i)};X.renderStory()};
A.hlnew=async()=>{sheet(`<h3>Sorotan baru</h3><label>Nama sorotan</label><input id="hl_t" maxlength="20" placeholder="Mis. Liburan"><label>Cover (opsional)</label><input id="hl_c" type="file" accept="image/*"><label>Pilih cerita dari arsip</label><div id="hl_g">${SK}</div><div style="height:10px"></div><button class="btn block" data-act="hlsave">Simpan sorotan</button>`);const l=await myStories(S.uid);S.hsel=new Set();const el=$('#hl_g');if(!el)return;S.sarc=l;
el.innerHTML=l.length?`<div class="stkgrid">${l.map(x=>`<button class="stkc" data-act="hlpick" data-id="${x.id}" style="aspect-ratio:9/16;padding:0"><img src="${esc(x.image)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:12px"></button>`).join('')}</div>`:'<p class="mut">Belum ada cerita untuk disorot. Buat cerita dulu.</p>'};
A.hlpick=e=>{const id=e.dataset.id;S.hsel.has(id)?S.hsel.delete(id):S.hsel.add(id);e.classList.toggle('sel',S.hsel.has(id))};
A.hlsave=async e=>{const t=$('#hl_t').value.trim();if(!t)return toast('Isi nama sorotan');if(!S.hsel.size)return toast('Pilih minimal 1 cerita');if(!guard(t,'highlight',true))return;e.disabled=true;
try{const f=$('#hl_c').files[0],ids=[...S.hsel],cover=f?await shrinkSq(f,200,.8):(S.sarc.find(x=>x.id==ids[0])?.image?await coverFrom(S.sarc.find(x=>x.id==ids[0]).image):'');
await addDoc(collection(db,'users',S.uid,'highlights'),{title:t.slice(0,20),cover,sids:ids,at:serverTimestamp()});closeSheet();toast('Sorotan dibuat');drawHighlights(S.uid,true)}catch(x){toast(errMsg(x));e.disabled=false}};
const coverFrom=src=>new Promise(res=>{const i=new Image();i.onload=()=>{const m=Math.min(i.width,i.height),c=document.createElement('canvas');c.width=c.height=160;c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,160,160);res(c.toDataURL('image/jpeg',.75))};i.onerror=()=>res('');i.src=src});
A.hldel=async e=>{if(confirm('Hapus sorotan ini?')){await deleteDoc(doc(db,'users',S.uid,'highlights',e.dataset.id)).catch(x=>toast(errMsg(x)));drawHighlights(S.uid,true)}};

/* ---------- PENGATURAN ---------- */
const REL=['','Single','Pacaran','Menikah','Rumit','Sedang mencari'];
const prow=(i,t,sub,act,ex='')=>`<button class="chat-item" style="width:100%;text-align:left;background:none" data-act="${act}" ${ex}><span class="ic gi" style="width:38px;height:38px">${I[i]||I.gear}</span><div class="sp"><b>${t}</b><div class="un">${sub||''}</div></div>${I.back.replace('<svg','<svg style="width:16px;height:16px;transform:rotate(180deg)"')}</button>`;
views.settings=async function(){const u=S.me,fu=auth.currentUser,prov=(fu?.providerData||[]).map(p=>p.providerId),hasG=prov.includes('google.com'),hasPw=prov.includes('password');
const created=fu?.metadata?.creationTime?new Date(fu.metadata.creationTime).toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'}):'-';
$('#main').innerHTML=`${back('profile')}Pengaturan</h3></div><div class="pad" style="display:flex;flex-direction:column;gap:14px">
<div class="card pad row">${av(u,'xl')}<div class="sp"><b>${esc(u.displayName||u.username)}</b><div class="un">@${esc(u.username)}</div></div><button class="ib" data-act="editprof" aria-label="Edit profil">${I.edit||I.gear}</button></div>
<div class="sec"><i></i><h3>Akun &amp; keamanan</h3></div><div class="card">${prow('user','Google',hasG?'Terhubung':'Belum terhubung · masuk dengan Google memakai Gmail yang sama','noop')}${prow('lock','Kata sandi',hasPw?'Kirim tautan ubah sandi ke email':'Atur sandi lewat email','pwreset')}${prow('mail','Email',esc(fu?.email||'-')+(fu?.emailVerified?' · terverifikasi':' · belum diverifikasi (ketuk untuk kirim)'),fu?.emailVerified?'noop':'mailver')}</div>
<div class="sec"><i></i><h3>Tampilan</h3></div><div class="card pad"><div class="un" style="margin-bottom:8px">Warna aplikasi</div><div class="swr">${PRESETS.map(([n,h])=>`<button class="sw ${(u.theme||'#2b4a86').toLowerCase()==h?'on':''}" style="background:${h}" data-act="theme" data-c="${h}" aria-label="${n}"></button>`).join('')}</div><div class="row" style="margin-top:10px"><input id="th_hex" value="${esc(u.theme||'#2b4a86')}" maxlength="7" placeholder="#2b4a86"><button class="btn sm" data-act="themehex">Terapkan</button></div><div class="un" style="margin:14px 0 6px">Mode</div><div class="seg" id="md_s" style="margin:0">${[['light','Terang'],['dark','Gelap'],['auto','Otomatis']].map(([k,l])=>`<button class="${modeOf()==k?'on':''}" data-act="mode" data-k="${k}">${l}</button>`).join('')}</div><div class="un" style="margin:14px 0 6px">Warna kustom</div><div class="row" style="gap:12px"><label class="sp" style="margin:0">Aksen<input type="color" id="th_c1" value="${/^#[0-9a-f]{6}$/i.test(u.theme||'')?u.theme:'#2b4a86'}" style="height:42px;padding:3px"></label><label class="sp" style="margin:0">Latar<input type="color" id="th_c2" value="${bgOf()||'#e4f6ff'}" style="height:42px;padding:3px"></label></div><button class="btn sm soft" data-act="bgreset" style="margin-top:8px">Reset warna latar</button></div>
<div class="sec"><i></i><h3>Profil</h3></div><div class="card pad"><label>Status hubungan</label><select id="st_rel">${REL.map(r=>`<option value="${r}" ${u.relStatus==r?'selected':''}>${r||'Tidak ditampilkan'}</option>`).join('')}</select><label>Lagu favorit (link Spotify, tampil sebagai banner di profil)</label><input id="st_sp" value="${esc(u.spotify||'')}" placeholder="https://open.spotify.com/track/…"><label>Siapa yang boleh mengirim pesan</label><select id="st_dm"><option value="all" ${(u.privacy?.dm||'all')=='all'?'selected':''}>Semua orang (non-follow masuk Permintaan)</option><option value="mutual" ${u.privacy?.dm=='mutual'?'selected':''}>Hanya yang saling follow</option></select><label class="row" style="gap:10px;align-items:center;margin-top:12px"><input id="st_priv" type="checkbox" style="width:auto" ${u.privacy?.priv?'checked':''}><span class="sp"><b>Akun pribadi</b><div class="un">Hanya pengikut yang bisa melihat postinganmu</div></span></label><label class="row" style="gap:10px;align-items:center;margin-top:10px"><input id="st_wealth" type="checkbox" style="width:auto" ${u.privacy?.wealth?'checked':''}><span class="sp"><b>Sembunyikan valuasi kekayaan</b><div class="un">Total aset tidak tampil untuk orang lain</div></span></label><div style="height:12px"></div><button class="btn block" data-act="savesettings">Simpan</button></div>
<div class="sec"><i></i><h3>Keuangan</h3></div><div class="card">${prow('card','RVNBANK',esc(u.accNo||'')+' · '+nv(u.balance),'go','data-v="bank"')}${prow('gift','Koleksi &amp; inventaris','Semua gift dan aset milikmu','go','data-v="inv"')}</div>
<div class="sec"><i></i><h3>Sosial</h3></div><div class="card">${prow('users','Pengikut','Orang yang mengikutimu','flist','data-id="'+S.uid+'" data-k="followers"')}${prow('user','Mengikuti','Orang yang kamu ikuti','flist','data-id="'+S.uid+'" data-k="following"')}${prow('archive','Arsip cerita','Semua ceritamu','sarchive')}${prow('game','Soulmate Radar','Cari pacar, besti, relationship','matchopen')}${prow('info','Tentang AEVRIX','Versi, pengembang, kredit','aboutopen')}</div>
<div class="sec"><i></i><h3>Info akun</h3></div><div class="card pad"><div class="row"><span class="mut sp">User ID</span><b>#${esc(S.uid.slice(0,8))}</b></div><div class="row"><span class="mut sp">Username</span><b>@${esc(u.username)}</b></div><div class="row"><span class="mut sp">Bergabung</span><b>${created}</b></div><div class="row"><span class="mut sp">Status</span><b>Aktif</b></div></div>
<div class="card pad" style="border:1px solid #e57373"><b style="color:#c62828">${I.flag.replace('<svg','<svg style="width:16px;height:16px"')} Hapus akun</b><p class="mut">Menghapus akun akan menghapus <b>permanen</b> postingan, cerita, komentar milikmu, koleksi, saldo, dan profil. Tindakan ini tidak bisa dibatalkan.</p><details><summary style="cursor:pointer;color:#c62828;font-weight:700">Buka form hapus akun</summary><label>Ketik username kamu (${esc(u.username)})</label><input id="da_un" autocomplete="off">${hasPw?'<label>Sandi</label><input id="da_pw" type="password" autocomplete="current-password">':'<p class="mut">Kamu akan diminta masuk ulang dengan Google.</p>'}<div style="height:10px"></div><button class="btn block" style="background:#c62828" data-act="delacc">Hapus akun saya selamanya</button></details></div>
<button class="btn soft block" data-act="logout">Keluar</button></div>`};
A.noop=()=>{};
A.settings=()=>go('settings');
A.pwreset=async()=>{const em=auth.currentUser?.email;if(!em)return;await sendPasswordResetEmail(auth,em);toast('Tautan ubah sandi dikirim ke '+em)};
A.mailver=async()=>{await sendEmailVerification(auth.currentUser);toast('Email verifikasi dikirim')};
async function saveTheme(hex){S.me.theme=hex;try{localStorage.setItem('rvn_theme',hex)}catch{}applyTheme(hex);try{await updateDoc(doc(db,'users',S.uid),{theme:hex})}catch(e){toast(errMsg(e))}}
A.theme=e=>{saveTheme(e.dataset.c);$$('.sw').forEach(b=>b.classList.toggle('on',b==e));const h=$('#th_hex');if(h)h.value=e.dataset.c};
A.themehex=()=>{const v=$('#th_hex').value.trim();if(!/^#[0-9a-f]{6}$/i.test(v))return toast('Format warna: #rrggbb');saveTheme(v.toLowerCase());toast('Warna diterapkan')};
A.savesettings=async e=>{const sp=$('#st_sp').value.trim();if(sp&&!mkind(sp))return toast('Lagu favorit hanya menerima link Spotify');e.disabled=true;try{await updateDoc(doc(db,'users',S.uid),{relStatus:$('#st_rel').value,spotify:sp,privacy:{dm:$('#st_dm').value,priv:!!$('#st_priv')?.checked,wealth:!!$('#st_wealth')?.checked}});delete S.users[S.uid];toast('Pengaturan disimpan')}catch(x){toast(errMsg(x))}e.disabled=false};
function spBanner(url){const k=mkind(url);if(!k)return'';return`<div class="emb sp" style="margin:10px 0"><iframe src="https://open.spotify.com/embed/${k.t}/${k.id}?theme=0" allow="encrypted-media" loading="lazy" style="height:152px;width:100%;border:0;border-radius:14px"></iframe></div>`}
async function selfPurge(uid){const u=(await getDoc(doc(db,'users',uid))).data()||{};const D=async ds=>{for(let i=0;i<ds.length;i+=400){const b=writeBatch(db);ds.slice(i,i+400).forEach(d=>b.delete(d.ref));await b.commit()}};
const ps=await qd(query(collection(db,'posts'),where('uid','==',uid)));for(const p of ps){await D(await qd(collection(db,'posts',p.id,'likes')));await D(await qd(collection(db,'posts',p.id,'comments')))}await D(ps);
const st=await qd(query(collection(db,'stories'),where('uid','==',uid)));for(const s of st)for(const k of ['views','likes','replies'])await D(await qd(collection(db,'stories',s.id,k)));await D(st);
await D(await qd(query(collection(db,'follows'),where('follower','==',uid))));await D(await qd(query(collection(db,'follows'),where('followee','==',uid))));
const pr=await qd(query(collection(db,'products'),where('sellerUid','==',uid)));for(const p of pr)await D(await qd(collection(db,'products',p.id,'secret')));await D(pr);
await D(await qd(query(collection(db,'tracks'),where('uid','==',uid))));await D(await qd(query(collection(db,'matchSwipes'),where('from','==',uid))));
for(const c of ['saved','inventory','assets','notifs','stickers','highlights','chatPrefs'])await D(await qd(collection(db,'users',uid,c)));
await deleteDoc(doc(db,'matchPool',uid)).catch(()=>{});await deleteDoc(doc(db,'lives',uid)).catch(()=>{});
const b=writeBatch(db);if(u.usernameLower)b.delete(doc(db,'usernames',u.usernameLower));if(u.accNo)b.delete(doc(db,'accounts',u.accNo));b.delete(doc(db,'users',uid));await b.commit()}
A.delacc=async e=>{const un=($('#da_un').value||'').trim().toLowerCase();if(un!==S.me.username)return toast('Ketik username kamu dengan benar');if(!confirm('Semua datamu akan dihapus permanen. Lanjutkan?'))return;e.disabled=true;
try{const u=auth.currentUser,hasPw=u.providerData.some(p=>p.providerId=='password');if(hasPw){const pw=$('#da_pw')?.value;if(!pw)throw Error('Isi sandi untuk konfirmasi');await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,pw))}else await reauthenticateWithPopup(u,new GoogleAuthProvider());
if(S.live)X.endLive();await selfPurge(S.uid);await deleteUser(u);toast('Akun dihapus. Sampai jumpa!')}catch(x){toast(errMsg(x));e.disabled=false}};

/* ---------- LAPOR & SEMATKAN ---------- */
A.report=e=>{const d=e.dataset;sheet(`<h3>${I.flag.replace('<svg','<svg style="width:18px;height:18px"')} Laporkan</h3><p class="mut">Pilih alasan. Laporan ditinjau staf AEVRIX.</p>${['Kata kasar / pelecehan','Spam atau penipuan','Konten dewasa','Ujaran kebencian','Lainnya'].map(r=>`<button class="chat-item" style="width:100%;text-align:left;background:none" data-act="reportsend" data-r="${r}" data-t="${d.t}" data-id="${d.id}" data-u="${d.u||''}" data-p="${d.p||''}">${r}</button>`).join('')}`)};
A.reportsend=async e=>{const d=e.dataset;try{await addDoc(collection(db,'reports'),{by:S.uid,type:d.t,tid:d.id,owner:d.u,pid:d.p,reason:d.r,status:'open',at:serverTimestamp()});closeSheet();toast('Laporan terkirim. Terima kasih!')}catch(x){toast(errMsg(x))}};
A.pinpost=async e=>{try{await setDoc(doc(db,'config','pinned'),{pid:e.dataset.id,at:serverTimestamp()});toast('Postingan disematkan di semua beranda');if(S.view=='home')X.refreshFeed()}catch(x){toast(errMsg(x))}};
A.unpin=async()=>{try{await deleteDoc(doc(db,'config','pinned'));toast('Sematan dilepas');if(S.view=='home')X.refreshFeed()}catch(x){toast(errMsg(x))}};
async function pinnedCard(){try{const s=await getDoc(doc(db,'config','pinned'));if(!s.exists())return'';const p=await getDoc(doc(db,'posts',s.data().pid));if(!p.exists())return'';const pp={id:p.id,...p.data()};S.pc[pp.id]=pp;S.pinPid=pp.id;await getUser(pp.uid);return`<div class="pinned"><div class="pinlbl">${I.pin} Disematkan oleh AEVRIX${S.isAdmin?` <button class="un" style="background:none;font-weight:700" data-act="unpin">Lepas</button>`:''}</div>${card(pp)}</div>`}catch{return''}}

/* ---------- MODERASI (dashboard staf) ---------- */
async function adminMod(ad){const [rs,lg]=await Promise.all([qd(query(collection(db,'reports'),where('status','==','open'),limit(50))),qd(query(collection(db,'modLog'),orderBy('at','desc'),limit(30)))]);
const rl=rs.map(d=>({id:d.id,...d.data()}));await Promise.all([...rl.map(r=>getUser(r.owner||r.by)),...lg.map(d=>getUser(d.data().uid))]);
ad.innerHTML=`<div class="card pad"><b>Penjaga otomatis aktif</b><p class="mut">Filter kata kasar bekerja di aplikasi dan di aturan database untuk username, postingan, komentar, dan chat. Percobaan yang diblokir tercatat di bawah.</p></div>
<div class="sec"><i></i><h3>Laporan terbuka (${rl.length})</h3></div>${rl.length?rl.map(r=>`<div class="card pad"><div class="nm">${esc(r.type)} · ${esc(r.reason)}</div><div class="un">pelapor @${esc(S.users[r.by]?.username||'?')} · dilaporkan @${esc(S.users[r.owner]?.username||'?')}</div><div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn sm" data-act="x_repdel" data-id="${r.id}">Hapus konten</button><button class="btn sm soft" data-act="x_repban" data-id="${r.id}" data-u="${r.owner}">Blokir pengguna</button><button class="btn sm soft" data-act="x_repok" data-id="${r.id}">Abaikan</button></div></div>`).join(''):'<p class="mut c pad">Tidak ada laporan.</p>'}
<div class="sec"><i></i><h3>Percobaan diblokir filter</h3></div>${lg.length?lg.map(d=>{const x=d.data(),u=S.users[x.uid]||{};return`<div class="card pad"><div class="un">@${esc(u.username||'?')} · ${esc(x.area)}</div><div>${esc(x.sample)}</div></div>`}).join(''):'<p class="mut c pad">Belum ada.</p>'}`;S.reps=Object.fromEntries(rl.map(r=>[r.id,r]))}
ADM.x_repdel=async e=>{const r=S.reps?.[e.dataset.id];if(!r)return;try{if(r.type=='post')await deleteDoc(doc(db,'posts',r.tid));else if(r.type=='comment'&&r.pid)await deleteDoc(doc(db,'posts',r.pid,'comments',r.tid));await updateDoc(doc(db,'reports',r.id),{status:'done'});toast('Konten dihapus');ADM.x_tab?.({dataset:{k:'mod'}})}catch(x){toast(errMsg(x))}};
ADM.x_repban=async e=>{if(!confirm('Blokir pengguna ini?'))return;try{await updateDoc(doc(db,'users',e.dataset.u),{banned:true});await updateDoc(doc(db,'reports',e.dataset.id),{status:'done'});toast('Pengguna diblokir');ADM.x_tab?.({dataset:{k:'mod'}})}catch(x){toast(errMsg(x))}};
ADM.x_repok=async e=>{await updateDoc(doc(db,'reports',e.dataset.id),{status:'done'}).catch(x=>toast(errMsg(x)));ADM.x_tab?.({dataset:{k:'mod'}})};

/* ---------- LIVE: suara & video lewat WebRTC (sinyal via Firestore) ---------- */
const ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443','turn:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}]},MAXV=12;
function liveRTC(host,isHost,cl){
if(isHost){const pcs={};S.livePcs=pcs;
(async()=>{try{const old=await qd(collection(db,'lives',host,'rtc'));for(const d of old)await deleteDoc(d.ref).catch(()=>{})}catch{}
cl.push(onSnapshot(collection(db,'lives',host,'rtc'),snap=>snap.docChanges().forEach(async ch=>{const d=ch.doc,x=d.data(),id=d.id;if(ch.type==='removed'){pcs[id]?.close();delete pcs[id];return}if(!x.offer||x.answer||pcs[id]||!S.live)return;if(Object.keys(pcs).length>=MAXV)return;
const pc=new RTCPeerConnection(ICE);pcs[id]=pc;(S.liveOut||S.live).getTracks().forEach(t=>pc.addTrack(t,S.liveOut||S.live));pc.onicecandidate=e=>{e.candidate&&addDoc(collection(db,'lives',host,'rtc',id,'host'),e.candidate.toJSON()).catch(()=>{})};
try{await pc.setRemoteDescription(x.offer);const an=await pc.createAnswer();await pc.setLocalDescription(an);await updateDoc(d.ref,{answer:{type:an.type,sdp:an.sdp}});
cl.push(onSnapshot(collection(db,'lives',host,'rtc',id,'viewer'),s=>s.docChanges().forEach(c=>{c.type=='added'&&pc.addIceCandidate(c.doc.data()).catch(()=>{})})))}catch{}})),e=>toast(errMsg(e)))})();
cl.push(()=>Object.values(pcs).forEach(p=>p.close()));return}
const v=$('#lv'),st=$('#lstat'),say=t=>{const s=$('#lstat');if(s)s.innerHTML=t};
const start=()=>{const rid=S.uid+'_'+Date.now().toString(36),pc=new RTCPeerConnection(ICE),stream=new MediaStream();let done=false,ok=false;const q=[];
say('Menyambungkan siaran…');
pc.ontrack=e=>{stream.addTrack(e.track);if(v){v.srcObject=stream;v.muted=false;const sb=$('#lsnd');v.play().then(()=>{if(sb)sb.hidden=!!v.muted}).catch(()=>{v.muted=true;v.play().catch(()=>{});if(sb)sb.hidden=false})}};
const bad=()=>{if(!ok)say('Siaran belum tersambung. <button class="btn sm" data-act="lretry">Coba lagi</button>')};
pc.onconnectionstatechange=()=>{if(pc.connectionState=='connected'){ok=true;say('')}if(pc.connectionState=='failed'||pc.connectionState=='disconnected')bad()};
setTimeout(bad,15000);
pc.addTransceiver('video',{direction:'recvonly'});pc.addTransceiver('audio',{direction:'recvonly'});
pc.onicecandidate=e=>{e.candidate&&addDoc(collection(db,'lives',host,'rtc',rid,'viewer'),e.candidate.toJSON()).catch(()=>{})};
(async()=>{try{const off=await pc.createOffer();await pc.setLocalDescription(off);await setDoc(doc(db,'lives',host,'rtc',rid),{vid:S.uid,offer:{type:off.type,sdp:off.sdp},at:serverTimestamp()});
cl.push(onSnapshot(doc(db,'lives',host,'rtc',rid),async s=>{const x=s.data();if(x?.answer&&!done){done=true;await pc.setRemoteDescription(x.answer).catch(()=>{});q.splice(0).forEach(c=>pc.addIceCandidate(c).catch(()=>{}))}}));
cl.push(onSnapshot(collection(db,'lives',host,'rtc',rid,'host'),s=>s.docChanges().forEach(c=>{if(c.type!='added')return;if(done)pc.addIceCandidate(c.doc.data()).catch(()=>{});else q.push(c.doc.data())})))}catch(e){say('Gagal menyambung: '+esc(e.code=='permission-denied'?'rules belum diperbarui':(e.message||e)))}})();
S.lend=()=>{pc.close();deleteDoc(doc(db,'lives',host,'rtc',rid)).catch(()=>{})};cl.push(S.lend)};
S.lstart=()=>{try{S.lend&&S.lend()}catch{}start()};start()}
A.lretry=()=>S.lstart&&S.lstart();
A.lunmute=()=>{const v=$('#lv');if(!v)return;v.muted=false;v.play().catch(()=>{});const b=$('#lsnd');if(b)b.hidden=true};
A.lmic=e=>{const t=S.live?.getAudioTracks()[0];if(!t)return toast('Mikrofon tidak tersedia');t.enabled=!t.enabled;e.classList.toggle('off',!t.enabled);e.innerHTML=t.enabled?I.mic:I.micoff};
A.lcam=e=>{const t=S.live?.getVideoTracks()[0];if(!t)return toast('Kamera tidak tersedia');t.enabled=!t.enabled;e.classList.toggle('off',!t.enabled)};

/* ---------- deteksi rules usang ---------- */
async function rulesCheck(){try{loadFeat();loadBlk();welcome();bootLinks();setTimeout(()=>{try{loadPromos();loadPricing();callWatch()}catch{}},2500);setTimeout(()=>{try{claimRewards()}catch{}},6000)}catch{}try{await getDoc(doc(db,'config','pinned'));$('#rulesbn')?.remove()}catch(e){if(e.code!='permission-denied')return;if($('#rulesbn'))return;const d=document.createElement('div');d.id='rulesbn';d.innerHTML='<b>Rules Firestore belum diperbarui.</b> Buka Firebase Console &gt; Firestore &gt; Rules, tempel isi firestore.rules terbaru, lalu Publish. Setelah itu muat ulang aplikasi. <button data-act="rulesx">Tutup</button>';document.body.prepend(d)}}
A.rulesx=()=>$('#rulesbn')?.remove();

/* ---------- REFRESH: tarik ke bawah ---------- */
function initPTR(){let y0=0,pull=0,on=false;const ind=document.createElement('div');ind.id='ptr';ind.innerHTML=I.refresh;document.body.appendChild(ind);
document.addEventListener('touchstart',e=>{on=S.view=='home'&&window.scrollY<=0&&!document.querySelector('#sheet,#stv')&&e.touches.length==1&&!e.target.closest('.stories,.car,input,textarea');y0=e.touches[0].clientY;pull=0},{passive:true});
document.addEventListener('touchmove',e=>{if(!on)return;pull=e.touches[0].clientY-y0;if(pull>0){ind.style.transform=`translate(-50%,${Math.min(pull,110)-50}px) rotate(${pull*3}deg)`;ind.style.opacity=Math.min(1,pull/90)}},{passive:true});
document.addEventListener('touchend',()=>{if(!on)return;on=false;ind.style.opacity=0;ind.style.transform='translate(-50%,-60px)';if(pull>90)X.refreshFeed()},{passive:true})}
initPTR();
A.refresh=()=>{const b=$('[data-act=refresh]');b?.classList.add('spin');X.refreshFeed();setTimeout(()=>b?.classList.remove('spin'),800)};

/* ---------- username / nama ---------- */
function checkName(...vals){for(const v of vals)if(isBad(v)){logMod('nama',v);throw Error('Username atau nama mengandung kata tidak pantas')}}


/* ---------- v8: bagikan, notifikasi preview, eksklusif, promosi like, streak, popup centang biru, harga admin ---------- */
const NEWI={rocket:'<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5z"/><circle cx="15" cy="9" r="1.5"/>',flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4 0-6 1-9z"/>',crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',sparkle:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3c0-5-4-11-8-11z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>'};
Object.entries(NEWI).forEach(([k,p])=>addI(k,p));
const ICONMAP=[[/like|suka|promo|iklan|boost|naik/,'rocket'],[/centang|biru|verif|badge|lencana/,'check'],[/reel|film|video|sinema|live|siaran|kamera|stream/,'film'],[/musik|lagu|artis|audio|spotify|playlist/,'music'],[/mic|suara|podcast|karaoke/,'mic'],[/game|main|match|kuis|quiz|wordle/,'game'],[/chat|pesan|dm|grup|group|family/,'send'],[/komentar|ulasan|review/,'comment'],[/toko|belanja|jual|affiliate|lapak|shop/,'store'],[/hadiah|gift|kado|mawar|bunga|coin|koin/,'gift'],[/streak|api|fire|flame/,'flame'],[/crown|raja|ratu|king|queen/,'crown'],[/eksklusif|exclusive|vip|premium|member|bintang|star/,'star'],[/rumah|home|beranda/,'home'],[/saldo|bank|uang|top ?up|dompet|saham|aset|invest|emas/,'bag'],[/tema|warna|theme|color/,'palette'],[/kunci|lock|privat|rahasia/,'lock'],[/pengguna|user|akun|profil/,'user'],[/notif|alert/,'bell'],[/cari|search|jelajah/,'search']];
const autoIcon=t=>{t=String(t||'').toLowerCase();for(const [re,k] of ICONMAP)if(re.test(t)&&I[k])return k;return I.sparkle?'sparkle':'gift'};
const dayNum=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};

/* harga & promo */
async function loadPricing(force){if(S.pricing&&!force)return S.pricing;let d={};try{const s=await getDoc(doc(db,'config','pricing'));if(s.exists())d=s.data()}catch{}S.pricing={likePrice:d.likePrice||20000,likePack:d.likePack||1000,exclMin:d.exclMin??1000};return S.pricing}
async function loadPromos(){if(S.promo&&Date.now()-(S.promoT||0)<60000)return;S.promoT=Date.now();const m={};try{(await getDocs(query(collection(db,'promos'),where('active','==',true),limit(60)))).docs.forEach(d=>m[d.id]=d.data())}catch{}S.promo=m}
const promoLive=p=>{const x=S.promo&&S.promo[p.id];return x&&((p.likeCount||0)-(x.startLikes||0))<(x.target||0)?x:null};
function wrapBody(p,html){let pre='';if(promoLive(p))pre+=`<div class="promol">${I.rocket} Dipromosikan</div>`;
if(p.excl){const ok=p.uid==S.uid||S.isAdmin||S.following.has(p.uid);if(!ok)return pre+`<div class="exl"><span class="ic">${I.lock}</span><b>Konten eksklusif</b><p>Ikuti @${esc(S.users[p.uid]?.username||'')} untuk melihat konten ini.</p><button class="btn sm" data-act="exfollow" data-id="${p.uid}">Ikuti</button></div>`;pre+=`<div class="promol exb">${I.crown} Eksklusif</div>`}return pre+html}
A.exfollow=async e=>{const id=e.dataset.id,c=e.closest('.card[data-pid]');await ACT.follow(e);if(S.following.has(id)&&c){const p=S.pc[c.dataset.pid]||(S.raw||[]).find(x=>x.id==c.dataset.pid);if(p){const t=document.createElement('div');t.innerHTML=card(p);c.replaceWith(t.firstElementChild);}}};
async function exclUI(sh){const el=$('#c_ex',sh);if(!el)return;await loadPricing();let ok=!!S.me.verified;if(!ok){try{const c=await getCountFromServer(query(collection(db,'follows'),where('followee','==',S.uid)));ok=c.data().count>=S.pricing.exclMin}catch{}}
el.innerHTML=ok?`<label class="row" style="gap:8px;margin-top:10px;align-items:center"><input id="c_exv" type="checkbox" style="width:auto"> <span class="ic" style="width:18px">${I.crown}</span> Konten eksklusif (hanya pengikut yang bisa melihat)</label>`:`<p class="mut" style="font-size:12px;margin:10px 0 0">Konten eksklusif tersedia untuk akun Centang Biru atau yang punya ${S.pricing.exclMin} pengikut.</p>`}
A.promo=async e=>{const pid=e.dataset.id,p=S.pc[pid]||(S.raw||[]).find(x=>x.id==pid);if(!p)return;const P=await loadPricing();await loadPromos();const act=promoLive(p);
if(act)return toast('Postingan ini sedang dipromosikan: '+Math.max(0,(act.target||0)-((p.likeCount||0)-(act.startLikes||0)))+' like lagi menuju target');
S.pm={pid,packs:1};sheet(`<h3>${ic('rocket')} Promosikan postingan</h3><p class="mut">Postinganmu tampil lebih sering di beranda pengguna lain sampai mendapat tambahan like sesuai paket.</p><div class="seg" id="pm_s">${[1,2,3,5].map(n=>`<button class="${n==1?'on':''}" data-act="pmset" data-n="${n}">${n*P.likePack} like</button>`).join('')}</div><div class="card pad" style="margin:10px 0"><div class="row"><span class="sp">Total bayar</span><b id="pm_t">${nv(P.likePrice)}</b></div><div class="row"><span class="sp mut">Saldo kamu</span><span>${nv(S.me.balance)}</span></div></div><button class="btn block" data-act="pmbuy">Bayar dan mulai promosi</button><p class="mut" style="font-size:12px">Harga ${nv(P.likePrice)} per ${P.likePack} like. Dibayar dari saldo RVNBANK.</p>`)};
A.pmset=e=>{const n=+e.dataset.n,P=S.pricing;S.pm.packs=n;$$('#pm_s button').forEach(b=>b.classList.toggle('on',b==e));$('#pm_t').textContent=nv(P.likePrice*n)};
A.pmbuy=async e=>{const {pid,packs}=S.pm||{};const P=await loadPricing(),p=S.pc[pid]||(S.raw||[]).find(x=>x.id==pid);if(!p)return;const cost=P.likePrice*packs;if((S.me.balance||0)<cost)return toast('Saldo tidak cukup. Top up dulu di RVNBANK.');e.disabled=true;
const tid=doc(collection(db,'transfers')).id,ur=doc(db,'users',S.uid),or=doc(db,'users',S.off);
try{await runTransaction(db,async tx=>{const [m,o]=await Promise.all([tx.get(ur),tx.get(or)]);if(!o.exists())throw Error('Sistem belum siap. Hubungi admin.');const mb=m.data().balance||0;if(mb<cost)throw Error('Saldo tidak cukup.');
tx.set(doc(db,'transfers',tid),{from:S.uid,to:S.off,amount:cost,note:'Promosi '+packs*P.likePack+' like',createdAt:serverTimestamp()});
tx.update(ur,{balance:mb-cost,lastTx:tid,spent:(m.data().spent||0)+cost});tx.update(or,{balance:(o.data().balance||0)+cost,lastTx:tid});
tx.set(doc(db,'promos',pid),{uid:S.uid,pid,packs,target:packs*P.likePack,startLikes:p.likeCount||0,price:cost,tid,active:true,at:serverTimestamp()})});
S.me.balance=(S.me.balance||0)-cost;S.promoT=0;await loadPromos();closeSheet();toast('Promosi dimulai');if(S.view=='home')X.refreshFeed?.()}catch(x){toast(errMsg(x));e.disabled=false}};

/* bagikan */
const PC={},SM={};
async function postMini(pid){if(PC[pid]!==undefined)return PC[pid];try{const d=await getDoc(doc(db,'posts',pid));PC[pid]=d.exists()?{id:d.id,...d.data()}:null}catch{PC[pid]=null}if(PC[pid]){await getUser(PC[pid].uid);S.pc[pid]=S.pc[pid]||PC[pid]}return PC[pid]}
async function storyMini(sid){if(SM[sid]!==undefined)return SM[sid];try{const d=await getDoc(doc(db,'stories',sid));SM[sid]=d.exists()?{id:d.id,...d.data()}:null}catch{SM[sid]=null}return SM[sid]}
function thumbOf(p){const im=(p.images||[])[0];if(im)return`<img src="${esc(im)}" alt="">`;const po=poster(p.video);if(po)return`<img src="${esc(po)}" alt="">`;return`<div class="thx">${p.video?I.film:esc((p.text||'').slice(0,40))}</div>`}
async function fillShp(root){for(const el of $$('.shp[data-ref]:not([data-ok])',root)){el.dataset.ok=1;const p=await postMini(el.dataset.ref),b=$('.shpb',el);if(!b)continue;b.innerHTML=p?`<div class="shpt">${thumbOf(p)}</div><div class="shpx"><b>@${esc(S.users[p.uid]?.username||'')}</b><div>${esc(mask((p.text||(p.video?'Reels':'Foto')).slice(0,70)))}</div></div>`:'<span class="mut">Postingan sudah dihapus</span>'}}
const pUrl=pid=>location.origin+location.pathname+'#post='+pid;
A.share=async e=>{const pid=e.dataset.id;const rows=S.chats.filter(c=>c.lastAt||c.isGroup).sort((a,b)=>ms(b.lastAt||b.createdAt)-ms(a.lastAt||a.createdAt)).slice(0,30);await Promise.all(rows.flatMap(c=>c.isGroup?[]:[getUser(chatOther(c))]));
sheet(`<h3>Bagikan</h3><div class="row" style="gap:8px;margin-bottom:12px;flex-wrap:wrap"><button class="btn sm" data-act="shstory" data-id="${pid}">${ic('film')} Ke cerita</button><button class="btn sm soft" data-act="shcopy" data-id="${pid}">Salin tautan</button><button class="btn sm soft" data-act="shnative" data-id="${pid}">Aplikasi lain</button></div><div class="un" style="margin:4px 0 6px">Kirim ke teman atau grup</div><div id="shl" style="max-height:46vh;overflow:auto">${rows.length?rows.map(c=>{const g=c.isGroup,u=g?null:S.users[chatOther(c)]||{},a=g?(c.photo?`<img class="av" src="${esc(c.photo)}" alt="">`:`<div class="av">${esc((c.name||'G')[0].toUpperCase())}</div>`):av(u);return`<div class="chat-item">${a}<div class="sp">${g?`<span class="nm">${esc(c.name)}</span> <span class="pill b">${c.kind=='family'?'Family':'Grup'}</span>`:nameOf(u)}</div><button class="btn sm" data-act="shsend" data-pid="${pid}" data-cid="${c.id}">Kirim</button></div>`}).join(''):'<p class="mut c">Belum ada percakapan. Mulai chat dulu dengan temanmu.</p>'}</div>`)};
A.shsend=async e=>{const {pid,cid}=e.dataset;e.disabled=true;try{const b=writeBatch(db);b.set(doc(collection(db,'chats',cid,'messages')),{from:S.uid,text:'',img:'',kind:'post',ref:pid,createdAt:serverTimestamp()});b.update(doc(db,'chats',cid),{last:'Membagikan postingan',lastAt:serverTimestamp(),lastFrom:S.uid});await b.commit();e.textContent='Terkirim'}catch(x){toast(errMsg(x));e.disabled=false}};
A.shcopy=async e=>{try{await navigator.clipboard.writeText(pUrl(e.dataset.id));toast('Tautan disalin')}catch{toast('Tidak bisa menyalin')}};
A.shnative=async e=>{try{if(navigator.share)await navigator.share({title:'AEVRIX',text:'Lihat postingan ini di AEVRIX',url:pUrl(e.dataset.id)});else A.shcopy(e)}catch{}};
function wrapText(g,t,x,y,w,lh,max){let line='',n=0;for(const w1 of t.split(/\s+/)){const test=line?line+' '+w1:w1;if(g.measureText(test).width>w&&line){g.fillText(line,x,y);y+=lh;line=w1;if(++n>=max)return}else line=test}g.fillText(line,x,y)}
function postImage(p){const im=(p.images||[])[0];if(im)return im;const c=document.createElement('canvas');c.width=720;c.height=900;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,720,900);gr.addColorStop(0,'#ffd1e3');gr.addColorStop(1,'#bfdcff');g.fillStyle=gr;g.fillRect(0,0,720,900);g.fillStyle='#2b4a86';g.font='700 34px Poppins,Arial,sans-serif';g.fillText('AEVRIX',48,80);g.font='600 30px Poppins,Arial,sans-serif';g.fillStyle='#e0558c';g.fillText('@'+(S.users[p.uid]?.username||''),48,150);g.fillStyle='#23305a';g.font='500 44px Poppins,Arial,sans-serif';wrapText(g,(p.text||(p.video?'Lihat reels ini di AEVRIX':'')).slice(0,220),48,260,624,60,9);if(p.video){g.font='700 40px Poppins,Arial,sans-serif';g.fillStyle='#e0558c';g.fillText('RVNREELS',48,820)}return c.toDataURL('image/jpeg',.82)}
A.shstory=async e=>{const p=await postMini(e.dataset.id);if(!p)return toast('Postingan tidak ditemukan');e.disabled=true;try{await setDoc(doc(collection(db,'stories')),{uid:S.uid,image:postImage(p),text:('dari @'+(S.users[p.uid]?.username||'')).slice(0,120),createdAt:serverTimestamp()});closeSheet();toast('Dibagikan ke ceritamu')}catch(x){toast(errMsg(x));e.disabled=false}};

/* halaman satu postingan (dari notifikasi, chat, tautan) */
views.post=async function(arg){const [pid,fl]=String(arg||'').split(':'),t=S.tok;$('#main').innerHTML=`${back('home')}Postingan</h3></div><div id="pp">${SK}</div>`;const p=await postMini(pid);if(t!==S.tok)return;
if(!p){$('#pp').innerHTML='<p class="mut c pad">Postingan sudah dihapus.</p>';return}
if(p.repostOf){const o=await postMini(p.repostOf);if(o)S.pc[o.id]=o}S.pc[p.id]=p;try{S.liked[p.id]=(await getDoc(doc(db,'posts',p.id,'likes',S.uid))).exists()}catch{}
$('#pp').innerHTML=card(p);hydrate($('#pp'));if(fl=='c')setTimeout(()=>ACT.cmt({dataset:{id:p.id}}),250)};
function bootLinks(){const m=location.hash.match(/^#post=([\w-]+)/);if(m){const id=m[1];history.replaceState(null,'',location.pathname);go('post',id)}const u=location.hash.match(/^#u=([\w.]+)/);if(u){history.replaceState(null,'',location.pathname);getDoc(doc(db,'usernames',u[1].toLowerCase())).then(d=>{if(d.exists())go('profile',d.data().uid);else toast('Profil tidak ditemukan')}).catch(()=>{})}}

/* notifikasi dengan preview */
const NIC={like:'heart',comment:'comment',follow:'user',gift:'gift',repost:'repost',story:'film',order:'bag'};
views.notifs=async function(){const t=S.tok;$('#main').innerHTML=`${back('home')}Notifikasi</h3><span class="sp"></span><button class="btn sm soft" data-act="notif">Aktifkan di HP</button></div><div id="nl" class="card">${SK}</div>`;
let s;try{s=await getDocs(query(collection(db,'users',S.uid,'notifs'),orderBy('createdAt','desc'),limit(60)))}catch(e){$('#nl').innerHTML='<p class="mut c pad">Notifikasi belum bisa dimuat.</p>';return}
const ns=s.docs.map(d=>({ref:d.ref,...d.data()})).filter(n=>(S.pf?.nt||{})[n.type]!==false);await Promise.all([...ns.map(n=>getUser(n.from)),...ns.filter(n=>n.pid).map(n=>postMini(n.pid)),...ns.filter(n=>n.sid).map(n=>storyMini(n.sid))]);if(t!==S.tok)return;
const grp=n=>n.pid&&n.type=='like'?'l'+n.pid:n.sid&&n.type=='story'&&/^menyukai/.test(n.text)?'s'+n.sid:n.type=='follow'&&/^mulai mengikuti/.test(n.text)?'f':null;
const items=[],gm={};ns.forEach(n=>{const g=grp(n);if(!g){items.push({n,list:[n]});return}const k=g+(n.read?'r':'u');if(gm[k]){gm[k].list.push(n)}else{gm[k]={n,list:[n]};items.push(gm[k])}});
const dayMs=864e5,now=Date.now(),secOf=n=>{if(!n.read)return 0;const m=n.createdAt?.toMillis?n.createdAt.toMillis():now,d=now-m;return d<dayMs?1:d<7*dayMs?2:d<30*dayMs?3:4};
const SEC=['Baru','Hari ini','Minggu ini','Bulan ini','Sebelumnya'];
const nm=l=>{const names=[...new Set(l.map(x=>S.users[x.from]?.username||'pengguna'))];const b=x=>`<b>${esc(x)}</b>`;if(names.length==1)return b(names[0]);if(names.length==2)return b(names[0])+' dan '+b(names[1]);return b(names[0])+', '+b(names[1])+', dan '+(names.length-2)+' lainnya'};
const row=({n,list})=>{const u=S.users[n.from]||{};let thumb='',at=n.lid?`data-act="go" data-v="live" data-a="${n.lid}"`:n.type=='support'?`data-act="go" data-v="support"`:`data-act="go" data-v="profile" data-a="${n.from}"`;
if(n.pid){const p=PC[n.pid];thumb=p?`<div class="nth">${thumbOf(p)}</div>`:'<div class="nth gone">&times;</div>';if(p)at=`data-act="go" data-v="post" data-a="${n.pid}${n.type=='comment'?':c':''}"`}
else if(n.sid){const st=SM[n.sid];thumb=st?`<div class="nth"><img src="${esc(st.image)}" alt=""></div>`:'<div class="nth gone">&times;</div>';if(st)at=`data-act="nstory" data-id="${n.sid}"`}
const second=list.map(x=>x.from).find(x=>x!=n.from),u2=second?S.users[second]:null;
const avh=u2?`<div class="nav2"><span class="a1">${av(u)}</span><span class="a2">${av(u2)}</span><span class="nbd">${ic(NIC[n.type]||'bell')}</span></div>`:`<div class="nav2 one"><span class="a1">${av(u)}</span><span class="nbd">${ic(NIC[n.type]||'bell')}</span></div>`;
const unread=list.some(x=>!x.read);
return`<div class="chat-item nrow ${unread?'unread':''}" ${at}>${avh}<div class="sp"><div class="ntx">${nm(list)} ${esc(n.text)} <span class="un">${ago(n.createdAt)}</span></div></div>${thumb}</div>`};
let html='',last=-1;items.forEach(it=>{const s=secOf(it.list[0]);if(s!==last){html+=`<div class="nsec">${SEC[s]}</div>`;last=s}html+=row(it)});
$('#nl').innerHTML=ns.length?html:'<p class="mut c pad">Belum ada notifikasi. Like, komentar, pengikut baru, dan hadiah muncul di sini.</p>';
const un=ns.filter(n=>!n.read);if(un.length){const b=writeBatch(db);un.slice(0,400).forEach(n=>b.update(n.ref,{read:true}));b.commit().catch(()=>{})}};
A.nstory=async e=>{const st=await storyMini(e.dataset.id);if(!st)return;S.stories=S.stories||[];if(!S.stories.some(x=>x.id==st.id))S.stories.push(st);ACT.story({dataset:{u:st.uid}})};

/* streak chat */
function streakUp(cd){const t=dayNum(),other=(cd.members||[]).find(x=>x!=S.uid),ud={...(cd.ud||{}),[S.uid]:t};let st=cd.st||0,sd=cd.stDay||0;if(ud[other]===t&&sd!==t){st=(sd&&t-sd===1)?st+1:1;sd=t}cd.ud=ud;cd.st=st;cd.stDay=sd;return{ud,st,stDay:sd}}
const streakOf=c=>c&&c.stDay&&dayNum()-c.stDay<=1?(c.st||0):0;

/* popup centang biru untuk pengguna baru */
function welcome(){const k='rvn_welcome_'+S.uid;let on=false;try{on=localStorage.getItem(k)==='1';if(on)localStorage.removeItem(k)}catch{}if(!on||S.me.verified)return;
setTimeout(()=>sheet(`<div class="c"><div class="welc"><span class="ic">${I.check}</span></div><h3>Selamat datang di AEVRIX!</h3><p>Dapatkan <b>Centang Biru</b>: bisa Live, unggah RVNREELS, badge emoji spesial, dan buat konten eksklusif.</p><button class="btn block" data-act="go" data-v="shop">Beli Centang Biru</button><button class="btn soft block" style="margin-top:8px" data-act="wclose">Nanti saja</button></div>`),900)}
A.wclose=()=>closeSheet();

/* admin: harga, fitur baru dengan ikon otomatis, promosi berjalan */
async function adminPromo(ad){const P=await loadPricing(true);const ps=(await qd(collection(db,'promos'))).map(d=>({id:d.id,...d.data()}));await Promise.all(ps.map(x=>getUser(x.uid)));
const keys=Object.keys(I).sort();
ad.innerHTML=`<div class="card pad"><b>${ic('rocket')} Promosi like dan konten eksklusif</b><label>Harga per paket (noisevn)</label><input id="pp_pr" type="number" value="${P.likePrice}"><label>Jumlah like per paket</label><input id="pp_lk" type="number" value="${P.likePack}"><label>Minimal pengikut untuk konten eksklusif</label><input id="pp_ex" type="number" value="${P.exclMin}"><div style="height:12px"></div><button class="btn block" data-act="x_pricesave">Simpan</button><p class="mut">Pengguna membayar dari saldo RVNBANK. Postingan yang dipromosikan lebih sering tampil di beranda sampai target like tercapai.</p></div>
<div class="card pad"><b>${ic('sparkle')} Tambah item atau fitur baru</b><p class="mut">Ikon dipilih otomatis dari namanya, boleh diganti.</p><label>Nama</label><input id="ci_n" placeholder="mis. Mawar, Booster Live, Tema Pink"><label>Jenis</label><select id="ci_k"><option value="gift">Hadiah</option><option value="asset">Aset</option></select><label>Harga noisevn</label><input id="ci_p" type="number"><label>Ikon</label><div class="row" style="gap:10px"><span class="ic gi" id="ci_i">${I.sparkle}</span><select id="ci_s" class="sp">${keys.map(k=>`<option value="${k}" ${k=='sparkle'?'selected':''}>${k}</option>`).join('')}</select></div><div style="height:12px"></div><button class="btn block" data-act="x_catadd">Tambah</button></div>
<div class="card pad"><b>Promosi berjalan</b>${ps.length?ps.map(x=>`<div class="row" style="margin-top:10px"><div class="sp"><div>@${esc(S.users[x.uid]?.username||'')} · ${x.packs*(P.likePack||1000)} like</div><div class="un">${x.active?'aktif':'selesai'} · ${nv(x.price)}</div></div>${x.active?`<button class="btn sm soft" data-act="x_promoend" data-id="${x.id}">Akhiri</button>`:''}</div>`).join(''):'<p class="mut">Belum ada promosi.</p>'}</div>`;
const n=$('#ci_n',ad);n.addEventListener('input',()=>{const k=autoIcon(n.value);$('#ci_s',ad).value=k;$('#ci_i',ad).innerHTML=I[k]});$('#ci_s',ad).addEventListener('change',e=>$('#ci_i',ad).innerHTML=I[e.target.value])}
ADM.x_pricesave=async()=>{const a=Math.floor(+$('#pp_pr').value),b=Math.floor(+$('#pp_lk').value),c=Math.floor(+$('#pp_ex').value);if(!(a>0)||!(b>0)||!(c>=0))return toast('Isi angka yang valid');try{await setDoc(doc(db,'config','pricing'),{likePrice:a,likePack:b,exclMin:c});S.pricing=null;await loadPricing(true);toast('Harga disimpan')}catch(e){toast(errMsg(e))}};
ADM.x_catadd=async()=>{const n=$('#ci_n').value.trim(),p=Math.floor(+$('#ci_p').value);if(!n||!(p>0))return toast('Isi nama dan harga');try{await setDoc(doc(collection(db,'catalog')),{kind:$('#ci_k').value,name:n.slice(0,40),price:p,icon:$('#ci_s').value,active:true});S.cat=null;toast('Item ditambahkan');ADM.x_tab({dataset:{k:'promo'}})}catch(e){toast(errMsg(e))}};
ADM.x_promoend=async e=>{try{await updateDoc(doc(db,'promos',e.dataset.id),{active:false});S.promoT=0;ADM.x_tab({dataset:{k:'promo'}})}catch(x){toast(errMsg(x))}};

/* ---------- v15: mode gelap, akun pribadi, suntik like, voice note, tema chat, kotak kejutan, kolaborator ---------- */
const NEWI2={mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',box:'<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3 6h18v3H3zM12 6v14M12 6c-3 0-5-1-4-3s4 1 4 3zM12 6c3 0 5-1 4-3s-4 1-4 3z"/>',play:'<path d="M7 4l13 8-13 8z"/>',pause:'<path d="M7 4h4v16H7zM14 4h4v16h-4z"/>'};
Object.entries(NEWI2).forEach(([k,p])=>addI(k,p));
const lsg=k=>{try{return localStorage.getItem(k)}catch{return null}},lss=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
const modeOf=()=>lsg('rvn_mode')||'light',bgOf=()=>{const c=lsg('rvn_bg');return /^#[0-9a-f]{6}$/i.test(c||'')?c:''};
function applyMode(){const m=modeOf(),d=m=='dark'||(m=='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.mode=d?'dark':'light';try{document.querySelector('meta[name=theme-color]')?.setAttribute('content',d?'#10131f':'#f6f9ff')}catch{}}
function applyBg(){const r=document.documentElement.style,c=bgOf();if(!c){['--bgc'].forEach(k=>r.removeProperty(k));return}const [R,G,B]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=w=>`rgb(${[R,G,B].map(v=>Math.round(v*(1-w)+255*w)).join(',')})`;r.setProperty('--pink',mx(.5));r.setProperty('--sky',mx(.78));r.setProperty('--blue',mx(.9));r.setProperty('--bgc',mx(.94))}
applyMode();applyBg();try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyMode)}catch{}
A.mode=e=>{lss('rvn_mode',e.dataset.k);applyMode();$$('#md_s button').forEach(b=>b.classList.toggle('on',b==e))};
A.bgreset=()=>{lss('rvn_bg',null);applyTheme(S.me.theme||null);toast('Warna latar direset');const c=$('#th_c2');if(c)c.value='#e4f6ff'};
const _vs=views.settings;views.settings=async function(){await _vs.apply(this,arguments);const c1=$('#th_c1'),c2=$('#th_c2');let t1,t2;
c1?.addEventListener('input',()=>{clearTimeout(t1);t1=setTimeout(()=>{applyTheme(c1.value);S.me.theme=c1.value;lss('rvn_theme',c1.value)},40)});c1?.addEventListener('change',()=>saveTheme(c1.value));
c2?.addEventListener('input',()=>{clearTimeout(t2);t2=setTimeout(()=>{lss('rvn_bg',c2.value);applyTheme(S.me.theme||null)},40)})};

/* ---------- akun pribadi: konten hanya untuk pengikut (dikunci di aplikasi) ---------- */
const privLock=p=>{const au=S.users[p.uid];return au?.privacy?.priv&&p.uid!=S.uid&&!S.isAdmin&&p.uid!=S.off&&!S.following.has(p.uid)?au:null};

/* ---------- suntik like: like langsung masuk ke postingan ---------- */
A.promo=async e=>{const pid=e.dataset.id,p=S.pc[pid]||(S.raw||[]).find(x=>x.id==pid);if(!p)return;const P=await loadPricing();S.pm={pid,packs:1};
sheet(`<h3>${ic('rocket')} Suntik like</h3><p class="mut">Like langsung bertambah di postinganmu setelah pembayaran.</p><div class="seg" id="pm_s">${[1,2,3,5,10].map(n=>`<button class="${n==1?'on':''}" data-act="pmset" data-n="${n}">+${n*P.likePack}</button>`).join('')}</div><div class="card pad" style="margin:10px 0"><div class="row"><span class="sp">Total bayar</span><b id="pm_t">${nv(P.likePrice)}</b></div><div class="row"><span class="sp mut">Saldo kamu</span><span>${nv(S.me.balance)}</span></div></div><button class="btn block" data-act="pmbuy">Beli sekarang</button><p class="mut" style="font-size:12px">Harga ${nv(P.likePrice)} per ${P.likePack} like. Dibayar dari saldo RVNBANK.</p>`)};
A.pmbuy=async e=>{const {pid,packs}=S.pm||{};const P=await loadPricing(),p=S.pc[pid]||(S.raw||[]).find(x=>x.id==pid);if(!p)return;const cost=P.likePrice*packs,add=packs*P.likePack;if((S.me.balance||0)<cost)return toast('Saldo tidak cukup. Top up dulu di RVNBANK.');e.disabled=true;
const tid=doc(collection(db,'transfers')).id,ur=doc(db,'users',S.uid),or=doc(db,'users',S.off),pr=doc(db,'posts',pid);
try{let nb=0;await runTransaction(db,async tx=>{const [m,o,ps]=await Promise.all([tx.get(ur),tx.get(or),tx.get(pr)]);if(!o.exists())throw Error('Sistem belum siap. Hubungi admin.');if(!ps.exists())throw Error('Postingan tidak ditemukan');const mb=m.data().balance||0;if(mb<cost)throw Error('Saldo tidak cukup.');nb=(ps.data().boost||0)+add;
tx.set(doc(db,'transfers',tid),{from:S.uid,to:S.off,amount:cost,note:'Suntik like +'+add,createdAt:serverTimestamp()});
tx.update(ur,{balance:mb-cost,lastTx:tid,spent:(m.data().spent||0)+cost});tx.update(or,{balance:(o.data().balance||0)+cost,lastTx:tid});tx.update(pr,{boost:nb,bTx:tid})});
S.me.balance=(S.me.balance||0)-cost;p.boost=nb;const q=(S.raw||[]).find(x=>x.id==pid);if(q)q.boost=nb;$$(`.lk[data-id="${pid}"] span`).forEach(s=>s.textContent=(p.likeCount||0)+nb);closeSheet();toast('+'+add+' like masuk')}catch(x){toast(errMsg(x));e.disabled=false}};

/* ---------- kolaborator ---------- */
if(typeof NIC!='undefined')NIC.collab='users';
const _wb=wrapBody;
wrapBody=function(p,html){const au=privLock(p);if(au)return`<div class="exl"><span class="ic">${I.lock}</span><b>Akun pribadi</b><p>Ikuti @${esc(au.username)} untuk melihat postingan ini.</p><button class="btn sm" data-act="exfollow" data-id="${p.uid}">Ikuti</button></div>`;
let pre='';if(p.collab?.length){const key=p.id;pre=`<div class="promol cbn" data-k="${key}">${I.users} <span>Kolaborasi dengan …</span></div>`;Promise.all(p.collab.map(getUser)).then(us=>{$$(`.cbn[data-k="${key}"] span`).forEach(s=>s.textContent='Kolaborasi dengan '+us.map(u=>'@'+u.username).join(', '))}).catch(()=>{})}
return pre+_wb(p,html)};
const _vp=views.post;views.post=async function(arg){await _vp.apply(this,arguments);const pid=String(arg||'').split(':')[0],p=S.pc[pid];if(!p||!p.collabInv?.includes(S.uid)||p.collab?.includes(S.uid)||lsg('rvn_cx_'+pid))return;
const o=await getUser(p.uid);const pp=$('#pp');pp&&pp.insertAdjacentHTML('afterbegin',`<div class="card pad" id="cinv" style="margin:8px 0"><b>${I.users} Undangan kolaborasi</b><p class="mut" style="margin:4px 0 10px">@${esc(o.username)} mengundangmu menjadi kolaborator di postingan ini. Postingan akan tampil juga di profilmu.</p><div class="row"><button class="btn sm" data-act="colyes" data-id="${pid}">Terima</button><button class="btn sm soft" data-act="colno" data-id="${pid}">Tolak</button></div></div>`)};
A.colyes=async e=>{const id=e.dataset.id;try{await updateDoc(doc(db,'posts',id),{collab:arrayUnion(S.uid)});const p=S.pc[id];if(p){p.collab=[...(p.collab||[]),S.uid];pushNotif(p.uid,'collab','menerima undangan kolaborasi di postinganmu','colok_'+id+'_'+S.uid,{pid:id})}$('#cinv')?.remove();toast('Kamu sekarang kolaborator')}catch(x){toast(errMsg(x))}};
A.colno=e=>{lss('rvn_cx_'+e.dataset.id,'1');$('#cinv')?.remove()};

/* ---------- PESAN SUARA ---------- */
const fmtT=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
let REC=null;
function drawRec(on){const c=$('.compose');if(!c)return;$('.vnbar',c)?.remove();if(on)c.insertAdjacentHTML('beforeend',`<div class="vnbar"><span class="rdot"></span><b id="vn_t">0:00</b><span class="sp mut">Merekam…</span><button class="ib" data-act="vncancel" aria-label="Batal">&times;</button><button class="btn sm" data-act="vnsend">Kirim</button></div>`)}
A.vnrec=async()=>{if(REC)return;if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder=='undefined')return toast('Perekaman suara belum didukung di perangkat ini');
try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const mt=['audio/webm;codecs=opus','audio/webm','audio/mp4'].find(t=>MediaRecorder.isTypeSupported(t))||'';const mr=new MediaRecorder(st,{...(mt?{mimeType:mt}:{}),audioBitsPerSecond:20000});const R={mr,st,ch:[],t0:Date.now(),cancel:false};REC=R;
mr.ondataavailable=ev=>{if(ev.data&&ev.data.size)R.ch.push(ev.data)};
mr.onstop=async()=>{st.getTracks().forEach(t=>t.stop());clearInterval(R.tm);REC=null;drawRec(false);if(R.cancel)return;const dur=Math.max(1,Math.round((Date.now()-R.t0)/1000));if(Date.now()-R.t0<800)return toast('Terlalu singkat');const blob=new Blob(R.ch,{type:mr.mimeType||'audio/webm'});if(blob.size>520*1024)return toast('Pesan suara terlalu panjang');
const url=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(blob)});sendAny({kind:'vn',aud:url,dur})};
mr.start();R.tm=setInterval(()=>{const s=Math.round((Date.now()-R.t0)/1000);const el=$('#vn_t');if(el)el.textContent=fmtT(s);if(s>=60)A.vnsend()},400);drawRec(true)}catch{toast('Izin mikrofon dibutuhkan untuk pesan suara')}};
A.vnsend=()=>{if(REC&&REC.mr.state=='recording')REC.mr.stop()};
A.vncancel=()=>{if(REC){REC.cancel=true;if(REC.mr.state=='recording')REC.mr.stop()}};
const BARS=[5,9,14,8,16,11,6,13,17,10,7,15,9,12,6,10,14,8,5,9];
const vnHtml=(x,me,sn)=>`<div class="bub vnb ${me?'me':'th'}">${sn}<audio class="vna" preload="none" src="${esc(x.aud)}"></audio><button class="vnp" data-act="vnplay" aria-label="Putar">${I.play}</button><div class="vnw">${BARS.map(h=>`<i style="height:${h}px"></i>`).join('')}<span class="vnf"></span></div><span class="vnd">${fmtT(x.dur||0)}</span><span class="tm">${hm(x.createdAt)}</span></div>`;
A.vnplay=e=>{const b=e.closest('.vnb'),a=$('.vna',b);if(!a)return;document.querySelectorAll('.vna').forEach(o=>{if(o!==a){o.pause()}});if(a.paused){a.play().catch(()=>toast('Tidak bisa memutar'));}else a.pause()};
document.addEventListener('play',ev=>{const b=ev.target.closest?.('.vnb');if(b)$('.vnp',b).innerHTML=I.pause},true);
document.addEventListener('pause',ev=>{const b=ev.target.closest?.('.vnb');if(b)$('.vnp',b).innerHTML=I.play},true);
document.addEventListener('ended',ev=>{const b=ev.target.closest?.('.vnb');if(b){$('.vnp',b).innerHTML=I.play;$('.vnf',b).style.width='0'}},true);
document.addEventListener('timeupdate',ev=>{const a=ev.target,b=a.closest?.('.vnb');if(b&&a.duration)$('.vnf',b).style.width=Math.min(100,a.currentTime/a.duration*100)+'%'},true);

/* ---------- TEMA CHAT ---------- */
const WP=[['Bawaan',''],['Permen','linear-gradient(160deg,#ffd6e8,#d6ecff)'],['Senja','linear-gradient(160deg,#ffb88c,#de6262)'],['Laut','linear-gradient(160deg,#a1c4fd,#c2e9fb)'],['Hutan','linear-gradient(160deg,#d4fc79,#96e6a1)'],['Malam','linear-gradient(160deg,#232526,#414345)'],['Lavender','linear-gradient(160deg,#e0c3fc,#8ec5fc)'],['Mentari','linear-gradient(160deg,#fff1a8,#ffd1a8)']];
const bigE=t=>/^(\p{Extended_Pictographic}️?){1,3}$/u.test((t||'').trim());
async function ctApply(){const R=S.rt;if(!R)return;if(!S.cpref)await loadPrefs();const p=S.cpref?.[R.cid]||{},ms=$('#ms');if(!ms)return;
ms.style.background=p.bgImg?`url(${p.bgImg}) center/cover`:p.bg||'';ms.style.borderRadius=(p.bgImg||p.bg)?'18px':'';ms.style.minHeight='55vh';ms.style.padding=(p.bgImg||p.bg)?'10px 8px':'';
if(p.bubble)ms.style.setProperty('--bm',p.bubble);else ms.style.removeProperty('--bm');ms.classList.toggle('cbub',!!p.bubble);
$('#ctb')?.remove();if(p.banner)ms.insertAdjacentHTML('beforebegin',`<div id="ctb" class="ctb"><img src="${esc(p.banner)}" alt=""></div>`);
$('.emq')?.remove();if(p.emoji){const c=$('#m_in');c&&c.insertAdjacentHTML('beforebegin',`<button class="ib emq" data-act="emoq" aria-label="Emoji cepat">${esc(p.emoji)}</button>`)}}
A.emoq=()=>{const p=S.cpref?.[S.rt?.cid]||{};if(p.emoji)sendAny({text:p.emoji})};
const ctSave=async patch=>{const R=S.rt;if(!R)return;S.cpref=S.cpref||{};const n={...(S.cpref[R.cid]||{}),...patch};Object.keys(n).forEach(k=>n[k]===null&&delete n[k]);S.cpref[R.cid]=n;try{await setDoc(doc(db,'users',S.uid,'chatPrefs',R.cid),n)}catch(x){toast(errMsg(x))}ctApply()};
A.cthm=()=>{const R=S.rt;if(!R)return;const p=S.cpref?.[R.cid]||{};sheet(`<h3>${ic('palette')} Tema chat</h3><div class="un">Wallpaper</div><div class="wpg">${WP.map(([n,g],i)=>`<button class="wpb ${((p.bg||'')==g&&!p.bgImg)?'on':''}" data-act="ctwp" data-i="${i}" style="background:${g||'var(--blue)'}"><span>${n}</span></button>`).join('')}</div>
<label>Wallpaper dari foto</label><input id="ct_wp" type="file" accept="image/*"><label>Banner chat (gambar di atas obrolan)</label><input id="ct_bn" type="file" accept="image/*"><div class="row" style="gap:10px;margin-top:10px"><label class="sp" style="margin:0">Warna gelembungmu <input type="color" id="ct_bc" value="${p.bubble||'#2b4a86'}"></label><label class="sp" style="margin:0">Emoji cepat <input id="ct_em" maxlength="4" value="${esc(p.emoji||'')}" placeholder="❤️"></label></div>
<div style="height:12px"></div><button class="btn block" data-act="ctsave">Simpan</button><button class="btn soft block" style="margin-top:8px" data-act="ctreset">Kembalikan ke bawaan</button><p class="mut" style="font-size:12px">Tema ini hanya terlihat olehmu.</p>`);
$('#ct_wp').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;let u=await shrink(f,900,.6);if(u.length>420000)u=await shrink(f,640,.5);ctSave({bgImg:u,bg:null});toast('Wallpaper diganti')});
$('#ct_bn').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;let u=await shrink(f,800,.6);if(u.length>300000)u=await shrink(f,560,.5);ctSave({banner:u});toast('Banner diganti')})};
A.ctwp=e=>{const g=WP[+e.dataset.i][1];ctSave({bg:g||null,bgImg:null});$$('.wpb').forEach(b=>b.classList.toggle('on',b==e))};
A.ctsave=()=>{const em=$('#ct_em').value.trim(),bc=$('#ct_bc').value;ctSave({emoji:em||null,bubble:(bc&&bc!='#2b4a86')?bc:null});closeSheet();toast('Tema chat disimpan')};
A.ctreset=async()=>{const R=S.rt;if(!R)return;const a=S.cpref?.[R.cid]?.archived;S.cpref[R.cid]=a?{archived:a}:{};try{await setDoc(doc(db,'users',S.uid,'chatPrefs',R.cid),S.cpref[R.cid])}catch{}closeSheet();ctApply();toast('Tema direset')};

/* ---------- KOTAK KEJUTAN (prank / TF) ---------- */
const PR=[['badut','🤡','Badut'],['poop','💩','Kejutan Bau'],['bebek','🦆','Bebek Ngakak'],['kodok','🐸','Kodok Loncat'],['hantu','👻','Hantu Iseng'],['pesta','🎉','Pesta Konfeti'],['duit','🤑','Uang Palsu']];
A.boxsheet=()=>{const R=S.rt;if(!R)return;S.bx='badut';sheet(`<h3>${ic('box')} Kotak kejutan</h3><p class="mut">Kirim kotak yang baru terlihat isinya saat dibuka.</p><div class="bxg" id="bx_g">${PR.map(([k,e,n])=>`<button class="${k=='badut'?'on':''}" data-act="bxpick" data-k="${k}"><b>${e}</b><span>${n}</span></button>`).join('')}</div>${R.isG?'':`<label>Isi dengan transfer (noisevn, opsional)</label><input id="bx_am" type="number" min="0" placeholder="0">`}<div style="height:12px"></div><button class="btn block" data-act="bxsend">Kirim kotak</button>`)};
A.bxpick=e=>{S.bx=e.dataset.k;$$('#bx_g button').forEach(b=>b.classList.toggle('on',b==e))};
A.bxsend=async e=>{const R=S.rt;if(!R)return;const am=R.isG?0:Math.floor(+($('#bx_am')?.value||0));e.disabled=true;try{if(am>0){if((S.me.balance||0)<am)throw Error('Saldo tidak cukup');await sendMoney(R.arg,am,'Kotak kejutan')}
closeSheet();await sendAny({kind:'box',text:'🎁',ref:'p:'+S.bx+(am>0?':'+am:'')})}catch(x){toast(errMsg(x));e.disabled=false}};
const boxHtml=(id,x,me,sn)=>{const [,k,am]=String(x.ref||'').split(':'),pr=PR.find(a=>a[0]==k)||PR[0],opened=lsg('rvn_bx_'+id);
return`<div class="bxm ${me?'me':'th'}" data-act="boxopen" data-id="${id}" data-ref="${esc(x.ref||'')}" data-from="${esc(x.from)}">${sn}<div class="bxi">${me||opened?pr[1]:'🎁'}</div><div><b>${me?'Kotak terkirim':opened?'Kotak dibuka':'Kotak kejutan'}</b><div class="un">${me?'Isi: '+pr[2]+(am?' + '+nv(+am):''):opened?pr[2]:'Ketuk untuk membuka'}</div></div><span class="tm">${hm(x.createdAt)}</span></div>`};
A.boxopen=async e=>{if(e.classList.contains('me'))return;const [,k,am]=String(e.dataset.ref||'').split(':'),pr=PR.find(a=>a[0]==k)||PR[0],u=await getUser(e.dataset.from);lss('rvn_bx_'+e.dataset.id,'1');
const ov=document.createElement('div');ov.className='bxo';ov.innerHTML=`<div class="bxc">${Array.from({length:18},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i%6)*.15}s;background:hsl(${i*47},85%,65%)"></i>`).join('')}<div class="bxe">${pr[1]}</div><h2>${k=='badut'?'KENA PRANK BADUT!':k=='duit'&&!am?'UANG PALSU!':'Kejutan!'}</h2><p>@${esc(u.username)} mengirimmu <b>${pr[2]}</b></p>${am?`<p class="bxm2">+${nv(+am)} sudah masuk ke saldomu</p>`:''}<button class="btn" id="bxx">Tutup</button></div>`;document.body.appendChild(ov);$('#bxx',ov).onclick=()=>{ov.remove();if(S.rt&&S.rt.start){const l=$('#ms');l&&$$('.bxm',l).forEach(b=>{if(b.dataset.id==e.dataset.id){const i=$('.bxi',b),t=$('b',b),s=$('.un',b);i&&(i.textContent=pr[1]);t&&(t.textContent='Kotak dibuka');s&&(s.textContent=pr[2])}})}}};

[['phone','<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'],['users','<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 14c3 0 6 1.5 6 5"/>'],['video','<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>']].forEach(([k,p])=>{if(!I[k])addI(k,p)});
/* ---------- v16: musik ala Spotify, chart, pencapaian, hadiah 100 like, tukar aset ---------- */
const score=x=>(x.likeCount||0)*3+(x.plays||0);
const trk=id=>S.tracks?.[id];
async function loadTracks(){const s=await getDocs(query(collection(db,'tracks'),orderBy('createdAt','desc'),limit(120)));const ts=s.docs.map(d=>({id:d.id,...d.data()}));S.tracks=Object.assign(S.tracks||{},Object.fromEntries(ts.map(x=>[x.id,x])));await Promise.all([...new Set(ts.map(x=>x.uid))].map(u=>getUser(u).catch(()=>0)));return ts}
async function myLikes(ts){S.tlk=S.tlk||{};await Promise.all(ts.slice(0,60).filter(x=>!(x.id in S.tlk)).map(x=>getDoc(doc(db,'tracks',x.id,'likes',S.uid)).then(d=>{S.tlk[x.id]=d.exists()}).catch(()=>{S.tlk[x.id]=false})))}
function artistStats(ts){const chart=[...ts].sort((a,b)=>score(b)-score(a)),o={};ts.forEach(x=>{const s=o[x.uid]||(o[x.uid]={n:0,likes:0,plays:0,rank:999});s.n++;s.likes+=x.likeCount||0;s.plays+=x.plays||0});chart.forEach((x,i)=>{if(o[x.uid]&&i+1<o[x.uid].rank)o[x.uid].rank=i+1});return o}
const ACH=[['rilis','Rilis Perdana','1 lagu diunggah',s=>s.n>=1,'🎵'],['album','Album Penuh','5 lagu diunggah',s=>s.n>=5,'💿'],['l100','100 Like','Total 100 like',s=>s.likes>=100,'💯'],['l500','500 Like','Total 500 like',s=>s.likes>=500,'🔥'],['l1k','1K Like','Total 1.000 like',s=>s.likes>=1000,'⭐'],['l5k','5K Like','Total 5.000 like',s=>s.likes>=5000,'🌟'],['l10k','10K Like','Total 10.000 like',s=>s.likes>=10000,'👑'],['p1k','1K Putaran','1.000 kali diputar',s=>s.plays>=1000,'🎧'],['p10k','10K Putaran','10.000 kali diputar',s=>s.plays>=10000,'🚀'],['top10','Top 10 Chart','Masuk 10 besar chart',s=>s.rank<=10,'📈'],['top1','Nomor 1 Chart','Peringkat 1 chart',s=>s.rank==1,'🏆']];
const achHtml=(s,all)=>`<div class="achg">${ACH.filter(a=>all||a[3](s)).map(a=>`<div class="ach ${a[3](s)?'on':''}" title="${a[2]}"><b>${a[4]}</b><span>${a[1]}</span></div>`).join('')}</div>`;
const trkRow=(x,rank)=>{const u=S.users[x.uid]||{};return`<div class="chat-item trk" data-trk="${x.id}">${rank?`<b class="rk r${rank<=3?rank:0}">${rank}</b>`:''}${x.cover?`<img class="tcov" src="${esc(x.cover)}" alt="">`:`<div class="tcov ph">${I.music}</div>`}<div class="sp" data-act="tplay" data-id="${x.id}"><div class="nm">${esc(x.title)}</div><div class="un">${esc(x.artist||u.displayName||u.username||'')}${isBlue(u)?' '+BLUE:''}</div><div class="un">${kfmt(x.plays||0)} putaran</div></div><button class="lkb ${S.tlk?.[x.id]?'on':''}" data-act="tlike" data-id="${x.id}" aria-label="Suka">${I.heart}<span>${kfmt(x.likeCount||0)}</span></button>${x.uid==S.uid||S.isAdmin?`<button class="ib" data-act="deltrack" data-id="${x.id}">${I.x}</button>`:''}<button class="ib tpb" data-act="tplay" data-id="${x.id}" aria-label="Putar">${S.tcur==x.id&&S.tau&&!S.tau.paused?I.pause:I.play}</button></div>`};
function paintM(){const l=$('#mlist');if(!l)return;const q=($('#ms_q')?.value||'').trim().toLowerCase(),ts=S.mts||[],st=artistStats(ts),mine=st[S.uid];
const match=x=>!q||(x.title||'').toLowerCase().includes(q)||(x.artist||'').toLowerCase().includes(q)||(S.users[x.uid]?.username||'').toLowerCase().includes(q);let h='';
if(S.mt=='art'){const arts=Object.entries(st).map(([u,s])=>({u,...s})).filter(a=>!q||(S.users[a.u]?.username||'').toLowerCase().includes(q)||(S.users[a.u]?.displayName||'').toLowerCase().includes(q)).sort((a,b)=>b.likes-a.likes);
h=arts.length?arts.map(a=>{const u=S.users[a.u]||{};return`<div class="chat-item" data-act="go" data-v="profile" data-a="${a.u}">${av(u)}<div class="sp"><div class="nm">${nameOf(u)}</div><div class="un">${a.n} lagu · ${kfmt(a.likes)} like · ${kfmt(a.plays)} putaran</div></div></div>`}).join(''):'<p class="mut c pad">Belum ada artis.</p>'}
else{let list;if(S.mt=='chart')list=[...ts].sort((a,b)=>score(b)-score(a)).filter(match).slice(0,20);else if(S.mt=='liked')list=ts.filter(x=>S.tlk?.[x.id]&&match(x));else{const n=Date.now();list=ts.filter(match).sort((a,b)=>{const f=x=>{const m=x.createdAt?.toMillis?x.createdAt.toMillis():n;return score(x)/(1+(n-m)/864e5/7)+(m>n-864e5*3?5:0)};return f(b)-f(a)})}
S.tq=list.map(x=>x.id);h=list.length?(S.mt=='chart'?`<div class="pad" style="padding-bottom:0"><b>Billboard RVN Top 20</b><div class="un">Peringkat dari like dan jumlah putaran</div></div>`:'')+list.map((x,i)=>trkRow(x,S.mt=='chart'?i+1:0)).join(''):'<p class="mut c pad">'+(S.mt=='liked'?'Belum ada lagu yang kamu suka.':'Belum ada lagu.')+'</p>';
if(S.mt=='for'&&mine&&(S.me.badges||[]).includes('artist'))h=`<div class="card pad" style="margin:8px 0"><b>Pencapaian kamu</b><div class="un" style="margin-bottom:6px">${mine.n} lagu · ${kfmt(mine.likes)} like · ${kfmt(mine.plays)} putaran${mine.rank<999?' · peringkat #'+mine.rank:''}</div>${achHtml(mine,true)}</div>`+h}
l.innerHTML=`<div class="card">${h}</div>`}
views.music=async function(){const t=S.tok,art=(S.me.badges||[]).includes('artist');S.mt=S.mt||'for';
$('#main').innerHTML=`<div class="row pad"><h2 class="sp">Musik</h2>${art?`<button class="btn sm" data-act="newtrack">+ Unggah lagu</button>`:''}</div><div class="pad" style="padding-top:0"><input id="ms_q" placeholder="Cari lagu atau artis…" autocomplete="off"></div><div class="seg scroll" id="mt_s">${[['for','Untuk Kamu'],['chart','Chart'],['art','Artis'],['liked','Disukai']].map(([k,l])=>`<button class="${S.mt==k?'on':''}" data-act="mtab" data-k="${k}">${l}</button>`).join('')}</div><div id="mlist">${SK}</div>`;
let ts;try{ts=await loadTracks()}catch(e){$('#mlist').innerHTML=`<p class="mut c pad">${esc(errMsg(e))}</p>`;return}if(t!==S.tok)return;await myLikes(ts);if(t!==S.tok)return;S.mts=ts;$('#ms_q').addEventListener('input',paintM);paintM();ensureBar();barPaint()};
A.mtab=e=>{S.mt=e.dataset.k;$$('#mt_s button').forEach(b=>b.classList.toggle('on',b==e));paintM()};
function ensureBar(){if($('#mpb'))return;const d=document.createElement('div');d.id='mpb';d.hidden=true;d.innerHTML=`<div class="mpi"></div><div class="sp"><b class="mpt"></b><span class="un mpa"></span><div class="mpp"><i></i></div></div><button class="ib" data-act="tprev" aria-label="Sebelumnya">${I.back}</button><button class="ib" data-act="tpp" aria-label="Putar atau jeda"></button><button class="ib" data-act="tnext" aria-label="Berikutnya" style="transform:scaleX(-1)">${I.back}</button><button class="ib" data-act="tstop" aria-label="Tutup">${I.x}</button>`;document.body.appendChild(d)}
function barPaint(){const b=$('#mpb');if(!b)return;const x=trk(S.tcur);b.hidden=!x;if(x){const u=S.users[x.uid]||{};$('.mpt',b).textContent=x.title;$('.mpa',b).textContent=x.artist||u.displayName||u.username||'';$('.mpi',b).innerHTML=x.cover?`<img src="${esc(x.cover)}" alt="">`:I.music;$('[data-act=tpp]',b).innerHTML=S.tau&&!S.tau.paused?I.pause:I.play}
$$('[data-trk]').forEach(r=>{const on=r.dataset.trk==S.tcur,pl=on&&S.tau&&!S.tau.paused;r.classList.toggle('playing',on);const p=$('.tpb',r);if(p)p.innerHTML=pl?I.pause:I.play})}
function barProg(){const a=S.tau,i=$('#mpb .mpp i');if(a&&i&&a.duration)i.style.width=Math.min(100,a.currentTime/a.duration*100)+'%'}
function playT(id){const x=trk(id);if(!x)return;ensureBar();S.tau=S.tau||new Audio();const a=S.tau;if(S.tcur==id){a.paused?a.play().catch(()=>{}):a.pause();return barPaint()}
a.src=x.audioData||x.audioUrl;a.play().catch(()=>toast('Lagu tidak bisa diputar'));S.tcur=id;a.onended=()=>A.tnext();a.ontimeupdate=barProg;a.onplay=a.onpause=barPaint;
if(x.uid!=S.uid)setTimeout(()=>{S.tpc=S.tpc||{};if(S.tcur!=id||S.tpc[id])return;S.tpc[id]=1;updateDoc(doc(db,'tracks',id),{plays:increment(1)}).then(()=>{x.plays=(x.plays||0)+1}).catch(()=>{})},6000);barPaint()}
A.deltrack=async e=>{if(confirm('Hapus lagu ini?')){await deleteDoc(doc(db,'tracks',e.dataset.id)).catch(x=>toast(errMsg(x)));if(S.tcur==e.dataset.id)A.tstop();views.music()}};
A.tplay=e=>playT(e.dataset.id);A.tpp=()=>{if(S.tcur)playT(S.tcur)};A.tstop=()=>{S.tau?.pause();S.tcur=null;barPaint()};
A.tnext=()=>{const q=S.tq||[],i=q.indexOf(S.tcur);const n=q[i+1];if(n)playT(n);else A.tstop()};A.tprev=()=>{const q=S.tq||[],i=q.indexOf(S.tcur);if(S.tau&&S.tau.currentTime>4){S.tau.currentTime=0;return}const n=q[i-1];if(n)playT(n)};
A.tlike=async e=>{const id=e.dataset.id,x=trk(id);if(!x)return;S.tlk=S.tlk||{};const was=!!S.tlk[id];S.tlk[id]=!was;x.likeCount=Math.max(0,(x.likeCount||0)+(was?-1:1));e.classList.toggle('on',!was);const sp=$('span',e);if(sp)sp.textContent=kfmt(x.likeCount);
try{const b=writeBatch(db),r=doc(db,'tracks',id,'likes',S.uid);was?b.delete(r):b.set(r,{at:serverTimestamp()});b.update(doc(db,'tracks',id),{likeCount:increment(was?-1:1)});await b.commit();if(!was&&x.uid!=S.uid)pushNotif(x.uid,'like','menyukai lagu anda','tl_'+id+'_'+S.uid)}catch(err){S.tlk[id]=was;x.likeCount=Math.max(0,(x.likeCount||0)+(was?1:-1));e.classList.toggle('on',was);if(sp)sp.textContent=kfmt(x.likeCount);toast(errMsg(err))}};
/* musik di profil artis */
const musRows=()=>(S.ptr||[]).map(x=>trkRow(x,0)).join('');
async function profMusic(uid,own){try{const s=await getDocs(query(collection(db,'tracks'),where('uid','==',uid),limit(30)));const ts=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.toMillis?.()||0)-(a.createdAt?.toMillis?.()||0));S.ptr=ts;S.tracks=Object.assign(S.tracks||{},Object.fromEntries(ts.map(x=>[x.id,x])));if(!ts.length||!$('#pm,.pinfo'))return;ensureBar();
const row=$('.pinfo .row[style*="flex-wrap"]');if(row&&!$('#pmus'))row.insertAdjacentHTML('afterbegin',`<button class="mnt" id="pmus" data-act="pmplay" aria-label="Putar musik">${I.music}</button>`);
const st={n:ts.length,likes:ts.reduce((a,x)=>a+(x.likeCount||0),0),plays:ts.reduce((a,x)=>a+(x.plays||0),0),rank:999},ge=S.mts?artistStats(S.mts)[uid]:null;if(ge)st.rank=ge.rank;
const ah=ACH.filter(a=>a[3](st));if(ah.length&&!$('#pach'))$('.pinfo .stats')?.insertAdjacentHTML('afterend',`<div id="pach" class="achr">${ah.map(a=>`<span class="ach on sm" title="${a[2]}"><b>${a[4]}</b>${a[1]}</span>`).join('')}</div>`);
ACT.ptab({dataset:{k:S.ptab||'post'}})}catch{}}
A.pmplay=()=>{const f=(S.ptr||[])[0];if(!f)return;S.tq=(S.ptr||[]).map(x=>x.id);playT(f.id)};
function musList(){S.tq=(S.ptr||[]).map(x=>x.id);myLikes(S.ptr||[]).then(()=>{const l=$('#pl');if(l&&S.ptab=='mus')l.innerHTML=musRows()});return musRows()||'<p class="mut c pad">Belum ada lagu.</p>'}
/* hadiah: tiap 100 like = 10 noisevn (postingan maupun lagu) */
async function claimRewards(){if(S.rwDone||!S.uid)return;S.rwDone=1;try{const [ps,ts]=await Promise.all([getDocs(query(collection(db,'posts'),where('uid','==',S.uid),limit(100))),getDocs(query(collection(db,'tracks'),where('uid','==',S.uid),limit(100)))]);
const items=[...ps.docs.map(d=>['post',d.id,d.data().likeCount||0]),...ts.docs.map(d=>['track',d.id,d.data().likeCount||0])].filter(x=>x[2]>=100);let total=0;
for(const [kind,ref] of items){const rid=kind+'_'+ref,rr=doc(db,'users',S.uid,'rewards',rid),ur=doc(db,'users',S.uid),tr=doc(db,kind=='post'?'posts':'tracks',ref);
try{total+=await runTransaction(db,async tx=>{const [r,u,tg]=await Promise.all([tx.get(rr),tx.get(ur),tx.get(tr)]);if(!tg.exists())return 0;const n=Math.floor((tg.data().likeCount||0)/100),old=r.exists()?r.data().n:0;if(n<=old)return 0;const gain=(n-old)*10;tx.set(rr,{kind,ref,n});tx.update(ur,{balance:(u.data().balance||0)+gain,lastRw:rid,rwN:n});return gain})}catch{}}
if(total>0){S.me.balance=(S.me.balance||0)+total;toast('Hadiah like: +'+nv(total))}}catch{}}
/* tukar aset jadi uang RVN (90% dari harga katalog) */
A.sellasset=e=>{const id=e.dataset.id,n=+e.dataset.n,p=+e.dataset.p||0,name=e.closest('.chat-item')?.querySelector('.nm')?.textContent||'Aset';S.sl={id,n,p};sheet(`<h3>Tukar aset</h3><p><b>${esc(name)}</b> · kamu punya ${n}</p><label>Jumlah yang ditukar</label><input id="sl_q" type="number" min="1" max="${n}" value="${n}"><div class="card pad" style="margin:10px 0"><div class="row"><span class="sp">Kamu terima</span><b id="sl_r">${nv(Math.floor(p*n*.9))}</b></div></div><p class="mut" style="font-size:12px">Nilai tukar 90% dari harga beli. Valuasi kekayaanmu ikut berkurang.</p><button class="btn block" data-act="sellgo">Tukar sekarang</button>`);
$('#sl_q').addEventListener('input',()=>{const q=Math.max(0,Math.min(n,Math.floor(+$('#sl_q').value||0)));$('#sl_r').textContent=nv(Math.floor(p*q*.9))})};
A.sellgo=async e=>{const {id,n,p}=S.sl||{};const q=Math.floor(+$('#sl_q')?.value||0);if(q<1||q>n)return toast('Jumlah tidak valid');const cat=await getCat(),c=cat.find(x=>x.id==id);const price=c?.p||p;if((price*q*90)%100!==0)return toast('Nilai tidak bulat, coba jumlah lain');const refund=price*q*90/100;e.disabled=true;
const sid=doc(collection(db,'sells')).id,ar=doc(db,'users',S.uid,'assets',id),ur=doc(db,'users',S.uid);
try{await runTransaction(db,async tx=>{const [a,u]=await Promise.all([tx.get(ar),tx.get(ur)]);const cn=a.exists()?a.data().count||0:0;if(cn<q)throw Error('Aset tidak cukup');tx.set(doc(db,'sells',sid),{uid:S.uid,aid:id,qty:q,refund,at:serverTimestamp()});tx.update(ar,{count:cn-q,lastOp:sid});tx.update(ur,{balance:(u.data().balance||0)+refund,lastSell:sid})});
S.me.balance=(S.me.balance||0)+refund;closeSheet();toast('Aset ditukar: +'+nv(refund));go('inv')}catch(x){toast(errMsg(x));e.disabled=false}};

/* ---------- v16: undang nonton, live bareng, panggilan suara/video ---------- */
NIC.live='live';NIC.call='phone';
/* ===== Live: undang & tampil bareng ===== */
function liveExtras(host,isHost,cl){S.ginv=S.ginv||new Set();
if(isHost){const c=$('.lctl');c&&c.insertAdjacentHTML('beforeend',`<button class="ib" data-act="linv" data-h="${host}" aria-label="Undang nonton">${I.send}</button><button class="ib" data-act="lguest" data-h="${host}" aria-label="Live bareng">${I.users||I.user}</button>`);
cl.push(onSnapshot(collection(db,'lives',host,'grtc'),snap=>snap.docChanges().forEach(async ch=>{const d=ch.doc,x=d.data(),id=d.id;if(ch.type=='removed'){if(S.gcur==id)gStop();return}if(!x.offer||x.answer||!S.ginv.has(id)||S.gpcs?.[id])return;
const pc=new RTCPeerConnection(ICE);(S.gpcs=S.gpcs||{})[id]=pc;pc.onicecandidate=e=>e.candidate&&addDoc(collection(db,'lives',host,'grtc',id,'host'),e.candidate.toJSON()).catch(()=>{});pc.ontrack=e=>{S.gstream=e.streams[0];S.gcur=id;gCompose()};
try{await pc.setRemoteDescription(x.offer);const an=await pc.createAnswer();await pc.setLocalDescription(an);await updateDoc(d.ref,{answer:{type:an.type,sdp:an.sdp}});cl.push(onSnapshot(collection(db,'lives',host,'grtc',id,'viewer'),s=>s.docChanges().forEach(c=>c.type=='added'&&pc.addIceCandidate(c.doc.data()).catch(()=>{}))))}catch{}})));
cl.push(()=>{gStop();Object.values(S.gpcs||{}).forEach(p=>p.close());S.gpcs={}});return}
const st=$('.lstage');st&&st.insertAdjacentHTML('afterend','<div id="lgst"></div>');
cl.push(onSnapshot(doc(db,'lives',host,'guests',S.uid),s=>{const x=s.data(),el=$('#lgst');if(!el)return;if(x?.st=='inv'&&!S.gpc)el.innerHTML=`<div class="card pad row" style="margin:8px 12px"><span class="sp"><b>Host mengundangmu tampil bareng</b></span><button class="btn sm" data-act="gjoin" data-h="${host}">Gabung</button><button class="btn sm soft" data-act="gno" data-h="${host}">Tolak</button></div>`;else if(!x&&!S.gpc)el.innerHTML=''}));
cl.push(()=>gLeave(host,true))}
A.linv=async e=>{const host=e.dataset.h;sheet(`<h3>Undang nonton</h3><p class="mut">Pilih orang yang kamu ikuti. Mereka dapat notifikasi untuk bergabung.</p><div id="li_l">${SK}</div>`);
const ids=[...S.following].filter(u=>u!=S.uid).slice(0,40);const us=await Promise.all(ids.map(u=>getUser(u).catch(()=>null)));const l=$('#li_l');if(!l)return;
l.innerHTML=us.filter(Boolean).length?us.filter(Boolean).map(u=>`<div class="chat-item">${av(u)}<div class="sp"><div class="nm">${nameOf(u)}</div><div class="un">@${esc(u.username)}</div></div><button class="btn sm" data-act="linv1" data-h="${host}" data-u="${u.uid}">Undang</button></div>`).join(''):'<p class="mut c pad">Kamu belum mengikuti siapa pun.</p>'};
A.linv1=e=>{const u=e.dataset.u;pushNotif(u,'live','mengundangmu menonton live','liveinv_'+e.dataset.h+'_'+Date.now(),{lid:e.dataset.h});e.disabled=true;e.textContent='Terkirim'};
A.lguest=async e=>{const host=e.dataset.h;sheet(`<h3>Live bareng</h3><p class="mut">Undang penonton untuk tampil bareng. Maksimal 1 tamu, tampil berdampingan di layar.</p>${S.gcur?`<button class="btn soft block" data-act="gend">Akhiri sesi bareng</button>`:''}<div id="lg_l">${SK}</div>`);
const s=await getDocs(collection(db,'lives',host,'viewers')).catch(()=>null);const n=Date.now(),ids=(s?s.docs:[]).filter(d=>{const a=d.data().at?.toMillis?.();return d.id!=S.uid&&(!a||n-a<45000)}).map(d=>d.id);const us=await Promise.all(ids.map(u=>getUser(u).catch(()=>null)));const l=$('#lg_l');if(!l)return;
l.innerHTML=us.filter(Boolean).length?us.filter(Boolean).map(u=>`<div class="chat-item">${av(u)}<div class="sp"><div class="nm">${nameOf(u)}</div><div class="un">sedang menonton</div></div><button class="btn sm" data-act="ginv1" data-h="${host}" data-u="${u.uid}">Undang</button></div>`).join(''):'<p class="mut c pad">Belum ada penonton yang bisa diundang.</p>'};
A.ginv1=async e=>{const u=e.dataset.u,host=e.dataset.h;S.ginv=S.ginv||new Set();S.ginv.add(u);try{await setDoc(doc(db,'lives',host,'guests',u),{st:'inv',at:serverTimestamp()});e.disabled=true;e.textContent='Diundang';toast('Undangan terkirim')}catch(x){toast(errMsg(x))}};
A.gend=async()=>{const id=S.gcur;if(id){await deleteDoc(doc(db,'lives',S.uid,'grtc',id)).catch(()=>{});await deleteDoc(doc(db,'lives',S.uid,'guests',id)).catch(()=>{})}gStop();closeSheet()};
A.gno=async e=>{await deleteDoc(doc(db,'lives',e.dataset.h,'guests',S.uid)).catch(()=>{});$('#lgst').innerHTML=''};
A.gjoin=async e=>{const host=e.dataset.h;try{const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:{echoCancellation:true,noiseSuppression:true}});S.gst=st;const pc=new RTCPeerConnection(ICE);S.gpc=pc;st.getTracks().forEach(t=>pc.addTrack(t,st));
const rd=doc(db,'lives',host,'grtc',S.uid);await deleteDoc(rd).catch(()=>{});pc.onicecandidate=ev=>ev.candidate&&addDoc(collection(db,'lives',host,'grtc',S.uid,'viewer'),ev.candidate.toJSON()).catch(()=>{});
const of=await pc.createOffer();await pc.setLocalDescription(of);await setDoc(rd,{vid:S.uid,offer:{type:of.type,sdp:of.sdp},at:serverTimestamp()});
S.gun=[onSnapshot(rd,s=>{const x=s.data();if(!s.exists()&&S.gpc&&S.gpcOk){gLeave(host,false);return}if(x?.answer&&!pc.currentRemoteDescription){S.gpcOk=1;pc.setRemoteDescription(x.answer).catch(()=>{})}}),onSnapshot(collection(db,'lives',host,'grtc',S.uid,'host'),s=>s.docChanges().forEach(c=>c.type=='added'&&pc.addIceCandidate(c.doc.data()).catch(()=>{})))];
await setDoc(doc(db,'lives',host,'guests',S.uid),{st:'on',at:serverTimestamp()});const v=$('#lv');if(v)v.muted=true;
$('#lgst').innerHTML=`<div class="card pad row" style="margin:8px 12px"><span class="sp"><b>Kamu tampil bareng host</b></span><button class="ib" data-act="lmic" aria-label="Mikrofon">${I.mic}</button><button class="btn sm soft" data-act="gleave" data-h="${host}">Selesai</button></div>`}catch{toast('Izin kamera dan mikrofon dibutuhkan')}};
A.gleave=e=>gLeave(e.dataset.h,false);
async function gLeave(host,quiet){if(!S.gpc&&!S.gst)return;try{S.gpc?.close()}catch{}S.gst?.getTracks().forEach(t=>t.stop());(S.gun||[]).forEach(f=>f());S.gun=[];S.gpc=null;S.gst=null;S.gpcOk=0;await deleteDoc(doc(db,'lives',host,'grtc',S.uid)).catch(()=>{});await deleteDoc(doc(db,'lives',host,'guests',S.uid)).catch(()=>{});const v=$('#lv');if(v)v.muted=false;const el=$('#lgst');if(el)el.innerHTML='';if(!quiet)toast('Kamu keluar dari sesi bareng')}
function swapOut(stream){Object.values(S.livePcs||{}).forEach(pc=>pc.getSenders().forEach(s=>{if(!s.track)return;const t=stream.getTracks().find(x=>x.kind==s.track.kind);t&&s.replaceTrack(t).catch(()=>{})}))}
function gCompose(){if(!S.gstream||!S.live||S.gcv)return;const W=640,H=360,cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d');
const mk=st=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.autoplay=true;v.srcObject=st;v.play().catch(()=>{});return v},hv=mk(S.live),gv=mk(S.gstream);
const draw=()=>{cx.fillStyle='#000';cx.fillRect(0,0,W,H);[hv,gv].forEach((v,i)=>{const vw=v.videoWidth||320,vh=v.videoHeight||360,sw=W/2,sh=H,s=Math.max(sw/vw,sh/vh),dw=vw*s,dh=vh*s;cx.save();cx.beginPath();cx.rect(i*sw,0,sw,sh);cx.clip();cx.drawImage(v,i*sw+(sw-dw)/2,(sh-dh)/2,dw,dh);cx.restore()})};
S.gtm=setInterval(draw,40);draw();let ac=null,dest=null;try{const AC=window.AudioContext||window.webkitAudioContext;ac=new AC();dest=ac.createMediaStreamDestination();
if(S.live.getAudioTracks().length)ac.createMediaStreamSource(new MediaStream(S.live.getAudioTracks())).connect(dest);if(S.gstream.getAudioTracks().length)ac.createMediaStreamSource(new MediaStream(S.gstream.getAudioTracks())).connect(dest)}catch{}
const out=new MediaStream([...cv.captureStream(25).getVideoTracks(),...(dest?dest.stream.getAudioTracks():S.live.getAudioTracks())]);S.gcv={cv,ac};S.liveOut=out;swapOut(out);const lv=$('#lv');if(lv)lv.srcObject=out;toast('Live bareng dimulai')}
function gStop(){clearInterval(S.gtm);try{S.gcv?.ac?.close()}catch{}const had=!!S.gcv;S.gcv=null;S.gstream=null;S.gcur=null;S.liveOut=null;if(had&&S.live){swapOut(S.live);const v=$('#lv');if(v)v.srcObject=S.live;toast('Sesi bareng selesai')}}
/* ===== Panggilan suara & video ===== */
let CALL=null,RING=null;
const ringStart=(out)=>{try{const AC=window.AudioContext||window.webkitAudioContext,ac=new AC(),beep=()=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=out?425:880;g.gain.value=.06;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+(out?1:.35))};beep();RING={ac,t:setInterval(beep,out?3000:1200)}}catch{}};
const ringStop=()=>{if(RING){clearInterval(RING.t);try{RING.ac.close()}catch{}RING=null}};
function callUI(html){let o=$('#callov');if(!o){o=document.createElement('div');o.id='callov';document.body.appendChild(o)}o.innerHTML=html}
function callClose(){$('#callov')?.remove();ringStop()}
async function callMedia(video){return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:video?{facingMode:'user'}:false})}
function callPC(cid,role,st,video){const pc=new RTCPeerConnection(ICE),rs=new MediaStream();st.getTracks().forEach(t=>pc.addTrack(t,st));pc.ontrack=e=>{e.streams[0].getTracks().forEach(t=>rs.addTrack(t));const v=$('#cl_rv');if(v){v.srcObject=rs;v.play().catch(()=>{})}const a=$('#cl_ra');if(a){a.srcObject=rs;a.play().catch(()=>{})}};
pc.onicecandidate=e=>e.candidate&&addDoc(collection(db,'calls',cid,role),e.candidate.toJSON()).catch(()=>{});return pc}
const callBody=(u,type,status,incoming)=>`<div class="callc"><div class="calls">${type=='video'?`<video id="cl_rv" class="clrv" autoplay playsinline></video>`:`<audio id="cl_ra" autoplay></audio>`}${type=='video'?`<video id="cl_lv" class="cllv" autoplay playsinline muted></video>`:''}<div class="clin">${av(u,'xl')}<h2>${nameOf(u)}</h2><p id="cl_st">${status}</p></div></div><div class="clbt">${incoming?`<button class="clb ok" data-act="callyes">${I.phone||I.send}</button><button class="clb no" data-act="callno">${I.x}</button>`:`<button class="clb sm2" data-act="callmic">${I.mic}</button>${type=='video'?`<button class="clb sm2" data-act="callcam">${I.video||I.film}</button>`:''}<button class="clb no" data-act="callend">${I.x}</button>`}</div></div>`;
A.callto=async e=>{const to=e.dataset.u||S.rt?.arg,type=e.dataset.t||'voice';if(!to||CALL)return;if(!navigator.mediaDevices?.getUserMedia)return toast('Panggilan belum didukung di perangkat ini');
let st;try{st=await callMedia(type=='video')}catch{return toast('Izin mikrofon'+(type=='video'?' dan kamera':'')+' dibutuhkan')}
const u=await getUser(to),cid=doc(collection(db,'calls')).id,pc=callPC(cid,'caller',st,type=='video');CALL={cid,pc,st,type,role:'caller',un:[],peer:to};callUI(callBody(u,type,'Memanggil…',false));if(type=='video'){const lv=$('#cl_lv');if(lv){lv.srcObject=st;lv.play().catch(()=>{})}}ringStart(true);
try{const of=await pc.createOffer();await pc.setLocalDescription(of);await setDoc(doc(db,'calls',cid),{from:S.uid,to,type,status:'ringing',offer:{type:of.type,sdp:of.sdp},createdAt:serverTimestamp()});pushNotif(to,'call',type=='video'?'melakukan panggilan video':'melakukan panggilan suara','call_'+cid);
CALL.un.push(onSnapshot(doc(db,'calls',cid),s=>{const x=s.data();if(!x||!CALL||CALL.cid!=cid)return;if(x.answer&&!pc.currentRemoteDescription){pc.setRemoteDescription(x.answer).catch(()=>{});ringStop();$('#cl_st')&&($('#cl_st').textContent='Tersambung');callTimer()}if(x.status=='declined'){toast('Panggilan ditolak');callEnd(false)}if(x.status=='ended'){callEnd(false)}}));
CALL.un.push(onSnapshot(collection(db,'calls',cid,'callee'),s=>s.docChanges().forEach(c=>c.type=='added'&&pc.addIceCandidate(c.doc.data()).catch(()=>{}))));
CALL.to=setTimeout(()=>{if(CALL&&CALL.cid==cid&&!pc.currentRemoteDescription){toast('Tidak dijawab');callEnd(true)}},45000)}catch(x){toast(errMsg(x));callEnd(false)}};
function callTimer(){const t0=Date.now();CALL.tm=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000),el=$('#cl_st');if(el)el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},1000)}
async function callEnd(notify){const C=CALL;if(!C)return;CALL=null;clearTimeout(C.to);clearInterval(C.tm);C.un.forEach(f=>f());try{C.pc.close()}catch{}C.st.getTracks().forEach(t=>t.stop());callClose();if(notify)await updateDoc(doc(db,'calls',C.cid),{status:'ended'}).catch(()=>{})}
A.callend=()=>callEnd(true);
A.callmic=e=>{const t=CALL?.st.getAudioTracks()[0];if(t){t.enabled=!t.enabled;e.classList.toggle('off',!t.enabled)}};
A.callcam=e=>{const t=CALL?.st.getVideoTracks()[0];if(t){t.enabled=!t.enabled;e.classList.toggle('off',!t.enabled)}};
let INC=null;
function callWatch(){if(S.cwOn||!S.uid)return;S.cwOn=1;onSnapshot(query(collection(db,'calls'),where('to','==',S.uid),where('status','==','ringing')),async s=>{for(const ch of s.docChanges()){if(ch.type!='added')continue;const x=ch.doc.data(),cid=ch.doc.id;const age=Date.now()-(x.createdAt?.toMillis?.()||Date.now());if(age>40000)continue;if(CALL||INC){updateDoc(ch.doc.ref,{status:'declined'}).catch(()=>{});continue}
const u=await getUser(x.from);INC={cid,x,u};callUI(callBody(u,x.type,x.type=='video'?'Panggilan video masuk':'Panggilan suara masuk',true));ringStart(false);INC.t=setTimeout(()=>{if(INC&&INC.cid==cid){updateDoc(doc(db,'calls',cid),{status:'ended'}).catch(()=>{});INC=null;callClose()}},40000);
onSnapshot(doc(db,'calls',cid),d=>{const y=d.data();if(INC&&INC.cid==cid&&(!y||y.status=='ended')){clearTimeout(INC.t);INC=null;callClose();toast('Panggilan tidak terjawab')}})}},()=>{})}
A.callno=async()=>{if(!INC)return;clearTimeout(INC.t);const c=INC.cid;INC=null;callClose();await updateDoc(doc(db,'calls',c),{status:'declined'}).catch(()=>{})};
A.callyes=async()=>{if(!INC)return;const {cid,x,u}=INC;clearTimeout(INC.t);INC=null;ringStop();let st;try{st=await callMedia(x.type=='video')}catch{toast('Izin mikrofon'+(x.type=='video'?' dan kamera':'')+' dibutuhkan');await updateDoc(doc(db,'calls',cid),{status:'declined'}).catch(()=>{});return callClose()}
const pc=callPC(cid,'callee',st,x.type=='video');CALL={cid,pc,st,type:x.type,role:'callee',un:[],peer:x.from};callUI(callBody(u,x.type,'Menyambungkan…',false));if(x.type=='video'){const lv=$('#cl_lv');if(lv){lv.srcObject=st;lv.play().catch(()=>{})}}
try{await pc.setRemoteDescription(x.offer);const an=await pc.createAnswer();await pc.setLocalDescription(an);await updateDoc(doc(db,'calls',cid),{answer:{type:an.type,sdp:an.sdp},status:'accepted'});$('#cl_st')&&($('#cl_st').textContent='Tersambung');callTimer();
CALL.un.push(onSnapshot(collection(db,'calls',cid,'caller'),s=>s.docChanges().forEach(c=>c.type=='added'&&pc.addIceCandidate(c.doc.data()).catch(()=>{}))));CALL.un.push(onSnapshot(doc(db,'calls',cid),s=>{const y=s.data();if(!y||y.status=='ended')callEnd(false)}))}catch(err){toast(errMsg(err));callEnd(true)}};

/* ===== v17: Pusat Bantuan, saklar fitur, dashboard ===== */
addI('headset','<path d="M5 13v-2a7 7 0 0 1 14 0v2"/><rect x="3.5" y="12.5" width="3.5" height="5.5" rx="1.6"/><rect x="17" y="12.5" width="3.5" height="5.5" rx="1.6"/><circle cx="12" cy="11.5" r="2.4"/><path d="M7.8 21c.6-2.5 2.2-3.8 4.2-3.8s3.6 1.3 4.2 3.8"/>');
addI('chart','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>');
addI('layers','<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>');
addI('menu','<path d="M4 6h16M4 12h16M4 18h16"/>');
addI('toggle','<rect x="2.5" y="7" width="19" height="10" rx="5"/><circle cx="16.5" cy="12" r="2.6"/>');
addI('phone','<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>');
const FEATS=[['boost','Suntik like','rocket'],['music','Musik','music'],['live','Live','live'],['calls','Call suara/video','phone'],['vn','Pesan suara','mic'],['box','Kotak kejutan','gift'],['sell','Tukar aset jadi uang','bag'],['support','Pusat bantuan','headset']];
NIC.support='headset';
async function loadFeat(force){if(S.feat&&!force)return S.feat;let d={};try{const s=await getDoc(doc(db,'config','features'));if(s.exists())d=s.data()}catch{}S.feat=d;return d}
const feat=k=>S.feat?.[k]!==false||S.isAdmin;
const offMsg=()=>toast('Fitur ini sedang dinonaktifkan oleh admin');
const gate=(o,a,k)=>{const f=o[a];if(!f)return;o[a]=function(...x){if(!feat(k)){offMsg();return}return f.apply(this,x)}};
['promo','pmbuy'].forEach(a=>gate(A,a,'boost'));gate(A,'callto','calls');gate(A,'vnrec','vn');gate(A,'boxsheet','box');gate(A,'sellasset','sell');gate(A,'linv','live');gate(A,'lguest','live');gate(ACT,'golive','live');
const _vm=views.music;views.music=async function(){if(!feat('music')){$('#main').innerHTML=`${back('home')}Musik</h3></div><div class="card pad c mut">Fitur musik sedang dinonaktifkan oleh admin.</div>`;return}return _vm.apply(this,arguments)};
const SPC=[['bug','Bug'],['kritik','Kritik'],['saran','Saran'],['akun','Akun'],['lain','Lainnya']];
const spLabel=k=>(SPC.find(c=>c[0]==k)||[0,'Lainnya'])[1];
const spStat=t=>t.status=='done'?'<span class="pill b">Dibalas</span>':'<span class="pill">Menunggu</span>';
const spCard=(t,adm)=>`<div class="card pad" style="margin-top:10px"><div class="row"><span class="pill">${esc(spLabel(t.cat))}</span><span class="sp un">${adm?'@'+esc(S.users[t.uid]?.username||'?')+' · ':''}${ago(t.at)}</span>${spStat(t)}</div><div style="white-space:pre-wrap;margin-top:8px">${safe(t.text)}</div>${t.img?`<img src="${esc(t.img)}" alt="" style="max-width:100%;border-radius:12px;margin-top:8px">`:''}${t.reply?`<div class="card pad" style="margin-top:8px;background:var(--blue)"><b>${ic('headset')} Balasan tim</b><div style="white-space:pre-wrap">${safe(t.reply)}</div></div>`:''}${adm?`<textarea id="rp_${t.id}" placeholder="Tulis balasan…" maxlength="500" style="margin-top:8px">${esc(t.reply||'')}</textarea><div class="row" style="margin-top:8px"><button class="btn sm" data-act="x_sprep" data-id="${t.id}">Balas & selesai</button><button class="btn sm soft" data-act="x_spdel" data-id="${t.id}">Hapus</button></div>`:''}</div>`;
views.support=async function(){const t=S.tok;if(!feat('support')){$('#main').innerHTML=`${back('profile')}Pusat Bantuan</h3></div><div class="card pad c mut">Pusat bantuan sedang dinonaktifkan.</div>`;return}
S.spc='bug';$('#main').innerHTML=`${back('profile')}${ic('headset')} Pusat Bantuan</h3></div><div class="pad"><p class="mut" style="margin:0 0 10px">Laporkan bug, beri kritik atau saran. Tim AEVRIX membaca semuanya dan membalas di sini.</p><div class="card pad"><div class="seg scroll" id="sp_c">${SPC.map(([k,l])=>`<button class="${k=='bug'?'on':''}" data-act="spcat" data-k="${k}">${l}</button>`).join('')}</div><textarea id="sp_t" maxlength="600" placeholder="Ceritakan masalah atau idemu…" style="margin-top:8px"></textarea><label>Lampirkan tangkapan layar (opsional)</label><input id="sp_i" type="file" accept="image/*"><div style="height:8px"></div><button class="btn block" data-act="spsend">Kirim</button></div><div class="sec"><i></i><h3>Laporanku</h3></div><div id="sp_l">${SK}</div></div>`;
let ts=[];try{ts=(await getDocs(query(collection(db,'tickets'),where('uid','==',S.uid),limit(30)))).docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.at?.toMillis?.()||0)-(a.at?.toMillis?.()||0))}catch(e){}if(t!==S.tok)return;
$('#sp_l').innerHTML=ts.length?ts.map(x=>spCard(x,false)).join(''):'<p class="mut c pad">Belum ada laporan.</p>'};
A.spcat=e=>{S.spc=e.dataset.k;$$('#sp_c button').forEach(b=>b.classList.toggle('on',b==e))};
A.spsend=async e=>{const tx=$('#sp_t').value.trim();if(tx.length<5)return toast('Tulis minimal 5 huruf');if(!guard(tx,'support'))return;e.disabled=true;
try{let img='';const f=$('#sp_i').files[0];if(f){img=await shrink(f,800,.65);if(img.length>280000)img=await shrink(f,560,.5)}
await setDoc(doc(collection(db,'tickets')),{uid:S.uid,cat:S.spc||'bug',text:tx,img,status:'open',reply:'',at:serverTimestamp()});toast('Terkirim, terima kasih!');views.support()}catch(x){toast(errMsg(x));e.disabled=false}};
async function adminSupport(ad){const ts=(await getDocs(query(collection(db,'tickets'),orderBy('at','desc'),limit(100)))).docs.map(d=>({id:d.id,...d.data()}));await Promise.all(ts.map(x=>getUser(x.uid)));S.tks=Object.fromEntries(ts.map(x=>[x.id,x]));
const op=ts.filter(x=>x.status!='done').length;ad.innerHTML=`<div class="pad"><b>${op}</b> laporan menunggu · ${ts.length} total</div><div class="pad" style="padding-top:0">${ts.map(x=>spCard(x,true)).join('')||'<p class="mut c">Belum ada laporan masuk.</p>'}</div>`}
ADM.x_sprep=async e=>{const id=e.dataset.id,r=($('#rp_'+id)?.value||'').trim();if(!r)return toast('Tulis balasan dulu');try{await updateDoc(doc(db,'tickets',id),{reply:r.slice(0,500),status:'done'});const t=S.tks?.[id];if(t)pushNotif(t.uid,'support','Tim bantuan membalas laporanmu');toast('Balasan terkirim');adminSupport($('#ad'))}catch(x){toast(errMsg(x))}};
ADM.x_spdel=async e=>{if(!confirm('Hapus laporan ini?'))return;await deleteDoc(doc(db,'tickets',e.dataset.id)).catch(x=>toast(errMsg(x)));adminSupport($('#ad'))};
async function adminFeat(ad){const F=await loadFeat(true),P=await loadPricing(true);
ad.innerHTML=`<div class="card pad"><b>${ic('toggle')} Saklar fitur</b><p class="mut">Matikan fitur untuk semua pengguna (admin tetap bisa memakai). Berlaku langsung saat pengguna membuka ulang aplikasi.</p>${FEATS.map(([k,l,i])=>`<div class="row" style="margin-top:10px"><span class="ic gi" style="width:34px;height:34px">${I[i]||I.sparkle}</span><div class="sp nm">${l}</div><button class="btn sm ${F[k]===false?'soft':''}" data-act="x_feat" data-k="${k}">${F[k]===false?'Mati':'Aktif'}</button></div>`).join('')}</div>
<div class="card pad"><b>${ic('rocket')} Harga suntik like</b><label>Harga per paket (noisevn)</label><input id="fl_pr" type="number" value="${P.likePrice}"><label>Jumlah like per paket</label><input id="fl_lk" type="number" value="${P.likePack}"><div style="height:12px"></div><button class="btn block" data-act="x_likesave">Simpan harga</button></div>`}
ADM.x_feat=async e=>{const k=e.dataset.k,F=await loadFeat();try{await setDoc(doc(db,'config','features'),{[k]:F[k]===false},{merge:true});S.feat=null;toast('Disimpan');adminFeat($('#ad'))}catch(x){toast(errMsg(x))}};
ADM.x_likesave=async()=>{const a=Math.floor(+$('#fl_pr').value),b=Math.floor(+$('#fl_lk').value);if(!(a>0)||!(b>0))return toast('Isi angka yang valid');try{await setDoc(doc(db,'config','pricing'),{likePrice:a,likePack:b},{merge:true});S.pricing=null;await loadPricing(true);toast('Harga disimpan')}catch(x){toast(errMsg(x))}};

/* ===== v18: AEVRIX - mode tamu, landing web, tentang, arcade, unduh watermark, studio teks ===== */
const {authScreen,postBody,inApp,LOGO,installBar}=X;
addI('dl','<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>');
addI('info','<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r=".6"/>');
addI('layers','<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>');
const DEV='Ranny Carnita - Reelzx';
const VER='v19';
const ico=k=>I[k]||I.star;

/* ---------- TENTANG ---------- */
const aboutHtml=guest=>`<div class="about"><div class="ab-h"><div class="logo big">${LOGO}</div><div class="tag-lapak" style="color:var(--navy);-webkit-text-stroke:0">RVN COMMUNITY</div><span class="ver">Versi ${VER}</span></div>
<div class="card pad"><b>Apa itu AEVRIX?</b><p class="mut" style="margin:6px 0 0">AEVRIX adalah komunitas RVN, singkatan dari Role Voice Note: tempat roleplayer ngobrol dan bermain peran lewat voice note. Di sini kamu bisa berbagi postingan, Live bareng, belanja di Store, jualan di Lapak RVN, dengar musik artis, main game, dan telepon teman.</p></div>
<div class="card pad"><b>Fitur utama</b><ul><li>Beranda, Reels, Cerita, dan Carousel 1:1</li><li>Live, undang penonton, dan live bareng</li><li>Store resmi dan Lapak RVN (Warung Warga)</li><li>Musik, Chart Top 20, dan pencapaian artis</li><li>Arcade: 6 game seru</li><li>RVNBANK, hadiah, aset, dan Suntik Like</li><li>Pusat Bantuan untuk bug, kritik, dan saran</li></ul></div>
<div class="card pad dev"><span class="ic" style="width:44px;height:44px;display:grid;place-items:center;border-radius:14px;background:#fff;color:var(--navy)">${ico('user')}</span><div><small class="mut">Pengembang</small><b>${DEV}</b></div></div>
<p class="gfoot">© 2026 AEVRIX RVN COMMUNITY. Semua hak dilindungi.</p>${guest?`<div class="pad c"><button class="btn block" data-act="gologin">Masuk atau daftar</button></div>`:''}</div>`;
views.about=function(){$('#main').innerHTML=`${back('profile')}Tentang AEVRIX</h3></div>${aboutHtml(false)}`};
A.aboutopen=()=>go('about');

/* ---------- web: panel kanan ---------- */
function wside(){return`<h4>${ic('download')} Pasang aplikasi</h4><p>Buka AEVRIX layar penuh di HP, dengan tampilan khusus aplikasi.</p><button class="btn" data-act="install">Unduh aplikasi</button><div style="height:12px"></div><h4>${ic('headset')} Butuh bantuan?</h4><p>Laporkan bug, kritik, atau saran.</p><button class="btn soft" data-act="go" data-v="support">Pusat Bantuan</button><button class="btn soft" data-act="go" data-v="about">Tentang AEVRIX</button><div class="dev">Dikembangkan oleh ${DEV}</div>`}

/* ---------- MODE TAMU ---------- */
function gNeed(msg){S.guest=false;document.body.classList.remove('li');toast(msg||'Masuk dulu untuk melanjutkan');authScreen('login')}
A.needlogin=()=>gNeed();
A.gologin=()=>gNeed('Silakan masuk atau daftar');
A.guestback=()=>guestShell();
const dlBtn=p=>(p.images?.length||p.text)?`<button data-act="dl" data-id="${p.id}" aria-label="Unduh">${I.dl}</button>`:'';
const lhero=()=>`<section class="lhero"><div class="hc"><img src="logo-cat.png" alt="AEVRIX"></div><img class="hw" src="logo-wordmark.png" alt="AEVRIX"><div class="ht">RVN COMMUNITY</div><p>Komunitas Role Voice Note: roleplay lewat VN, Live, Store, Lapak RVN, dan musik dalam satu aplikasi. Intip dulu postingan warga, gabung kapan saja.</p><div class="hb"><button class="btn" data-act="install">${ic('download')} Unduh aplikasi</button><button class="btn soft" data-act="gologin">Masuk / Daftar</button></div></section>
<div class="feats">${[['film','Feed & Reels'],['live','Live bareng'],['bag','Store & Lapak'],['music','Musik & Chart'],['game','Arcade'],['comment','Chat & Call']].map(([i,l])=>`<div>${ico(i)}${l}</div>`).join('')}</div>`;
function guestShell(){S.guest=true;S.uid=null;S.me=null;S.view='home';document.body.classList.remove('li','inlive','inreels','onhome');
const web=!inApp();
$('#root').innerHTML=`<header class="top glass gtop"><button class="logo sm" data-act="go" data-v="home" aria-label="AEVRIX">${LOGO}</button><div class="gl"><button data-act="go" data-v="home">Beranda</button><button data-act="go" data-v="shop">Store</button><button data-act="go" data-v="about">Tentang</button></div><span style="flex:1"></span><div class="tr">${web?`<button class="btn sm soft" data-act="install">${ic('download')} Unduh</button>`:''}<button class="btn sm" data-act="gologin">Masuk</button></div></header><div class="gwrap"><div id="ibar"></div><main id="main"></main></div>
<nav class="bot glass gnav">${[['home','home','Beranda'],['shop','bag','Store'],['about','info','Tentang'],['profile','user','Profil']].map(([v,i,l])=>`<button data-act="${v=='profile'?'needlogin':'go'}" data-v="${v}" data-nav="${v}" data-lb="${l}">${ico(i)}</button>`).join('')}</nav>`;
guestGo('home')}
function guestGo(v){if(!['home','shop','about'].includes(v))return gNeed();S.view=v;S.tok++;window.scrollTo(0,0);$$('.gnav [data-nav]').forEach(b=>b.classList.toggle('on',b.dataset.nav==v));
if(v=='home')guestHome();else if(v=='shop')guestLapak();else $('#main').innerHTML=`<div class="row pad"><button class="ib" data-act="go" data-v="home">${I.back}</button><h3>Tentang AEVRIX</h3></div>${aboutHtml(true)}`;installBar()}
const gcard=p=>{const u=S.users[p.uid]||{};return`<article class="card" data-pid="${p.id}"><div class="ph"><span data-act="needlogin">${av(u)}</span><div class="sp" data-act="needlogin"><div>${nameOf(u)}</div><div class="un">@${esc(u.username||'')} · ${ago(p.createdAt)}</div></div></div>${postBody(p)}<div class="acts"><button data-act="needlogin">${I.heart}<span>${(p.likeCount||0)+(p.boost||0)}</span></button><button data-act="needlogin">${I.comment}<span>${p.commentCount||0}</span></button><button data-act="needlogin">${I.repost}</button><button data-act="share" data-id="${p.id}">${I.send}</button>${dlBtn(p)}<span class="sp"></span><button data-act="needlogin">${I.save}</button></div></article>`};
function gdots(root){$$('.car',root).forEach(c=>c.addEventListener('scroll',()=>{const i=Math.round(c.scrollLeft/c.clientWidth);$$('i',c.nextElementSibling).forEach((d,k)=>d.classList.toggle('on',k==i))},{passive:true}))}
async function guestHome(){const t=S.tok,m=$('#main'),web=!inApp();
m.innerHTML=`${web?lhero():`<div class="gate"><span class="ic" style="color:var(--navy)">${ico('user')}</span><div class="sp">Kamu melihat sebagai <b>tamu</b>. Masuk untuk like, komentar, dan posting.</div><button class="btn sm" data-act="gologin">Masuk</button></div>`}<div class="sec"><i></i><h3>Intip komunitas</h3></div><div id="gfeed">${SK+SK}</div><div class="gfoot">AEVRIX RVN COMMUNITY · Dikembangkan oleh ${DEV}</div>`;
try{const s=await getDocs(query(collection(db,'posts'),orderBy('createdAt','desc'),limit(40)));if(t!==S.tok)return;let ps=s.docs.map(d=>({id:d.id,...d.data()})).filter(p=>p.type!='reel'&&!p.repostOf);
await Promise.all([...new Set(ps.map(p=>p.uid))].map(u=>getUser(u).catch(()=>0)));if(t!==S.tok)return;
ps=ps.filter(p=>S.users[p.uid]&&!S.users[p.uid].privacy?.priv).slice(0,24);S.gp=Object.fromEntries(ps.map(p=>[p.id,p]));
const f=$('#gfeed');if(!f)return;f.innerHTML=ps.length?ps.map(gcard).join(''):'<div class="card pad c mut">Belum ada postingan.</div>';gdots(f);$$('img:not([loading])',f).forEach(i=>{i.loading='lazy';i.decoding='async'})}
catch(e){const f=$('#gfeed');if(f)f.innerHTML=`<div class="card pad c">Mode tamu butuh rules versi 18 di Firebase.<br><span class="mut">${esc(errMsg(e))}</span></div>`}}
async function guestLapak(){const t=S.tok,m=$('#main');
m.innerHTML=`<div class="rpl"><img src="logo-cat.png" alt=""><div><b>STORE</b><small>Lapak RVN, jualan warga komunitas</small></div></div><div class="sec"><i></i><h3>Lapak RVN</h3></div><div id="glp">${SK}</div><div class="gate"><div class="sp">Masuk untuk membeli dan membuka warungmu sendiri.</div><button class="btn sm" data-act="gologin">Masuk</button></div>`;
try{const s=await getDocs(query(collection(db,'products'),limit(40)));if(t!==S.tok)return;const ps=s.docs.map(d=>({id:d.id,...d.data()}));const f=$('#glp');if(!f)return;
f.innerHTML=ps.length?`<div class="hs" style="flex-wrap:wrap">${ps.map(p=>`<div class="pc">${p.cover?`<div class="pic"><img src="${esc(p.cover)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit"></div>`:`<div class="pic">${ico('bag')}</div>`}<b>${esc(p.title||'Produk')}</b><span class="price">Rp ${Number(p.price||0).toLocaleString('id-ID')}</span><button class="btn sm" data-act="needlogin">Beli</button></div>`).join('')}</div>`:'<div class="card pad c mut">Belum ada produk di lapak.</div>'}
catch(e){const f=$('#glp');if(f)f.innerHTML=`<div class="card pad c mut">${esc(errMsg(e))}</div>`}}

/* ---------- ARCADE (hub game) ---------- */
const GI=['heart2','comment','star','game','users','game'];
views.games=function(){$('#main').innerHTML=`${back('chats')}Arcade AEVRIX</h3></div><p class="mut" style="margin:0 14px 12px">Pilih game, main bareng teman.</p><div class="arc">${GAMES.map((g,i)=>`<button data-act="go" data-v="${g[0]}"><span class="ic">${ico(GI[i]||'game')}</span><b>${g[2]}</b><small>${g[3]}</small></button>`).join('')}</div>`};

/* ---------- UNDUH DENGAN WATERMARK ---------- */
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=rej;i.src=src});
async function tint(src,col){const i=await loadImg(src),c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);return c}
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
function wrapTxt(x,t,maxW){const out=[];t.split('\n').forEach(par=>{let ln='';par.split(' ').forEach(w=>{const tt=ln?ln+' '+w:w;if(x.measureText(tt).width>maxW&&ln){out.push(ln);ln=w}else ln=tt});out.push(ln)});return out}
async function wmCanvas({img,text,user}){let W=1080,H=1080,c=document.createElement('canvas'),x;
if(img){const k=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));W=Math.round(img.naturalWidth*k);H=Math.round(img.naturalHeight*k);c.width=W;c.height=H;x=c.getContext('2d');x.drawImage(img,0,0,W,H)}
else{c.width=W;c.height=H;x=c.getContext('2d');const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#e4f6ff');g.addColorStop(1,'#ecd9ef');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#1c2540';x.font='600 54px Inter, sans-serif';x.textBaseline='top';const ls=wrapTxt(x,text||'',W-200).slice(0,14),lh=70,y0=(H-ls.length*lh)/2;ls.forEach((l,i)=>x.fillText(l,100,y0+i*lh))}
const m=Math.round(W*.035),ch=Math.max(46,Math.round(Math.min(W,H)*.075));
try{const [ct,wt]=await Promise.all([tint('logo-cat-w.png','#ffffff'),tint('logo-wordmark-w.png','#ffffff')]);const wh=Math.round(ch*.42),ww=Math.round(wh*wt.width/wt.height);x.save();x.globalAlpha=.92;x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=ch*.18;x.drawImage(wt,W-m-ww,m+(ch-wh)/2,ww,wh);x.drawImage(ct,W-m-ww-ch*.25-ch,m,ch,ch);x.restore()}catch{}
const d=Math.max(34,Math.round(W*.05)),nm=(user.displayName||user.username||'').slice(0,22),un='@'+(user.username||'');const f1=Math.round(d*.4),f2=Math.round(d*.32);
x.font=`700 ${f1}px Inter, sans-serif`;const w1=x.measureText(nm).width;x.font=`500 ${f2}px Inter, sans-serif`;const w2=x.measureText(un).width;const bw=Math.round(d+d*.3+Math.max(w1,w2)+d*.5),bh=Math.round(d*1.3),bx=m,by=H-m-bh;
x.save();x.fillStyle='rgba(0,0,0,.45)';rr(x,bx,by,bw,bh,bh/2);x.fill();
const cx=bx+bh/2,cy=by+bh/2,r=d/2;x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();let ok=false;if(user.photoURL){try{const a=await loadImg(user.photoURL);x.drawImage(a,cx-r,cy-r,d,d);ok=true}catch{}}
if(!ok){const g=x.createLinearGradient(cx-r,cy-r,cx+r,cy+r);g.addColorStop(0,'#986ca0');g.addColorStop(1,'#2b4a86');x.fillStyle=g;x.fillRect(cx-r,cy-r,d,d);x.fillStyle='#fff';x.font=`700 ${Math.round(d*.5)}px Inter, sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText((nm[0]||'A').toUpperCase(),cx,cy+1)}x.restore();
x.fillStyle='#fff';x.textAlign='left';x.textBaseline='alphabetic';const tx=bx+bh/2+r+d*.3;x.font=`700 ${f1}px Inter, sans-serif`;x.fillText(nm,tx,cy-d*.04);x.font=`500 ${f2}px Inter, sans-serif`;x.globalAlpha=.85;x.fillText(un,tx,cy+f2+d*.02);x.restore();
return c}
A.dl=async e=>{const card=e.closest('[data-pid]'),id=card?.dataset.pid||e.dataset.id;let p=S.gp?.[id]||S.raw?.find(q=>q.id==id)||S.posts?.find(q=>q.id==id)||S.pc?.[id];
if(!p){const s=await getDoc(doc(db,'posts',id));if(!s.exists())return toast('Postingan tidak ditemukan');p={id,...s.data()}}
const u=await getUser(p.uid);toast('Menyiapkan unduhan…');let img=null;const car=card?.querySelector('.car');const ims=p.images||[];
if(ims.length){const i=Math.max(0,Math.min(ims.length-1,car&&car.clientWidth?Math.round(car.scrollLeft/car.clientWidth):0));img=await loadImg(ims[i])}
const c=await wmCanvas({img,text:p.text||'',user:u});
const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));if(!blob)throw Error('Gagal membuat gambar');
const name=`AEVRIX-${u.username||'post'}-${id.slice(0,6)}.jpg`;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast('Tersimpan ke Unduhan, lengkap watermark AEVRIX')};

/* ---------- STUDIO TEKS (foto) ---------- */
const STF=[['Minimal','500 {s}px Inter, sans-serif'],['Tebal','400 {s}px Anton, Impact, sans-serif'],['Editorial','italic 600 {s}px Georgia, serif'],['Klasik','700 {s}px "Times New Roman", serif'],['Modern','400 {s}px Allura, cursive']];
const STC=['#ffffff','#111111','#ffd1dc','#ff5e7e','#ffd166','#06d6a0','#4cc9f0','#9b5de5'];
S.stu={f:0,c:0};
const studioUI=()=>`<div class="stu"><label>Studio teks di atas foto (opsional)</label><input id="st_t" maxlength="60" placeholder="Ketik teks untuk ditempel di foto"><div class="fonts" id="st_f">${STF.map((f,i)=>`<button type="button" class="${i==S.stu.f?'on':''}" data-act="stf" data-i="${i}">${f[0]}</button>`).join('')}</div><div class="cols" id="st_c">${STC.map((c,i)=>`<button type="button" class="${i==S.stu.c?'on':''}" style="background:${c}" data-act="stc" data-i="${i}" aria-label="warna"></button>`).join('')}</div><canvas id="st_cv" hidden></canvas></div>`;
function drawStudio(cv,img,maxW){const k=Math.min(1,maxW/Math.max(img.width,img.height));cv.width=Math.round(img.width*k);cv.height=Math.round(img.height*k);const x=cv.getContext('2d');x.drawImage(img,0,0,cv.width,cv.height);const t=($('#st_t')?.value||'').trim();if(!t)return;
const s=Math.round(cv.width*.09);x.font=STF[S.stu.f][1].replace('{s}',s);x.fillStyle=STC[S.stu.c];x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=s*.25;const ls=wrapTxt(x,t,cv.width*.86),lh=s*1.2,y0=cv.height/2-(ls.length-1)*lh/2;ls.forEach((l,i)=>x.fillText(l,cv.width/2,y0+i*lh))}
async function studioPrev(){const f=$('#c_im')?.files[0],cv=$('#st_cv');if(!cv)return;if(!f){cv.hidden=true;return}const u=URL.createObjectURL(f);try{const i=await loadImg(u);drawStudio(cv,i,640);cv.hidden=false}catch{}URL.revokeObjectURL(u)}
function studioBind(sh){const f=$('#c_im',sh),t=$('#st_t',sh);if(!t)return;f?.addEventListener('change',studioPrev);t.addEventListener('input',studioPrev)}
A.stf=e=>{S.stu.f=+e.dataset.i;$$('#st_f button').forEach((b,i)=>b.classList.toggle('on',i==S.stu.f));studioPrev()};
A.stc=e=>{S.stu.c=+e.dataset.i;$$('#st_c button').forEach((b,i)=>b.classList.toggle('on',i==S.stu.c));studioPrev()};
async function studioBurn(file,mx,q){const t=($('#st_t')?.value||'').trim();if(!t)return shrink(file,mx,q);const u=URL.createObjectURL(file);try{const i=await loadImg(u),cv=document.createElement('canvas');drawStudio(cv,i,mx);return cv.toDataURL('image/jpeg',q)}finally{URL.revokeObjectURL(u)}}

/* ===== v19: CREATE STUDIO (komposer + editor foto Atur/Potong/Teks/Stiker/Layer) ===== */
const CSF=[['Minimal','500 {s}px Inter,system-ui,sans-serif'],['Tebal','800 {s}px Inter,system-ui,sans-serif'],['Editorial','italic 400 {s}px Georgia,serif'],['Klasik','700 {s}px Georgia,serif'],['Modern','{s}px Anton,Impact,sans-serif'],['Tulis','{s}px Allura,cursive']];
const CSC=['#ffffff','#111111','#ff5d73','#ffb84d','#ffe14d','#5ee08a','#4dc3ff','#6f7bff','#c77dff','#ff8ad8'];
const EMO=['😍','🥹','😭','😎','🤍','🔥','✨','💀','🫶','😂','🥺','💅','🎀','🌸','🦋','⭐','💫','🖤','🫧','🍓','🐱','☁️','🌙','💌'];
const SHP=['heart','star','circle','spark','arrow','ring'];
const LBL=['NEW','LOL','OOTD','MOOD','VIBES','TODAY','OMG','YES','NO','AEVRIX','RVN','POV'];
const RAT=[['free','Bebas'],['orig','Asli'],['1','1:1'],['0.8','4:5'],['1.7778','16:9'],['0.5625','9:16']];
const newSt=sq=>({adj:{b:0,c:0,s:0,w:0,f:0,v:0},rot:0,flip:false,ratio:sq?'1':'orig',zoom:1,px:0,py:0,layers:[]});
const loadIm=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
let LID=0;
function shapePath(x,k,s){x.beginPath();if(k=='heart'){x.moveTo(0,s*.35);x.bezierCurveTo(-s*.9,-s*.15,-s*.5,-s*.75,0,-s*.3);x.bezierCurveTo(s*.5,-s*.75,s*.9,-s*.15,0,s*.35)}
else if(k=='star'||k=='spark'){const n=k=='star'?5:4,ro=s*.5,ri=k=='star'?s*.22:s*.1;for(let i=0;i<n*2;i++){const a=Math.PI/n*i-Math.PI/2,r=i%2?ri:ro;x[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}x.closePath()}
else if(k=='arrow'){x.moveTo(-s*.5,-s*.1);x.lineTo(s*.1,-s*.1);x.lineTo(s*.1,-s*.35);x.lineTo(s*.5,0);x.lineTo(s*.1,s*.35);x.lineTo(s*.1,s*.1);x.lineTo(-s*.5,s*.1);x.closePath()}
else if(k=='ring'){x.arc(0,0,s*.4,0,7);x.moveTo(s*.26,0);x.arc(0,0,s*.26,0,7,true)}
else x.arc(0,0,s*.4,0,7)}
/* gambar satu item ke canvas cv; maks sisi terpanjang mx */
function csRender(cv,it,mx,hit){const st=it.st,im=it.img,r90=st.rot%2==1,sw=r90?im.height:im.width,sh=r90?im.width:im.height;
let r=st.ratio=='orig'||st.ratio=='free'?sw/sh:+st.ratio;let cw,ch;if(r>sw/sh){cw=sw;ch=sw/r}else{ch=sh;cw=sh*r}cw/=st.zoom;ch/=st.zoom;
const ox=(sw-cw)/2*(1+st.px),oy=(sh-ch)/2*(1+st.py),k=Math.min(1,mx/Math.max(cw,ch)),W=Math.max(2,Math.round(cw*k)),H=Math.max(2,Math.round(ch*k));cv.width=W;cv.height=H;const x=cv.getContext('2d',{willReadFrequently:true});
x.save();x.scale(k,k);x.translate(-ox,-oy);x.translate(sw/2,sh/2);x.rotate(st.rot*Math.PI/2);if(st.flip)x.scale(-1,1);x.drawImage(im,-im.width/2,-im.height/2);x.restore();
const a=st.adj;if(a.b||a.c||a.s||a.w||a.f){const d=x.getImageData(0,0,W,H),p=d.data,b=a.b*2.2,c=1+a.c/100,s=1+a.s/100,w=a.w*.6,f=a.f/100;for(let i=0;i<p.length;i+=4){let R=p[i]+b+w,G=p[i+1]+b,B=p[i+2]+b-w;R=(R-128)*c+128;G=(G-128)*c+128;B=(B-128)*c+128;const g=.299*R+.587*G+.114*B;R=g+(R-g)*s;G=g+(G-g)*s;B=g+(B-g)*s;if(f){R=R*(1-f*.5)+f*70;G=G*(1-f*.5)+f*66;B=B*(1-f*.5)+f*78}p[i]=R;p[i+1]=G;p[i+2]=B}x.putImageData(d,0,0)}
if(a.v){const g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a.v/100*.85})`);x.fillStyle=g;x.fillRect(0,0,W,H)}
for(const l of st.layers){if(l.hide)continue;const s=W*.09*l.sc;x.save();x.translate(l.x*W,l.y*H);x.rotate(l.rot*Math.PI/180);let bw=s,bh=s;
if(l.t=='text'||l.t=='emoji'||l.t=='label'){const fnt=l.t=='emoji'?`${s*1.6}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`:(CSF[l.f||0][1]).replace('{s}',Math.round(s));x.font=fnt;x.textAlign='center';x.textBaseline='middle';let tx=l.text||'';if(l.t=='label'||(l.f==4&&l.t=='text'))tx=tx.toUpperCase();const lines=tx.split('\n'),lh=s*1.15;bw=Math.max(...lines.map(z=>x.measureText(z).width));bh=lines.length*lh;
if(l.t=='label'){const pw=bw+s*.9,ph=bh+s*.35;x.fillStyle=l.bg||'#fff';x.beginPath();x.roundRect?x.roundRect(-pw/2,-ph/2,pw,ph,ph/2):x.rect(-pw/2,-ph/2,pw,ph);x.fill();x.fillStyle=l.color||'#111';bw=pw;bh=ph}else{x.fillStyle=l.color||'#fff';x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=l.t=='emoji'?0:s*.18}
lines.forEach((z,i)=>x.fillText(z,0,(i-(lines.length-1)/2)*lh+(l.t=='emoji'?s*.1:0)));if(l.t=='emoji'){bw=s*1.7;bh=s*1.7}}
else{shapePath(x,l.k,s*2);x.fillStyle=l.color||'#fff';x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=s*.1;x.fill('evenodd');bw=bh=s*1.2}
x.restore();l._bb={x:l.x*W,y:l.y*H,w:bw+10,h:bh+10,r:l.rot*Math.PI/180}}
if(hit){x.save();const sl=st.layers.find(l=>l.id==hit&&!l.hide);if(sl&&sl._bb){const b=sl._bb;x.translate(b.x,b.y);x.rotate(b.r);x.strokeStyle='#fff';x.lineWidth=Math.max(1.5,W/400);x.setLineDash([W/60,W/90]);x.strokeRect(-b.w/2,-b.h/2,b.w,b.h)}x.restore()}
return cv}
const csSnap=it=>JSON.stringify(it.st,(k,v)=>k=='_bb'?undefined:v);
function csPush(it){const s=csSnap(it);if(it.h[it.hp]===s)return;it.h=it.h.slice(0,it.hp+1);it.h.push(s);it.hp=it.h.length-1;if(it.h.length>40){it.h.shift();it.hp--}}
const ED=()=>S.ed;
function edDraw(){const E=ED();if(!E)return;const it=E.items[E.i];csRender($('#ed_cv'),it,Math.min(900,Math.max(360,innerWidth*(devicePixelRatio>1?1.6:1.2))),E.sel)}
function edThumbs(){const E=ED(),el=$('#ed_th');if(!el)return;if(E.items.length<2){el.innerHTML='';return}el.innerHTML=E.items.map((t,i)=>`<button data-e="img" data-i="${i}" class="${i==E.i?'on':''}"><img src="${t.url}" alt=""></button>`).join('')}
const sl=(lab,k,v,mn,mx,ex='')=>`<label class="edsl"><span>${lab}</span><input type="range" data-k="${k}" min="${mn}" max="${mx}" value="${v}" ${ex}><b>${v}</b></label>`;
function edPanel(){const E=ED(),it=E.items[E.i],st=it.st,p=$('#ed_pn');if(!p)return;const sel=st.layers.find(l=>l.id==E.sel);let h='';
$$('.edtabs button').forEach(b=>b.classList.toggle('on',b.dataset.t==E.tab));
if(E.tab=='adj'){const a=st.adj;h=`<div class="edgrid">${sl('Cahaya','b',a.b,-50,50)}${sl('Kontras','c',a.c,-50,50)}${sl('Warna','s',a.s,-100,100)}${sl('Hangat','w',a.w,-50,50)}${sl('Pudar','f',a.f,0,60)}${sl('Vinyet','v',a.v,0,100)}</div><div class="edrow"><button data-e="adjreset" class="edchip">Reset</button><span class="edhint">${Object.values(a).some(Boolean)?'Penyesuaian aktif':'Belum ada penyesuaian'}</span></div>`}
else if(E.tab=='crop'){h=`<div class="edrow sc">${RAT.map(([k,l])=>`<button data-e="ratio" data-v="${k}" class="edchip ${st.ratio==k?'on':''}">${l}</button>`).join('')}</div><div class="edgrid">${sl('Zoom','zoom',Math.round(st.zoom*100),100,300)}${sl('Geser X','px',Math.round(st.px*100),-100,100)}${sl('Geser Y','py',Math.round(st.py*100),-100,100)}</div><div class="edrow"><button data-e="rot" class="edchip">Putar 90°</button><button data-e="flip" class="edchip ${st.flip?'on':''}">Balik</button><span class="edhint">${E.items.length>1?'Carousel dipotong 1:1 saat diposting':'Geser zoom untuk memotong'}</span></div>`}
else if(E.tab=='text'){h=`<div class="edrow"><input id="ed_tx" class="edin" maxlength="80" placeholder="Ketik teks…" value="${esc(sel&&sel.t=='text'?sel.text:'')}"><button data-e="addtext" class="edchip on">${sel&&sel.t=='text'?'Ubah':'+ Tambah teks'}</button></div><div class="edrow sc">${CSF.map(([n],i)=>`<button data-e="font" data-i="${i}" class="edchip ${sel&&(sel.f||0)==i?'on':''}">${n}</button>`).join('')}</div><div class="edrow sc">${CSC.map(c=>`<button data-e="col" data-c="${c}" class="edcol ${sel&&sel.color==c?'on':''}" style="background:${c}"></button>`).join('')}</div>${sel&&sel.t!='shape'?`<div class="edgrid">${sl('Ukuran','sc',Math.round(sel.sc*100),30,400)}${sl('Putar','rot',sel.rot,-180,180)}</div>`:'<div class="edhint">Ketuk teks di foto untuk memilih, geser untuk memindah.</div>'}`}
else if(E.tab=='stk'){const tb=E.stab||'emo';h=`<div class="edrow sc">${[['emo','Ekspresi'],['shp','Bentuk'],['lbl','Label'],['mine','Stikerku']].map(([k,l])=>`<button data-e="stab" data-v="${k}" class="edchip ${tb==k?'on':''}">${l}</button>`).join('')}</div>`;
if(tb=='emo')h+=`<div class="edgridb">${EMO.map(e=>`<button data-e="addemo" data-v="${e}">${e}</button>`).join('')}</div>`;
else if(tb=='shp')h+=`<div class="edgridb">${SHP.map(k=>`<button data-e="addshp" data-v="${k}"><svg viewBox="-12 -12 24 24" width="30" height="30" fill="#fff" fill-rule="evenodd"><path d="${{heart:'M0 7C-9-3-5-10 0-6 5-10 9-3 0 7Z',star:'M0-10L3 -3 10 -3 4.5 1.5 6.5 9 0 5 -6.5 9 -4.5 1.5 -10 -3 -3 -3Z',circle:'M0-8a8 8 0 1 0 .01 0Z',spark:'M0-11L2.4-2.4 11 0 2.4 2.4 0 11-2.4 2.4-11 0-2.4-2.4Z',arrow:'M-10-2.5H0V-7L10 0 0 7V2.5H-10Z',ring:'M0-8a8 8 0 1 0 .01 0ZM0-5a5 5 0 1 1-.01 0Z'}[k]}"/></svg></button>`).join('')}</div>`;
else if(tb=='lbl')h+=`<div class="edgridb lb">${LBL.map(l=>`<button data-e="addlbl" data-v="${l}">${l}</button>`).join('')}</div>`;
else h+=`<div class="edhint" style="padding:14px 4px">${(S.stk||[]).length?'':'Belum ada stiker pribadi. Buat dari menu Stiker di chat, lalu muncul di sini.'}</div><div class="edgridb">${(S.stk||[]).slice(0,20).map((s,i)=>`<button data-e="addmine" data-i="${i}"><img src="${esc(s.img||s.url||'')}" alt="" style="width:34px;height:34px;object-fit:contain"></button>`).join('')}</div>`}
else{h=`<div class="edlyr">${st.layers.length?[...st.layers].reverse().map(l=>`<div class="edly ${l.id==E.sel?'on':''}" data-e="pick" data-id="${l.id}"><span class="edlt">${l.t=='shape'?'◆ '+l.k:esc((l.text||'').slice(0,18))}</span><button data-e="lup" data-id="${l.id}" aria-label="Naik">▲</button><button data-e="ldn" data-id="${l.id}" aria-label="Turun">▼</button><button data-e="lhide" data-id="${l.id}" aria-label="Sembunyi">${l.hide?'◌':'●'}</button><button data-e="ldup" data-id="${l.id}" aria-label="Duplikat">⧉</button><button data-e="ldel" data-id="${l.id}" aria-label="Hapus">✕</button></div>`).join(''):'<div class="edhint" style="padding:18px 4px">Belum ada layer. Tambah teks atau stiker dulu.</div>'}</div>`}
p.innerHTML=h}
const edCommit=()=>{const it=ED().items[ED().i];csPush(it);edUndoBtns()};
function edUndoBtns(){const it=ED().items[ED().i];$('#ed_un')?.toggleAttribute('disabled',it.hp<=0);$('#ed_re')?.toggleAttribute('disabled',it.hp>=it.h.length-1)}
function edRestore(it){it.st=JSON.parse(it.h[it.hp]);edUndoBtns()}
function csOpenEditor(i=0,tab='adj'){const E=S.cs;if(!E||!E.items.length)return;S.ed={items:E.items,i,tab,sel:null,stab:'emo'};const d=document.createElement('div');d.id='ed';d.className='ed';
d.innerHTML=`<div class="edtop"><button data-e="x" aria-label="Tutup">✕</button><span class="sp"></span><button id="ed_un" data-e="undo" aria-label="Urungkan">↶</button><button id="ed_re" data-e="redo" aria-label="Ulangi">↷</button><button class="edok" data-e="done">Selesai</button></div><div class="edstage"><canvas id="ed_cv"></canvas></div><div id="ed_th" class="edth"></div><div id="ed_pn" class="edpn"></div><div class="edtabs">${[['adj','Atur','<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'],['crop','Potong','<path d="M7 3v14h14M3 7h14v14"/>'],['text','Teks','<path d="M5 6V4h14v2M12 4v16M9 20h6"/>'],['stk','Stiker','<path d="M20 12a8 8 0 1 1-8-8v5a3 3 0 0 0 3 3z"/><circle cx="9" cy="10" r=".6"/><circle cx="13" cy="14" r=".6"/>'],['lyr','Layer','<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>']].map(([k,l,p])=>`<button data-t="${k}" data-e="tab"><svg viewBox="0 0 24 24">${p}</svg><span>${l}</span></button>`).join('')}</div>`;
document.body.appendChild(d);document.body.classList.add('edopen');edThumbs();edPanel();edDraw();edUndoBtns();edBind(d)}
function edBind(d){const E=()=>ED(),IT=()=>E().items[E().i];
d.addEventListener('click',async ev=>{const b=ev.target.closest('[data-e]');if(!b)return;const e=b.dataset.e,it=IT(),st=it.st,D=b.dataset,rd=()=>{edDraw();edPanel()};
const addL=l=>{l.id=++LID;l.x=.5;l.y=.5;l.rot=0;st.layers.push(l);E().sel=l.id;edCommit();E().tab=l.t=='text'?'text':E().tab;rd()};const find=id=>st.layers.find(l=>l.id==+id);
if(e=='x'){if(confirm('Buang perubahan di editor?'))csCloseEd(false)}
else if(e=='done')csCloseEd(true);
else if(e=='undo'){if(it.hp>0){it.hp--;edRestore(it);E().sel=null;rd()}}
else if(e=='redo'){if(it.hp<it.h.length-1){it.hp++;edRestore(it);E().sel=null;rd()}}
else if(e=='tab'){E().tab=D.t;edPanel()}
else if(e=='img'){E().i=+D.i;E().sel=null;edThumbs();edPanel();edDraw();edUndoBtns()}
else if(e=='adjreset'){st.adj={b:0,c:0,s:0,w:0,f:0,v:0};edCommit();rd()}
else if(e=='ratio'){st.ratio=D.v;st.px=st.py=0;edCommit();rd()}
else if(e=='rot'){st.rot=(st.rot+1)%4;st.px=st.py=0;edCommit();rd()}
else if(e=='flip'){st.flip=!st.flip;edCommit();rd()}
else if(e=='addtext'){const v=($('#ed_tx').value||'').trim();const s=find(E().sel);if(s&&s.t=='text'){if(v)s.text=v;edCommit();edDraw()}else{if(!v)return toast('Ketik teks dulu');addL({t:'text',text:v,f:0,color:'#ffffff',sc:1.2})}}
else if(e=='font'){const s=find(E().sel);if(!s||s.t!='text')return toast('Tambah teks dulu');s.f=+D.i;edCommit();rd()}
else if(e=='col'){const s=find(E().sel);if(!s)return toast('Pilih teks atau stiker dulu');s.color=D.c;edCommit();rd()}
else if(e=='stab'){E().stab=D.v;edPanel()}
else if(e=='addemo')addL({t:'emoji',text:D.v,sc:1.3});
else if(e=='addshp')addL({t:'shape',k:D.v,color:'#ffffff',sc:1.6});
else if(e=='addlbl')addL({t:'label',text:D.v,f:1,color:'#111111',bg:'#ffffff',sc:1});
else if(e=='addmine'){toast('Stiker pribadi akan ditambahkan di versi berikutnya')}
else if(e=='pick'){E().sel=+D.id;E().tab=find(D.id).t=='text'?'text':E().tab;rd()}
else if(e=='lup'||e=='ldn'){const i=st.layers.findIndex(l=>l.id==+D.id),j=e=='lup'?i+1:i-1;if(j>=0&&j<st.layers.length){[st.layers[i],st.layers[j]]=[st.layers[j],st.layers[i]];edCommit();rd()}ev.stopPropagation()}
else if(e=='lhide'){const l=find(D.id);l.hide=!l.hide;edCommit();rd();ev.stopPropagation()}
else if(e=='ldup'){const l=find(D.id),n={...JSON.parse(JSON.stringify(l,(k,v)=>k=='_bb'?undefined:v)),id:++LID,x:Math.min(.9,l.x+.06),y:Math.min(.9,l.y+.06)};st.layers.push(n);E().sel=n.id;edCommit();rd();ev.stopPropagation()}
else if(e=='ldel'){st.layers=st.layers.filter(l=>l.id!=+D.id);if(E().sel==+D.id)E().sel=null;edCommit();rd();ev.stopPropagation()}});
d.addEventListener('input',ev=>{const r=ev.target;if(r.type!='range')return;const it=IT(),st=it.st,k=r.dataset.k,v=+r.value;r.nextElementSibling.textContent=v;
if('bcswfv'.includes(k)&&k.length==1&&r.closest('.edgrid')&&E().tab=='adj')st.adj[k]=v;else if(k=='zoom')st.zoom=v/100;else if(k=='px'||k=='py')st[k]=v/100;else{const s=st.layers.find(l=>l.id==E().sel);if(s){if(k=='sc')s.sc=v/100;if(k=='rot')s.rot=v}}
edDraw()});
d.addEventListener('change',ev=>{if(ev.target.type=='range')edCommit()});
const cv=$('#ed_cv',d);let drag=null;
const pt=ev=>{const r=cv.getBoundingClientRect();return{x:(ev.clientX-r.left)*cv.width/r.width,y:(ev.clientY-r.top)*cv.height/r.height,r}};
cv.addEventListener('pointerdown',ev=>{const it=IT(),p=pt(ev);let hit=null;for(let i=it.st.layers.length-1;i>=0;i--){const l=it.st.layers[i];if(l.hide||!l._bb)continue;const b=l._bb,dx=p.x-b.x,dy=p.y-b.y,c=Math.cos(-b.r),s=Math.sin(-b.r),lx=dx*c-dy*s,ly=dx*s+dy*c;if(Math.abs(lx)<=b.w/2&&Math.abs(ly)<=b.h/2){hit=l;break}}
if(hit){E().sel=hit.id;drag={l:hit,ox:p.x-hit.x*cv.width,oy:p.y-hit.y*cv.height};cv.setPointerCapture(ev.pointerId);if(E().tab!='text'&&E().tab!='stk'&&E().tab!='lyr')E().tab=hit.t=='text'?'text':'lyr';edPanel();edDraw()}else if(E().sel){E().sel=null;edPanel();edDraw()}});
cv.addEventListener('pointermove',ev=>{if(!drag)return;const p=pt(ev);drag.l.x=Math.max(0,Math.min(1,(p.x-drag.ox)/cv.width));drag.l.y=Math.max(0,Math.min(1,(p.y-drag.oy)/cv.height));edDraw()});
const up=()=>{if(drag){drag=null;edCommit()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
async function csCloseEd(save){const E=S.ed;if(!E)return;if(save){const out=[];for(const it of E.items){const cv=document.createElement('canvas');csRender(cv,it,1400,null);const bl=await new Promise(r=>cv.toBlob(r,'image/jpeg',.86));it.out=new File([bl],'aevrix-'+Date.now()+'.jpg',{type:'image/jpeg'});URL.revokeObjectURL(it.purl||'');it.purl=URL.createObjectURL(it.out)}csSync()}
$('#ed')?.remove();document.body.classList.remove('edopen');S.ed=null}
/* ---- komposer ---- */
const CS_DRAFT='aev_draft';
function csKind(){const n=S.cs.items.length;return n>=2?'carousel':n==1?'photo':'tweet'}
function csSync(){const E=S.cs;if(!E)return;const f=$('#c_im');if(f){const dt=new DataTransfer();E.items.forEach(t=>dt.items.add(t.out||t.file));f.files=dt.files}
const k=csKind(),pb=$('#cs_post');if(pb){pb.dataset.k=k}const lab=$('#cs_kind');if(lab)lab.textContent=k=='carousel'?'Carousel':k=='photo'?'Foto':'Tweet';
const m=$('#cs_media');if(m)m.innerHTML=E.items.length?`<div class="csm">${E.items.map((t,i)=>`<div class="csi"><img src="${t.purl||t.url}" alt="">${E.items.length>1?`<b>${i+1}</b>`:''}<button data-act="csedit" data-i="${i}" aria-label="Edit">${I.edit||'✎'}</button><button data-act="csrm" data-i="${i}" aria-label="Hapus">✕</button>${E.items.length>1?`<span class="cso"><button data-act="csmv" data-i="${i}" data-d="-1">‹</button><button data-act="csmv" data-i="${i}" data-d="1">›</button></span>`:''}</div>`).join('')}</div><div class="csh">${E.items.length>1?'Carousel '+E.items.length+'/6 · tekan ‹ › untuk mengatur urutan · otomatis 1:1':'Foto tunggal · ukuran asli · ketuk ✎ untuk buka editor'}</div>`:'';}
function csOpen(kind){const u=S.me||{};let drf='';try{drf=localStorage.getItem(CS_DRAFT)||''}catch{}
S.cs={items:[]};const sh=sheet(`<div class="cshd"><button class="ib" data-act="csclose" aria-label="Tutup">${I.x||'✕'}</button><div class="sp"><b>Create Studio</b><div class="un">Draf tersimpan otomatis · <span id="cs_kind">Tweet</span></div></div><button id="cs_post" class="btn sm" data-act="cspost" data-k="tweet">Terbitkan</button></div>
<div class="csbody"><div class="row" style="align-items:center;gap:10px">${av(u)}<div class="sp"><b>${nameOf(u)}</b><div class="un">@${esc(u.username||'')} · publik</div></div></div>
<textarea id="c_tx" maxlength="500" placeholder="Mau cerita apa hari ini?" rows="4">${esc(drf)}</textarea><div class="un r" id="cs_n">0/500</div><div id="cs_media"></div>
<div id="cs_chip" class="cschip"></div><div id="cs_poll" class="cspn" hidden><b>Polling</b><input id="pl_q" maxlength="80" placeholder="Pertanyaan (opsional)"><input id="pl_1" maxlength="40" placeholder="Pilihan 1"><input id="pl_2" maxlength="40" placeholder="Pilihan 2"><input id="pl_3" maxlength="40" placeholder="Pilihan 3 (opsional)"><input id="pl_4" maxlength="40" placeholder="Pilihan 4 (opsional)"></div><div id="cs_col" class="cspn" hidden><b>Undang kolaborasi</b><input id="c_col" placeholder="@username, maks 3" autocapitalize="none"><div class="un">Mereka bisa menerima undangan dan ikut tampil di postingan ini.</div></div><div id="cs_mus" class="cspn" hidden><b>Musik latar</b><input id="c_mu" placeholder="https://open.spotify.com/track/..."><div class="un">Link Spotify, diputar 30 detik.</div></div><div id="c_ex"></div></div>
<input id="c_im" type="file" accept="image/*" multiple hidden><input id="cs_pick" type="file" accept="image/*" multiple hidden><input id="cs_cam" type="file" accept="image/*" capture="environment" hidden>
<div class="cstb"><button data-act="cspick" aria-label="Galeri foto">${I.image}</button><button data-act="cscam" aria-label="Kamera">${I.cam}</button><button data-act="csreel" aria-label="Upload video reels">${I.video}</button><button data-act="cspoll" aria-label="Polling">${I.poll}</button><button data-act="cscol" aria-label="Undang kolaborasi">${I.collab}</button><button class="grn" data-act="csfr" aria-label="Teman dekat saja">${I.starg}</button><button data-act="csmus" aria-label="Musik">${I.music}</button><button data-act="csedit" data-i="0" aria-label="Editor foto">${I.gear}</button></div></div>`);
sh.parentNode.classList.add('cs');exclUI(sh);const tx=$('#c_tx',sh),cn=()=>{$('#cs_n').textContent=tx.value.length+'/500'};cn();tx.addEventListener('input',()=>{cn();try{localStorage.setItem(CS_DRAFT,tx.value)}catch{}});
const add=async fs=>{fs=[...fs].filter(f=>/^image\//.test(f.type));const E=S.cs;for(const f of fs){if(E.items.length>=6){toast('Maksimal 6 foto');break}const url=URL.createObjectURL(f);try{const img=await loadIm(url);E.items.push({file:f,url,img,st:newSt(false),h:[],hp:0,out:null})}catch{toast('Foto tidak bisa dibaca')}}
E.items.forEach(t=>{if(E.items.length>1&&t.st.ratio=='orig')t.st.ratio='1';if(E.items.length==1&&t.st.ratio=='1'&&!t.st.layers.length&&!t.touched)t.st.ratio='orig';t.h=[csSnap(t)];t.hp=0});csSync();if(fs.length)csOpenEditor(E.items.length-fs.length>=0?E.items.length-fs.length:0,'adj')};
$('#cs_pick',sh).addEventListener('change',e=>{add(e.target.files);e.target.value=''});$('#cs_cam',sh).addEventListener('change',e=>{add(e.target.files);e.target.value=''});csSync();setTimeout(()=>tx.focus(),50)}
A.cspick=()=>$('#cs_pick')?.click();A.cscam=()=>$('#cs_cam')?.click();A.csmore=()=>{const m=$('#cs_more');m.hidden=!m.hidden};A.csclose=()=>closeSheet();
A.csreel=()=>{closeSheet();ACT.reelup()};
A.csedit=e=>{if(!S.cs?.items.length)return A.cspick();csOpenEditor(+(e.dataset.i||0),'adj')};
A.csrm=e=>{S.cs.items.splice(+e.dataset.i,1);csSync()};
A.csmv=e=>{const i=+e.dataset.i,j=i+ +e.dataset.d,l=S.cs.items;if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];csSync()};

/* ===== v19: menu titik tiga, blokir, edit/arsip/sematkan, pengaturan lanjutan, mini games ===== */
const PF_K='aev_prefs';
const PF=(()=>{try{return JSON.parse(localStorage.getItem(PF_K)||'{}')}catch{return{}}})();
const pfSave=()=>{try{localStorage.setItem(PF_K,JSON.stringify(PF))}catch{}};
function pfApply(){const h=document.documentElement;h.style.fontSize=PF.fs=='s'?'15px':PF.fs=='l'?'17.5px':'';h.classList.toggle('rmo',!!PF.rm)}
pfApply();S.pf=PF;
async function loadBlk(){loadFriends();try{const d=await getDoc(doc(db,'users',S.uid,'chatPrefs','blocked'));S.blk=new Set(d.exists()?d.data().list||[]:[])}catch{S.blk=S.blk||new Set()}}
const saveBlk=()=>setDoc(doc(db,'users',S.uid,'chatPrefs','blocked'),{list:[...S.blk]});
const prow2=(i,t,sub,act,ex='')=>`<button class="chat-item" style="width:100%;text-align:left;background:none" data-act="${act}" ${ex}><span class="ic gi" style="width:38px;height:38px">${I[i]||I.gear}</span><div class="sp"><b>${t}</b><div class="un">${sub||''}</div></div>${I.back.replace('<svg','<svg style="width:16px;height:16px;transform:rotate(180deg)"')}</button>`;
const trow=(k,t,sub,on)=>`<button class="chat-item tgl" style="width:100%;text-align:left;background:none" data-act="ptog" data-k="${k}"><div class="sp"><b>${t}</b><div class="un">${sub||''}</div></div><span class="swt ${on?'on':''}"><i></i></span></button>`;
const getPost=async id=>{let p=S.pc?.[id]||(S.posts||[]).find(x=>x.id==id);if(!p){try{const d=await getDoc(doc(db,'posts',id));if(d.exists())p={id,...d.data()}}catch{}}return p};
const plink=id=>location.origin+location.pathname+'#post='+id;
/* menu titik tiga di postingan */
A.pmenu=async e=>{const id=e.dataset.id,p=await getPost(id);if(!p)return toast('Postingan tidak ditemukan');const own=p.uid==S.uid,u=S.users[p.uid]||{},car=(p.images||[]).length>1;
const r=(i,t,act,x='',red)=>`<button class="chat-item" style="width:100%;text-align:left;background:none;${red?'color:#d4344f':''}" data-act="${act}" data-id="${id}" ${x}><span class="ic" style="width:24px">${I[i]||I.gear}</span><div class="sp"><b>${t}</b></div></button>`;
sheet(`<h3>Postingan</h3>${r('send','Kirim ke DM','share')}${r('share','Bagikan ke aplikasi lain','pshare')}${r('link','Salin link','pcopy')}${own?r('edit','Edit post','pedit')+(car?r('layers','Sunting carousel','pcar'):'')+r('pin',p.pinned?'Lepas sematan profil':'Sematkan di profil','ppin')+r('archive',p.archived?'Keluarkan dari arsip':'Arsipkan post','parch')+r('trash','Hapus post','pdel','',1):r('flag','Laporkan post','report','data-t="post" data-u="'+p.uid+'"',1)+r('user','Blokir @'+esc(u.username||''),'pblock','data-u="'+p.uid+'"',1)}`)};
A.pshare=async e=>{closeSheet();const u=plink(e.dataset.id);try{if(navigator.share)await navigator.share({title:'AEVRIX',text:'Lihat postingan ini di AEVRIX',url:u});else{await navigator.clipboard.writeText(u);toast('Link disalin')}}catch{}};
A.pshareprof=async e=>{const u=location.origin+location.pathname+'#u='+(S.me.username||'');try{if(navigator.share)await navigator.share({title:'AEVRIX',url:u});else{await navigator.clipboard.writeText(u);toast('Link profil disalin')}}catch{}};
A.pcopy=async e=>{closeSheet();try{await navigator.clipboard.writeText(plink(e.dataset.id));toast('Link disalin')}catch{toast(plink(e.dataset.id))}};
A.pedit=async e=>{const p=await getPost(e.dataset.id);sheet(`<h3>Edit post</h3><textarea id="pe_tx" maxlength="500" rows="5">${esc(p.text||'')}</textarea><div style="height:10px"></div><button class="btn block" data-act="pesave" data-id="${p.id}">Simpan</button>`)};
A.pesave=async e=>{const t=$('#pe_tx').value.trim();if(t&&!guard(t,'post'))return;e.disabled=true;try{await updateDoc(doc(db,'posts',e.dataset.id),{text:t,edited:true});if(S.pc[e.dataset.id])S.pc[e.dataset.id].text=t;closeSheet();toast('Diperbarui');rf()}catch(x){toast(errMsg(x));e.disabled=false}};
const rf=()=>{const v=S.view;if(v=='profile')go('profile',S.arg);else if(v=='home')go('home')};
A.ppin=async e=>{const p=await getPost(e.dataset.id),on=!p.pinned;try{if(on){for(const q of (S.posts||[]).filter(x=>x.uid==S.uid&&x.pinned&&x.id!=p.id))await updateDoc(doc(db,'posts',q.id),{pinned:false})}await updateDoc(doc(db,'posts',p.id),{pinned:on});closeSheet();toast(on?'Disematkan di profil':'Sematan dilepas');rf()}catch(x){toast(errMsg(x))}};
A.parch=async e=>{const p=await getPost(e.dataset.id),on=!p.archived;try{await updateDoc(doc(db,'posts',p.id),{archived:on});if(S.pc[p.id])S.pc[p.id].archived=on;closeSheet();if(on&&S.view!='profile'){X.dropPost(p.id)}else{const r=(S.raw||[]).find(x=>x.id==p.id);if(r)r.archived=on;rf()}if(on&&S.view=='profile')rf()}catch(x){toast(errMsg(x))}};
A.pdel=e=>{closeSheet();ACT.delpost(e)};
A.pblock=async e=>{const u=e.dataset.u;if(!await X.ask('Blokir akun ini? Postingannya tidak akan muncul untukmu.','Blokir'))return;S.blk=S.blk||new Set();S.blk.add(u);try{await saveBlk()}catch(x){return toast(errMsg(x))}closeSheet();toast('Diblokir');go('home')};
A.unblock=async e=>{S.blk.delete(e.dataset.u);await saveBlk().catch(()=>{});A.blklist()};
A.blklist=async()=>{if(!S.blk)await loadBlk();const l=[...S.blk];await Promise.all(l.map(getUser));sheet(`<h3>Akun diblokir</h3>${l.length?l.map(u=>`<div class="chat-item">${av(S.users[u])}<div class="sp"><b>@${esc(S.users[u]?.username||u)}</b></div><button class="btn sm soft" data-act="unblock" data-u="${u}">Buka blokir</button></div>`).join(''):'<p class="mut c">Belum ada akun yang diblokir.</p>'}`)};
/* sunting carousel */
A.pcar=async e=>{const p=await getPost(e.dataset.id);S.ce={id:p.id,imgs:[...p.images]};drawCe()};
function drawCe(){const L=S.ce.imgs;sheet(`<h3>Sunting carousel</h3><p class="mut">Atur urutan atau hapus foto (minimal 2 foto).</p><div class="csm">${L.map((s,i)=>`<div class="csi"><img src="${esc(s)}" alt=""><b>${i+1}</b><button data-act="cedel" data-i="${i}" aria-label="Hapus">✕</button><span class="cso"><button data-act="cemv" data-i="${i}" data-d="-1">‹</button><button data-act="cemv" data-i="${i}" data-d="1">›</button></span></div>`).join('')}</div><div style="height:12px"></div><button class="btn block" data-act="cesave">Simpan</button>`)}
A.cemv=e=>{const i=+e.dataset.i,j=i+ +e.dataset.d,l=S.ce.imgs;if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];drawCe()};
A.cedel=e=>{if(S.ce.imgs.length<=2)return toast('Carousel minimal 2 foto');S.ce.imgs.splice(+e.dataset.i,1);drawCe()};
A.cesave=async e=>{e.disabled=true;try{await updateDoc(doc(db,'posts',S.ce.id),{images:S.ce.imgs});if(S.pc[S.ce.id])S.pc[S.ce.id].images=S.ce.imgs;closeSheet();toast('Carousel diperbarui');rf()}catch(x){toast(errMsg(x));e.disabled=false}};
/* pengaturan lanjutan: disisipkan di atas halaman pengaturan lama */
A.ptog=e=>{const k=e.dataset.k;if(k.startsWith('nt_')){PF.nt=PF.nt||{};PF.nt[k.slice(3)]=PF.nt[k.slice(3)]===false;}else PF[k]=!PF[k];pfSave();pfApply();const on=k.startsWith('nt_')?PF.nt[k.slice(3)]!==false:!!PF[k];$('.swt',e)?.classList.toggle('on',on)};
A.pfs=e=>{PF.fs=e.dataset.v||'';pfSave();pfApply();$$('#pfs button').forEach(b=>b.classList.toggle('on',(b.dataset.v||'')==PF.fs))};
A.pclr=async()=>{if(!confirm('Hapus cache aplikasi? Kamu tidak akan keluar akun.'))return;try{for(const k of await caches.keys())await caches.delete(k)}catch{}toast('Cache dihapus');setTimeout(()=>location.reload(),600)};
A.pexp=async()=>{try{const s=await getDocs(query(collection(db,'posts'),where('uid','==',S.uid),limit(200)));const o={profil:{...S.me,uid:S.uid},postingan:s.docs.map(d=>({id:d.id,...d.data(),images:(d.data().images||[]).length+' foto'}))};const b=new Blob([JSON.stringify(o,(k,v)=>v&&v.toMillis?v.toMillis():v,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='AEVRIX-data-'+(S.me.username||'saya')+'.json';a.click();toast('Data diunduh')}catch(x){toast(errMsg(x))}};
A.plang=()=>toast('Saat ini hanya Bahasa Indonesia');
A.pterms=()=>sheet(`<h3>Aturan & privasi</h3><p>AEVRIX RVN COMMUNITY adalah komunitas Role Voice Note. Dilarang melecehkan, menipu, dan membagikan konten dewasa. Postingan yang melanggar bisa dihapus dan akun bisa dibekukan.</p><p class="mut">Data akunmu tersimpan di Firebase. Kamu bisa mengunduh data atau menghapus akun kapan saja dari Pengaturan.</p>`);
const oldSet=views.settings;
views.settings=async function(){await oldSet();const main=$('#main');if(!main||S.view!='settings')return;const u=S.me,pv=u.privacy||{},nt=PF.nt||{};
const box=document.createElement('div');box.style.cssText='display:flex;flex-direction:column;gap:14px';
box.innerHTML=`<div class="sec"><i></i><h3>Privasi</h3></div><div class="card">${prow2('lock','Akun privat &amp; sembunyikan saldo','Atur di bagian Profil di bawah','noop')}${prow2('user','Akun diblokir','Kelola akun yang kamu blokir','blklist')}${prow2('lock','Siapa boleh kirim pesan','Atur di bagian Profil di bawah','noop')}</div>
<div class="sec"><i></i><h3>Notifikasi</h3></div><div class="card">${[['like','Suka'],['comment','Komentar'],['follow','Pengikut baru'],['gift','Hadiah'],['repost','Posting ulang']].map(([k,l])=>trow('nt_'+k,l,'Tampilkan di halaman notifikasi',nt[k]!==false)).join('')}${prow2('bell','Aktifkan notifikasi HP','Izinkan notifikasi browser','notif')}</div>
<div class="sec"><i></i><h3>Tampilan lanjutan</h3></div><div class="card pad"><div class="un" style="margin-bottom:8px">Ukuran teks</div><div class="seg" id="pfs" style="margin:0">${[['s','Kecil'],['','Normal'],['l','Besar']].map(([v,l])=>`<button class="${(PF.fs||'')==v?'on':''}" data-act="pfs" data-v="${v}">${l}</button>`).join('')}</div></div><div class="card">${trow('rm','Kurangi animasi','Matikan gerakan dan transisi',!!PF.rm)}</div>
<div class="sec"><i></i><h3>Data &amp; penyimpanan</h3></div><div class="card">${prow2('archive','Unduh data saya','Profil dan postingan (JSON)','pexp')}${prow2('trash','Hapus cache','Segarkan file aplikasi yang tersimpan','pclr')}${prow2('info','Bahasa','Indonesia','plang')}</div>
<div class="sec"><i></i><h3>Bantuan &amp; info</h3></div><div class="card">${prow2('headset','Pusat bantuan','Laporkan bug, kritik, saran','go','data-v="support"')}${prow2('music','Musik','Lagu dari artis AEVRIX','go','data-v="music"')}${prow2('flag','Aturan &amp; privasi','Ketentuan komunitas','pterms')}${S.isAdmin?prow2('chart','Dashboard admin','Kelola aplikasi','opendash'):''}</div>`;
const first=main.querySelector('.sec');first?.parentNode.insertBefore(box,first)};


/* Pengumuman: kirim notifikasi dari akun resmi ke semua pengguna */
async function adminBc(ad){ad.innerHTML=`<div class="card pad"><b>Kirim pengumuman</b><p class="mut">Masuk ke halaman notifikasi semua pengguna, dari akun resmi AEVRIX.</p><textarea id="bc_t" maxlength="160" rows="3" placeholder="Tulis pengumuman (maks 160 huruf)"></textarea><div style="height:10px"></div><button class="btn block" data-act="x_bc">Kirim ke semua pengguna</button></div>`}
ADM.x_bc=async e=>{const t=($('#bc_t').value||'').trim();if(!t)return toast('Tulis pengumuman dulu');if(!confirm('Kirim ke semua pengguna?'))return;e.disabled=true;try{const us=(await getDocs(query(collection(db,'users'),limit(1000)))).docs.map(d=>d.id).filter(i=>i!=S.uid);let n=0;for(let i=0;i<us.length;i+=400){const b=writeBatch(db);us.slice(i,i+400).forEach(u=>b.set(doc(collection(db,'users',u,'notifs')),{from:S.uid,type:'info',text:t,read:false,createdAt:serverTimestamp()}));await b.commit();n+=Math.min(400,us.length-i)}toast('Terkirim ke '+n+' pengguna');$('#bc_t').value=''}catch(x){toast(errMsg(x))}e.disabled=false};

/* QR encoder mini (mode byte, ECC L, versi 1-6) */
const QRC=(()=>{const EXP=new Uint8Array(512),LOG=new Uint8Array(256);{let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)EXP[i]=EXP[i-255]}
const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
const VER=[null,{d:19,e:7,b:1},{d:34,e:10,b:1},{d:55,e:15,b:1},{d:80,e:20,b:1},{d:108,e:26,b:1},{d:136,e:18,b:2}];
const ALN=[null,[],[6,18],[6,22],[6,26],[6,30],[6,34]];
function rs(data,n){let g=[1];for(let i=0;i<n;i++){const ng=new Array(g.length+1).fill(0);for(let j=0;j<g.length;j++){ng[j]^=g[j];ng[j+1]^=mul(g[j],EXP[i])}g=ng}const r=new Array(n).fill(0);for(const b of data){const f=b^r.shift();r.push(0);if(f)for(let i=0;i<n;i++)r[i]^=mul(g[i+1],f)}return r}
function bch(v,poly){let r=v<<10;for(let i=14;i>=10;i--)if((r>>i)&1)r^=poly<<(i-10);return (v<<10)|r}
function make(text){const bytes=[...new TextEncoder().encode(text)];let v=1;while(v<=6&&bytes.length>VER[v].d-2)v++;if(v>6)throw Error('Teks terlalu panjang');const V=VER[v],bits=[];const put=(n,l)=>{for(let i=l-1;i>=0;i--)bits.push((n>>i)&1)};put(4,4);put(bytes.length,8);bytes.forEach(b=>put(b,8));const cap=V.d*8;for(let i=0;i<4&&bits.length<cap;i++)bits.push(0);while(bits.length%8)bits.push(0);const cw=[];for(let i=0;i<bits.length;i+=8){let n=0;for(let j=0;j<8;j++)n=n<<1|bits[i+j];cw.push(n)}for(let p=0;cw.length<V.d;p^=1)cw.push(p?0x11:0xec);
const per=V.d/V.b,blocks=[],ecs=[];for(let i=0;i<V.b;i++){const d=cw.slice(i*per,(i+1)*per);blocks.push(d);ecs.push(rs(d,V.e))}const all=[];for(let i=0;i<per;i++)blocks.forEach(b=>all.push(b[i]));for(let i=0;i<V.e;i++)ecs.forEach(e=>all.push(e[i]));
const N=17+4*v,M=Array.from({length:N},()=>new Array(N).fill(null));const F=Array.from({length:N},()=>new Array(N).fill(false));
const set=(r,c,val)=>{if(r>=0&&c>=0&&r<N&&c<N){M[r][c]=val;F[r][c]=true}};
const finder=(r,c)=>{for(let i=-1;i<=7;i++)for(let j=-1;j<=7;j++){const on=i>=0&&i<=6&&j>=0&&j<=6&&(i==0||i==6||j==0||j==6||(i>=2&&i<=4&&j>=2&&j<=4));set(r+i,c+j,on)}};
finder(0,0);finder(0,N-7);finder(N-7,0);
for(let i=8;i<N-8;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
const al=ALN[v];for(const r of al)for(const c of al){if((r==6&&c==6)||(r==6&&c==al[al.length-1])||(c==6&&r==al[al.length-1]))continue;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)set(r+i,c+j,Math.max(Math.abs(i),Math.abs(j))!=1)}
set(N-8,8,true);
for(let i=0;i<9;i++){if(!F[8][i])set(8,i,false);if(!F[i][8])set(i,8,false)}for(let i=0;i<8;i++){if(!F[8][N-1-i])set(8,N-1-i,false);if(!F[N-1-i][8])set(N-1-i,8,false)}
const db=[];all.forEach(b=>{for(let i=7;i>=0;i--)db.push((b>>i)&1)});if(v>1)for(let i=0;i<7;i++)db.push(0);
const place=()=>{let k=0,up=true;for(let c=N-1;c>0;c-=2){if(c==6)c--;for(let i=0;i<N;i++){const r=up?N-1-i:i;for(let j=0;j<2;j++){const cc=c-j;if(!F[r][cc]){M[r][cc]=k<db.length?!!db[k]:false;k++}}}up=!up}};place();
const masks=[(r,c)=>(r+c)%2==0,(r,c)=>r%2==0,(r,c)=>c%3==0,(r,c)=>(r+c)%3==0,(r,c)=>(Math.floor(r/2)+Math.floor(c/3))%2==0,(r,c)=>(r*c)%2+(r*c)%3==0,(r,c)=>((r*c)%2+(r*c)%3)%2==0,(r,c)=>((r+c)%2+(r*c)%3)%2==0];
const build=m=>{const Q=M.map(r=>r.slice());for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!F[r][c]&&masks[m](r,c))Q[r][c]=!Q[r][c];
const fb=bch((1<<3)|m,0x537)^0x5412;const g=i=>!!((fb>>i)&1);
for(let i=0;i<=5;i++)Q[i][8]=g(i);Q[7][8]=g(6);Q[8][8]=g(7);Q[8][7]=g(8);for(let i=9;i<15;i++)Q[8][14-i]=g(i);
for(let i=0;i<8;i++)Q[8][N-1-i]=g(i);for(let i=8;i<15;i++)Q[N-15+i][8]=g(i);Q[N-8][8]=true;return Q};
const pen=Q=>{let s=0;for(let r=0;r<N;r++){let run=1;for(let c=1;c<N;c++){if(Q[r][c]==Q[r][c-1]){run++;if(run==5)s+=3;else if(run>5)s++}else run=1}}
for(let c=0;c<N;c++){let run=1;for(let r=1;r<N;r++){if(Q[r][c]==Q[r-1][c]){run++;if(run==5)s+=3;else if(run>5)s++}else run=1}}
for(let r=0;r<N-1;r++)for(let c=0;c<N-1;c++){const a=Q[r][c];if(a==Q[r][c+1]&&a==Q[r+1][c]&&a==Q[r+1][c+1])s+=3}
const pat=[1,0,1,1,1,0,1,0,0,0,0],pr=[0,0,0,0,1,0,1,1,1,0,1];for(let r=0;r<N;r++)for(let c=0;c<=N-11;c++){let a=1,b=1;for(let k=0;k<11;k++){const x=Q[r][c+k]?1:0;if(x!=pat[k])a=0;if(x!=pr[k])b=0}if(a||b)s+=40}
for(let c=0;c<N;c++)for(let r=0;r<=N-11;r++){let a=1,b=1;for(let k=0;k<11;k++){const x=Q[r+k][c]?1:0;if(x!=pat[k])a=0;if(x!=pr[k])b=0}if(a||b)s+=40}
let d=0;for(const r of Q)for(const x of r)if(x)d++;s+=Math.floor(Math.abs(d*20/(N*N)-10))*10;return s};
let best=null,bs=1e9;for(let m=0;m<8;m++){const Q=build(m),p=pen(Q);if(p<bs){bs=p;best=Q}}return best}
return{make,draw(cv,text,px=300,fg='#14213d',bg='#fff'){const Q=make(text),n=Q.length,q=4,s=Math.floor(px/(n+q*2));const W=s*(n+q*2);cv.width=cv.height=W;const x=cv.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,W,W);x.fillStyle=fg;for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(Q[r][c])x.fillRect((c+q)*s,(r+q)*s,s,s);return W}}})();

/* ===== v19c: QR profil, Moots (keyword), polling, teman dekat, upload video ===== */
const MOOT_RE=/(^|[^a-z0-9])(moots?|mutual(an|s)?|mutuan|f4f|f4b|f4fb|l4l|lfl|sfs|saling (like|follow|fol|support)|like ?back|follow ?back)([^a-z0-9]|$)/i;
const isMoot=p=>MOOT_RE.test(p.text||'');
async function mootList(){if(S.mootRaw&&Date.now()-(S.mootT||0)<30000)return S.mootRaw;try{const s=await getDocs(query(collection(db,'posts'),orderBy('createdAt','desc'),limit(200)));S.mootRaw=s.docs.map(d=>({id:d.id,...d.data()})).filter(p=>p.type!='reel'&&isMoot(p));S.mootT=Date.now()}catch(e){S.mootRaw=S.mootRaw||[]}return S.mootRaw}
addI('poll','<path d="M5 20V10M12 20V4M19 20v-7"/>');
addI('collab','<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.6-5.5 6-5.5s6 2 6 5.5"/><circle cx="17.5" cy="9" r="2.4"/><path d="M17 14.5c2.4.2 4 1.8 4 4.5"/>');
addI('starg','<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9L3.5 9.7l5.9-.8z"/>');
addI('wallet','<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h3"/>');
addI('qr','<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 14h2v2M14 18h2M18 18h2v2"/>');
addI('video','<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.5l5-2.5v8l-5-2.5"/>');
/* ---- QR profil ---- */
const profLink=u=>location.origin+location.pathname+'#u='+(u.username||'');
A.qr=async e=>{const uid=e.dataset.u||S.uid;await getUser(uid);const u=uid==S.uid?S.me:S.users[uid];if(!u)return;const link=profLink(u);
const sh=sheet(`<h3>Kode QR profil</h3><canvas id="qr_c" style="width:100%;max-width:320px;display:block;margin:0 auto;border-radius:22px"></canvas><p class="mut c" style="margin:10px 0">Pindai untuk membuka profil @${esc(u.username)} di AEVRIX</p><div class="row" style="gap:8px"><button class="btn sm sp" data-act="qrsave">Simpan gambar</button><button class="btn sm soft sp" data-act="qrshare" data-l="${esc(link)}">Bagikan link</button></div>`);
const c=$('#qr_c',sh),W=600,H=760;c.width=W;c.height=H;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#e6a8d8');g.addColorStop(.5,'#986ca0');g.addColorStop(1,'#2b4a86');x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle='#fff';x.beginPath();x.roundRect(50,50,500,500,36);x.fill();const q=document.createElement('canvas');QRC.draw(q,link,440);x.drawImage(q,80,80,440,440);
x.fillStyle='#fff';x.textAlign='center';x.font='800 40px Inter,system-ui,sans-serif';x.fillText((u.displayName||u.username).slice(0,24),W/2,625);x.font='500 28px Inter,system-ui,sans-serif';x.globalAlpha=.9;x.fillText('@'+u.username,W/2,668);x.font='700 22px Inter,system-ui,sans-serif';x.globalAlpha=.75;x.fillText('AEVRIX RVN COMMUNITY',W/2,722)};
A.qrsave=()=>{const c=$('#qr_c');c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='AEVRIX-QR-'+(S.me.username||'profil')+'.png';a.click();toast('QR disimpan')})};
A.qrshare=async e=>{const l=e.dataset.l;try{if(navigator.share)await navigator.share({title:'AEVRIX',url:l});else{await navigator.clipboard.writeText(l);toast('Link disalin')}}catch{}};
/* ---- polling ---- */
const pollHtml=p=>{if(!p.poll||!(p.poll.o||[]).length)return'';return`<div class="poll" data-pid="${p.id}">${p.poll.q?`<b>${esc(p.poll.q)}</b>`:''}${p.poll.o.map((t,i)=>`<button class="po" data-act="pvote" data-id="${p.id}" data-i="${i}"><span class="pb"></span><span class="pt">${esc(t)}</span><span class="pp"></span></button>`).join('')}<div class="un pc"></div></div>`};
async function hydratePolls(root){for(const el of $$('.poll:not([data-h])',root||document)){el.dataset.h='1';const pid=el.dataset.pid;try{const s=await getDocs(query(collection(db,'posts',pid,'votes'),limit(500)));const n=[0,0,0,0];let mine=-1;s.docs.forEach(d=>{const o=d.data().o;if(o>=0&&o<4)n[o]++;if(d.id==S.uid)mine=o});const tot=n.reduce((a,b)=>a+b,0),own=S.pc?.[pid]?.uid==S.uid;
const show=mine>=0||own;$$('.po',el).forEach((b,i)=>{const pc=tot?Math.round(n[i]*100/tot):0;b.classList.toggle('me',i==mine);b.disabled=mine>=0;$('.pb',b).style.width=show?pc+'%':'0';$('.pp',b).textContent=show?pc+'%':''});$('.pc',el).textContent=tot+' suara'+(mine<0&&!own?' · pilih satu untuk melihat hasil':'')}catch{}}}
A.pvote=async e=>{const pid=e.dataset.id,i=+e.dataset.i;try{await setDoc(doc(db,'posts',pid,'votes',S.uid),{o:i,at:serverTimestamp()});const el=e.closest('.poll');delete el.dataset.h;hydratePolls(el.parentNode)}catch(x){toast(errMsg(x))}};
/* ---- teman dekat (bintang hijau) ---- */
async function loadFriends(){try{const d=await getDoc(doc(db,'users',S.uid,'chatPrefs','friends'));S.friends=new Set(d.exists()?d.data().list||[]:[])}catch{S.friends=S.friends||new Set()}}
A.frmgr=async()=>{if(!S.friends)await loadFriends();const ids=[...S.following];await Promise.all(ids.map(getUser));$('#frm')?.remove();const d=document.createElement('div');d.id='frm';d.className='ov';d.style.zIndex=260;d.innerHTML=`<div class="sh"><div class="grab"></div><h3>Teman dekat</h3><p class="mut">Pilih dari orang yang kamu ikuti. Postingan bintang hijau hanya tampil untuk mereka.</p><div style="max-height:46vh;overflow:auto">${ids.length?ids.map(u=>`<label class="chat-item" style="cursor:pointer">${av(S.users[u])}<div class="sp"><b>${nameOf(S.users[u]||{})}</b><div class="un">@${esc(S.users[u]?.username||'')}</div></div><input type="checkbox" class="frc" value="${u}" ${S.friends.has(u)?'checked':''}></label>`).join(''):'<p class="mut c">Kamu belum mengikuti siapa pun.</p>'}</div><div style="height:10px"></div><button class="btn block" data-act="frsave">Simpan</button></div>`;d.addEventListener('click',e=>{if(e.target===d)d.remove()});document.body.appendChild(d)};
A.frsave=async()=>{const l=$$('.frc:checked').map(i=>i.value).slice(0,100);try{await setDoc(doc(db,'users',S.uid,'chatPrefs','friends'),{list:l});S.friends=new Set(l);$('#frm')?.remove();toast(l.length+' teman dekat');if(S.cs){S.cs.friends=l.length>0;csBar()}}catch(x){toast(errMsg(x))}};
/* ---- toolbar komposer ---- */
function csBar(){const E=S.cs;if(!E)return;$('[data-act=csfr]')?.classList.toggle('on',!!E.friends);$('[data-act=cspoll]')?.classList.toggle('on',!$('#cs_poll')?.hidden);const ch=$('#cs_chip');if(ch)ch.innerHTML=E.friends?`${I.starg} Teman dekat saja · ${(S.friends||new Set()).size} orang <button class="lnk" data-act="frmgr">Atur</button>`:''}
A.cspoll=()=>{const p=$('#cs_poll');p.hidden=!p.hidden;csBar();if(!p.hidden)$('#pl_1').focus()};
A.cscol=()=>{const p=$('#cs_col');p.hidden=!p.hidden;if(!p.hidden)$('#c_col').focus()};
A.csmus=()=>{const p=$('#cs_mus');p.hidden=!p.hidden;if(!p.hidden)$('#c_mu').focus()};
A.csfr=async()=>{const E=S.cs;if(!S.friends)await loadFriends();if(E.friends){E.friends=false;csBar();return}if(!S.friends.size)return A.frmgr();E.friends=true;csBar()};
A.cspost=e=>{const E=S.cs;const pl=$('#cs_poll');if(pl&&!pl.hidden){const o=[1,2,3,4].map(i=>($('#pl_'+i).value||'').trim()).filter(Boolean);if(o.length<2)return toast('Polling butuh minimal 2 pilihan');const q=($('#pl_q').value||'').trim();if(o.some(t=>!guard(t,'post'))||(q&&!guard(q,'post')))return;E.poll={q:q.slice(0,80),o:o.map(t=>t.slice(0,40))}}else E.poll=null;return ACT.post(e)};
/* ---- upload video reels: file ATAU link ---- */
A.reelup=()=>{const ok=CLOUD&&CLOUD.cloud&&CLOUD.preset,mx=CLOUD?.maxMB||100;
sheet(`<h3>Unggah Reels</h3>${ok?`<label>Pilih file video (maks ${mx} MB)</label><input id="rv_f" type="file" accept="video/*"><div id="rv_p" class="prog" hidden style="margin:10px 0"><i style="width:0%"></i></div><div id="rv_s" class="mut"></div>`:`<div class="card pad" style="margin:8px 0"><b>Upload file belum aktif</b><p class="mut">Admin perlu mengisi <code>cloud</code> dan <code>preset</code> Cloudinary di <code>cfg.js</code> (gratis, langkah di README). Sementara pakai link di bawah.</p></div>`}<label>${ok?'Atau tempel':'Tempel'} link video (.mp4 atau YouTube)</label><input id="rv_u" placeholder="https://…/video.mp4"><label>Caption</label><textarea id="rv_tx" maxlength="300" placeholder="Tulis caption…"></textarea><div style="height:10px"></div><button class="btn block" data-act="reelsave">Unggah &amp; posting</button>`)};
A.reelsave=async e=>{const text=($('#rv_tx')?.value||'').trim();if(text&&!guard(text,'reel'))return;e.disabled=true;
try{let url='';const ok=CLOUD&&CLOUD.cloud&&CLOUD.preset,f=$('#rv_f')?.files[0],mx=(CLOUD?.maxMB||100)*1024*1024;
if(ok&&f){if(!/^video\//.test(f.type))throw Error('File harus berupa video');if(f.size>mx)throw Error('Ukuran video maksimal '+(CLOUD.maxMB||100)+' MB');$('#rv_p').hidden=false;url=await upCloud(f,p=>{$('#rv_p i').style.width=Math.round(p*100)+'%';$('#rv_s').textContent='Mengunggah '+Math.round(p*100)+'%'})}
else{url=($('#rv_u').value||'').trim();if(!url)throw Error(ok?'Pilih file video atau tempel link':'Tempel link video dulu');if(!X.embed(url))throw Error('Link harus .mp4 atau YouTube')}
await setDoc(doc(collection(db,'posts')),{uid:S.uid,type:'reel',text,images:[],music:'',video:url,repostOf:'',likeCount:0,commentCount:0,createdAt:serverTimestamp()});closeSheet();toast('Reels terposting');if(S.view=='reels'){S.rall=null;views.reels()}}catch(x){toast(errMsg(x));e.disabled=false}};


return{isMoot,mootList,pollHtml,hydratePolls,adminBc,csOpen,loadBlk,aboutHtml,wside,guestShell,guestGo,gNeed,studioUI,studioBind,studioBurn,dlBtn,adminSupport,adminFeat,loadFeat,feat,liveExtras,profMusic,musList,wrapBody,exclUI,autoIcon,loadPromos,loadPricing,adminPromo,streakOf,views,ACT:A,isBad,mask,guard,safe,hm,applyTheme,drawHighlights,spBanner,rankFeed,watchSeen,pinnedCard,adminMod,liveRTC,rulesCheck,checkName,seenP,markP}}
