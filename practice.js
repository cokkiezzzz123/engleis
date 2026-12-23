/* SPDX-License-Identifier: MIT */
window.PracticeHub=(()=>{
 const themeKey='engleis.hub.theme.v1', historyKey='engleis.hub.scores.v1';
 const sys=()=>matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
 const get=key=>{try{return localStorage.getItem(key);}catch{return null;}};
 const set=(key,value)=>{try{localStorage.setItem(key,value);return true;}catch{return false;}};
 function theme(value){document.documentElement.dataset.theme=value;document.querySelectorAll('[data-theme-toggle]').forEach(b=>{b.setAttribute('aria-pressed',String(value==='dark'));});}
 theme(get(themeKey)||sys());
 document.addEventListener('DOMContentLoaded',()=>{theme(get(themeKey)||sys());document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';set(themeKey,next);theme(next);}));});
 function history(){try{const rows=JSON.parse(get(historyKey)||'[]');return Array.isArray(rows)?rows.filter(x=>x&&(x.subject==='english'||x.subject==='gdcd')&&Number.isInteger(x.correct)&&Number.isInteger(x.total)&&x.total>0&&x.correct>=0&&x.correct<=x.total&&Number.isFinite(x.date)):[];}catch{return [];}}
 function save(subject,id,correct,total,date=Date.now()){
  const rows=history();if(rows.some(x=>x.subject===subject&&x.id===id))return true;
  return set(historyKey,JSON.stringify([{subject,id,correct,total,date},...rows].slice(0,100)));
 }
 return {history,save};
})();
