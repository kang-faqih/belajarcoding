// Modul 7: Fungsi (Functions)
const PART = { door:'🚪', win:'🪟', roof:'🔺', winN:'🪟×n' };
const CITIES = [
  { funcs:['house'], parts:['door','win','roof'], calls:['house'],
    target:['door win roof','door win roof','door win roof'],
    id:'Buat fungsi house(), lalu panggil sampai kotanya sama.', en:'Build house(), then call it to copy the city.' },
  { funcs:['house','building'], parts:['door','win','roof'], calls:['house','building'],
    target:['door roof','door win win roof','door roof','door win win roof'],
    id:'Buat 2 fungsi: house() pendek dan building() tinggi.', en:'Make 2 functions: a short house() and a tall building().' },
  { funcs:['tower'], parts:['door','winN','roof'], calls:['tower(1)','tower(2)','tower(3)'],
    target:['door win roof','door win win win roof','door win win roof'],
    id:'n adalah angka yang kamu kirim ke tower(n). Tebak juga total jendelanya.', en:'n is the number you send to tower(n). Guess the total windows too.' }
];
let level7 = 0, run7Id = 0, funcs = {}, editing = 'house', calls = [];
const say7 = (id,en) => $('msg7').innerHTML = id + '<span class="en">' + en + '</span>';

// Gambar satu gedung dari bawah ke atas
const tower7 = parts => '<div class="bld">' + parts.map(p => '<span>' + PART[p] + '</span>').join('') + '</div>';
const chip = text => '<span class="block">' + text + '</span>';

function build(call){
  const [, name, n] = call.match(/(\w+)(?:\((\d)\))?/);
  return funcs[name].flatMap(p => p==='winN' ? Array(Number(n)).fill('win') : [p]);
}

function showCode7(){
  $('funcs').innerHTML = '';
  CITIES[level7].funcs.forEach(name => {
    const b = document.createElement('button');
    b.className = 'mod' + (name===editing ? ' sel' : '');
    b.innerHTML = 'function ' + name + (level7===2 ? '(n)' : '()') + '<div class="chips">' +
      funcs[name].map(p => chip(PART[p])).join('') + '</div>';
    b.onclick = () => { editing = name; showCode7(); };
    $('funcs').appendChild(b);
  });
  $('calls').innerHTML = calls.map(c => chip(c.includes('(') ? c : c+'()')).join('');
}

function buttons(id, list, label, action){
  $(id).innerHTML = '';
  list.forEach(item => {
    const b = document.createElement('button');
    b.textContent = label(item);
    b.onclick = () => { action(item); reset7(); showCode7(); };
    $(id).appendChild(b);
  });
}

function lock7(on){
  $('m7').querySelectorAll('button:not(.back):not(#reset7), input').forEach(b => b.disabled = on);
}

// Bersihkan hasil tanpa menghapus kode anak
function reset7(){
  run7Id++;
  $('built').innerHTML = '';
  $('msg7').innerHTML = '';
  $('next7').hidden = true;
  lock7(false);
}

function load7(){
  const C = CITIES[level7];
  funcs = {}; C.funcs.forEach(f => funcs[f] = []);
  editing = C.funcs[0]; calls = [];
  $('title7').innerHTML = 'Kota ' + (level7+1) + ' dari 3<span class="en">City ' + (level7+1) + ' of 3</span>';
  $('story7').innerHTML = C.id + '<span class="en">' + C.en + '</span>';
  $('target').innerHTML = C.target.map(t => tower7(t.split(' '))).join('');
  $('guessrow').hidden = level7!==2;
  $('guess7').value = '';
  buttons('partbtns', C.parts, p => '+ ' + PART[p], p => { if(funcs[editing].length<5) funcs[editing].push(p); });
  buttons('callbtns', C.calls, c => '▶ ' + (c.includes('(') ? c : c+'()'), c => { if(calls.length<6) calls.push(c); });
  reset7();
  showCode7();
}

async function run7(){
  const C = CITIES[level7];
  if(C.funcs.some(f => !funcs[f].length)) return say7('Isi dulu fungsinya.', 'Fill your function first.');
  if(!calls.length) return say7('Panggil fungsinya dulu.', 'Call your function first.');
  if(level7===2 && $('guess7').value==='') return say7('Tebak dulu total jendelanya.', 'Guess the total windows first.');
  reset7();
  const me = run7Id;
  lock7(true);
  let windows = 0;
  const made = [];
  for(const call of calls){
    await new Promise(r => setTimeout(r,500));
    if(me !== run7Id) return;
    const parts = build(call);
    made.push(parts.join(' '));
    const count = parts.filter(p => p==='win').length;
    windows += count;
    $('built').innerHTML += tower7(parts);
    if(level7===2) say7(call + ' → return ' + count + ' jendela', call + ' returns ' + count + ' windows');
  }
  lock7(false);
  if(made.join('|') !== C.target.join('|'))
    return say7('Kotanya belum sama. Cek isi fungsi dan urutan panggilannya.', 'The city is different. Check the function and the order of calls.');
  if(level7===2 && Number($('guess7').value)!==windows)
    return say7('Kotanya pas! Hitung lagi total jendelanya.', 'The city matches! Count the windows again.');
  if(level7 < CITIES.length-1){
    say7('Hebat! Satu fungsi bisa dipakai berkali-kali.', 'Great! One function can be used many times.');
    $('next7').hidden = false;
  } else {
    saveBadge(7);
    drawMap();
    say7('Hebat! Kamu dapat Lencana Fungsi 🏅', 'You earned the Functions Badge!');
  }
}

$('undoPart').onclick = () => { funcs[editing].pop(); reset7(); showCode7(); };
$('undoCall').onclick = () => { calls.pop(); reset7(); showCode7(); };
$('reset7').onclick = load7;
$('run7').onclick = run7;
$('next7').onclick = () => { level7++; load7(); };
