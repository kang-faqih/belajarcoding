// Modul 11: Data & AI — AI kecil yang belajar dari contoh (nearest neighbor)
const FEATURES = ['sayap/wings','sirip/flipper','berenang/swims','terbang/flies'];
const ANIMALS = {
  eagle:   ['🦅','elang / eagle',[1,0,0,1]],
  parrot:  ['🦜','nuri / parrot',[1,0,0,1]],
  fish:    ['🐟','ikan / fish',[0,1,1,0]],
  tropic:  ['🐠','ikan hias / tropical fish',[0,1,1,0]],
  dove:    ['🕊️','merpati / dove',[1,0,0,1]],
  shark:   ['🦈','hiu / shark',[0,1,1,0]],
  penguin: ['🐧','penguin',[1,1,1,0]],
  owl:     ['🦉','burung hantu / owl',[1,0,0,1]],
  puffer:  ['🐡','ikan buntal / pufferfish',[0,1,1,0]]
};
const NAME = { bird:'burung / bird', fish:'ikan / fish' };
let level11 = 0, train = [];   // data latih: [hewan, label]
const say11 = (id,en) => $('msg11').innerHTML = id + '<span class="en">' + en + '</span>';

// Tebakan = label contoh yang cirinya paling mirip
function predict(key){
  const f = ANIMALS[key][2];
  let best = null, score = -1;
  train.forEach(([k,label]) => {
    const same4 = ANIMALS[k][2].filter((v,i) => v===f[i]).length;
    if(same4 > score){ score = same4; best = [k,label]; }
  });
  return best;
}

function card11(key, extra){
  const [icon, name, f] = ANIMALS[key];
  const tags = FEATURES.filter((t,i) => f[i]).map(t => '<span class="tag">' + t + '</span>').join('');
  return '<div class="animal"><b>' + icon + ' ' + name + '</b><div class="chips">' + tags + '</div>' + (extra||'') + '</div>';
}

function pick(id, pairs){
  return '<select id="' + id + '"><option value="">❔ pilih / choose</option>' +
    pairs.map(([v,t]) => '<option value="'+v+'">'+t+'</option>').join('') + '</select>';
}
const labelPick = id => pick(id, Object.entries(NAME));

function guess11(key){
  const [k,label] = predict(key);
  return '<div>🤖 AI: <b>' + NAME[label] + '</b><span class="en">paling mirip / most similar: ' + ANIMALS[k][0] + '</span></div>';
}

const START_SET = ['eagle','parrot','fish','tropic'];

function load11(){
  const titles = [['Latih AI','Train the AI'],['Uji AI','Test the AI'],['Perbaiki data','Fix the data']];
  $('title11').innerHTML = titles[level11][0] + ' (' + (level11+1) + ' dari 3)<span class="en">' + titles[level11][1] + '</span>';
  $('msg11').innerHTML = '';
  $('next11').hidden = true;
  $('result11').innerHTML = '';
  $('run11').disabled = false;
  if(level11===0){
    train = [];
    $('work11').innerHTML = '<p>Beri label setiap contoh.<span class="en">Label each example.</span></p>' +
      START_SET.map(k => card11(k, labelPick('lab_'+k))).join('');
  } else if(level11===1){
    $('work11').innerHTML = '<p>Sekarang hewan baru: penguin. Apa tebakan AI?<span class="en">A new animal: penguin. What does the AI say?</span></p>' +
      card11('penguin') + '<label>Kenapa AI bisa salah?<span class="en">Why can the AI be wrong?</span>' +
      pick('why11', [['lazy','AI-nya malas / the AI is lazy'],['data','Contoh latihnya kurang beragam / examples are not varied'],['color','Layarnya kurang terang / the screen is dim']]) + '</label>';
  } else {
    train = train.slice(0, START_SET.length);
    $('work11').innerHTML = '<p>Tambahkan SATU contoh agar AI mengenal penguin.<span class="en">Add ONE example so the AI learns about penguins.</span></p>' +
      '<label>Contoh baru<span class="en">New example</span>' +
      pick('add11', ['owl','penguin','puffer'].map(k => [k, ANIMALS[k][0]+' '+ANIMALS[k][1]])) + '</label>' +
      '<label>Labelnya<span class="en">Its label</span>' + labelPick('addlab11') + '</label>';
  }
}

function run11(){
  if([...$('work11').querySelectorAll('select')].some(s => !s.value)) return say11('Isi semua pilihan dulu.', 'Fill every choice first.');
  if(level11===0){
    train = START_SET.map(k => [k, $('lab_'+k).value]);
    $('result11').innerHTML = card11('dove', guess11('dove')) + card11('shark', guess11('shark'));
    if(predict('dove')[1]!=='bird' || predict('shark')[1]!=='fish' || train.some(([k,l]) => l !== (k==='eagle'||k==='parrot' ? 'bird' : 'fish')))
      return say11('AI belajar dari labelmu. Ada label yang keliru!', 'The AI learns from your labels. Some label is wrong!');
    say11('Hebat! AI menebak dengan benar.', 'Great! The AI guessed right.');
  } else if(level11===1){
    $('result11').innerHTML = card11('penguin', guess11('penguin'));
    if($('why11').value!=='data') return say11('Lihat contoh latihnya. Adakah burung yang berenang?', 'Look at the examples. Is there a bird that swims?');
    say11('Betul! AI hanya melihat burung yang terbang. Ini disebut bias.', 'Right! The AI only saw flying birds. This is called bias.');
  } else {
    train = train.slice(0, START_SET.length).concat([[$('add11').value, $('addlab11').value]]);
    $('result11').innerHTML = card11('penguin', guess11('penguin'));
    if(predict('penguin')[1]!=='bird' || (predict('dove')[1]!=='bird') || predict('shark')[1]!=='fish' || $('add11').value!=='penguin')
      return say11('AI masih belum mengenal penguin. Coba contoh atau label lain.', 'The AI still does not know penguins. Try another example or label.');
    saveBadge(11);
    drawMap();
    return say11('Hebat! Kamu dapat Lencana Data & AI 🏅 AI bisa salah, jadi selalu periksa.', 'You earned the Data & AI Badge! AI can be wrong, so always check.');
  }
  $('next11').hidden = false;
}

$('run11').onclick = run11;
$('next11').onclick = () => { level11++; load11(); };
