// Modul 1: Perintah
// Arah: 0 atas, 1 kanan, 2 bawah, 3 kiri. Posisi: [kolom, baris]
const LEVELS = [
  { start:[0,4], dir:1, star:[3,4], walls:[] },
  { start:[0,4], dir:1, star:[2,2], walls:[] },
  { start:[0,4], dir:1, star:[4,4], walls:[[2,4],[2,3]] }
];
let level = 0, program = [], pos, dir, running = false, finished = false;
const say = (id, en) => $('msg').innerHTML = id + '<span class="en">' + en + '</span>';

function draw(){
  const L = LEVELS[level];
  $('grid').innerHTML = '';
  for(let y=0;y<5;y++) for(let x=0;x<5;x++){
    const c = document.createElement('div');
    c.className = 'cell';
    if(L.walls.some(w => same(w,[x,y]))) c.classList.add('wall');
    if(same(pos,[x,y])){
      c.innerHTML = '<div class="robot" style="transform:rotate(' + dir*90 + 'deg)">▲</div>';
    } else if(same(L.star,[x,y])) c.textContent = '⭐';
    $('grid').appendChild(c);
  }
}

function showProgram(active){
  $('program').innerHTML = program.map((c,i) =>
    '<span class="block' + (i===active?' active':'') + '">' + LABEL[c] + '</span>').join('');
}

function restart(){
  pos = [...LEVELS[level].start];
  dir = LEVELS[level].dir;
  finished = false;
  draw();
}

function load(){
  program = [];
  $('title').innerHTML = 'Tantangan ' + (level+1) + ' dari 3<span class="en">Challenge ' + (level+1) + ' of 3</span>';
  $('next').hidden = true;
  $('msg').innerHTML = '';
  restart();
  showProgram();
}

function lock(on){
  running = on;
  $('m1').querySelectorAll('button').forEach(b => b.disabled = on);
}

async function run(){
  if(!program.length) return say('Susun perintah dulu.', 'Add some commands first.');
  restart();
  lock(true);
  say('Robot berjalan…', 'The robot is moving…');
  const L = LEVELS[level];
  for(let i=0;i<program.length;i++){
    showProgram(i);
    await new Promise(r => setTimeout(r,450));
    if(program[i]==='left') dir = (dir+3)%4;
    else if(program[i]==='right') dir = (dir+1)%4;
    else {
      const n = [pos[0]+STEP[dir][0], pos[1]+STEP[dir][1]];
      if(n[0]<0||n[0]>4||n[1]<0||n[1]>4||L.walls.some(w => same(w,n))){
        lock(false);
        return say('Ups, robot menabrak! Cari bug-nya.', 'Oops, the robot crashed! Find the bug.');
      }
      pos = n;
    }
    draw();
    if(same(pos,L.star)){ finished = true; break; }
  }
  lock(false);
  if(!finished) return say('Belum sampai. Coba perbaiki!', 'Not there yet. Try to fix it!');
  say('Hebat! Bintang didapat!', 'Great! You got the star!');
  if(level < LEVELS.length-1) $('next').hidden = false;
  else {
    saveBadge(1);
    drawMap();
  }
}

document.querySelectorAll('[data-cmd]').forEach(b => b.onclick = () => {
  if(running || program.length>=20) return;
  program.push(b.dataset.cmd);
  showProgram();
});
$('undo').onclick = () => { program.pop(); showProgram(); };
$('reset').onclick = load;
$('run').onclick = run;
$('next').onclick = () => { level++; load(); };
