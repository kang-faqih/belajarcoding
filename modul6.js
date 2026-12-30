// Modul 6: Kejadian (Events)
const STAGES = [
  { slots:['L','R'], target:3, bombs:false, id:'Hubungkan tombol, lalu tangkap 3 apel.', en:'Connect the buttons, then catch 3 apples.' },
  { slots:['L','R','A'], target:5, bombs:false, id:'Tambahkan skor. Raih 5 poin.', en:'Add the score. Get 5 points.' },
  { slots:['L','R','A','B'], target:5, bombs:true, id:'Awas bom! Raih 5 poin.', en:'Watch out for bombs! Get 5 points.' }
];
const RIGHT = { L:'-1', R:'1', A:'1', B:'-1' };  // jawaban yang benar
const WIDTH = 5, HEIGHT = 6;
let level6 = 0, run6Id = 0, playing = false, basket = 2, item, points = 0, caught = 0, dropped = 0;
const say6 = (id,en) => $('msg6').innerHTML = id + '<span class="en">' + en + '</span>';

function draw6(){
  let h = '';
  for(let y=0;y<HEIGHT;y++) for(let x=0;x<WIDTH;x++){
    let t = '';
    if(y===HEIGHT-1 && x===basket) t = '🧺';
    if(item && item.x===x && item.y===y) t = item.bomb ? '💣' : '🍎';
    h += '<div class="sky">' + t + '</div>';
  }
  $('field').innerHTML = h;
  const S = STAGES[level6];
  $('points').textContent = S.slots.includes('A') ? 'score: ' + points + ' / ' + S.target : 'apel / apples: ' + caught + ' / ' + S.target;
}

function stop6(){
  run6Id++;
  playing = false;
  ['evL','evR','evA','evB','start6'].forEach(id => $(id).disabled = false);
}

function load6(){
  stop6();
  const S = STAGES[level6];
  basket = 2; item = null; points = 0; caught = 0;
  $('title6').innerHTML = 'Tangkap buah ' + (level6+1) + ' dari 3<span class="en">Fruit catch ' + (level6+1) + ' of 3</span>';
  $('story6').innerHTML = S.id + '<span class="en">' + S.en + '</span>';
  ['L','R','A','B'].forEach(k => { $('row'+k).hidden = !S.slots.includes(k); $('ev'+k).value = ''; });
  $('msg6').innerHTML = '';
  $('next6').hidden = true;
  draw6();
}

// Kejadian tombol: jalankan perintah yang dipilih anak
function press(k){
  if(!playing) return;
  basket = Math.max(0, Math.min(WIDTH-1, basket + Number($('ev'+k).value)));
  draw6();
}

function newItem(){
  dropped++;
  const bomb = STAGES[level6].bombs && dropped%3===0;
  item = { x: Math.floor(Math.random()*WIDTH), y:0, bomb };
}

function finish6(){
  stop6();
  const S = STAGES[level6];
  const wrong = S.slots.filter(k => $('ev'+k).value !== RIGHT[k]);
  if(wrong.length) return say6('Ada kejadian yang aksinya terbalik. Perbaiki, lalu main lagi!', 'An event has the wrong action. Fix it and play again!');
  if(level6 < STAGES.length-1){
    say6('Hebat! Semua kejadian bekerja!', 'Great! All your events work!');
    $('next6').hidden = false;
  } else {
    saveBadge(6);
    drawMap();
    say6('Hebat! Kamu dapat Lencana Kejadian 🏅', 'You earned the Events Badge!');
  }
}

async function start6(){
  const S = STAGES[level6];
  if(S.slots.some(k => !$('ev'+k).value)) return say6('Pilih aksi untuk setiap kejadian dulu.', 'Choose an action for every event first.');
  stop6();
  const me = run6Id;
  playing = true;
  ['evL','evR','evA','evB','start6'].forEach(id => $(id).disabled = true);
  $('next6').hidden = true;
  basket = 2; points = 0; caught = 0; dropped = 0;
  say6('Main! Ketuk ◀ ▶ atau tombol panah.', 'Play! Tap ◀ ▶ or use the arrow keys.');
  $('play6').scrollIntoView({behavior:'smooth'});
  newItem(); draw6();
  while(dropped <= 30){
    await new Promise(r => setTimeout(r,650));
    if(me !== run6Id) return;
    if(item.y < HEIGHT-1) item.y++;
    else {
      if(item.x===basket){
        const k = item.bomb ? 'B' : 'A';
        if(!item.bomb) caught++;
        if(S.slots.includes(k)) points = Math.max(0, points + Number($('ev'+k).value));
      }
      if((S.slots.includes('A') ? points : caught) >= S.target){ item = null; draw6(); return finish6(); }
      newItem();
    }
    draw6();
  }
  stop6();
  say6('Waktu habis. Coba lagi!', 'Time is up. Try again!');
}

['L','R'].forEach(k => $('ev'+k).innerHTML =
  '<option value="">❔ pilih / choose</option><option value="-1">⬅ geser kiri / move left</option><option value="1">➡ geser kanan / move right</option>');
['A','B'].forEach(k => $('ev'+k).innerHTML =
  '<option value="">❔ pilih / choose</option><option value="1">score +1</option><option value="-1">score −1</option>');

$('btnL').onclick = () => press('L');
$('btnR').onclick = () => press('R');
document.addEventListener('keydown', e => {
  if(!playing || (e.key!=='ArrowLeft' && e.key!=='ArrowRight')) return;
  e.preventDefault();
  press(e.key==='ArrowLeft' ? 'L' : 'R');
});
$('start6').onclick = start6;
$('next6').onclick = () => { level6++; load6(); };
