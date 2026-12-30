// ---------- Peta belajar ----------
const MAP = [
  ['Level 1 · Penjelajah','Explorer',[['Perintah','Commands'],['Perulangan','Loops'],['Keputusan','Decisions'],['Debugging','Debugging']]],
  ['Level 2 · Pencipta','Creator',[['Variabel','Variables'],['Kejadian','Events'],['Fungsi','Functions'],['Proyek game','Game project']]],
  ['Level 3 · Inovator','Innovator',[['HTML & CSS','HTML & CSS'],['JavaScript','JavaScript'],['Data & AI','Data & AI'],['Karya akhir','Capstone']]]
];


// Setiap modul baru cukup didaftarkan di sini
const BADGES = ['Perintah / Commands','Perulangan / Loops','Keputusan / Decisions','Debugging','Variabel / Variables','Kejadian / Events','Fungsi / Functions','Proyek game / Game project','HTML & CSS','JavaScript','Data & AI','Karya akhir / Capstone'];
const START = [
  () => { level = 0; load(); },
  () => { level2 = 0; load2(); },
  () => { level3 = 0; load3(); },
  () => { level4 = 0; load4(); },
  () => { level5 = 0; load5(); },
  () => { level6 = 0; load6(); },
  () => { level7 = 0; load7(); },
  () => load8(),
  () => { level9 = 0; load9(); },
  () => { level10 = 0; load10(); },
  () => { level11 = 0; load11(); },
  () => load12()
];

function show(id){
  document.querySelectorAll('section').forEach(s => s.hidden = s.id!==id);
  window.scrollTo(0,0);
}

function drawMap(){
  const badges = BADGES.map((b,i) => has('badge'+(i+1)) ? '🏅 ' + b : '').filter(Boolean);
  if(has('badge4')) badges.push('🏆 Level 1 selesai: Penjelajah / Explorer');
  if(has('badge8')) badges.push('🏆 Level 2 selesai: Pencipta / Creator');
  if(has('badge12')) badges.push('🎓 Level 3 selesai: Inovator / Innovator');
  $('badge').innerHTML = badges.length ? '<div class="card"><strong>' + badges.join('<br>') + '</strong></div>' : '';
  $('modules').innerHTML = '';
  let n = 0;
  MAP.forEach(([id,en,mods]) => {
    const h = document.createElement('h2');
    h.className = 'lvl';
    h.textContent = id + ' / ' + en;
    $('modules').appendChild(h);
    mods.forEach(([mi,me]) => {
      const num = ++n;
      const made = num <= START.length;
      const ready = made && (num===1 || has('badge'+(num-1)));
      const icon = has('badge'+num) ? '✅' : ready ? '▶' : '🔒';
      const note = !made ? ' · segera / soon' : ready ? '' : ' · selesaikan Modul '+(num-1)+' / finish Module '+(num-1);
      const b = document.createElement('button');
      b.className = 'mod';
      b.disabled = !ready;
      b.innerHTML = icon + ' ' + num + '. ' + mi + '<span class="en">' + me + note + '</span>';
      b.onclick = () => { START[num-1](); show('m'+num); };
      $('modules').appendChild(b);
    });
  });
}

document.querySelectorAll('.back').forEach(b => b.onclick = () => {
  runId++; run4Id++; run5Id++; stop6(); run7Id++; stop8(); drawMap(); show('map');
});
drawMap();
