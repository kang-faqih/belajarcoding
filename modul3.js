// ---------- Modul 3: Keputusan ----------
const MAZES = [
  { start:[0,4], dir:0, star:[4,0], walls:[[1,1],[1,2],[1,3],[1,4]], nested:false },
  { start:[4,4], dir:0, star:[0,0], walls:[[3,1],[3,2],[3,3],[3,4]], nested:false },
  { start:[0,4], dir:0, star:[4,0], walls:[[0,1],[3,2],[2,3]], nested:true }
];
const SLOTS = ['yes','open','closed','no'];
let level3 = 0, rpos, rdir, runId = 0;

const blocked = (M,x,y) => x<0||x>4||y<0||y>4||M.walls.some(w => same(w,[x,y]));
const say3 = (id,en) => $('msg3').innerHTML = id + '<span class="en">' + en + '</span>';

function draw3(){
  const M = MAZES[level3];
  $('grid3').innerHTML = '';
  for(let y=0;y<5;y++) for(let x=0;x<5;x++){
    const c = document.createElement('div');
    c.className = 'cell' + (blocked(M,x,y) ? ' wall' : '');
    if(same(rpos,[x,y])) c.innerHTML = '<div class="robot" style="transform:rotate(' + rdir*90 + 'deg)">▲</div>';
    else if(same(M.star,[x,y])) c.textContent = '⭐';
    $('grid3').appendChild(c);
  }
}

function lock3(on){
  [...SLOTS,'run3','reset3'].forEach(id => $(id).disabled = on);
}

function restart3(){
  rpos = [...MAZES[level3].start];
  rdir = MAZES[level3].dir;
  draw3();
}

function load3(){
  runId++;
  const M = MAZES[level3];
  SLOTS.forEach(id => $(id).value = '');
  $('simple').hidden = M.nested;
  $('nested').hidden = !M.nested;
  $('title3').innerHTML = 'Labirin ' + (level3+1) + ' dari 3<span class="en">Maze ' + (level3+1) + ' of 3</span>';
  $('msg3').innerHTML = '';
  $('next3').hidden = true;
  lock3(false);
  restart3();
}

async function run3(){
  const M = MAZES[level3];
  const used = M.nested ? ['open','closed','no'] : ['yes','no'];
  if(used.some(id => !$(id).value)) return say3('Pilih semua perintah dulu.', 'Choose all the commands first.');
  const me = ++runId;
  restart3();
  lock3(true);
  $('reset3').disabled = false;
  $('next3').hidden = true;
  say3('Robot sedang berpikir…', 'The robot is thinking…');
  for(let i=0;i<30;i++){
    await new Promise(r => setTimeout(r,350));
    if(me !== runId) return;
    const wall = blocked(M, rpos[0]+STEP[rdir][0], rpos[1]+STEP[rdir][1]);
    let cmd = $('no').value;
    if(wall){
      const r = STEP[(rdir+1)%4];
      cmd = !M.nested ? $('yes').value : $(blocked(M, rpos[0]+r[0], rpos[1]+r[1]) ? 'closed' : 'open').value;
    }
    if(cmd==='left') rdir = (rdir+3)%4;
    else if(cmd==='right') rdir = (rdir+1)%4;
    else if(wall){
      lock3(false);
      return say3('Ups, robot menabrak! Apa yang harus ia lakukan di depan tembok?', 'Oops, a crash! What should it do at a wall?');
    } else rpos = [rpos[0]+STEP[rdir][0], rpos[1]+STEP[rdir][1]];
    draw3();
    if(same(rpos,M.star)){
      lock3(false);
      if(level3 < MAZES.length-1){
        say3('Hebat! Keputusan robot tepat!', 'Great! The robot decided well!');
        $('next3').hidden = false;
      } else {
        saveBadge(3);
        drawMap();
        say3('Hebat! Kamu dapat Lencana Keputusan 🏅', 'You earned the Decisions Badge!');
      }
      return;
    }
  }
  lock3(false);
  say3('Robot berputar-putar. Ubah aturanmu!', 'The robot is going in circles. Change your rule!');
}

SLOTS.forEach(id => $(id).innerHTML =
  '<option value="">❔ pilih / choose</option><option value="move">⬆ maju / move</option>' +
  '<option value="left">↺ belok kiri / turn left</option><option value="right">↻ belok kanan / turn right</option>');
$('run3').onclick = run3;
$('reset3').onclick = load3;
$('next3').onclick = () => { level3++; load3(); };

