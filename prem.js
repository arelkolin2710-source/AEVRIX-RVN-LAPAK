/* AEVRIX v21 - Premium, QRIS dinamis, tema, bukti bayar. Modul terpisah: install2(X) */
/* ---------- Encoder QR (byte mode, ECC L, versi 1-14) ---------- */
const QT={1:[7,[[1,19]]],2:[10,[[1,34]]],3:[15,[[1,55]]],4:[20,[[1,80]]],5:[26,[[1,108]]],6:[18,[[2,68]]],7:[20,[[2,78]]],8:[24,[[2,97]]],9:[30,[[2,116]]],10:[18,[[2,68],[2,69]]],11:[20,[[4,81]]],12:[24,[[2,92],[2,93]]],13:[26,[[4,107]]],14:[30,[[3,115],[1,116]]]};
const EXP=new Array(512),LOG=new Array(256);(()=>{let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)EXP[i]=EXP[i-255]})();
const gm=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
function rsGen(d){let r=[1];for(let i=0;i<d;i++){const n=new Array(r.length+1).fill(0);for(let j=0;j<r.length;j++){n[j]^=r[j];n[j+1]^=gm(r[j],EXP[i])}r=n}return r}
function rsRem(data,gen){const r=new Array(gen.length-1).fill(0);for(const b of data){const f=b^r.shift();r.push(0);for(let i=0;i<r.length;i++)r[i]^=gm(gen[i+1],f)}return r}
export function qrMatrix(text){
  const bytes=[...new TextEncoder().encode(text)];let v=0;
  for(let k=1;k<=14;k++){const dc=QT[k][1].reduce((a,[n,c])=>a+n*c,0);const cb=k<10?8:16;if(4+cb+bytes.length*8<=dc*8){v=k;break}}
  if(!v)throw Error('Teks QR terlalu panjang');
  const [ecl,blocks]=QT[v],dcw=blocks.reduce((a,[n,c])=>a+n*c,0),cb=v<10?8:16;
  const bits=[];const put=(val,len)=>{for(let i=len-1;i>=0;i--)bits.push((val>>>i)&1)};
  put(4,4);put(bytes.length,cb);bytes.forEach(b=>put(b,8));put(0,Math.min(4,dcw*8-bits.length));while(bits.length%8)bits.push(0);
  const data=[];for(let i=0;i<bits.length;i+=8){let x=0;for(let j=0;j<8;j++)x=x<<1|bits[i+j];data.push(x)}
  for(let p=0xEC;data.length<dcw;p^=0xEC^0x11)data.push(p);
  const gen=rsGen(ecl),bl=[];let off=0;
  blocks.forEach(([n,c])=>{for(let i=0;i<n;i++){const d=data.slice(off,off+c);off+=c;bl.push({d,e:rsRem(d,gen)})}});
  const out=[];const maxd=Math.max(...bl.map(b=>b.d.length));for(let i=0;i<maxd;i++)bl.forEach(b=>{if(i<b.d.length)out.push(b.d[i])});for(let i=0;i<ecl;i++)bl.forEach(b=>out.push(b.e[i]));
  const size=17+4*v,M=Array.from({length:size},()=>new Array(size).fill(false)),F=Array.from({length:size},()=>new Array(size).fill(false));
  const sf=(x,y,d)=>{if(x<0||y<0||x>=size||y>=size)return;M[y][x]=d;F[y][x]=true};
  for(let i=0;i<size;i++){sf(6,i,i%2==0);sf(i,6,i%2==0)}
  const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));sf(cx+dx,cy+dy,d!=2&&d!=4)}};
  finder(3,3);finder(size-4,3);finder(3,size-4);
  const na=v==1?0:Math.floor(v/7)+2,step=v==32?26:Math.ceil((v*4+4)/(na*2-2))*2,ap=[6];for(let p=size-7;ap.length<na;p-=step)ap.splice(1,0,p);
  for(let i=0;i<na;i++)for(let j=0;j<na;j++){if((i==0&&j==0)||(i==0&&j==na-1)||(i==na-1&&j==0))continue;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)sf(ap[i]+dx,ap[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1)}
  const fmt=(mask)=>{const d=1<<3|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=(d<<10|r)^0x5412,g=i=>((b>>>i)&1)==1;
    for(let i=0;i<=5;i++)sf(8,i,g(i));sf(8,7,g(6));sf(8,8,g(7));sf(7,8,g(8));for(let i=9;i<15;i++)sf(14-i,8,g(i));
    for(let i=0;i<8;i++)sf(size-1-i,8,g(i));for(let i=8;i<15;i++)sf(8,size-15+i,g(i));sf(8,size-8,true)};
  fmt(0);
  if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=v<<12|r;for(let i=0;i<18;i++){const c=((b>>>i)&1)==1,a=size-11+i%3,q=Math.floor(i/3);sf(a,q,c);sf(q,a,c)}}
  let k=0;for(let right=size-1;right>=1;right-=2){if(right==6)right=5;for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)==0,y=up?size-1-vert:vert;if(!F[y][x]&&k<out.length*8){M[y][x]=((out[k>>>3]>>>(7-(k&7)))&1)==1;k++}}}
  const MK=[(x,y)=>(x+y)%2==0,(x,y)=>y%2==0,(x,y)=>x%3==0,(x,y)=>(x+y)%3==0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2==0,(x,y)=>x*y%2+x*y%3==0,(x,y)=>(x*y%2+x*y%3)%2==0,(x,y)=>((x+y)%2+x*y%3)%2==0];
  const pen=m=>{let p=0;for(let pass=0;pass<2;pass++)for(let a=0;a<size;a++){let run=1;for(let b=1;b<size;b++){const c=pass?m[b][a]:m[a][b],pc=pass?m[b-1][a]:m[a][b-1];if(c==pc){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}
    for(let y=0;y<size-1;y++)for(let x=0;x<size-1;x++){const c=m[y][x];if(c==m[y][x+1]&&c==m[y+1][x]&&c==m[y+1][x+1])p+=3}
    const pa=[1,0,1,1,1,0,1,0,0,0,0],pb=[0,0,0,0,1,0,1,1,1,0,1];for(let a=0;a<size;a++)for(let b=0;b<=size-11;b++){let h1=1,h2=1,v1=1,v2=1;for(let i=0;i<11;i++){const hv=m[a][b+i]?1:0,vv=m[b+i][a]?1:0;if(hv!=pa[i])h1=0;if(hv!=pb[i])h2=0;if(vv!=pa[i])v1=0;if(vv!=pb[i])v2=0}p+=40*(h1+h2+v1+v2)}
    let dk=0;for(const r of m)for(const c of r)if(c)dk++;p+=Math.floor(Math.abs(dk*20-size*size*10)/(size*size))*10;return p};
  let best=null,bp=1e9;
  for(let mk=0;mk<8;mk++){const m=M.map((r,y)=>r.map((c,x)=>F[y][x]?c:(c!=MK[mk](x,y))));
    const save=M.map(r=>r.slice());for(let y=0;y<size;y++)for(let x=0;x<size;x++)M[y][x]=m[y][x];fmt(mk);const mm=M.map(r=>r.slice());for(let y=0;y<size;y++)for(let x=0;x<size;x++)M[y][x]=save[y][x];
    const p=pen(mm);if(p<bp){bp=p;best=mm}}
  return best;
}
export function qrCanvas(text,px=520,quiet=4){const m=qrMatrix(text),n=m.length,cs=Math.floor(px/(n+quiet*2)),W=cs*(n+quiet*2);const c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,W);g.fillStyle='#000';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])g.fillRect((x+quiet)*cs,(y+quiet)*cs,cs,cs);return c}
/* ---------- QRIS statis -> dinamis (nominal terkunci) ---------- */
export function crc16(s){let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')}
export function qrisDyn(base,amount){
  base=String(base||'').trim();if(base.length<60)throw Error('QRIS belum diisi di cfg.js');
  if(crc16(base.slice(0,-4))!==base.slice(-4).toUpperCase())throw Error('CRC QRIS tidak cocok, cek salinan QRIS di cfg.js');
  let p=base.slice(0,-8).replace('010211','010212');const a=String(Math.round(amount));if(!/^\d+$/.test(a)||+a<1)throw Error('Nominal tidak valid');
  p=p.replace(/54\d{2}\d+(?=5802ID)/,'');const i=p.indexOf('5802ID');if(i<0)throw Error('Format QRIS tidak dikenali');
  p=p.slice(0,i)+'54'+String(a.length).padStart(2,'0')+a+p.slice(i)+'6304';return p+crc16(p)}
/* ---------- Premium ---------- */
import {doc,getDoc,setDoc,updateDoc,collection,query,where,orderBy,limit,getDocs,serverTimestamp,writeBatch} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";

/* dekorasi vektor asli (bukan emoji): bentuk dasar, warna datar + kilau putih */
export const DECO={
heart:'<path d="M12 21C5 16 3 12 3 8.7A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 9 1.7C21 12 19 16 12 21z"/><ellipse cx="8" cy="8.6" rx="1.6" ry="1" fill="#fff" opacity=".7" transform="rotate(-30 8 8.6)"/>',
star:'<path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"/><circle cx="9.5" cy="8.4" r="1" fill="#fff" opacity=".7"/>',
sparkle:'<path d="M12 1.5c.8 4.7 2.8 7.7 8.5 10.5-5.7 2.8-7.7 5.8-8.5 10.5C11.2 17.8 9.2 14.8 3.5 12 9.2 9.2 11.2 6.2 12 1.5z"/>',
bow:'<path d="M12 12L3 6.5v11zM12 12l9-5.5v11z"/><circle cx="12" cy="12" r="2.6"/><path d="M10.5 14.2L8 21M13.5 14.2L16 21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="11.3" cy="11" r=".9" fill="#fff" opacity=".7"/>',
cloud:'<path d="M7 18a4.5 4.5 0 0 1-.6-9 5.5 5.5 0 0 1 10.6-1A4.6 4.6 0 0 1 17 18z"/><ellipse cx="9.5" cy="9.6" rx="2" ry="1.1" fill="#fff" opacity=".55"/>',
flower:'<circle cx="12" cy="5.5" r="3.6"/><circle cx="18.2" cy="10" r="3.6"/><circle cx="15.8" cy="17.3" r="3.6"/><circle cx="8.2" cy="17.3" r="3.6"/><circle cx="5.8" cy="10" r="3.6"/><circle cx="12" cy="12" r="3" fill="#fff" opacity=".85"/>',
strawberry:'<path d="M12 21.5C6.5 18 4.5 13.5 5.5 9.8 7 7.6 9.5 7.2 12 8.2c2.5-1 5-.6 6.5 1.6 1 3.7-1 8.2-6.5 11.7z"/><path d="M8 7c1.4-2.2 2.6-2.8 4-1.4 1.4-1.4 2.6-.8 4 1.4-2.4.6-5.6.6-8 0z" fill="#fff" opacity=".9"/><g fill="#fff" opacity=".85"><circle cx="9" cy="12" r=".8"/><circle cx="12" cy="14" r=".8"/><circle cx="15" cy="12" r=".8"/><circle cx="10.5" cy="17" r=".8"/><circle cx="13.5" cy="17" r=".8"/></g>',
leaf:'<path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z"/><path d="M5 19L15 9" fill="none" stroke="#fff" stroke-width="1.2" opacity=".7"/>',
paw:'<ellipse cx="12" cy="16" rx="5" ry="4"/><ellipse cx="5.5" cy="11" rx="2" ry="2.6"/><ellipse cx="9.5" cy="6.8" rx="2" ry="2.7"/><ellipse cx="14.5" cy="6.8" rx="2" ry="2.7"/><ellipse cx="18.5" cy="11" rx="2" ry="2.6"/>',
cat:'<path d="M4 10L5.5 2.8 10 6.2h4l4.5-3.4L20 10c1 2 1 4.6-.5 6.6C17.8 19 14.8 20 12 20s-5.8-1-7.5-3.4C3 14.6 3 12 4 10z"/><circle cx="9" cy="12.2" r="1.1" fill="#fff"/><circle cx="15" cy="12.2" r="1.1" fill="#fff"/><path d="M11 14.6h2l-1 1.1z" fill="#fff"/>',
bear:'<circle cx="5.5" cy="6" r="3"/><circle cx="18.5" cy="6" r="3"/><circle cx="12" cy="13" r="8"/><circle cx="9" cy="11.5" r="1" fill="#fff"/><circle cx="15" cy="11.5" r="1" fill="#fff"/><ellipse cx="12" cy="15.5" rx="2.4" ry="1.8" fill="#fff" opacity=".85"/>',
bunny:'<ellipse cx="8.5" cy="6" rx="2.2" ry="5"/><ellipse cx="15.5" cy="6" rx="2.2" ry="5"/><circle cx="12" cy="15" r="7"/><circle cx="9.3" cy="14" r="1" fill="#fff"/><circle cx="14.7" cy="14" r="1" fill="#fff"/><path d="M11 16.8h2l-1 1.1z" fill="#fff"/>'};
export const decoSvg=(n,c,s=20)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${c}" style="color:${c}">${DECO[n]||DECO.heart}</svg>`;
const DC={cute:['heart','cat','star'],xmas:['star','sparkle','leaf'],party:['star','sparkle','heart'],jungle:['leaf','flower','paw'],ocean:['cloud','sparkle','star'],sakura:['flower','heart','sparkle'],space:['star','sparkle'],candy:['heart','star','sparkle'],halloween:['star','paw','sparkle'],coffee:['heart','leaf','paw'],sunset:['cloud','star','sparkle'],forest:['leaf','paw','flower'],
pp:['bow','cloud','heart','strawberry','star','bear'],pl:['heart','bow','sparkle','bear','flower','cloud'],pill:['star','heart','sparkle'],plaid:['bow','flower','leaf'],mauve:['flower','bunny','sparkle'],glass:['sparkle','cloud'],kor:['cat','paw','heart'],sky:['cloud','sparkle','heart'],lk:['paw','bow','cat','heart'],bb:['star','heart','bow','sparkle'],rb:['star','heart','flower'],lc:['flower','bow','heart']};
export const dcOf=t=>DC[t.id]||['heart','star'];
const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#d06a85';
export const patUrl=t=>{if(t.pat)return 'var(--tplaid)';const d=dcOf(t),c=hex(t.ac);const pos=[[8,8,.5],[38,30,.42],[18,44,.38]];let g='';pos.forEach((q,i)=>{g+=`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]*1.1}) rotate(${i*17})" fill="${c}" opacity=".16" style="color:${c}">${DECO[d[i%d.length]]}</g>`});
return 'url("data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">${g}</svg>`)+'")'};
export const THEMES=[
 {id:'pp',n:'Pastel Bantal',t:'full',bg:'#e6d9fb',ac:'#7b5bb8',bb:'#ffd1e3',emo:['🎀','☁️','💜','🍓','⭐','🧸'],me:'#ffd1e3',th:'#dcebff',bd:'#b79de0',bw:2,r:18,tx:'#2b2140',hd:'#f3c9de'},
 {id:'pl',n:'Plush Pink',t:'full',bg:'#ffc9d9',ac:'#c2185b',bb:'#ff9fbd',emo:['🩷','🎀','✨','🧸','🌸','☁️'],me:'#ff9fbd',th:'#ffe4ec',bd:'transparent',bw:0,r:20,tx:'#6e1235',hd:'#ff9fbd'},
 {id:'pill',n:'Pill Gloss',t:'plus',bg:'#ffb3d6',ac:'#c2185b',bb:'#fff',emo:['⭐','💗','✨','🎁','🌟','💖'],me:'#fff',th:'#fff',bd:'#a58a99',bw:2,r:22,tx:'#111',hd:'#ffb3d6'},
 {id:'plaid',n:'Plaid Mint',t:'full',bg:'#eef3cf',ac:'#4f6a1f',bb:'#dbe5a6',emo:['🎀','🌼','🍃','💚','🌿','✨'],me:'#fbfbe6',th:'#fbfbe6',bd:'#a9b87a',bw:1.5,r:14,tx:'#3d4a22',hd:'#f4f8dc',pat:1},
 {id:'mauve',n:'Mauve Jepang',t:'full',bg:'#eadbe3',ac:'#8a5a73',bb:'#dcb5c7',emo:['🌸','🐇','🏯','🌙','🍡','🎐'],me:'#dcb5c7',th:'#fff',bd:'transparent',bw:0,r:12,tx:'#2b1a22',hd:'#dcb5c7'},
 {id:'glass',n:'Abu Lembut',t:'full',app:false,bg:'#55595a',ac:'#333',bb:'#2d3031',emo:['🤍','⚪','✨','🩶','☁️','🌫️'],me:'#2d3031',mt:'#fff',th:'#fff',bd:'transparent',bw:0,r:18,tx:'#111',hd:'#cfcac4'},
 {id:'kor',n:'Outline Krem',t:'plus',bg:'#fff',ac:'#6b6558',bb:'#f0ece4',emo:['🐱','🐾','🤍','☁️','🍮','🥛'],me:'#fff',th:'#fff',bd:'#6b6558',bw:2,r:22,tx:'#3b372f',hd:'#fff'},
 {id:'sky',n:'Biru Soft',t:'full',bg:'#e3f1f8',ac:'#2a7aa0',bb:'#cfe9f6',emo:['🫧','💙','🦋','☁️','✨','🐬'],me:'#cfe9f6',th:'#fff',bd:'#8cc3dc',bw:1.5,r:16,tx:'#1d3a4a',hd:'#bfe0f0'},
 {id:'lk',n:'Lilac Kitty',t:'full',bg:'#ececf4',ac:'#c2418a',bb:'#f7d6e6',emo:['🐾','🎀','🐱','💗','🧶','✨'],me:'#f7d6e6',th:'#fff',bd:'#e3b6cd',bw:1,r:16,tx:'#444',hd:'#f4f4fa'},
 {id:'bb',n:'Barbie Pink',t:'plus',bg:'#f6dbe7',ac:'#cc5b94',bb:'#e07aa8',emo:['⭐','💖','🎀','🪩','💅','✨'],me:'#d9609a',mt:'#fff',th:'#fff',bd:'transparent',bw:0,r:16,tx:'#3a1a2a',hd:'#cc5b94'},
 {id:'rb',n:'Pastel Pelangi',t:'full',bg:'#fff',ac:'#e0679c',bb:'#ffd6e6',emo:['🌈','⭐','💛','💙','💗','💚'],me:'#ffd6e6',th:'#fff2b8',bd:'#bfe0ff',bw:2,r:18,tx:'#333',hd:'#fff'},
 {id:'lc',n:'Lace Rose',t:'full',bg:'#fff4f6',ac:'#d06a85',bb:'#ffdbe4',emo:['🌷','🎀','🤍','🪽','🍓','✨'],me:'#ffdbe4',th:'#fff',bd:'#f3c6d0',bw:1,r:14,tx:'#4a2a33',hd:'#fff'},
 {id:'cute',n:'Cute',t:'full',bg:'#ffe4ee',ac:'#d6457f',bb:'#ffc2d9',emo:['🌸','🐰','💗','✨','🍓','🧸']},
 {id:'xmas',n:'Christmas',t:'full',bg:'#e3f3e6',ac:'#c1272d',bb:'#bfe3c6',emo:['🎄','❄️','🎁','⭐','🔔','⛄']},
 {id:'party',n:'Party',t:'full',bg:'#fff0bf',ac:'#7e3ff2',bb:'#ffdf80',emo:['🎉','🎈','🥳','🎊','🪩','🎂']},
 {id:'jungle',n:'Jungle',t:'full',bg:'#dcefcc',ac:'#2e7d32',bb:'#b9e19c',emo:['🌴','🦜','🐒','🍃','🦎','🌿']},
 {id:'ocean',n:'Ocean',t:'full',bg:'#d8eefc',ac:'#1769aa',bb:'#a9d8f5',emo:['🐠','🌊','🐚','🫧','🐙','🐳']},
 {id:'sakura',n:'Sakura',t:'full',bg:'#fde2ea',ac:'#c2185b',bb:'#f9b9cd',emo:['🌸','🎀','🍡','🌷','🦋','💮']},
 {id:'space',n:'Space',t:'full',bg:'#e1defc',ac:'#4527a0',bb:'#c3bcf6',emo:['🚀','🪐','⭐','🌙','👾','☄️']},
 {id:'candy',n:'Candy',t:'full',bg:'#ffe0f4',ac:'#c2188f',bb:'#ffb8e6',emo:['🍭','🍬','🧁','🍩','🍦','🍫']},
 {id:'halloween',n:'Halloween',t:'full',bg:'#ffe6cf',ac:'#e65100',bb:'#ffc999',emo:['🎃','👻','🕷️','🦇','🍬','💀']},
 {id:'coffee',n:'Coffee',t:'full',bg:'#efe1d1',ac:'#6d4c41',bb:'#dcc3a8',emo:['☕','🥐','🍪','🫖','🧋','🍰']},
 {id:'sunset',n:'Sunset',t:'full',bg:'#ffe2d1',ac:'#d84315',bb:'#ffc4a3',emo:['🌅','🌴','🍹','🏖️','🐚','🌺']},
 {id:'forest',n:'Night Forest',t:'full',bg:'#d6e8e2',ac:'#00695c',bb:'#a8d5c9',emo:['🌲','🍄','🦉','🌙','🦊','🪵']}];

export const CTPL=[['wa','WhatsApp',''],['tg','Telegram',''],['ig','Instagram',''],['tw','X / Twitter',''],['ios','iPhone','']];
export const BANIMS=[['pop','Pop'],['slide','Meluncur'],['bounce','Memantul']];
export const EANIMS=[['bounce','Memantul'],['spin','Berputar'],['pulse','Berdenyut'],['wiggle','Bergoyang']];
export const PLUS_F=['Profil ala Telegram: warna & pola emoji bergerak','4 tema (Cute, Christmas, Party, Jungle) untuk profil & chat','Emoji animasi di samping namamu','Akses Live, RVNREELS, dan badge emoji spesial','Lencana Plus'];
export const FULL_F=['Semua fitur Plus','12 tema: + Ocean, Sakura, Space, Candy, Halloween, Coffee, Sunset, Night Forest','Animasi gelembung chat (Pop, Meluncur, Memantul)','Centang Biru AEVRIX','Akses Lapak RVN (jual produk digital)','Semua paket Store, kecuali lencana Artis','Lencana Full'];
export const premTier=u=>{const p=u&&u.prem;if(!p||!p.tier)return '';if(p.until&&p.until<Date.now())return '';return p.tier==='full'?'full':p.tier==='plus'?'plus':''};
export const themeOf=(id,tier)=>{const t=THEMES.find(x=>x.id==id);if(!t)return null;if(t.t=='full'&&tier!='full')return null;return tier?t:null};
export const emoLayer=(t,n=14)=>{if(!t)return '';const d=dcOf(t),cs=[hex(t.ac),hex(t.bb==='#fff'?t.ac:t.bb)];let h='<div class="eml" aria-hidden="true">';for(let i=0;i<n;i++){const l=(i*97)%100,dl=(i*1.37)%9,du=9+(i*53%7),sz=16+(i*29%18);h+=`<i style="left:${l}%;animation-delay:-${dl}s;animation-duration:${du}s">${decoSvg(d[i%d.length],cs[i%2],sz)}</i>`}return h+'</div>'};
export function install2(X){
const {S,db,$,$$,esc,toast,errMsg,sheet,closeSheet,go,getUser,pushNotif,shrink,nv,ic,I,qd,CFG,viewHome,viewProfile,back}=X;
const rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const A={},views={};
const PD={plus:50000,full:100000,days:0};
async function prices(force){if(S.pp&&!force)return S.pp;let p={...PD};try{const c=await getDoc(doc(db,'config','pricing'));if(c.exists()){const d=c.data();if(d.premPlus>0)p.plus=d.premPlus;if(d.premFull>0)p.full=d.premFull;if(d.premDays>=0)p.days=d.premDays||0}}catch{}return S.pp=p}
const tierName=t=>t=='full'?'Full':t=='plus'?'Plus':'';
const dstr=ms=>new Date(ms).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const mine=()=>premTier(S.me);
/* ---- halaman Premium ---- */
views.premium=async function(){const t=S.tok,m=$('#main');m.innerHTML=`${back('home')}${ic('star')} AEVRIX Premium</h3></div><div class="pad"><div class="sk" style="height:200px"></div></div>`;
const pr=await prices(true);let ords=[];try{ords=(await qd(query(collection(db,'orders'),where('uid','==',S.uid),limit(30)))).map(d=>({id:d.id,...d.data()})).filter(o=>o.type=='premium').sort((a,b)=>(b.createdAt?.toMillis?.()||0)-(a.createdAt?.toMillis?.()||0))}catch{}
if(t!==S.tok)return;const cur=mine(),p=S.me.prem||{};
const fl=a=>`<ul class="pf">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const card=(k,f,pc,cls)=>`<div class="ptier ${cls}${cur==k?' on':''}"><div class="row"><b class="sp" style="font-size:18px">Premium ${tierName(k)}</b><span class="pprice">${rp(pc)}</span></div><div class="mut" style="font-size:12px;margin:2px 0 8px">${pr.days?`${pr.days} hari`:'Sekali bayar, seumur hidup'}</div>${fl(f)}<button class="btn block" data-act="pbuy" data-t="${k}" ${cur=='full'&&k=='plus'?'disabled':''}>${cur==k?'Perpanjang / bayar lagi':cur=='full'&&k=='plus'?'Sudah Full':'Beli '+tierName(k)}</button></div>`;
const pend=ords.find(o=>o.status=='pending');
m.innerHTML=`${back('home')}${ic('star')} AEVRIX Premium</h3></div><div class="pad">
<div class="phero"><div class="phs">★</div><b>Tampil beda, fitur lebih lengkap</b><span>Tema profil &amp; chat, emoji animasi, dan akses semua paket.</span></div>
${cur?`<div class="card pad" style="margin:10px 0"><b>Status: Premium ${tierName(cur)} aktif</b><div class="mut" style="font-size:12px">${p.until?'Sampai '+dstr(p.until):'Seumur hidup'}</div></div>`:''}
${pend?`<div class="card pad pwait">${ic('clock')} Pembayaran ${tierName(pend.tier)} (${rp(pend.amountRp)}) sedang diverifikasi admin. Biasanya tidak lama.</div>`:''}
<div class="ptiers">${card('plus',PLUS_F,pr.plus,'plus')}${card('full',FULL_F,pr.full,'full')}</div>
${cur?`<div class="card pad" style="margin:12px 0"><b>Atur tampilan Premium</b><div id="pset"></div></div>`:''}
<div class="card pad" style="margin:12px 0"><b>Cara bayar</b><ol class="mut" style="margin:6px 0 0 18px;font-size:13px;line-height:1.5"><li>Pilih paket, lalu scan QRIS dengan e-wallet/m-banking apa pun.</li><li>Nominal sudah terkunci (ada kode unik di belakang).</li><li>Setelah bayar, foto/screenshot bukti lalu kirim di sini bersama nomor referensi dan jam bayar.</li><li>Admin mencocokkan nominal, jam, nomor referensi, dan nama penerima (<b>${esc(CFG.QRIS_MERCHANT||'')}</b>). Fitur aktif setelah disetujui.</li></ol></div>
${ords.length?`<div class="card pad" style="margin:12px 0"><b>Riwayat pembayaran</b>${ords.slice(0,6).map(o=>`<div class="row" style="padding:8px 0;border-top:1px solid var(--line,#e4eaf5)"><div class="sp"><b>${tierName(o.tier)}</b> · ${rp(o.amountRp)}<div class="mut" style="font-size:11px">${o.createdAt?.toMillis?dstr(o.createdAt.toMillis()):''}${o.reason?' · '+esc(o.reason):''}</div></div><span class="pill ${o.status=='approved'?'b':''}">${o.status=='approved'?'Disetujui':o.status=='rejected'?'Ditolak':'Menunggu'}</span></div>`).join('')}</div>`:''}</div>`;
if(cur)premSettings()};
function premSettings(){const el=$('#pset');if(!el)return;const u=S.me,tier=mine();
el.innerHTML=`<div class="un" style="margin-top:8px">Tema profil</div><div class="tgrid">${THEMES.map(t=>{const lock=t.t=='full'&&tier!='full';return `<button class="tcell ${u.ptp==t.id?'on':''}${lock?' lock':''}" data-act="ptheme" data-k="ptp" data-id="${t.id}" style="background:${t.bg}"><span>${decoSvg(dcOf(t)[0],t.ac,22)}</span><b style="color:${t.ac}">${t.n}</b>${lock?'<i>Full</i>':''}</button>`}).join('')}<button class="tcell ${!u.ptp?'on':''}" data-act="ptheme" data-k="ptp" data-id=""><span>⛔</span><b>Polos</b></button></div>
<div class="un" style="margin-top:12px">Emoji animasi di namamu</div><div class="row" style="flex-wrap:wrap;gap:8px"><input id="pe_e" maxlength="4" value="${esc((u.pemo||{}).e||'')}" placeholder="🔥" style="width:80px;text-align:center;font-size:20px"><select id="pe_a">${EANIMS.map(([k,l])=>`<option value="${k}" ${((u.pemo||{}).a||'bounce')==k?'selected':''}>${l}</option>`).join('')}</select><button class="btn sm" data-act="pemo">Simpan</button></div>`}
A.ptheme=async e=>{const k=e.dataset.k,id=e.dataset.id;if(id){const t=THEMES.find(x=>x.id==id);if(t.t=='full'&&mine()!='full')return toast('Tema ini khusus Premium Full')}
try{await updateDoc(doc(db,'users',S.uid),{[k]:id||''});S.me[k]=id||'';premSettings();toast('Tema disimpan')}catch(x){toast(errMsg(x))}};
A.pemo=async()=>{const e=($('#pe_e').value||'').trim(),a=$('#pe_a').value;try{await updateDoc(doc(db,'users',S.uid),{pemo:e?{e,a}:{}});S.me.pemo=e?{e,a}:{};toast('Emoji disimpan')}catch(x){toast(errMsg(x))}};
/* ---- alur beli: QRIS dinamis -> bukti ---- */
const DRAFT='aev_pdraft';
const ld=()=>{try{return JSON.parse(localStorage.getItem(DRAFT)||'null')}catch{return null}},sd=d=>{try{d?localStorage.setItem(DRAFT,JSON.stringify(d)):localStorage.removeItem(DRAFT)}catch{}};
A.pbuy=async e=>{const tk=e.dataset.t,pr=await prices();let d=ld();if(!d||d.tier!=tk||d.uid!=S.uid||Date.now()-d.at>30*60000){const base=tk=='full'?pr.full:pr.plus,code=10+Math.floor(Math.random()*89);d={uid:S.uid,tier:tk,base,code,amt:base+code,at:Date.now()};sd(d)}showQR(d)};
let qt=null;
function showQR(d){let img='',err='';try{img=qrCanvas(qrisDyn(CFG.QRIS,d.amt),560).toDataURL()}catch(x){err=x.message}
sheet(`<h3>Bayar Premium ${tierName(d.tier)}</h3>${err?`<div class="card pad" style="background:#fdecec">${esc(err)}</div>`:`<div class="qrbox"><img src="${img}" alt="QRIS" id="qrimg"></div><div class="c"><div class="pamt">${rp(d.amt)}</div><div class="mut" style="font-size:12px">${rp(d.base)} + kode unik ${d.code}. Bayar <b>tepat</b> nominal ini.</div><div class="mut" style="font-size:12px;margin-top:4px">Penerima: <b>${esc(CFG.QRIS_MERCHANT||'')}</b></div><div id="qcd" class="pill" style="margin-top:8px"></div></div>
<div class="row" style="gap:8px;margin-top:12px"><button class="btn soft block" data-act="pqrsave">Simpan QR</button><button class="btn block" data-act="pproof">Saya sudah bayar</button></div>`}<p class="mut" style="font-size:12px;margin:10px 0 0">Scan dengan e-wallet atau m-banking yang mendukung QRIS. QR berlaku 30 menit.</p>`);
clearInterval(qt);const tick=()=>{const el=$('#qcd');if(!el){clearInterval(qt);return}const r=d.at+30*60000-Date.now();if(r<=0){el.textContent='QR kedaluwarsa, buat ulang';sd(null);clearInterval(qt);return}el.textContent='Berlaku '+Math.floor(r/60000)+':'+String(Math.floor(r/1000)%60).padStart(2,'0')};tick();qt=setInterval(tick,1000)}
A.pqrsave=()=>{const i=$('#qrimg');if(!i)return;const a=document.createElement('a');a.href=i.src;a.download='QRIS-AEVRIX.png';a.click()};
let pf=null;
A.pproof=()=>{const d=ld();if(!d)return toast('Pesanan kedaluwarsa, pilih paket lagi');clearInterval(qt);pf=null;const dn=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16);
sheet(`<h3>Kirim bukti bayar</h3><p class="mut" style="margin:0 0 8px;font-size:13px">Paket ${tierName(d.tier)} · ${rp(d.amt)}. Isi sesuai yang tertera di bukti pembayaranmu.</p>
<label>Nomor referensi / ID transaksi</label><input id="pp_ref" maxlength="40" placeholder="contoh: 2412161234567"><label>Tanggal &amp; jam bayar</label><input id="pp_t" type="datetime-local" value="${dn}"><label>Foto / screenshot bukti</label><input id="pp_f" type="file" accept="image/*"><img id="pp_pv" class="pprev" hidden alt="">
<div class="card pad" style="margin:10px 0;font-size:12px">Bukti harus menunjukkan: nominal <b>${rp(d.amt)}</b>, nama penerima <b>${esc(CFG.QRIS_MERCHANT||'')}</b>, tanggal &amp; jam, dan nomor referensi.</div><button class="btn block" data-act="psend">Kirim bukti</button><button class="btn soft block" style="margin-top:8px" data-act="pbuy" data-t="${d.tier}">Kembali ke QR</button>`);
$('#pp_f').addEventListener('change',async ev=>{const f=ev.target.files[0];if(!f)return;try{let u=await shrink(f,1100,.72);if(u.length>420000)u=await shrink(f,800,.6);if(u.length>440000)throw Error('Foto terlalu besar, coba screenshot lain');pf=u;const im=$('#pp_pv');im.src=u;im.hidden=false}catch(x){toast(errMsg(x))}})};
A.psend=async()=>{const d=ld();if(!d)return toast('Pesanan kedaluwarsa');const ref=($('#pp_ref').value||'').trim(),tv=$('#pp_t').value;
if(ref.length<6)return toast('Isi nomor referensi (min. 6 karakter)');if(!tv)return toast('Isi tanggal & jam bayar');if(!pf)return toast('Lampirkan foto bukti');
const paid=new Date(tv).getTime();if(paid<d.at-5*60000)return toast('Jam bayar lebih awal dari saat kamu membuat QR');if(paid>Date.now()+5*60000)return toast('Jam bayar tidak boleh di masa depan');
const b=$('[data-act=psend]');b.disabled=true;
try{await setDoc(doc(collection(db,'orders')),{uid:S.uid,username:S.me.username,type:'premium',tier:d.tier,title:'Premium '+tierName(d.tier),amountRp:d.amt,code:d.code,ref,paidAt:paid,merchant:CFG.QRIS_MERCHANT||'',proof:pf,status:'pending',createdAt:serverTimestamp()});sd(null);pf=null;
sheet(`<div class="c" style="padding:10px 0"><div style="font-size:42px">✅</div><h3>Bukti terkirim</h3><p class="mut">Admin akan mencocokkan nominal, jam, nomor referensi, dan nama penerima. Premium aktif setelah disetujui.</p><button class="btn block" data-act="closesheet">Oke</button></div>`);if(S.view=='premium')views.premium()}catch(x){b.disabled=false;toast(errMsg(x))}};
A.closesheet=()=>closeSheet();
/* ---- admin ---- */
const ordCheck=(o,all)=>{const w=[];if(!o.proof)w.push('Tanpa foto bukti');const c=o.createdAt?.toMillis?.()||0;if(o.paidAt&&c&&o.paidAt<c-30*60000)w.push('Jam bayar jauh sebelum pesanan');if(o.paidAt&&c&&o.paidAt>c+10*60000)w.push('Jam bayar setelah dikirim');if(all.some(x=>x.id!=o.id&&x.ref&&x.ref===o.ref))w.push('Nomor referensi dipakai pesanan lain');return w};
async function adminPrem(ad){const pr=await prices(true);let ords=(await qd(query(collection(db,'orders'),where('type','==','premium'),limit(200)))).map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.toMillis?.()||0)-(a.createdAt?.toMillis?.()||0));S.pord=Object.fromEntries(ords.map(o=>[o.id,o]));
let act=[];try{act=(await qd(query(collection(db,'users'),where('prem.tier','in',['plus','full']),limit(100)))).map(d=>({uid:d.id,...d.data()}))}catch{}
const pend=ords.filter(o=>o.status=='pending'),done=ords.filter(o=>o.status!='pending').slice(0,15);
const row=o=>{const w=ordCheck(o,ords);return `<div class="card pad pord"><div class="row"><div class="sp"><b>@${esc(o.username)}</b> · Premium ${tierName(o.tier)}<div class="mut" style="font-size:12px">Nominal harus <b>${rp(o.amountRp)}</b> · ref <b>${esc(o.ref||'-')}</b> · jam bayar ${o.paidAt?new Date(o.paidAt).toLocaleString('id-ID'):'-'}</div><div class="mut" style="font-size:11px">Dikirim ${o.createdAt?.toMillis?new Date(o.createdAt.toMillis()).toLocaleString('id-ID'):'-'}</div></div></div>${o.proof?`<img class="pprev" src="${esc(o.proof)}" data-act="pzoom" alt="Bukti">`:''}${w.length?`<div class="pwarn">${w.map(x=>'⚠ '+esc(x)).join('<br>')}</div>`:''}<div class="chk">Cek di bukti: nominal ${rp(o.amountRp)} · penerima ${esc(o.merchant||CFG.QRIS_MERCHANT||'')} (Way Kanan) · jam &amp; nomor referensi cocok</div>${o.status=='pending'?`<div class="row" style="gap:8px;margin-top:8px"><button class="btn sm" data-act="x_pok" data-id="${o.id}">Setujui</button><button class="btn sm soft" data-act="x_prej" data-id="${o.id}">Tolak</button></div>`:`<div class="mut" style="margin-top:6px">${o.status=='approved'?'Disetujui':'Ditolak'}${o.reason?': '+esc(o.reason):''}</div>`}</div>`};
ad.innerHTML=`<div class="card pad"><b>Harga Premium</b><p class="mut" style="margin:2px 0 8px;font-size:12px">Bisa diubah kapan saja. Berlaku untuk pembelian berikutnya.</p><div class="row" style="flex-wrap:wrap;gap:8px"><label class="sp" style="min-width:120px">Plus (Rp)<input id="pr_p" type="number" min="1000" value="${pr.plus}"></label><label class="sp" style="min-width:120px">Full (Rp)<input id="pr_f" type="number" min="1000" value="${pr.full}"></label><label class="sp" style="min-width:120px">Durasi (hari, 0 = seumur hidup)<input id="pr_d" type="number" min="0" value="${pr.days}"></label></div><div style="height:8px"></div><button class="btn sm" data-act="x_psave">Simpan harga</button></div>
<h3 style="margin:16px 0 6px">Menunggu verifikasi (${pend.length})</h3>${pend.map(row).join('')||'<div class="card pad mut c">Tidak ada pembayaran menunggu.</div>'}
<h3 style="margin:16px 0 6px">Premium aktif (${act.length})</h3>${act.map(u=>`<div class="card pad row"><div class="sp"><b>@${esc(u.username)}</b> · ${tierName(u.prem.tier)}<div class="mut" style="font-size:11px">${u.prem.until?'sampai '+dstr(u.prem.until):'seumur hidup'}</div></div><button class="btn sm soft" data-act="x_prevoke" data-id="${u.uid}">Cabut</button></div>`).join('')||'<div class="card pad mut c">Belum ada.</div>'}
<h3 style="margin:16px 0 6px">Riwayat terbaru</h3>${done.map(row).join('')||'<div class="mut">-</div>'}`}
A.pzoom=e=>{const o=document.createElement('div');o.className='ov';o.style.zIndex=400;o.innerHTML=`<div style="position:relative;max-width:96vw;max-height:92vh;overflow:auto;margin:auto"><img src="${esc(e.src||e.getAttribute('src'))}" style="max-width:100%;display:block;border-radius:12px"></div>`;o.addEventListener('click',()=>o.remove());document.body.appendChild(o)};
A.x_psave=async()=>{const p=Math.floor(+$('#pr_p').value),f=Math.floor(+$('#pr_f').value),d=Math.floor(+$('#pr_d').value);if(!(p>=1000&&f>=1000)||d<0)return toast('Isi harga yang benar');await setDoc(doc(db,'config','pricing'),{premPlus:p,premFull:f,premDays:d},{merge:true});S.pp=null;toast('Harga disimpan')};
A.x_pok=async e=>{const o=S.pord[e.dataset.id];if(!o)return;const ur=doc(db,'users',o.uid),us=await getDoc(ur);if(!us.exists())return toast('Pengguna tidak ada');const u=us.data(),pr=await prices(),days=pr.days;
const now=Date.now(),old=u.prem&&u.prem.tier&&(!u.prem.until||u.prem.until>now)?u.prem:null,base=old&&old.until?old.until:now,until=days>0?base+days*864e5:0;
const tier=o.tier=='full'||(old&&old.tier=='full')?'full':'plus';
const up={prem:{tier,since:(old&&old.since)||now,until},perks:{...(u.perks||{}),live:true,reels:true,emoji:true}};if(tier=='full'){up.verified=true;up.affiliate=true}
const b=writeBatch(db);b.update(ur,up);b.update(doc(db,'orders',o.id),{status:'approved',by:S.uid,decidedAt:serverTimestamp()});await b.commit();
try{pushNotif(o.uid,'order','Premium '+tierName(tier)+' aktif! Selamat menikmati ✨')}catch{}delete S.users[o.uid];toast('Disetujui');adminPrem($('#ad'))};
A.x_prej=async e=>{const o=S.pord[e.dataset.id];if(!o)return;const why=prompt('Alasan penolakan (dilihat pengguna):','Bukti tidak sesuai');if(why===null)return;await updateDoc(doc(db,'orders',o.id),{status:'rejected',reason:why.slice(0,120),by:S.uid,decidedAt:serverTimestamp()});try{pushNotif(o.uid,'order','Pembayaran Premium ditolak: '+why.slice(0,80))}catch{}adminPrem($('#ad'))};
A.x_prevoke=async e=>{if(!confirm('Cabut Premium pengguna ini?'))return;await updateDoc(doc(db,'users',e.dataset.id),{prem:{}});delete S.users[e.dataset.id];adminPrem($('#ad'))};
/* ---- dekorasi profil, chat, nama ---- */
async function decorateProfile(uid){const u=await getUser(uid||S.uid);const tier=premTier(u),t=themeOf(u.ptp,tier);const ban=$('#main .ban'),pi=$('#main .pinfo');if(!ban)return;
if(t){ban.dataset.th=t.id;ban.classList.add('ptb');ban.style.setProperty('--pbg',t.bg);ban.style.setProperty('--pac',t.ac);ban.insertAdjacentHTML('afterbegin',emoLayer(t,16));if(pi){pi.classList.add('ptp');pi.dataset.th=t.id;pi.style.setProperty('--pb',t.bb);pi.style.setProperty('--pac',t.ac);pi.style.setProperty('--pbg',t.bg)}}}
const wrapProf=()=>{const o=FXv.profile;FXv.profile=async function(a){await (o||viewProfile).apply(this,arguments);await decorateProfile(a)}};
let FXv=null;
const quick=()=>`<div class="qrow"><button class="qchip" data-act="go" data-v="premium"><span>★</span>Premium</button><button class="qchip" data-act="go" data-v="support"><span>🎧</span>Service Center</button><button class="qchip" data-act="go" data-v="music"><span>🎵</span>Lagu Artis</button></div>`;

const CT_TIER=()=>premTier(S.me);
function chatFx(pf,ms){const tr=CT_TIER(),tp=CTPL.find(x=>x[0]==(pf&&pf.tp));const okT=tp&&(!tp[2]||tr);const id=okT&&tp[0]!='wa'?tp[0]:'';delete ms.dataset.tpx;delete document.body.dataset.ctpx;ms.dataset.tp=id;if(id)document.body.dataset.ctp=id;else delete document.body.dataset.ctp;ms.querySelector(':scope > .ctfx')?.remove();ms.classList.remove('pa-pop','pa-slide','pa-bounce');ms.style.removeProperty('--pbm');
const tier=CT_TIER(),t=pf&&pf.pt?themeOf(pf.pt,tier):null;if(!t)return;
const rt=document.documentElement.style;if(t.me){ms.dataset.tp='';ms.dataset.tpx=t.id;document.body.dataset.ctpx=t.id;const v={'--tbg':t.bg,'--tme':t.me,'--tth':t.th,'--tbd':t.bd,'--tbw':t.bw+'px','--tr':t.r+'px','--ttx':t.tx,'--tmt':t.mt||t.tx,'--thd':t.hd};for(const k in v)rt.setProperty(k,v[k]);ms.style.backgroundImage=patUrl(t)}else{delete ms.dataset.tpx;delete document.body.dataset.ctpx}
ms.style.backgroundColor=t.bg;ms.style.backgroundImage=patUrl(t);ms.style.borderRadius='14px';ms.style.padding='10px 8px';ms.style.position='relative';ms.style.setProperty('--pbm',t.bb);ms.style.setProperty('--pac',t.ac);
ms.insertAdjacentHTML('afterbegin',emoLayer(t,12).replace('class="eml"','class="eml ctfx"'));
if(tier=='full'&&pf.pa&&['pop','slide','bounce'].includes(pf.pa))ms.classList.add('pa-'+pf.pa)}
A.ptsel=async e=>{const R=S.rt;if(!R)return;const id=e.dataset.i,t=THEMES.find(x=>x.id==id);const tier=CT_TIER();if(!t||!(tier=='full'||(tier=='plus'&&t.t=='plus'))){toast('Tema ini khusus Premium '+(t&&t.t=='full'?'Full':''));return go('premium')}
S.cpref=S.cpref||{};const n={...(S.cpref[R.cid]||{}),pt:id==='none'?null:id};if(!n.pt)delete n.pt;S.cpref[R.cid]=n;try{await setDoc(doc(db,'users',S.uid,'chatPrefs',R.cid),n)}catch(x){toast(errMsg(x))}chatFx(n,$('#ms'));$$('.ptc').forEach(b=>b.classList.toggle('on',b==e))};
A.pasel=async e=>{const R=S.rt;if(!R)return;if(CT_TIER()!='full'){toast('Animasi bubble khusus Premium Full');return go('premium')}
const n={...(S.cpref?.[R.cid]||{})};if(e.dataset.a)n.pa=e.dataset.a;else delete n.pa;S.cpref[R.cid]=n;try{await setDoc(doc(db,'users',S.uid,'chatPrefs',R.cid),n)}catch(x){toast(errMsg(x))}chatFx(n,$('#ms'));$$('.pac').forEach(b=>b.classList.toggle('on',b==e))};
A.tpsel=async e=>{const R=S.rt;if(!R)return;const id=e.dataset.i,t=CTPL.find(x=>x[0]==id);if(t[2]&&!CT_TIER()){toast('Template ini khusus Premium');return go('premium')}
const n={...(S.cpref?.[R.cid]||{}),tp:id};S.cpref=S.cpref||{};S.cpref[R.cid]=n;try{await setDoc(doc(db,'users',S.uid,'chatPrefs',R.cid),n)}catch(x){toast(errMsg(x))}chatFx(n,$('#ms'));$$('.tpc').forEach(b=>b.classList.toggle('on',b==e))};
function cthmAdd(){const sh=$('#sheet');if(!sh||$('.ptcw',sh))return;const R=S.rt,pf=S.cpref?.[R?.cid]||{},tier=CT_TIER();
const h=`<div class="ptcw"><div class="un" style="margin-top:12px">Template chat</div><div class="tpg">${CTPL.map(([k,n,l])=>`<button class="tpc ${(pf.tp||'wa')==k?'on':''}" data-act="tpsel" data-i="${k}"><i class="tpv tp-${k}"><b></b><b></b></i><small>${n}${l&&!tier?' 🔒':''}</small></button>`).join('')}</div><div class="un" style="margin-top:12px">★ Tema Premium ${tier?'':'(terkunci)'}</div><div class="tgrid">${THEMES.map(t=>{const lock=!(tier=='full'||(tier=='plus'&&t.t=='plus'));return `<button class="tcell ptc ${pf.pt==t.id?'on':''}" data-act="ptsel" data-i="${t.id}" style="background:${t.bg};color:${t.ac}"><span style="font-size:20px">${decoSvg(dcOf(t)[0],t.ac,22)}</span><small>${t.n}${lock?' 🔒':''}</small></button>`}).join('')}</div>
<div class="un" style="margin-top:10px">Animasi bubble ${tier=='full'?'':'(Premium Full)'}</div><div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm soft pac ${pf.pa?'':'on'}" data-act="pasel">Mati</button>${BANIMS.map(([k,n])=>`<button class="btn sm soft pac ${pf.pa==k?'on':''}" data-act="pasel" data-a="${k}">${n}</button>`).join('')}</div></div>`;
const b=sh.querySelector('[data-act="ctsave"]');if(b)b.insertAdjacentHTML('beforebegin',h)}
function applyApp(){const b=document.body;const tr=premTier(S.me),t=S.me?themeOf(S.me.ptp,tr):null;if(!t||tr!='full'||t.app===false){delete b.dataset.app;return}
b.dataset.app=t.id;const r=document.documentElement.style;r.setProperty('--aac',t.ac);r.setProperty('--abgc',t.bg);r.setProperty('--ahd',t.hd||t.bb);r.setProperty('--abgi',patUrl(t))}
function hook(FX){FXv=FX.views;wrapProf();
const oh=FXv.home||viewHome;FXv.home=async function(){await oh.apply(this,arguments);const m=$('#main');if(m&&S.view=='home'&&!$('.qrow',m))m.insertAdjacentHTML('afterbegin',quick())};
const os=FXv.settings;if(os)FXv.settings=async function(){await os.apply(this,arguments);const m=$('#main');if(m&&S.view=='settings'&&!$('.pset-card',m)){const c=mine();m.insertAdjacentHTML('afterbegin',`<div class="card pad pset-card" data-act="go" data-v="premium" style="cursor:pointer;margin:10px 12px"><div class="row"><span style="font-size:22px">★</span><div class="sp"><b>AEVRIX Premium${c?' · '+tierName(c):''}</b><div class="mut" style="font-size:12px">${c?'Atur tema & emoji animasi':'Tema profil & chat, emoji animasi, semua paket'}</div></div><span class="mut">›</span></div></div>`)}}}
const nameX=u=>{const t=premTier(u);if(!t)return '';const e=u.pemo&&u.pemo.e;return `<span class="pbd ${t}" title="Premium ${tierName(t)}">★</span>${e?`<span class="aemo a-${esc((u.pemo.a||'bounce'))}">${esc(e)}</span>`:''}`};
return {ACT:A,applyApp,chatFx,cthmAdd,views,hook,nameX,adminPrem,decorateProfile,quick,prices,mine,premTier,themeOf,emoLayer,THEMES,BANIMS,tierName}}
