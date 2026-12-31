// Bagian layar ujian yang dipakai latihan dan simulasi: info ujian, On/Off panel nomor, tampilan 1 (nomor di kiri) atau 2 (nomor di atas).
const cat=(()=>{const $=i=>document.getElementById(i),U=$('ujian'),hp=matchMedia('(max-width:899px)');
 const tata=v=>{U.classList.toggle('h',v===2);$('v1').setAttribute('aria-pressed',v!==2);$('v2').setAttribute('aria-pressed',v===2);try{localStorage.setItem('cat-v',v)}catch{}};
 const fok=()=>$('soal').focus({preventScroll:true}); // supaya Enter tetap menyimpan jawaban
 $('v1').onclick=()=>{tata(1);fok()};$('v2').onclick=()=>{tata(2);fok()};$('buka').onclick=()=>{U.classList.toggle('o');scrollTo(0,0);fok()};
 let v=1;try{v=+localStorage.getItem('cat-v')||1}catch{}tata(v);
 return{// Paket simulasi yang sudah ada: SKD 1 sampai paket. SKD 1 memakai kunci lama supaya nilainya tetap kebaca.
  paket:5,kunci:n=>akun.k(`skd0${n}-v1`),
  // Di HP panel nomor menutupi soal, jadi ditutup lagi sesudah pindah soal.
  tutup:()=>{if(hp.matches)U.classList.remove('o')},
  info:(judul,menit,ans)=>{const d=ans.filter(a=>a>=0).length;$('uj').textContent=judul;$('ket').innerHTML=[['Batas Waktu',menit+' menit'],['Jumlah Soal',ans.length],['Dijawab',d],['Belum Dijawab',ans.length-d]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')},
  nomor:(a,b,ans,cur)=>`<div class="no">${ans.slice(a,b).map((x,i)=>{const n=a+i;return`<button data-n="${n}" class="${x>=0?'d':''}${n===cur?' c':''}" aria-label="Soal ${n+1}, ${x>=0?'sudah':'belum'} dijawab"${n===cur?' aria-current="true"':''}>${n+1}</button>`}).join('')}</div>`,
  akhiri:(ans,lupa)=>{const k=ans.filter(a=>a<0).length;return(k?`${k} soal belum dijawab. `:'Semua soal sudah dijawab. ')+(lupa?`Pilihan nomor ${lupa} belum disimpan.`:'')}}})();
