// Modul 10: JavaScript — kuis buatan sendiri
const QUIZ = [
  { id:'Isi dua string: pertanyaan dan jawaban. String ditulis di antara tanda kutip " ".', en:'Fill two strings: a question and an answer. Strings go inside quotes.',
    add:'let question = "Hewan apa yang mengeong?";\nlet answer = "";\n' },
  { id:'Lengkapi check(): ganti ___ agar jawaban benar dikenali.', en:'Complete check(): replace ___ so the right answer is found.',
    add:'\nfunction check(reply) {\n  if (reply === ___) {\n    return "Benar! / Correct!";\n  } else {\n    return "Coba lagi / Try again";\n  }\n}\n' },
  { id:'Tambah skor: buat let score = 0; di atas, lalu score = score + 1; saat jawaban benar.', en:'Add a score: write let score = 0; at the top, then score = score + 1; when the answer is right.',
    add:'' }
];
let level10 = 0, token10 = 0;
const say10 = (id,en) => $('msg10').innerHTML = id + '<span class="en">' + en + '</span>';

// Keyboard ponsel sering memakai kutip miring, ubah menjadi kutip lurus
const tidy = code => code.replace(/[“”]/g,'"').replace(/[‘’]/g,"'");

// Skrip ini berjalan DI DALAM kotak aman (iframe), bukan di halaman utama
function harness(token){
  const out = { token: token };
  try {
    if(window.kidError) throw new Error(window.kidError);
    if(typeof question === 'string') out.question = question;
    if(typeof answer === 'string') out.answer = answer;
    const h = document.createElement('h3'), input = document.createElement('input'),
          button = document.createElement('button'), result = document.createElement('p');
    h.textContent = out.question || '?';
    button.textContent = 'Jawab / Answer';
    document.body.append(h, input, button, result);
    button.onclick = () => {
      if(typeof check !== 'function'){ result.textContent = 'check() belum ada / not yet'; return; }
      result.textContent = check(input.value) + (typeof score === 'number' ? ' · score: ' + score : '');
    };
    if(typeof check === 'function' && out.answer){
      const before = typeof score === 'number' ? score : null;
      out.right = String(check(out.answer));
      const mid = before === null ? null : score;
      out.wrong = String(check(out.answer + 'x'));
      if(before !== null){ out.gain = mid - before; out.extra = score - mid; score = before; }
    }
  } catch(e){ out.error = e.message; }
  parent.postMessage(out, '*');
}

function run10(){
  const code = tidy($('editor10').value);
  try { localStorage.setItem('code10', code); } catch(e){}
  const safe = code.replace(/<\/script/gi, '<\\/script');
  const tag = js => '<script>' + js + '<\/script>';
  $('preview10').srcdoc = '<meta charset="UTF-8"><body style="font-family:sans-serif">' +
    tag('window.onerror = m => { window.kidError = m; };') + tag(safe) + tag('(' + harness + ')(' + (++token10) + ')');
}

window.addEventListener('message', e => {
  const r = e.data;
  if(e.source !== $('preview10').contentWindow || !r || r.token !== token10) return;
  if(r.error) return say10('Ada kesalahan ketik. Cek tanda kutip, kurung, dan titik koma.', 'There is an error. Check quotes, brackets and semicolons.');
  if(!r.question || !r.answer) return say10('question dan answer harus berisi teks.', 'question and answer need some text.');
  if(level10>0 && (r.right === undefined || r.right === r.wrong || !/benar|correct/i.test(r.right)))
    return say10('check() belum mengenali jawaban benar. Ganti ___ dengan answer.', 'check() does not find the right answer yet. Replace ___ with answer.');
  if(level10===2 && (r.gain !== 1 || r.extra !== 0))
    return say10('Skor harus naik 1 hanya saat jawaban benar.', 'The score should go up by 1 only for a right answer.');
  if(level10 < QUIZ.length-1){
    say10('Hebat! Coba kuismu, lalu lanjut.', 'Great! Try your quiz, then go on.');
    $('next10').hidden = false;
  } else {
    saveBadge(10);
    drawMap();
    say10('Hebat! Kamu dapat Lencana JavaScript 🏅', 'You earned the JavaScript Badge!');
  }
});

function show10(){
  const Q = QUIZ[level10];
  $('title10').innerHTML = 'Kuisku ' + (level10+1) + ' dari 3<span class="en">My Quiz ' + (level10+1) + ' of 3</span>';
  $('story10').innerHTML = Q.id + '<span class="en">' + Q.en + '</span>';
  $('msg10').innerHTML = '';
  $('next10').hidden = true;
}

function load10(){
  $('editor10').value = QUIZ[0].add;
  $('preview10').srcdoc = '';
  token10++;
  show10();
}

document.querySelectorAll('[data-js]').forEach(b => b.onclick = () => {
  const e = $('editor10');
  e.setRangeText(b.dataset.js, e.selectionStart, e.selectionEnd, 'end');
  e.focus();
});
$('run10').onclick = run10;
$('reset10').onclick = load10;
// Kode anak diteruskan ke tahap berikutnya
$('next10').onclick = () => { level10++; $('editor10').value += QUIZ[level10].add; show10(); };
$('saved10').onclick = () => {
  let code = null;
  try { code = localStorage.getItem('code10'); } catch(e){}
  if(!code) return say10('Belum ada kode tersimpan.', 'No saved code yet.');
  $('editor10').value = code;
};
