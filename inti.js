// Fungsi bersama untuk semua modul
const LABEL = { move:'⬆ move', left:'↺ left', right:'↻ right' };
const STEP = [[0,-1],[1,0],[0,1],[-1,0]];
const $ = id => document.getElementById(id);
const same = (a,b) => a[0]===b[0] && a[1]===b[1];
const earned = {};
function has(k){
  if(earned[k]) return true;
  try { return localStorage.getItem(k)==='yes'; } catch(e){ return false; }
}

function saveBadge(n){
  earned['badge'+n] = true;
  try { localStorage.setItem('badge'+n,'yes'); } catch(e){}
}
