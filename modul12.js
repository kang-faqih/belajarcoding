// Modul 12: Karya Akhir — rencanakan, buat, presentasikan
const TEMPLATES = {
  quiz: '<style>\n  body { font-family: sans-serif; background: #fff3b0; }\n</style>\n\n<h1>Kuisku</h1>\n<p>Hewan apa yang mengeong?</p>\n<input id="reply">\n<button id="go">Jawab</button>\n<p id="result"></p>\n\n<script>\n  let answer = "kucing";\n  document.getElementById("go").onclick = function () {\n    let reply = document.getElementById("reply").value;\n    if (reply === answer) {\n      document.getElementById("result").textContent = "Benar!";\n    } else {\n      document.getElementById("result").textContent = "Coba lagi";\n    }\n  };\n<\/script>\n',
  counter: '<style>\n  body { font-family: sans-serif; text-align: center; }\n  button { font-size: 40px; }\n</style>\n\n<h1>Game Klik</h1>\n<button id="go">⭐</button>\n<p id="result">score: 0</p>\n\n<script>\n  let score = 0;\n  document.getElementById("go").onclick = function () {\n    score = score + 1;\n    document.getElementById("result").textContent = "score: " + score;\n  };\n<\/script>\n',
  hobby: '<style>\n  body { font-family: sans-serif; background: #e0f2ff; }\n  h1 { color: darkblue; }\n</style>\n\n<h1>Hobiku</h1>\n<p>Aku suka menggambar.</p>\n<button id="go">Kejutan</button>\n<p id="result"></p>\n\n<script>\n  document.getElementById("go").onclick = function () {\n    document.getElementById("result").textContent = "Halo, teman! 🎉";\n  };\n<\/script>\n'
};
const PLAN = ['kind12','title12','user12'];
const TALK = ['talk1','talk2','talk3'];
let step12 = 0;
const say12 = (id,en) => $('msg12').innerHTML = id + '<span class="en">' + en + '</span>';

function save12(){
  const data = {};
  [...PLAN,'editor12',...TALK,'nick12'].forEach(id => data[id] = $(id).value);
  try { localStorage.setItem('capstone', JSON.stringify(data)); } catch(e){}
}

const page12 = () => '<!DOCTYPE html><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
  $('editor12').value.replace(/[“”]/g,'"').replace(/[‘’]/g,"'");

function show12(n){
  step12 = n;
  [0,1,2].forEach(i => $('step12_'+i).hidden = i!==n);
  $('title_12').innerHTML = [['1. Rencanakan','Plan'],['2. Buat dan uji','Build and test'],['3. Presentasikan','Present']]
    .map(([id,en]) => id + '<span class="en">' + en + '</span>')[n];
  $('msg12').innerHTML = '';
  window.scrollTo(0,0);
}

function load12(){
  try {
    const data = JSON.parse(localStorage.getItem('capstone')) || {};
    Object.entries(data).forEach(([id,v]) => $(id).value = v);
  } catch(e){}
  $('cert12').hidden = true;
  show12(0);
}

// Periksa karya: ada judul, gaya, dan sesuatu yang bisa diklik
function missing12(){
  const doc = new DOMParser().parseFromString(page12(),'text/html');
  const h1 = doc.querySelector('h1');
  if(!h1 || !h1.textContent.trim()) return ['judul <h1>', 'an <h1> title'];
  if(!doc.querySelector('style')) return ['hiasan <style>', 'a <style>'];
  if(!doc.querySelector('button') || !doc.querySelector('script')) return ['<button> dan <script>', 'a <button> and a <script>'];
  return null;
}

function certificate12(){
  const c = $('canvas12'), g = c.getContext('2d');
  g.fillStyle = '#fffdf2'; g.fillRect(0,0,800,560);
  g.strokeStyle = '#f59e0b'; g.lineWidth = 14; g.strokeRect(20,20,760,520);
  g.textAlign = 'center';
  const text = (t,y,font,color) => { g.font = font; g.fillStyle = color || '#17324d'; g.fillText(t,400,y,680); };
  text('🏆', 110, '56px sans-serif');
  text('SERTIFIKAT / CERTIFICATE', 170, 'bold 36px sans-serif');
  text('Diberikan kepada / Awarded to', 225, '22px sans-serif');
  text($('nick12').value.trim(), 290, 'bold 52px sans-serif', '#2563eb');
  text('telah menamatkan Penjelajah Kode · 12 modul', 350, '24px sans-serif');
  text('for completing Code Explorer · 12 modules', 382, 'italic 20px sans-serif');
  text('Karya / Project: ' + $('title12').value.trim(), 440, 'bold 24px sans-serif');
  text(new Date().toLocaleDateString('id-ID', {day:'numeric', month:'long', year:'numeric'}), 495, '20px sans-serif');
  $('cert12').hidden = false;
}

function download12(href, name){
  const a = document.createElement('a');
  a.href = href; a.download = name; a.click();
}

[...PLAN,'editor12',...TALK,'nick12'].forEach(id => $(id).addEventListener('input', save12));

$('plan12').onclick = () => {
  if(PLAN.some(id => !$(id).value.trim())) return say12('Lengkapi rencanamu dulu.', 'Finish your plan first.');
  if(!$('editor12').value.trim()) $('editor12').value = TEMPLATES[$('kind12').value];
  save12(); show12(1);
  $('preview12').srcdoc = page12();
};
$('test12').onclick = () => {
  $('preview12').srcdoc = page12();   // berjalan di kotak aman (sandbox)
  const m = missing12();
  if(m) return say12('Karyamu masih perlu ' + m[0].replace(/</g,'&lt;') + '.', 'Your project still needs ' + m[1].replace(/</g,'&lt;') + '.');
  say12('Bagus! Coba klik tombolmu, lalu ubah agar jadi karyamu sendiri.', 'Good! Try your button, then change it to make it yours.');
};
$('template12').onclick = () => {
  if(!confirm('Ganti kode dengan contoh awal? / Replace your code with the starter?')) return;
  $('editor12').value = TEMPLATES[$('kind12').value]; save12();
  $('preview12').srcdoc = page12();
};
$('ready12').onclick = () => {
  if(missing12()) return $('test12').onclick();
  if($('editor12').value.trim() === TEMPLATES[$('kind12').value].trim())
    return say12('Ini masih contoh. Ubah judul, teks, atau warnanya!', 'This is still the starter. Change the title, text or colors!');
  show12(2);
};
$('finish12').onclick = () => {
  if([...TALK,'nick12'].some(id => !$(id).value.trim())) return say12('Jawab semua pertanyaan dan isi nama panggilan.', 'Answer every question and add your nickname.');
  saveBadge(12);
  drawMap();
  certificate12();
  say12('Selamat! Kamu lulus! 🎉', 'Congratulations! You graduated!');
  $('cert12').scrollIntoView({behavior:'smooth'});
};
$('back12a').onclick = () => show12(0);
$('back12b').onclick = () => show12(1);
$('work12').onclick = () => download12(URL.createObjectURL(new Blob([page12()], {type:'text/html'})), 'karyaku.html');
$('getcert12').onclick = () => download12($('canvas12').toDataURL('image/png'), 'sertifikat.png');
