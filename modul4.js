// ---------- Modul 4: Debugging ----------
const move='move', left='left', right='right';
const BUGS = [
  { start:[0,4], dir:1, star:[2,2], walls:[], code:[move,move,right,move,move],
    id:'Robot salah belok. Ada 1 bug.', en:'The robot turns the wrong way. There is 1 bug.' },
  { start:[0,4], dir:0, star:[2,2], walls:[], code:[move,move,right,move],
    id:'Robot berhenti sebelum sampai. Ada 1 bug.', en:'The robot stops too early. There is 1 bug.' },
  { start:[0,4], dir:1, star:[4,4], walls:[[2,4],[2,3]], code:[right,move,move,right,move,move,left,move,move,right,move,move],
    id:'Bos terakhir! Ada 2 bug.', en:'Final boss! There are 2 bugs.' }
];
let level4 = 0, code = [], sel = -1, bpos, bdir, at = 0, run4Id = 0, busy = false;
const say4 = (id,en) => $('msg4').innerHTML = id + '<span class="en">' + en + '</span>';

function draw4(){
  const M = BUGS[level4];
  $('grid4').innerHTML = '';
  for(let y=0;y<5;y++) for(let x=0;x<5;x++){
    const c = document.createElement('div');
    c.className = 'cell' + (M.walls.some(w => same(w,[x,y])) ? ' wall' : '');
    if(same(bpos,[x,y])) c.innerHTML = '<div class="robot" style="transform:rotate(' + bdir*90 + 'deg)">▲</div>';
    else if(same(M.star,[x,y])) c.textContent = '⭐';
    $('grid4').appendChild(c);
  }
}

function showCode(active){
  $('code').innerHTML = '';
  code.forEach((c,i) => {
    const b = document.createElement('button');
    b.textContent = (i+1) + '. ' + LABEL[c];
    b.className = i===active ? 'active' : i===sel ? 'sel' : '';
    b.disabled = busy;
    b.onclick = () => { sel = i; rewind(); showCode(); };
    $('code').appendChild(b);
  });
}

function rewind(){
  run4Id++;
  at = 0;
  bpos = [...BUGS[level4].start];
  bdir = BUGS[level4].dir;
  $('msg4').innerHTML = '';
  $('next4').hidden = true;
  draw4();
}

function lock4(on){
  busy = on;
  $('m4').querySelectorAll('button:not(.back):not(#reset4)').forEach(b => b.disabled = on);
}

function load4(){
  const M = BUGS[level4];
  lock4(false);
  code = [...M.code]; sel = -1;
  $('title4').innerHTML = 'Bengkel ' + (level4+1) + ' dari 3<span class="en">Workshop ' + (level4+1) + ' of 3</span>';
  $('story4').innerHTML = M.id + '<span class="en">' + M.en + '</span>';
  rewind();
  showCode();
}

// Jalankan satu blok. Hasil: true jika program masih bisa lanjut.
function oneStep(){
  const M = BUGS[level4], c = code[at];
  showCode(at);
  if(c===left) bdir = (bdir+3)%4;
  else if(c===right) bdir = (bdir+1)%4;
  else {
    const n = [bpos[0]+STEP[bdir][0], bpos[1]+STEP[bdir][1]];
    if(n[0]<0||n[0]>4||n[1]<0||n[1]>4||M.walls.some(w => same(w,n))){
      say4('Menabrak di blok ' + (at+1) + '. Periksa blok itu dan sebelumnya.', 'Crash at block ' + (at+1) + '. Check it and the ones before.');
      at = code.length;
      return false;
    }
    bpos = n;
  }
  at++;
  draw4();
  if(same(bpos,M.star)){
    at = code.length;
    if(level4 < BUGS.length-1){
      say4('Hebat! Bug sudah diperbaiki!', 'Great! You fixed the bug!');
      $('next4').hidden = false;
    } else {
      saveBadge(4);
      drawMap();
      say4('Selamat! Kamu menamatkan Level 1 🏆', 'Congratulations! You finished Level 1!');
    }
    return false;
  }
  if(at>=code.length){
    say4('Belum sampai. Cari bug-nya!', 'Not there yet. Find the bug!');
    return false;
  }
  return true;
}

async function run4(){
  if(!code.length) return;
  rewind();
  const me = run4Id;
  lock4(true);
  let more = true;
  while(more){
    await new Promise(r => setTimeout(r,450));
    if(me !== run4Id) return;
    more = oneStep();
  }
  lock4(false);
}

$('step4').onclick = () => {
  if(!code.length) return;
  if(at===0 || at>=code.length) rewind();
  oneStep();
};
$('run4').onclick = run4;
$('reset4').onclick = load4;
$('next4').onclick = () => { level4++; load4(); };
const needSel = () => sel<0 && (say4('Ketuk sebuah blok dulu.', 'Tap a block first.'), true);
document.querySelectorAll('[data-fix]').forEach(el => el.onclick = () => {
  rewind();
  if(needSel()) return;
  code[sel] = el.dataset.fix; showCode();
});
$('add4').onclick = () => {
  rewind();
  if(needSel() || code.length>=16) return;
  code.splice(sel+1,0,move); sel++; showCode();
};
$('del4').onclick = () => {
  rewind();
  if(needSel()) return;
  code.splice(sel,1); sel = -1; showCode();
};

