{
// S: sesi berjalan. mode k = kilat atau materi (dibahas langsung), s = satu subtes (pakai waktu). idx = nomor soal di soal.json.
const $=i=>document.getElementById(i),H='ABCDE',B=window.BANK,KU=B?B.kunci:'skdlat1',KEY=akun.k(KU),SEC={TWK:[0,30,65,150,25,'Tes Wawasan Kebangsaan'],TIU:[30,65,80,175,45,'Tes Intelegensia Umum'],TKP:[65,110,166,225,30,'Tes Karakteristik Pribadi']};
// Halaman bank/ memakai layar yang sama dengan soal, kunci nilai, dan halaman depan sendiri (window.BANK).
if(B)for(const k in B.batas)[SEC[k][0],SEC[k][1]]=B.batas[k];
const JML=SEC.TKP[1];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),fmt=ms=>{const s=Math.max(0,Math.ceil(ms/1e3));return[s/60|0,s%60].map(n=>String(n).padStart(2,'0')).join(':')},mnt=ms=>{const s=Math.round(ms/1e3);return s<60?s+' detik':(s/60|0)+' menit'+(s%60?' '+s%60+' detik':'')};
// Patokan waktu kilat per soal (ms), kira-kira sama dengan jatah satu subtes.
const PACE={TWK:48e3,TIU:78e3,TKP:42e3},used=()=>S.dur.reduce((a,b)=>a+b,0)+(S.ans[S.cur]<0?Date.now()-since:0);
let Q=[],S=null,pick=-1,since=0,tick=0,db=null,hist=[],mt=0,mat={};
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{return null}},put=()=>ls(KEY,S);
const show=v=>{for(const i of['awal','ujian','hasil'])$(i).hidden=i!==v;$('bar').hidden=v!=='ujian';scrollTo(0,0)};
const say=t=>{$('msg').textContent=t;$('msg').hidden=false;clearTimeout(mt);mt=setTimeout(()=>$('msg').hidden=true,3500)};
const ask=(h,p,y,n,f)=>{$('dh').textContent=h;$('dp').textContent=p;$('dy').textContent=y;$('dn').textContent=n;$('dy').onclick=()=>{$('dlg').close();f()};$('dn').onclick=()=>$('dlg').close();$('dlg').showModal()};
const calm=matchMedia('(prefers-reduced-motion: reduce)');
// Angka naik dari 0. Langsung angka akhir kalau animasi dimatikan atau tab tidak terlihat.
const naik=(el,v)=>{if(calm.matches||document.hidden||!v){el.textContent=v;return}const t0=performance.now(),f=t=>{const x=Math.max(0,Math.min(1,(t-t0)/700));el.textContent=Math.round(v*(1-(1-x)**3));x<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
const main=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};
const pesta=()=>{if(calm.matches)return;const d=document.createElement('div');d.className='pesta';d.setAttribute('aria-hidden','true');d.innerHTML=Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;--x:${(Math.random()*160-80)|0}px;--r:${(Math.random()*720)|0}deg;animation-delay:${Math.random()*.5}s;background:var(--${['g','o','ink'][i%3]})"></i>`).join('');document.body.append(d);setTimeout(()=>d.remove(),3200)};
const pts=(i,a)=>a<0?0:Q[i].p?Q[i].p[a]:a===Q[i].k?5:0,range=(a,b)=>Array.from({length:b-a},(_,i)=>a+i),mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const body=q=>(q.t?`<div class="t">${esc(q.t)}</div>`:'')+`<p class="q">${esc(q.q)}</p>`+(q.tb?`<table>${q.tb.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table><p class="q">${esc(q.q2)}</p>`:'')+(q.seq?`<div class="fr">${q.seq.map(s=>`<div>${s}</div>`).join('')}<div>?</div></div>`:'')+(q.ana?`<div class="fr"><div>${q.ana[0]}</div><em>:</em><div>${q.ana[1]}</div><em>=</em><div>${q.ana[2]}</div><em>:</em><div>?</div></div>`:'')+(q.mat?`<div class="mx">${q.mat.map(s=>`<div>${s}</div>`).join('')}<div>?</div></div>`:'');
const opt=(q,j)=>q.fig?q.o[j]:`<span>${esc(q.o[j])}</span>`,tag=(q,j,y)=>[q.p?q.p[j]+' poin':j===q.k?'Kunci':'',j===y?'jawaban lu':''].filter(Boolean).join(', ');
const why=q=>`<p>${esc(q.x)}</p>`+cocok(q)+(q.src?`<p class="sm">Sumber: ${q.src.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(', ')}</p>`:'');
// Jawaban terakhir tiap soal, dari semua latihan. Yang kosong tidak dihitung.
const seen=()=>{const m=Array(JML).fill(-1);for(const h of[...hist].sort((a,b)=>a.done-b.done))h.idx.forEach((n,i)=>{if(h.ans[i]>=0)m[n]=h.ans[i]});return m};
const WARNA={TWK:['#c93725','#fff'],TIU:['#191c3d','#fff'],TKP:['#0f766c','#fff']};
// Bank soal: satu baris per materi kisi-kisi, dengan persen kecocokannya.
const daftar=st=>{$('bank').innerHTML=Object.entries(SEC).map(([k,[a,b,,,,judul]])=>{const M={};range(a,b).forEach(n=>(M[Q[n].m]??=[]).push(n));return`<section class="bk" style="--ak:${WARNA[k][0]}"><h2>${judul}</h2>${Object.entries(M).map(([m,L])=>{const id=k+m,c=Math.round(L.reduce((s,n)=>s+Q[n].c,0)/L.length);mat[id]=[k,m,L];return`<button data-m="${esc(id)}" aria-label="${esc(m)}, cocok ${c}% dengan kisi-kisi, ${L.filter(n=>st(n)==='y').length} dari ${L.length} poin penuh"><b>${esc(m)}</b><span class="sqs">${L.map(n=>`<i class="sq ${st(n)}"></i>`).join('')}</span><span class="ps">${c}%</span></button>`}).join('')}<button class="gel" data-k="${k}">10 soal campur</button></section>`}).join('');riwayat()};
const riwayat=()=>{$('riw').hidden=!hist.length;$('hs').innerHTML=hist.slice(0,12).map((h,i)=>`<div><span>${esc(new Date(h.at).toLocaleDateString('id-ID',{day:'numeric',month:'short'}))}, ${esc(nama(h))}, <b>${sum(h)} / ${h.idx.length*5}</b></span><button data-h="${i}">Lihat</button></div>`).join('')};
// Unsur kisi-kisi yang diuji dan persen kecocokan soal, hanya ada di bank soal.
const cocok=q=>q.c?`<p class="sm mut">Kisi-kisi: ${esc(q.u)}, cocok ${q.c}%</p>`:'';
// k = kartu yang dibuka; tanpa k, kartu yang sedang terbuka dibiarkan.
const home=k=>{const A=seen(),st=n=>A[n]<0?'':pts(n,A[n])===5?'y':'n';mat={};show('awal');if(B)return daftar(st);
 const D=Object.entries(SEC).map(([k,[a,b,pas,max,min,judul]])=>{const M={},R=range(a,b),v=R.reduce((s,n)=>s+pts(n,A[n]),0),ada=R.some(n=>A[n]>=0);R.forEach(n=>(M[Q[n].m]??=[]).push(n));
  return{k,nama:k,n:b-a,judul,w:WARNA[k][0],t:WARNA[k][1],emas:v>=pas,nilai:ada?`${v}<small>dari ${max}</small>`:'',isi:`<div><div class="nl"><b data-v="${v}">${v}</b><span>dari ${max}</span><span>Batas ${pas}</span></div><br><div class="br" aria-hidden="true"><i style="width:${v/max*100}%"></i><u style="left:${pas/max*100}%"></u></div></div><div class="act"><button class="gel" data-k="${k}">Kilat 10 soal</button><button data-s="${k}">${b-a} soal, ${min} menit</button></div><div class="ms">${Object.entries(M).map(([m,L])=>{const id=k+m;mat[id]=[k,m,L];return`<button data-m="${esc(id)}" aria-label="${esc(m)}, ${L.length} soal, ${L.filter(n=>st(n)==='y').length} poin penuh">${esc(m)}<span>${L.map(n=>`<i class="sq ${st(n)}"></i>`).join('')}</span></button>`}).join('')}</div>`}});
 const pk=Array.from({length:cat.paket},(_,i)=>ls(cat.kunci(i+1)+'-r')?.[0]),sim=pk.filter(Boolean).sort((a,b)=>b.at-a.at)[0];D.push({k:'SIM',nama:'Simulasi',n:'SKD 1-'+cat.paket,judul:'Simulasi penuh',w:'#ffcb47',t:'#191c3d',nilai:sim?`${+sim.total}<small>dari 550</small>`:'',isi:`<div class="pk">${pk.map((r,i)=>`<a class="a" href="simulasi/?p=${i+1}"><b>SKD ${i+1}</b><span>${r?`${+r.total} dari 550`:'Belum dikerjain'}</span></a>`).join('')}</div>`});
 kartu.isi(D,k);$('kocok').disabled=false;if(k)naik(document.querySelector(`[data-c=${k}] [data-v]`),+document.querySelector(`[data-c=${k}] [data-v]`).dataset.v);
 riwayat()};
// Panel materi: klik nomor yang sudah dijawab untuk membuka pembahasannya.
const materi=id=>{const[k,m,L]=mat[id],A=seen(),D=$('lat');$('lh').textContent=m;$('lb').innerHTML='';
 $('ln').innerHTML=L.map((n,i)=>{const y=A[n],p=pts(n,y);return`<button data-n="${n}" class="${y<0?'':p===5?'d':'e'}"${y<0?' disabled':''} aria-label="Soal ${i+1}, ${y<0?'belum dikerjain':p+' poin, buka pembahasan'}">${i+1}</button>`}).join('');
 $('ln').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;$('ln').querySelectorAll('button').forEach(x=>x.classList.toggle('c',x===b));$('lb').innerHTML=art(+b.dataset.n,A[+b.dataset.n],0,+b.textContent);main($('lb'),'in')};
 $('ly').textContent=`Latih ${L.length} soal`;$('ly').onclick=()=>{D.close();mulai('k',k,mix(L),m)};$('lx').onclick=()=>D.close();D.onclick=e=>{if(e.target===D)D.close()};D.showModal();const f=$('ln').querySelector('.e,.d');f&&f.click()};
const art=(n,y,t,i)=>{const q=Q[n],p=pts(n,y);return`<article class="rv" id="r${i}" tabindex="-1"><div class="h"><h3>Soal ${i}</h3><span class="mut">${esc(q.m)}</span><span class="${p===5?'ok':'bd'}">${y<0?'Kosong, 0 poin':p+' poin'}</span>${t?`<span class="mut">${mnt(t)}</span>`:''}</div>${body(q)}<ol>${q.o.map((_,j)=>`<li class="${j===q.k?'k':j===y?'m':''}"><span class="l">${H[j]}</span>${opt(q,j)}<small>${tag(q,j,y)}</small></li>`).join('')}</ol><div class="x">${why(q)}</div></article>`};
const nama=h=>h.mode==='s'?`${h.sec} satu subtes`:h.mat?`${h.sec} ${h.mat}`:`${h.sec} kilat`,sum=h=>h.idx.reduce((s,n,i)=>s+pts(n,h.ans[i]),0);
const mulai=(mode,sec,idx,m)=>{const t=Date.now();S={mode,sec,mat:m||'',idx,at:t,end:mode==='s'?t+SEC[sec][4]*6e4:0,ans:idx.map(()=>-1),dur:idx.map(()=>0),cur:0};run()};
const kilat=k=>{const[a,b]=SEC[k],A=seen(),g=n=>A[n]<0?0:pts(n,A[n])<5?1:2,L=mix(range(a,b)).sort((x,y)=>g(x)-g(y)).slice(0,10);mulai('k',k,mix(L))};
const lap=()=>{const t=Date.now();if(S.mode==='s'||S.ans[S.cur]<0)S.dur[S.cur]+=Math.max(0,(S.end?Math.min(t,S.end):t)-since);since=t};
const go=n=>{lap();S.cur=n;pick=S.ans[n];draw();main($('soal'),'in');put();$('soal').focus({preventScroll:true});scrollTo(0,0)};
const draw=()=>{const n=S.cur,q=Q[S.idx[n]],N=S.idx.length,k=S.mode==='k',z=k&&S.ans[n]>=0,y=S.ans[n],p=pts(S.idx[n],y);
 $('soal').innerHTML=`<div class="h"><h2>Soal ${n+1} dari ${N}</h2><span class="mut">${S.sec}${k?', '+esc(q.m):''}</span></div>${body(q)}<div class="op${q.fig?' f':''}${z?' z':''}" role="radiogroup" aria-label="Pilihan jawaban">${q.o.map((_,j)=>`<label class="${z?j===q.k?'k':j===y?'m':'':''}"><input type="radio" name="o" id="o${j}" value="${j}"${j===pick?' checked':''}${z?' disabled':''}><span class="l">${H[j]}</span>${opt(q,j)}${z?`<small>${tag(q,j,y)}</small>`:''}</label>`).join('')}</div>${z?`<div class="x" id="bhs" role="status"><p class="${p===5?'ok':'bd'}">${q.p?(p===5?'Poin penuh, 5.':`Dapat ${p} dari 5 poin.`):p?'Benar.':`Belum tepat, kuncinya ${H[q.k]}.`}</p>${why(q)}</div>`:''}`;
 $('simpan').textContent=k?(z?(S.ans.some(a=>a<0)?'Soal berikutnya':'Lihat hasil'):'Simpan dan Lanjutkan'):'Simpan dan Lanjutkan';$('lewat').hidden=z;jam();
 cat.info(nama(S),k?Math.round(PACE[S.sec]*N/6e4):SEC[S.sec][4],S.ans);$('nav').innerHTML=`<h3>${S.sec}</h3>`+cat.nomor(0,N,S.ans,n);cat.tutup()};
const lost=()=>S.mode==='s'&&pick>=0&&pick!==S.ans[S.cur],leave=n=>{const l=lost(),c=S.cur+1;go(n);if(l)say(`Pilihan nomor ${c} belum disimpan, jadi nggak dihitung.`)};
const next=()=>{const N=S.idx.length;for(let i=1;i<=N;i++){const n=(S.cur+i)%N;if(S.ans[n]<0)return n}return-1};
const save=()=>{const N=S.idx.length;
 if(S.mode==='k'){if(S.ans[S.cur]>=0){const n=next();return n<0?end():go(n)}if(pick<0)return say('Pilih jawaban dulu, atau klik Lewatkan.');lap();S.ans[S.cur]=pick;draw();$('soal').classList.remove('in');main($('soal'),pts(S.idx[S.cur],pick)===5?'yes':'nah');put();keep(rec());$('bhs').scrollIntoView({block:'nearest'});return}
 if(pick<0)return say('Pilih jawaban dulu, atau klik Lewatkan.');S.ans[S.cur]=pick;const e=S.cur===N-1;go((S.cur+1)%N);if(e)say('Itu soal terakhir. Balik ke nomor 1.')};
// Satu subtes: habis waktu langsung dinilai. Kilat: jeda saat baca pembahasan, dan boleh lanjut walau lewat.
const jam=()=>{const J=$('jam');if(!S)return;if(S.mode==='s'){const r=S.end-Date.now();J.textContent=fmt(r);J.classList.toggle('w1',r<3e5);if(!S.w&&r<3e5&&r>0){S.w=1;put();say('Sisa 5 menit.')}if(r<=0)end(true);return}
 const r=PACE[S.sec]*S.idx.length-used(),z=S.ans[S.cur]>=0;J.textContent=(z?'Jeda ':'')+(r<0?'lewat '+fmt(-r):fmt(r));J.classList.toggle('w1',r<6e4);if(r<=0&&!S.w){S.w=1;put();say('Waktunya habis, tapi lu tetap bisa lanjut.')}};
const run=()=>{show('ujian');since=Date.now();pick=S.ans[S.cur];go(S.cur);clearInterval(tick);tick=setInterval(jam,500);jam()};
// Kilat hanya mencatat soal yang dijawab; satu subtes mencatat semuanya.
const rec=()=>{const I=S.idx.map((_,i)=>i).filter(i=>S.mode==='s'||S.ans[i]>=0);return{at:S.at,done:S.end?Math.min(Date.now(),S.end):Date.now(),mode:S.mode,sec:S.sec,mat:S.mat,idx:I.map(i=>S.idx[i]),ans:I.map(i=>S.ans[i]),dur:I.map(i=>Math.round(S.dur[i]))}};
const keep=async r=>{hist=[r,...hist.filter(h=>h.at!==r.at)].sort((a,b)=>b.at-a.at);ls(KEY+'-r',hist.slice(0,300));akun.kirim(KU,r).catch(()=>say('Belum masuk ke penyimpanan online, nanti dicoba lagi.'));if(db)try{await db.doc('latihan/l'+r.at).set(r)}catch{say('Kesimpan di browser ini, tapi belum masuk ke penyimpanan online.')}};
const end=auto=>{if(!S)return;$('msg').hidden=true;clearInterval(tick);if($('dlg').open)$('dlg').close();lap();const r=rec();S=null;put();if(!r.idx.length)return home();keep(r);result(r,1);if(auto)say('Waktu habis. Jawaban yang sudah disimpan langsung dinilai.')};
const result=(r,baru)=>{const s=r.mode==='s',[,,pas,max]=SEC[r.sec],v=sum(r),full=r.idx.filter((n,i)=>pts(n,r.ans[i])===5).length,t=r.dur.reduce((a,b)=>a+b,0),ks=r.ans.filter(a=>a<0).length;
 $('hasil').innerHTML=`<div class="w"><div class="hd"><div><h1>${s?`Nilai ${r.sec} lu <span id="nv">${v}</span> dari ${max}`:`${esc(nama(r))}: <span id="nv">${v}</span> dari ${r.idx.length*5} poin`}</h1><p class="mut">${s?(v>=pas?`Lewat batas ${pas}`:`Kurang ${pas-v} dari batas ${pas}`)+(ks?`, ${ks} kosong`:''):`${full} dari ${r.idx.length} poin penuh`}, ${mnt(s?r.done-r.at:t)}</p></div><div class="act"><button class="p" id="rapor">Lihat rapor</button><button id="lagi">Kilat ${r.sec} lagi</button></div></div><div><h2>Pembahasan</h2><div class="no gr" id="gr"></div><div class="fl"><select id="f2" aria-label="Soal yang ditampilkan"><option value="s">Yang belum poin penuh</option><option value="">Semua soal</option></select></div><br><div id="rv"></div></div></div>`;
 const dr=()=>{const b=$('f2').value,L=r.idx.map((_,i)=>i).filter(i=>!b||pts(r.idx[i],r.ans[i])<5);$('rv').innerHTML=L.map(i=>art(r.idx[i],r.ans[i],r.dur[i],i+1)).join('')||'<p>Semua soal dapat poin penuh.</p>'};
 $('gr').innerHTML=r.idx.map((n,i)=>`<button data-i="${i+1}" class="${r.ans[i]<0?'':pts(n,r.ans[i])===5?'d':'e'}" style="--d:${i*25}ms" aria-label="Pembahasan soal ${i+1}">${i+1}</button>`).join('');
 $('gr').onclick=e=>{const i=e.target.dataset?.i;if(!i)return;if(!$('r'+i)){$('f2').value='';dr()}const a=$('r'+i);a.focus({preventScroll:true});a.scrollIntoView({behavior:calm.matches?'auto':'smooth'});main(a,'hi')};
 $('f2').onchange=dr;dr();if(baru){naik($('nv'),v);if(s?v>=pas:v===r.idx.length*5)pesta()}$('rapor').onclick=()=>home(r.sec);$('lagi').onclick=()=>kilat(r.sec);show('hasil')};
$('awal').onclick=e=>{const b=e.target.closest('button');if(!b||!Q.length)return;const d=b.dataset;if(d.k)return kilat(d.k);if(d.m)return materi(d.m);if(d.s){const[a,b2,,,min]=SEC[d.s];ask(`Mulai ${d.s}?`,`${b2-a} soal, ${min} menit, nggak bisa dijeda.`,'Mulai Ujian','Batal',()=>mulai('s',d.s,range(a,b2)))}};
if(!B)$('kocok').onclick=kartu.kocok;$('riw').onclick=()=>$('dri').showModal();$('rx').onclick=()=>$('dri').close();$('hs').onclick=e=>{const h=e.target.dataset?.h;if(h!=null){$('dri').close();result(hist[h])}};
$('nav').onclick=e=>{const n=e.target.dataset?.n;if(n!=null)S.mode==='s'?leave(+n):go(+n)};$('soal').onchange=e=>{if(e.target.name==='o')pick=+e.target.value};
$('simpan').onclick=save;$('lewat').onclick=()=>{if(S.mode==='s')return leave((S.cur+1)%S.idx.length);const n=next();n===S.cur?say('Tinggal soal ini. Jawab, atau klik Selesai Ujian.'):go(n)};
$('selesai').onclick=()=>{if(S.mode==='k')return end();ask('Apakah Anda ingin mengakhiri ujian?',cat.akhiri(S.ans,lost()&&S.cur+1),'Ya','Tidak',()=>end())};
addEventListener('keydown',e=>{if(!S||$('ujian').hidden||$('dlg').open||$('lat').open||e.ctrlKey||e.metaKey||e.altKey)return;const j=H.indexOf(e.key.toUpperCase());if(e.key.length===1&&j>=0){if(!$('o'+j).disabled){$('o'+j).checked=true;pick=j}}else if(e.key==='Enter'&&!e.target.closest?.('button,a')){e.preventDefault();save()}});
addEventListener('pagehide',()=>{if(S&&!$('ujian').hidden){lap();put()}});
const okS=s=>s&&SEC[s.sec]&&Array.isArray(s.idx)&&s.idx.length&&Array.isArray(s.ans)&&s.ans.length===s.idx.length,okR=h=>okS(h)&&h.at>0&&Array.isArray(h.dur)&&h.idx.every(n=>n>=0&&n<JML);
const boot=async d=>{const l=ls(KEY);S=okS(d?.S)?d.S:okS(l)?l:null;hist=(ls(KEY+'-r')||[]).filter(okR);
 try{const r=await fetch('soal.json');if(!r.ok)throw 0;Q=await r.json()}catch{$('hj').textContent='Soal gagal dimuat, coba muat ulang';return}
 if(S){since=Date.now();S.end&&Date.now()>=S.end?end(true):run()}else home();
 // Nilai dari perangkat lain menyusul sesudah halaman tampil.
 akun.sinkron().then(()=>{hist=(ls(KEY+'-r')||[]).filter(okR);if(!$('awal').hidden&&akun.nama)home()}).catch(()=>{});
 try{db=await window.claude?.use?.('db')||null;if(db){const s=await db.collection('latihan').get(),m=new Map(hist.map(h=>[h.at,h])),on=new Set;s.docs.forEach(x=>{const h=x.data();if(okR(h)){on.add(h.at);const o=m.get(h.at);if(!o||o.done<=h.done)m.set(h.at,{...h})}});const miss=hist.filter(h=>!on.has(h.at));hist=[...m.values()].sort((a,b)=>b.at-a.at);for(const h of miss)await keep(h);if(!$('awal').hidden)home()}}catch{}};
window.claude?.hot?.snapshot?.(()=>({S}));window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
}
