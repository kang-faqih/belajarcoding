// Modul 5: Variabel
const GAMES = [
  { begin:0,  star:2,  bomb:null, track:'SSS' },
  { begin:10, star:5,  bomb:-3,   track:'SBSB' },
  { begin:5,  star:10, bomb:-5,   track:'SSBSBS' }
];
let level5 = 0, run5Id = 0;
const say5 = (id,en) => $('msg5').innerHTML = id + '<span class="en">' + en + '</span>';
const icons = t => [...t].map(c => '<span>' + (c==='S' ? '⭐' : '💣') + '</span>').join('');

function options(id, values, show){
  $(id).innerHTML = '<option value="">❔ pilih / choose</option>' +
    values.map(v => '<option value="'+v+'">'+show(v)+'</option>').join('');
}

function lock5(on){
  ['begin5','star5','bomb5','guess5','run5'].forEach(id => $(id).disabled = on);
}

function load5(){
  run5Id++;
  const G = GAMES[level5];
  $('title5').innerHTML = 'Game skor ' + (level5+1) + ' dari 3<span class="en">Score game ' + (level5+1) + ' of 3</span>';
  const bomb = G.bomb===null ? ['',''] : [' Setiap 💣 mengurangi ' + -G.bomb + ' poin.', ' Each 💣 takes away ' + -G.bomb + ' points.'];
  $('story5').innerHTML = 'Skor mulai dari ' + G.begin + '. Setiap ⭐ menambah ' + G.star + ' poin.' + bomb[0] +
    '<span class="en">The score starts at ' + G.begin + '. Each ⭐ adds ' + G.star + ' points.' + bomb[1] + '</span>';
  $('bombrule').hidden = G.bomb===null;
  options('begin5', [0,5,10], v => v);
  options('star5', [2,5,10], v => '+' + v);
  options('bomb5', [-3,-5,-10], v => v);
  $('guess5').value = '';
  $('score').textContent = '?';
  $('track').innerHTML = icons(G.track);
  $('msg5').innerHTML = '';
  $('next5').hidden = true;
  lock5(false);
}

async function run5(){
  const G = GAMES[level5], hasBomb = G.bomb!==null;
  const need = ['begin5','star5','guess5'].concat(hasBomb ? ['bomb5'] : []);
  if(need.some(id => $(id).value==='')) return say5('Isi semua kotak dulu, termasuk tebakanmu.', 'Fill every box first, including your guess.');
  const begin = Number($('begin5').value), star = Number($('star5').value);
  const bomb = hasBomb ? Number($('bomb5').value) : 0;
  const guess = Number($('guess5').value);
  const me = ++run5Id;
  lock5(true);
  $('next5').hidden = true;
  $('msg5').innerHTML = '';
  let score = begin;
  $('score').textContent = score;
  const items = $('track').children;
  for(let i=0;i<G.track.length;i++){
    await new Promise(r => setTimeout(r,600));
    if(me !== run5Id) return;
    [...items].forEach((el,j) => el.className = j===i ? 'on' : '');
    score += G.track[i]==='S' ? star : bomb;
    $('score').textContent = score;
  }
  lock5(false);
  if(begin!==G.begin || star!==G.star || (hasBomb && bomb!==G.bomb))
    return say5('Aturannya belum sesuai cerita. Baca lagi!', 'The rules do not match the story. Read it again!');
  if(guess!==score)
    return say5('Kodenya benar! Tapi tebakanmu belum. Hitung lagi.', 'The code is right! But not your guess. Count again.');
  if(level5 < GAMES.length-1){
    say5('Hebat! Kode dan tebakanmu benar!', 'Great! Your code and guess are right!');
    $('next5').hidden = false;
  } else {
    saveBadge(5);
    drawMap();
    say5('Hebat! Kamu dapat Lencana Variabel 🏅', 'You earned the Variables Badge!');
  }
}

$('run5').onclick = run5;
$('next5').onclick = () => { level5++; load5(); };
