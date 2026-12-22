const MINUTES = 90;

const $=s=>document.getElementById(s), letters='ABCD', key='e6exam20261222',groups=['Phonetics','Language focus','Reading','Writing'],group=n=>n<=8?0:n<=20?1:n<=40?2:3
const art=`<svg viewBox="0 0 330 250" aria-hidden="true"><circle cx="165" cy="122" r="112" fill="#23477d"/><g transform="rotate(-9 160 120)"><rect x="80" y="31" width="158" height="199" rx="14" fill="#88ebd0"/><rect x="75" y="23" width="158" height="199" rx="14" fill="#fffdf7"/><path d="M99 23v199" stroke="#eecac1" stroke-width="2"/><path d="M70 51h15m-15 29h15m-15 29h15m-15 29h15m-15 29h15m-15 29h15" stroke="#7299e9" stroke-width="7" stroke-linecap="round"/><text x="116" y="94" fill="#234bb5" font-size="54" font-weight="bold">Aa</text><path d="M118 121h91m-91 22h69m-69 22h91m-91 22h47" stroke="#c9d7f1" stroke-width="7" stroke-linecap="round"/></g><g transform="rotate(32 242 130)"><rect x="230" y="37" width="25" height="157" rx="5" fill="#ffc056"/><path d="M230 57h25" stroke="#ec7756" stroke-width="9"/><path d="M230 192h25l-13 30z" fill="#ffe4af"/><path d="M237 210h10l-5 12z" fill="#122647"/></g><path d="M42 24l5 17 17 5-17 4-5 18-5-18-17-4 17-5zM286 161l5 17 17 5-17 4-5 18-5-18-17-4 17-5z" fill="#ffda75"/></svg>`
let s
// Extend an active 60-minute attempt once. Preserve submitted results.
try {
  s = JSON.parse(localStorage.getItem(key))
  if (s && !s.done && !s.minutes && s.end > Date.now()) {
    s.end += (MINUTES - 60) * 60000
    s.minutes = MINUTES
    save()
  }
} catch {}

function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{}}

function begin(){s={minutes:MINUTES,a:{},flags:{},n:1,end:Date.now()+MINUTES * 60000,done:false};
  save();
  draw();scrollTo(0,0)}
const norm=x=>x.toLowerCase().replace(/[’‘]/g,"'").replace(/[.,?!]/g,'').replace(/\s+/g,' ').trim()

// Decode the rows for pronunciation, multiple choice, gap filling and writing.
function q(n){let a=rows[n-1].slice(),writing=n>40
if(writing)return {p:a[0],ans:a[1],why:a[2],accept:[a[1],...a.slice(3)]}
let why=a.pop(),ans=a.pop(),p=n<=5?'Choose the word whose underlined part is pronounced differently.':n<=8?'Choose the word with a different stress pattern.':n>=37?'Choose the sentence for gap ('+n+').':n>=23&&n<=28?'Choose the best word for gap ('+n+').':a.shift()
return {p,ans,why,opts:n>=37?bank:a}}

function correct(n){let r=q(n),v=s.a[n]||'';return n<=40?v===r.ans:r.accept.map(norm).includes(norm(v))}
const nums=Array.from({length:50},(_,i)=>i+1),answered=n=>!!s.a[n]?.trim(),count=()=>nums.filter(answered).length

function tick(){if(!s)return;if(s.done){$('clock').textContent='Đã nộp';return}let t=Math.ceil((s.end-Date.now())/1000);if(t<=0){finish(true);return}$('clock').textContent=[Math.floor(t/60),t%60].map(x=>String(x).padStart(2,'0')).join(':');$('clock').style.color=t<=300?'#aa311a':''}

function jump(n){s.n=n;
  save();
  draw();$('paper').scrollIntoView()}

function finish(auto){$('modal').close();s.done=true;s.auto=auto;s.n=nums.find(i=>!correct(i))||1;
  save();
  draw();scrollTo(0,0)}

function ask(retry){$('title').textContent=retry?'Làm lại từ đầu?':'Nộp bài ngay?';$('message').textContent=retry?'Kết quả lần này sẽ được thay bằng một lượt thi mới.':'Bạn đã làm '+count()+'/50 câu. Còn '+(50-count())+' câu trống và '+nums.filter(i=>s.flags[i]).length+' câu đánh dấu. Sau khi nộp, bạn chỉ có thể xem lại.';$('confirmBtn').textContent=retry?'Làm lại':'Nộp bài';$('confirmBtn').onclick=()=>{$('modal').close();retry?begin():finish(false)};$('modal').showModal()}

function summary(){let total=nums.filter(correct).length
return art+`<div><strong>${s.auto?'HẾT GIỜ · TỰ ĐỘNG NỘP':'KẾT QUẢ THI THỬ'}</strong><h1>${(total/5).toFixed(1).replace('.',',')} / 10 điểm</h1><p>Đúng ${total}　·　Sai ${count()-total}　·　Bỏ trống ${50-count()}</p><button class=go onclick="ask(true)">Làm lại đề ↻</button></div>`}

function map(){let d=s.done
$('map').innerHTML=`<div class=row><b>${d?'Kết quả từng phần':'Tiến độ'}</b><b>${d?nums.filter(correct).length:count()}/50</b></div><progress max=50 value=${d?nums.filter(correct).length:count()}></progress>`+(d?groups.map((g,j)=>{let l=nums.filter(i=>group(i)==j);return '<div class="row tiny">'+g+'<b>'+l.filter(correct).length+'/'+l.length+'</b></div>'}).join(''):'')+`<div class=grid>${nums.map(i=>`<button aria-label="Câu ${i}" class="${i===s.n?'current ':''}${s.flags[i]?'flag ':''}${d?correct(i)?'ok':answered(i)?'bad':'':answered(i)?'filled':''}" onclick="jump(${i})">${i}</button>`).join('')}</div><small>${d?'Xanh lá · đúng　 Đỏ · sai':'Xanh · đã làm　 Cam · đánh dấu'}<br>Trắng · bỏ trống</small>`+(d?'<p class=tiny>Điểm viết chấm theo câu mẫu và một số biến thể. Hãy đối chiếu nếu bạn dùng cách diễn đạt khác.</p>':'<button class="full" onclick="blank()">Tới câu chưa làm</button>')}

function blank(){let n=nums.find(i=>!answered(i));if(n)jump(n);else ask(false)}

function choose(v){if(s.done)return;
  s.a[s.n]=v;
  save();
  map();document.querySelectorAll('.opt').forEach((el,i)=>{el.classList.toggle('sel',letters[i]===v);el.setAttribute('aria-pressed',letters[i]===v)})}

function flag(){s.flags[s.n]=!s.flags[s.n];
  save();
  draw()}

function wrong(){let n=nums.find(i=>i>s.n&&!correct(i))||nums.find(i=>!correct(i));if(n)jump(n)}
const fmt=t=>t.replace(/\*([^*]+)\*/g,'<u>$1</u>')

function draw(){
let n=s.n,d=s.done,r=q(n),v=s.a[n]||'',t=texts.find(([a,b])=>n>=a&&n<=b),k=group(n)
$('hero').hidden=!d;if(d)$('hero').innerHTML=summary()
$('submit').hidden=d
$('bodybox').innerHTML=`<div class=layout><article id=paper><div class=row id=topline><span class=tag>${groups[k]} · ${n}/50</span><button id=jump onclick="$('map').scrollIntoView()">50 câu</button>${d?'':`<button class="${s.flags[n]?'mark':''}" onclick="flag()">⚑ ${s.flags[n]?'Bỏ dấu':'Đánh dấu'}</button>`}</div>
${t?`<section><h3>${t[2]}</h3>${t[3].split('\n').map(x=>'<p>'+x.replace('('+n+') ___','<mark>('+n+') ___</mark>')+'</p>').join('')}</section>`:''}
${n>=41?'<p class="instruction" lang="en">'+(n<=45?'Rewrite the sentence using the word given. Keep the same meaning.':'Rearrange the words to make a complete sentence.')+'</p>':n>=17&&n<=20?`<p class="instruction ${n<=18?'similar':'opposite'}" lang="en">Choose the word <strong>${n<=18?'≈ CLOSEST':'↔ OPPOSITE'}</strong> in meaning to the underlined word.</p>`:''}
<h2 lang=en>${fmt(r.p)}</h2>
${r.opts?r.opts.map((o,j)=>`<button lang=en class="opt ${d?letters[j]===r.ans?'ok':v===letters[j]?'bad':'':v===letters[j]?'sel':''}" aria-pressed="${v===letters[j]}" ${d?'style="opacity:1" disabled':''} onclick="choose('${letters[j]}')"><b>${letters[j]}</b><span>${fmt(o)}${d&&v===letters[j]?' · Bạn chọn':''}</span></button>`).join(''):`<textarea id=writing aria-label="Câu trả lời" placeholder="Viết cả câu tiếng Anh…" spellcheck=false ${d?'readonly':''} oninput="choose(this.value)"></textarea>`}
${d?`<div class="exp ${correct(n)?'ok':'bad'}"><b>${correct(n)?'Đúng':!answered(n)?'Bỏ trống':n>40?'Chưa khớp câu mẫu':'Chưa đúng'} · ${r.ans}</b><br>${r.why}</div>`:''}
<footer><button ${n===1?'disabled':''} onclick="jump(${n-1})">← Trước</button>${d&&nums.some(i=>!correct(i))?'<button onclick="wrong()">Câu sai tiếp</button>':''}${n<50?`<button class=primary onclick="jump(${n+1})">Tiếp →</button>`:d?'<button onclick="scrollTo(0,0)">Điểm</button>':'<button class=primary onclick="ask(false)">Nộp bài</button>'}</footer></article><aside id=map></aside></div>`
if(n>40)$('writing').value=v;
  map();
  tick()}
if(s)draw();else{
$('clock').textContent=MINUTES+':00'
$('hero').innerHTML=art+`<div><strong>TIẾNG ANH 6　 /　HỌC KÌ I</strong><h1>Thi thử cuối kì I</h1><p>50 câu　 ·　${MINUTES} phút　 ·　10 điểm</p><button class=go onclick="begin()">Bắt đầu làm bài　→</button></div>`
$('bodybox').innerHTML=`<article><h2>Cấu trúc đề thi</h2>${['Phát âm và trọng âm','Từ vựng và ngữ pháp','Đọc hiểu và sắp xếp câu','Viết lại và sắp xếp từ'].map((x,j)=>'<div class=row style="padding:14px 0;border-top:1px solid #e4e9f2"><span class=tag>'+['01–08','09–20','21–40','41–50'][j]+'</span><b style="flex:1">'+x+'</b><small>'+['1,6','2,4','4,0','2,0'][j]+' điểm</small></div>').join('')}<p class=tiny>Chọn A–D cho 40 câu đầu và viết đầy đủ 10 câu cuối. Mỗi câu đúng được 0,2 điểm. Phần viết bỏ qua chữ hoa và dấu câu cuối câu.</p><small>Đồng hồ chạy liên tục khi bạn đổi tab. Hết giờ bài sẽ tự nộp. Xem điểm và lời giải tiếng Việt sau khi nộp.</small></article>`}
setInterval(tick,500)
