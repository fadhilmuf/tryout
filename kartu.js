// Meja kartu di halaman depan. isi(kartu) menggambar, buka(k) membalik satu kartu.
const kartu=(()=>{const M=document.getElementById('meja'),calm=matchMedia('(prefers-reduced-motion: reduce)'),tunggu=t=>new Promise(r=>setTimeout(r,t));
 let urut=['TWK','TIU','TKP','SIM'],on=null,sibuk=false,baru=true;
 const L=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),pt=(r,a)=>`${(100+r*Math.sin(a)).toFixed(1)} ${(100-r*Math.cos(a)).toFixed(1)}`,T=Math.PI*2;
 const org=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><circle cy="-38" r="22"/><path d="M-38 44V22a38 34 0 0 1 76 0v22z"/></g>`;
 const seni={
  TWK:`<path d="M${L(10,i=>(i?'L':'')+pt(i%2?28:70,i*T/10))}Z" fill="currentColor"/>${L(17,i=>`<path d="M${pt(80,i*T/17)}L${pt(i%2?90:98,i*T/17)}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`)}`,
  TIU:`<g fill="none" stroke="currentColor" stroke-width="5">${L(9,i=>{const x=33+i%3*67,y=33+(i/3|0)*67,j=(i%3+(i/3|0))%3;return i===8?'':j===0?`<circle cx="${x}" cy="${y}" r="21"/>`:j===1?`<rect x="${x-20}" y="${y-20}" width="40" height="40" fill="currentColor"/>`:`<path d="M${x} ${y-23}L${x+23} ${y+18}H${x-23}Z"/>`})}</g><text x="167" y="186" font-size="58" font-weight="700" text-anchor="middle" fill="#ffcb47">?</text>`,
  TKP:`<g fill="currentColor">${org(46,96,.92,.55)}${org(154,96,.92,.55)}${org(100,118,1.25,1)}</g>`,
  SIM:`${L(110,i=>`<path d="M${pt(i%10?88:80,i*T/110)}L${pt(98,i*T/110)}" stroke="currentColor" stroke-width="${i%10?2:4}"/>`)}<path d="M100 100L${pt(58,0)}M100 100L${pt(42,T/3)}" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="100" r="9" fill="currentColor"/>`};
 const el=k=>M.querySelector(`[data-c=${k}]`),set=(e,o)=>{for(const p in o)e.style.setProperty('--'+p,o[p])};
 const atur=()=>{const w=M.clientWidth,hp=w<900,cw=hp?Math.min((w-48)/2,220):Math.min(360,w*.21,Math.max(200,(innerHeight-M.offsetTop-110)/1.42)),ch=cw*1.42,sisa=innerHeight-M.offsetTop,W=Math.min(420,w-32),lain=urut.filter(k=>k!==on),kiri=urut.indexOf(on)<2?1:2;let H=hp?ch*2+46:ch+54;
  urut.forEach((k,i)=>{const e=el(k),b=k===on;e.classList.toggle('buka',b);e.classList.toggle('pergi',hp&&!!on&&!b);e.style.setProperty('--W',W+'px');e.querySelector('.muka').inert=b;e.querySelector('.blk').inert=!b;let s;
   if(b){const h=e.querySelector('.isi').offsetHeight+6;H=hp?h+28:Math.max(H,h+28);s={x:'0px',y:'14px',r:'0deg',s:1,z:9,w:W+'px',h:h+'px'}}
   else if(on&&!hp){const j=lain.indexOf(k),d=j<kiri?-1:1,n=d<0?kiri-1-j:j-kiri,c2=Math.min(cw,240);s={w:c2+'px',h:c2*1.42+'px',x:d*(W/2+c2*.42+n*Math.min(c2*.78,Math.max(c2*.3,(w-W)/2-c2*.98)))+'px',y:46+n*26+'px',r:d*(4+n*4)+'deg',s:.86,z:5-n}}
   else if(hp)s={x:(i%2?1:-1)*(cw/2+7)+'px',y:14+(i/2|0)*(ch+18)+'px',r:(i%2?1:-1)*1.5+'deg',s:1,z:i+1};
   else{const q=i-1.5;s={x:q*cw*.99+'px',y:8+Math.abs(q)*14+'px',r:q*5+'deg',s:1,z:i+1}}
   set(e,{w:cw+'px',h:ch+'px',tx:'0deg',ty:'0deg',...s})});
  // Kartu ditaruh di tengah sisa layar; kalau nggak muat, mulai dari atas dan halamannya digulir.
  const ty=Math.max(0,(sisa-H)/2),hb=on?el(on).querySelector('.isi').offsetHeight+6:0;urut.forEach(k=>{const e=el(k);let y=parseFloat(e.style.getPropertyValue('--y'));if(k===on)y=(H-hb)/2;else if(on&&!hp)y+=(H-Math.min(cw,240)*1.42)/2-60;e.style.setProperty('--y',y+ty+'px')});M.style.height=Math.max(H,sisa)+'px'};
 const buka=(k,fokus=true)=>{if(sibuk)return;const lama=on;on=k;atur();if(fokus)(k?el(k).querySelector('h2'):lama&&el(lama).querySelector('.muka'))?.focus({preventScroll:true});if(k&&innerWidth<900)scrollTo({top:0,behavior:calm.matches?'auto':'smooth'})};
 // Kumpulkan, silangkan tiga kali, bagikan lagi, lalu buka satu subtes acak.
 const kocok=async()=>{if(sibuk)return;const p=['TWK','TIU','TKP'].filter(k=>k!==on),k=p[Math.random()*p.length|0];if(!calm.matches){on=null;atur();sibuk=true;const pos=f=>urut.forEach((k,i)=>set(el(k),f(i)));await tunggu(180);
   for(let n=0;n<4;n++){pos(i=>({x:(n===3?0:((i+n)%2?1:-1)*(innerWidth<900?60:120))+'px',y:'50px',r:(n===3?i*2-3:((i+n)%2?9:-9))+'deg',z:(i+n)%4+1}));await tunggu(230)}
   for(let i=3;i>0;i--){const j=Math.random()*(i+1)|0;[urut[i],urut[j]]=[urut[j],urut[i]]}sibuk=false;atur();await tunggu(420)}buka(k)};
 M.addEventListener('click',e=>{const m=e.target.closest('.muka');if(m)return buka(m.parentNode.parentNode.dataset.c);if(e.target===M||e.target.closest('.tt'))buka(null)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&on&&!M.closest('[hidden]')&&!document.querySelector('dialog[open]'))buka(null)});document.fonts?.ready.then(()=>M.children.length&&!sibuk&&atur());addEventListener('resize',()=>M.children.length&&!sibuk&&atur());
 // Kartu miring ngikutin mouse.
 M.addEventListener('pointermove',e=>{if(calm.matches||e.pointerType!=='mouse')return;const c=e.target.closest('.kt');if(!c||c.classList.contains('buka'))return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;set(c,{ty:x*26+'deg',tx:-y*20+'deg',gx:50+x*90+'%'})});
 M.addEventListener('pointerout',e=>{const c=e.target.closest('.kt');if(c&&!c.contains(e.relatedTarget))set(c,{tx:'0deg',ty:'0deg'})});
 return{kocok,buka,isi:(D,k)=>{const f=document.activeElement;if(k!==undefined)on=k;M.innerHTML=D.map(d=>`<article class="kt${d.emas?' emas':''}" data-c="${d.k}" style="--ak:${d.w};--ta:${d.t}"><div class="kd"><button class="muka" aria-label="Buka kartu ${d.judul}"><span class="sd">${d.nama}<small>${d.n}</small></span><svg viewBox="0 0 200 200" aria-hidden="true">${seni[d.k]}</svg><span class="sd b" aria-hidden="true">${d.nilai||d.n}</span></button><div class="blk"><div class="isi"><div class="jd"><h2 tabindex="-1">${d.judul}</h2><button class="tt" aria-label="Tutup kartu">&times;</button></div>${d.isi}</div></div></div></article>`).join('');
   if(baru&&!calm.matches){baru=false;atur();for(const e of M.children){e.style.transition='none';set(e,{x:'0px',y:'620px',r:'20deg'})}void M.offsetWidth;[...M.children].forEach((e,i)=>{e.style.transition='';e.style.transitionDelay=i*90+'ms';setTimeout(()=>e.style.transitionDelay='',900)});atur()}else atur()},atur}})();
