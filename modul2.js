// ---------- Modul 2: Perulangan ----------
const SHAPES = [
  { id:'Persegi', en:'Square', x:90, y:210, h:0, len:120, times:4, turn:'90' },
  { id:'Segitiga', en:'Triangle', x:90, y:210, h:0, len:120, times:3, turn:'120' },
  { id:'Bintang', en:'Star', x:95, y:245, h:18, len:180, times:5, turn:'144' }
];
let level2 = 0, body = [], times = 2, drawing = false;

function trace(S, blocks, count){
  let x = S.x, y = S.y, h = S.h;
  const lines = [];
  for(let i=0;i<count;i++) for(const b of blocks){
    if(b==='F'){
      const nx = x + S.len*Math.sin(h*Math.PI/180), ny = y - S.len*Math.cos(h*Math.PI/180);
      lines.push([x,y,nx,ny]);
      x = nx; y = ny;
    } else h += Number(b);
  }
  return lines;
}

// Dua gambar sama jika kumpulan garisnya sama
const keys = lines => [...new Set(lines.map(l =>
  [[l[0],l[1]],[l[2],l[3]]].map(p => p.map(Math.round).join(',')).sort().join(' ')))].sort().join('|');

const svgLine = (l, style) => '<line x1="'+l[0]+'" y1="'+l[1]+'" x2="'+l[2]+'" y2="'+l[3]+'" '+style+'/>';

function drawShape(lines){
  const S = SHAPES[level2];
  const guide = trace(S, ['F',S.turn], S.times).map(l => svgLine(l,'stroke="#9bb3cc" stroke-width="4" stroke-dasharray="8 6"'));
  const ink = lines.map(l => svgLine(l,'stroke="#e4572e" stroke-width="6" stroke-linecap="round"'));
  $('canvas').innerHTML = guide.join('') + ink.join('') + '<circle cx="'+S.x+'" cy="'+S.y+'" r="8" fill="#2563eb"/>';
}

function showLoop(){
  $('times').textContent = times;
  $('body').innerHTML = body.map(b => '<span class="block">' + (b==='F' ? '⬆ move' : '↻ turn '+b+'°') + '</span>').join('');
}

function say2(id, en){ $('msg2').innerHTML = id + '<span class="en">' + en + '</span>'; }

function load2(){
  const S = SHAPES[level2];
  body = []; times = 2;
  $('title2').innerHTML = S.id + ' (' + (level2+1) + ' dari 3)<span class="en">' + S.en + '</span>';
  $('msg2').innerHTML = '';
  $('next2').hidden = true;
  drawShape([]);
  showLoop();
}

function lock2(on){
  drawing = on;
  $('m2').querySelectorAll('button').forEach(b => b.disabled = on);
}

async function run2(){
  if(!body.length) return say2('Isi kotak perulangan dulu.', 'Fill the repeat box first.');
  const S = SHAPES[level2];
  const lines = trace(S, body, times);
  lock2(true);
  $('next2').hidden = true;
  say2('Menggambar…', 'Drawing…');
  drawShape([]);
  for(let i=1;i<=lines.length;i++){
    await new Promise(r => setTimeout(r,300));
    drawShape(lines.slice(0,i));
  }
  lock2(false);
  if(keys(lines) !== keys(trace(S, ['F',S.turn], S.times)))
    return say2('Belum sama. Cek jumlah ulangan dan sudutnya.', 'Not the same yet. Check the repeat number and angle.');
  say2('Hebat! Bentuknya pas!', 'Great! The shape matches!');
  if(level2 < SHAPES.length-1) $('next2').hidden = false;
  else {
    saveBadge(2);
    drawMap();
    say2('Hebat! Kamu dapat Lencana Perulangan 🏅', 'You earned the Loops Badge!');
  }
}

document.querySelectorAll('[data-b]').forEach(el => el.onclick = () => {
  if(body.length<4){ body.push(el.dataset.b); showLoop(); }
});
$('minus').onclick = () => { if(times>1){ times--; showLoop(); } };
$('plus').onclick = () => { if(times<8){ times++; showLoop(); } };
$('undo2').onclick = () => { body.pop(); showLoop(); };
$('reset2').onclick = load2;
$('run2').onclick = run2;
$('next2').onclick = () => { level2++; load2(); };
