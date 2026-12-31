// Login cukup username, tanpa password. Nilai tiap username dipisah di browser, dan ikut ke perangkat lain lewat Firestore kalau PROYEK sudah diisi.
const akun=(()=>{const PROYEK='',L=localStorage;
 // Semua tempat nilai: kunci dan jumlah riwayat yang disimpan di browser.
 const SEMUA={skdlat1:300,skdbank1:300,...Object.fromEntries([1,2,3,4,5].map(n=>[`skd0${n}-v1`,50]))};
 const baca=k=>{try{return JSON.parse(L.getItem(k))}catch{return null}},daftar=k=>{const a=baca(k);return Array.isArray(a)?a.filter(h=>h&&h.at>0):[]};
 // Dua riwayat digabung menurut waktu mulai; kalau sama, yang paling akhir dikerjakan yang dipakai.
 const gabung=(a,b)=>{const m=new Map(a.map(h=>[h.at,h]));for(const h of b){const o=m.get(h.at);if(!o||(o.done||0)<(h.done||0))m.set(h.at,h)}return[...m.values()].sort((x,y)=>y.at-x.at)};
 let nama=null;try{nama=L.getItem('nama')}catch{}
 const k=(x,n=nama)=>n?`u:${n}:${x}`:x;
 // Nilai yang dibuat sebelum login masuk ke username ini. Aslinya tetap disimpan sebagai arsip.
 const ambil=()=>{if(!nama)return;for(const x in SEMUA)try{
  const r=daftar(x+'-r');if(r.length){L.setItem(k(x)+'-r',JSON.stringify(gabung(daftar(k(x)+'-r'),r).slice(0,SEMUA[x])));L.setItem(`arsip:${x}-r`,JSON.stringify(gabung(daftar(`arsip:${x}-r`),r)));L.removeItem(x+'-r')}
  const s=L.getItem(x);if(s){L.setItem(L.getItem(k(x))?'arsip:'+x:k(x),s);L.removeItem(x)}}catch{}};
 ambil();
 const url=(n,x='')=>`https://firestore.googleapis.com/v1/projects/${PROYEK}/databases/(default)/documents/u/${n}/h${x}`;
 const kirim=async(x,h)=>{if(!PROYEK||!nama)return;const r=await fetch(url(nama,`/${x}-${h.at}`),{method:'PATCH',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{done:{integerValue:String(h.done)},d:{stringValue:JSON.stringify(h)}}})});if(!r.ok)throw r.status};
 // Ambil semua nilai username ini, gabungkan ke browser, lalu kirim yang belum ada di sana.
 const sinkron=async()=>{if(!PROYEK||!nama)return;const C={};let t='';
  do{const r=await fetch(url(nama,`?pageSize=300${t&&'&pageToken='+encodeURIComponent(t)}`));if(!r.ok)throw r.status;const j=await r.json();
   for(const d of j.documents||[]){const id=d.name.split('/').pop(),x=id.slice(0,id.lastIndexOf('-'));if(SEMUA[x])try{const h=JSON.parse(d.fields.d.stringValue);if(h&&h.at>0)(C[x]??=[]).push(h)}catch{}}t=j.nextPageToken||''}while(t);
  const kurang=[];for(const x in SEMUA){const a=daftar(k(x)+'-r'),b=C[x]||[],m=new Map(b.map(h=>[h.at,h.done||0]));if(b.length)L.setItem(k(x)+'-r',JSON.stringify(gabung(a,b).slice(0,SEMUA[x])));for(const h of a)if(!(m.get(h.at)>=h.done))kurang.push([x,h])}
  for(const[x,h]of kurang)await kirim(x,h)};
 const masuk=n=>{L.setItem('nama',n);location.reload()};
 const f=document.getElementById('akun');
 if(f){if(nama){f.innerHTML='<b></b><button>Ganti</button>';f.firstChild.textContent=nama;f.onsubmit=e=>{e.preventDefault();L.removeItem('nama');location.reload()}}
  else{const dulu=[...new Set(Object.keys(L).filter(x=>x.startsWith('u:')).map(x=>x.split(':')[1]))];
   f.innerHTML='<input name="username" placeholder="Username" aria-label="Username" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" required list="dulu"><datalist id="dulu"></datalist><button>Masuk</button>';
   f.querySelector('datalist').append(...dulu.map(n=>new Option(n)));const i=f.username;i.oninput=()=>i.setCustomValidity('');
   f.onsubmit=e=>{e.preventDefault();const n=i.value.trim().toLowerCase().replace(/\s+/g,'_');if(/^[a-z0-9][a-z0-9_-]{1,19}$/.test(n))return masuk(n);i.setCustomValidity('Pakai huruf atau angka, minimal 2.');i.reportValidity()}}}
 return{nama,k,kirim,sinkron}})();
