// Modul 8: Proyek Game — desain, kode, uji, perbaiki
const CHOICES = {
  hero8:  [['🧺','keranjang / basket'],['🐱','kucing / cat'],['🤖','robot'],['🚀','roket / rocket'],['🐢','kura-kura / turtle']],
  good8:  [['🍎','apel / apple'],['⭐','bintang / star'],['🐟','ikan / fish'],['💎','permata / gem'],['🍩','donat / donut']],
  bad8:   [['💣','bom / bomb'],['🪨','batu / rock'],['👾','monster'],['🌧️','hujan / rain']],
  speed8: [['800','pelan / slow'],['600','sedang / medium'],['450','cepat / fast']],
  goal8:  [['5','5'],['10','10'],['15','15']],
  lives8: [['1','1'],['3','3'],['5','5']],
  catch8: [['1','score +1'],['2','score +2'],['-1','score −1']],
  hit8:   [['lives','lives −1'],['score','score −1'],['heal','lives +1']],
  level8: [['yes','lebih cepat / faster'],['no','tetap / same speed']]
};
const DESIGN = [...Object.keys(CHOICES), 'name8'];
let run8Id = 0, playing8 = false, hero = 2, thing, score8 = 0, lives = 3, count8 = 0;
const say8 = (id,en) => $('msg8').innerHTML = id + '<span class="en">' + en + '</span>';

Object.entries(CHOICES).forEach(([id,list]) => {
  $(id).innerHTML = '<option value="">❔ pilih / choose</option>' +
    list.map(([v,t]) => '<option value="'+v+'">' + (v.codePointAt(0)>127 ? v+' ' : '') + t + '</option>').join('');
});

// Simpan desain di perangkat ini, supaya game anak tidak hilang
function save8(){
  try { localStorage.setItem('game8', JSON.stringify(DESIGN.map(id => $(id).value))); } catch(e){}
}

function draw8(){
  let h = '';
  for(let y=0;y<6;y++) for(let x=0;x<5;x++){
    let t = '';
    if(y===5 && x===hero) t = $('hero8').value;
    if(thing && thing.x===x && thing.y===y) t = thing.bad ? $('bad8').value : $('good8').value;
    h += '<div class="sky">' + t + '</div>';
  }
  $('field8').innerHTML = h;
  $('hud8').textContent = 'score: ' + score8 + ' / ' + ($('goal8').value || '?') + '   ❤️ lives: ' + lives;
}

function stop8(){
  run8Id++;
  playing8 = false;
  [...DESIGN,'start8'].forEach(id => $(id).disabled = false);
}

function load8(){
  stop8();
  try {
    const saved = JSON.parse(localStorage.getItem('game8'));
    if(saved) DESIGN.forEach((id,i) => $(id).value = saved[i]);
  } catch(e){}
  hero = 2; thing = null; score8 = 0; lives = Number($('lives8').value || 3);
  $('msg8').innerHTML = '';
  draw8();
}

function move8(step){
  if(!playing8) return;
  hero = Math.max(0, Math.min(4, hero+step));
  draw8();
}

function spawn(){
  count8++;
  thing = { x: Math.floor(Math.random()*5), y:0, bad: count8%3===0 };
}

function end8(id, en){
  stop8();
  thing = null;
  draw8();
  say8(id, en);
}

async function start8(){
  if(DESIGN.some(id => !$(id).value.trim())) return say8('Lengkapi desain, aturan, dan nama game dulu.', 'Finish the design, rules and game name first.');
  save8();
  stop8();
  const me = run8Id;
  playing8 = true;
  [...DESIGN,'start8'].forEach(id => $(id).disabled = true);
  const goal = Number($('goal8').value);
  let delay = Number($('speed8').value), faster = false;
  hero = 2; score8 = 0; count8 = 0; lives = Number($('lives8').value);
  say8('Main! Ketuk ◀ ▶ atau tombol panah.', 'Play! Tap ◀ ▶ or use the arrow keys.');
  $('play8').scrollIntoView({behavior:'smooth'});
  spawn(); draw8();
  while(count8 <= 40){
    await new Promise(r => setTimeout(r,delay));
    if(me !== run8Id) return;
    if(thing.y < 5) thing.y++;
    else {
      if(thing.x===hero){
        const hit = $('hit8').value;
        if(!thing.bad) score8 = Math.max(0, score8 + Number($('catch8').value));
        else if(hit==='lives') lives--;
        else if(hit==='heal') lives++;
        else score8 = Math.max(0, score8-1);
      }
      // if: game over / menang / naik level
      if(lives<=0) return end8('Game over. Uji lagi, atau ubah desainmu!', 'Game over. Test again, or change your design!');
      if(score8>=goal){
        saveBadge(8);
        drawMap();
        return end8('Menang! ' + 'Level 2 selesai: Pencipta 🏆', 'You win! Level 2 complete: Creator!');
      }
      if(!faster && score8>=goal/2 && $('level8').value==='yes'){
        faster = true; delay -= 100;
        say8('Level up! Lebih cepat.', 'Level up! Faster now.');
      }
      spawn();
    }
    draw8();
  }
  end8('Waktu habis. Apakah aturanmu membuat skor naik? Perbaiki!', 'Time is up. Does your rule make the score go up? Fix it!');
}

DESIGN.forEach(id => $(id).onchange = () => { save8(); lives = Number($('lives8').value || 3); draw8(); });
$('left8').onclick = () => move8(-1);
$('right8').onclick = () => move8(1);
$('stop8').onclick = () => end8('Berhenti. Apa yang mau kamu perbaiki?', 'Stopped. What do you want to fix?');
$('start8').onclick = start8;
document.addEventListener('keydown', e => {
  if(!playing8 || (e.key!=='ArrowLeft' && e.key!=='ArrowRight')) return;
  e.preventDefault();
  move8(e.key==='ArrowLeft' ? -1 : 1);
});
