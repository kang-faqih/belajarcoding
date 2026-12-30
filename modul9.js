// Modul 9: HTML & CSS — halaman "Hobiku"
const LESSONS = [
  { id:'Buat judul dengan <h1> dan satu paragraf dengan <p>. Jangan lupa tag penutup.', en:'Make a title with <h1> and a paragraph with <p>. Remember the closing tags.',
    start:'<h1>Hobiku</h1>\n<!-- Tulis <p> di bawah ini / Write a <p> below -->\n' },
  { id:'Buat daftar 3 benda favorit dengan <ul> dan <li>.', en:'Make a list of 3 favorite things with <ul> and <li>.',
    start:'<ul>\n  <li>Buku</li>\n</ul>\n' },
  { id:'Hias! Beri h1 warna (color) dan body warna latar (background).', en:'Style it! Give h1 a color and body a background.',
    start:'<style>\n  h1 {\n  }\n</style>\n' }
];
let level9 = 0, pages = ['','',''];
const say9 = (id,en) => $('msg9').innerHTML = id + '<span class="en">' + en + '</span>';
const escape9 = t => t.replace(/</g,'&lt;').replace(/>/g,'&gt;');

// Kode dari semua tahap digabung menjadi satu halaman
function page9(){
  return '<!DOCTYPE html><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    pages.slice(0,level9+1).join('\n');
}

function preview9(){
  pages[level9] = $('editor').value;
  $('preview').srcdoc = page9();   // sandbox di index.html mencegah skrip berjalan
  try { localStorage.setItem('page9', JSON.stringify(pages)); } catch(e){}
}

function load9(){
  try { pages = JSON.parse(localStorage.getItem('page9')) || pages; } catch(e){}
  const L = LESSONS[level9];
  $('title9').innerHTML = 'Halaman Hobiku ' + (level9+1) + ' dari 3<span class="en">My Hobby Page ' + (level9+1) + ' of 3</span>';
  $('story9').innerHTML = escape9(L.id) + '<span class="en">' + escape9(L.en) + '</span>';
  $('editor').value = pages[level9] || L.start;
  $('msg9').innerHTML = '';
  $('next9').hidden = true;
  $('download9').hidden = true;
  preview9();
}

// Mengembalikan petunjuk jika belum benar, atau null jika sudah benar
function problem9(code){
  const doc = new DOMParser().parseFromString(code,'text/html');
  const filled = sel => [...doc.querySelectorAll(sel)].filter(el => el.textContent.trim());
  const closed = tag => (code.match(new RegExp('<'+tag+'[\\s>]','gi'))||[]).length === (code.match(new RegExp('</'+tag+'>','gi'))||[]).length;
  const open = ['h1','p','ul','li','style'].find(t => !closed(t));
  if(open) return ['Ada tag <'+open+'> yang belum ditutup.', 'A <'+open+'> tag is not closed.'];
  if(level9===0){
    if(!filled('h1').length) return ['Judul <h1> belum berisi.', 'The <h1> title is empty.'];
    if(!filled('p').length) return ['Tambahkan paragraf <p> berisi tulisan.', 'Add a <p> with some words.'];
  }
  if(level9===1 && filled('ul > li').length<3) return ['Butuh 3 <li> di dalam <ul>.', 'You need 3 <li> inside <ul>.'];
  if(level9===2){
    const sheet = new CSSStyleSheet();
    sheet.replaceSync([...doc.querySelectorAll('style')].map(s => s.textContent).join('\n'));
    const rule = (name, props) => [...sheet.cssRules].some(r => r.selectorText &&
      r.selectorText.split(',').map(x => x.trim()).includes(name) && props.some(p => r.style.getPropertyValue(p)));
    if(!rule('h1',['color'])) return ['Tulis di dalam h1 { }: color: blue;', 'Write inside h1 { }: color: blue;'];
    if(!rule('body',['background','background-color'])) return ['Tambahkan body { background: yellow; }', 'Add body { background: yellow; }'];
  }
  return null;
}

function check9(){
  preview9();
  const p = problem9($('editor').value);
  if(p) return say9(escape9(p[0]), escape9(p[1]));
  if(level9 < LESSONS.length-1){
    say9('Hebat! Kodemu benar!', 'Great! Your code works!');
    $('next9').hidden = false;
  } else {
    saveBadge(9);
    drawMap();
    $('download9').hidden = false;
    say9('Hebat! Kamu dapat Lencana Web 🏅', 'You earned the Web Badge!');
  }
}

$('editor').oninput = preview9;
document.querySelectorAll('[data-key]').forEach(b => b.onclick = () => {
  const e = $('editor');
  e.setRangeText(b.dataset.key, e.selectionStart, e.selectionEnd, 'end');
  e.focus();
  preview9();
});
$('check9').onclick = check9;
$('reset9').onclick = () => { pages[level9] = LESSONS[level9].start; $('editor').value = pages[level9]; $('msg9').innerHTML = ''; preview9(); };
$('next9').onclick = () => { level9++; load9(); };
$('download9').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([page9()], {type:'text/html'}));
  a.download = 'hobiku.html';
  a.click();
};
