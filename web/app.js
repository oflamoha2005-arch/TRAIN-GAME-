const templates=[
['Classic Welcome','#1d3557','#e9f3f6','center','Welcome aboard'],['Modern Welcome','#214e52','#e7f6ef','split','Your journey starts here'],['Bold Welcome','#2d2459','#f1edff','banner','All aboard!'],['Minimal Welcome','#263238','#f7f7f2','minimal','Welcome to the line'],['Sunrise Welcome','#a84f29','#fff1dc','center','A new route awaits'],['Night Train Welcome','#182645','#e9eefe','split','Welcome aboard'],['Garden Welcome','#375f40','#eaf5e5','banner','Explore the tracks'],['Coastal Welcome','#17618a','#e6f6ff','minimal','Start your journey'],['Mountain Welcome','#575044','#f4f0e6','center','A route to discover'],['City Welcome','#3c3d55','#ededf5','split','Welcome to the network'],['Golden Ticket','#80601c','#fff6d7','banner','Your ticket to puzzles'],['Paper Trail','#695342','#f7f1e9','minimal','Let the journey begin'],['How to Play · Classic','#1d3557','#e9f3f6','center','How to play'],['How to Play · Modern','#214e52','#e7f6ef','split','Learn the rules'],['How to Play · Bold','#2d2459','#f1edff','banner','Build the route'],['How to Play · Minimal','#263238','#f7f7f2','minimal','A quick guide'],['How to Play · Sunrise','#a84f29','#fff1dc','center','Follow the tracks'],['How to Play · Night','#182645','#e9eefe','split','The rules of the rails'],['How to Play · Garden','#375f40','#eaf5e5','banner','How to solve'],['How to Play · Coast','#17618a','#e6f6ff','minimal','Find the route'],['How to Play · Mountain','#575044','#f4f0e6','center','Your guide'],['How to Play · City','#3c3d55','#ededf5','split','Track basics'],['How to Play · Ticket','#80601c','#fff6d7','banner','Before departure'],['How to Play · Paper','#695342','#f7f1e9','minimal','How to play']
];
const TRIM_SIZES=[
  {key:'5x8',w:5,h:8,label:'5 × 8 in · 12.7 × 20.32 cm'},
  {key:'5.06x7.81',w:5.06,h:7.81,label:'5.06 × 7.81 in · 12.85 × 19.84 cm'},
  {key:'5.25x8',w:5.25,h:8,label:'5.25 × 8 in · 13.34 × 20.32 cm'},
  {key:'5.5x8.5',w:5.5,h:8.5,label:'5.5 × 8.5 in · 13.97 × 21.59 cm'},
  {key:'6x9',w:6,h:9,label:'6 × 9 in · 15.24 × 22.86 cm'},
  {key:'6.14x9.21',w:6.14,h:9.21,label:'6.14 × 9.21 in · 15.6 × 23.39 cm'},
  {key:'6.69x9.61',w:6.69,h:9.61,label:'6.69 × 9.61 in · 16.99 × 24.41 cm'},
  {key:'7x10',w:7,h:10,label:'7 × 10 in · 17.78 × 25.4 cm'},
  {key:'7.44x9.69',w:7.44,h:9.69,label:'7.44 × 9.69 in · 18.9 × 24.61 cm'},
  {key:'7.5x9.25',w:7.5,h:9.25,label:'7.5 × 9.25 in · 19.05 × 23.5 cm'},
  {key:'8x10',w:8,h:10,label:'8 × 10 in · 20.32 × 25.4 cm'},
  {key:'8.25x11',w:8.25,h:11,label:'8.25 × 11 in · hardcover'},
  {key:'8.25x6',w:8.25,h:6,label:'8.25 × 6 in · landscape'},
  {key:'8.25x8.25',w:8.25,h:8.25,label:'8.25 × 8.25 in · square'},
  {key:'8.5x8.5',w:8.5,h:8.5,label:'8.5 × 8.5 in · square'},
  {key:'8.5x11',w:8.5,h:11,label:'8.5 × 11 in · US Letter'},
  {key:'8.27x11.69',w:8.27,h:11.69,label:'8.27 × 11.69 in · A4'}
];
const kinds=['opening','book'];const images={},imageFiles={};let puzzles=[],pages=[],index=0,customOpening=false;
const ACCESS_PASSWORD='oufella123';
if(sessionStorage.getItem('railway-access')==='granted')document.body.classList.remove('locked');
document.getElementById('access-form').addEventListener('submit',event=>{
  event.preventDefault();
  const input=document.getElementById('access-password');
  if(input.value===ACCESS_PASSWORD){sessionStorage.setItem('railway-access','granted');document.body.classList.remove('locked');input.value='';document.getElementById('access-error').textContent='';}
  else{document.getElementById('access-error').textContent='Incorrect password. Try again.';input.value='';input.focus()}
});
const $=id=>document.getElementById(id);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function selectedTrim(){return TRIM_SIZES.find(size=>size.key===$('trim-size').value)||TRIM_SIZES.find(size=>size.key==='8.5x11')}
function trimClass(){let size=selectedTrim(),shape=size.w>size.h?'landscape':Math.abs(size.w-size.h)<.3?'square':'portrait';return `trim-${shape}${size.w<6?' trim-compact':''}`}
function trimMetrics(){
  let size=selectedTrim(),margin=Math.min(.65,Math.max(.36,size.w*.075)),entry=Math.min(.55,Math.max(.32,size.w*.065)),usableWidth=size.w-2*margin-entry-.22;
  let cap={6:.68,7:.61,8:.55,9:.49};
  let single=n=>Math.min(cap[n],usableWidth/n,(size.h-2*margin-1.1)/n);
  let pair=n=>Math.min(cap[n]*.82,usableWidth/n,(size.h-2*margin-1.55)/(2*n));
  let solution=(n,rows)=>{let columnWidth=(size.w-2*margin-.35)/2-entry-.22;return Math.min(cap[n]*.58,columnWidth/n,(size.h-2*margin-1.15)/(rows*n))};
  let screen=value=>`${(100*value/size.w).toFixed(4)}cqw`;
  let vars={
    '--trim-width':`${size.w}in`,'--trim-height':`${size.h}in`,'--trim-w':size.w,'--trim-h':size.h,'--print-margin':`${margin.toFixed(3)}in`,'--print-entry':`${entry.toFixed(3)}in`,'--print-row':'.22in',
    '--screen-entry':screen(entry),'--screen-row':screen(.22),
    '--screen-single-6':screen(single(6)),'--screen-single-7':screen(single(7)),'--screen-single-8':screen(single(8)),'--screen-single-9':screen(single(9)),
    '--screen-pair-6':screen(pair(6)),'--screen-pair-7':screen(pair(7)),'--screen-pair-8':screen(pair(8)),'--screen-pair-9':screen(pair(9)),
    '--screen-sol-6':screen(solution(6,3)),'--screen-sol-7':screen(solution(7,3)),'--screen-sol-8':screen(solution(8,3)),'--screen-sol-9':screen(solution(9,3)),
    '--screen-sol4-6':screen(solution(6,2)),'--screen-sol4-7':screen(solution(7,2)),'--screen-sol4-8':screen(solution(8,2)),'--screen-sol4-9':screen(solution(9,2))
  };
  for(let n of [6,7,8,9]){vars[`--print-single-${n}`]=`${single(n).toFixed(3)}in`;vars[`--print-pair-${n}`]=`${pair(n).toFixed(3)}in`;vars[`--print-sol-${n}`]=`${solution(n,3).toFixed(3)}in`;vars[`--print-sol4-${n}`]=`${solution(n,2).toFixed(3)}in`}
  return vars;
}
function trimStyle(){return Object.entries(trimMetrics()).map(([name,value])=>`${name}:${value}`).join(';')}
function applyTrimSize(){
  let size=selectedTrim(),large=size.w>6.12||size.h>9,shape=size.w>size.h?'landscape':Math.abs(size.w-size.h)<.3?'square':'portrait';
  $('trim-info').textContent=`${large?'Large':'Regular'} KDP trim · ${shape} · print page ${size.w} × ${size.h} in · preview scales to fit the screen`;
  $('print-hint').textContent=`For ${size.w} × ${size.h} in PDF: choose your browser's Save as PDF, not Microsoft Print to PDF. Check the PDF page size before sharing.`;
  $('preview').style.setProperty('--preview-width',`${size.w}in`);
  let style=$('trim-print-style')||document.head.appendChild(Object.assign(document.createElement('style'),{id:'trim-print-style'}));
  style.textContent=`@media print{@page{size:${size.w}in ${size.h}in;margin:0}}`;
  buildPages();
}
function rng(seed){let x=seed|0;return ()=>{x=(Math.imul(1664525,x)+1013904223)|0;return (x>>>0)/4294967296}}
function solutionCount(p,limit=2){let found=0,steps=0,used=new Set(),rr=Array(p.n).fill(0),cc=Array(p.n).fill(0);const dirs=[[-1,0,'N','S'],[1,0,'S','N'],[0,-1,'W','E'],[0,1,'E','W']];function visit(r,c,inSide){if(++steps>120000||found>=limit)return;let key=`${r},${c}`;if(used.has(key))return;rr[r]++;cc[c]++;if(rr[r]>p.rows[r]||cc[c]>p.cols[c]){rr[r]--;cc[c]--;return}used.add(key);for(let [dr,dc,outSide,nextIn] of dirs){let piece=[inSide,outSide].sort().join('');if(inSide===outSide||p.given[key]&&p.given[key]!==piece)continue;if(r===p.n-1&&c===p.exit&&outSide==='S'){if(rr.every((x,i)=>x===p.rows[i])&&cc.every((x,i)=>x===p.cols[i]))found++}else{let nr=r+dr,nc=c+dc;if(nr>=0&&nr<p.n&&nc>=0&&nc<p.n)visit(nr,nc,nextIn)}if(found>=limit||steps>120000)break}used.delete(key);rr[r]--;cc[c]--}visit(p.entry,0,'W');return steps>120000?limit:found}
function generateOne(n,rand,maxGiven){for(let attempt=0;attempt<3000;attempt++){let entry=Math.floor(rand()*n),exit=Math.floor(rand()*n),path=[[entry,0]],seen=new Set([`${entry},0`]),target=Math.floor(n*n*(n===9?.28+rand()*.10:n===6?.34+rand()*.10:.42+rand()*.16));while(path.length<n*n){let [r,c]=path.at(-1);if(r===n-1&&c===exit)break;let next=[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([a,b])=>a>=0&&a<n&&b>=0&&b<n&&!seen.has(`${a},${b}`)&&(!(a===n-1&&b===exit)||path.length>=target-1));if(!next.length)break;let p=next[Math.floor(rand()*next.length)];path.push(p);seen.add(p.join(','))}if(path.at(-1)[0]!==n-1||path.at(-1)[1]!==exit||path.length<target)continue;let rows=Array(n).fill(0),cols=Array(n).fill(0),solution={};path.forEach(([r,c],i)=>{rows[r]++;cols[c]++;let prev=i?path[i-1]:[r,c-1],next=i<path.length-1?path[i+1]:[r+1,c];let side=([a,b])=>a<r?'N':a>r?'S':b<c?'W':'E';solution[`${r},${c}`]=[side(prev),side(next)].sort().join('')});let given={},ids=[0,path.length-1],interior=Array.from({length:path.length-2},(_,i)=>i+1);for(let i=interior.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[interior[i],interior[j]]=[interior[j],interior[i]]}let hidden=Math.min(path.length-2,n===6?4:3),clueCount=Math.min(interior.length-hidden,maxGiven-2);ids.push(...interior.slice(0,clueCount));ids.forEach(i=>{let key=path[i].join(',');given[key]=solution[key]});let puzzle={n,entry,exit,rows,cols,solution,given};if(solutionCount(puzzle)!==1)continue;return puzzle}throw Error('Could not create a route with the requested difficulty. Try another seed.')}
const LEVELS=[{n:6,name:'Easy',maxGiven:11},{n:7,name:'Medium',maxGiven:14},{n:8,name:'Hard',maxGiven:11},{n:9,name:'Expert',maxGiven:10}];
function selectedCounts(){return LEVELS.map(level=>({ ...level,count:Number($(`count-${level.n}`).value)}))}
function updateTotal(){let counts=selectedCounts();let total=counts.reduce((sum,level)=>sum+(Number.isFinite(level.count)?level.count:0),0);$('total-count').textContent=total;return counts}
let generating=false;
async function generate(){if(generating)return;let counts=updateTotal(),total=counts.reduce((sum,level)=>sum+level.count,0);if(counts.some(level=>!Number.isInteger(level.count)||level.count<0||level.count>1000)||total<1||total>1000){$('status').textContent='Choose 1 to 1000 puzzles in total. Each level can be 0.';return}generating=true;$('generate').disabled=true;$('download-book').disabled=true;$('print').disabled=true;let rand=rng(Number($('seed').value)||1),next=[];try{for(let level of counts){for(let i=0;i<level.count;i++){next.push(generateOne(level.n,rand,level.maxGiven));if(next.length%2===0||next.length===total){$('status').textContent=`Generating ${next.length} / ${total} puzzles…`;await new Promise(resolve=>setTimeout(resolve,0))}}}puzzles=next;index=0;buildPages();$('status').textContent=`Created ${total} puzzles across ${counts.filter(x=>x.count).length} level(s). Browse or save the book as PDF.`}catch(e){$('status').textContent=`Generation stopped: ${e.message}. Try another seed.`}finally{generating=false;$('generate').disabled=false;$('download-book').disabled=false;$('print').disabled=false}}
function styleFor(kind){let t=templates[Number($('template').value)];return `--accent:${t[1]};--paper:#fff;--opacity:${Number($('book-opacity').value)/100};${trimStyle()}`}
function pageShell(kind,content,extra=''){return `<article class="sheet ${kind} ${extra} ${trimClass()}" style="${styleFor(kind)}"><div class="sheet-bg"></div><div class="sheet-content">${content}</div></article>`}
function rules(){return `<ol class="rules"><li>Draw one continuous railway route from IN on the left to OUT at the bottom.</li><li>The number beside each row and above each column tells you how many cells contain track.</li><li>Keep the printed track pieces. The route cannot branch or cross itself.</li><li>Every track cell connects two sides. Leave unused cells empty.</li></ol><div class="rule-example"><strong>Example:</strong> A row marked 3 contains exactly three track cells. Use the answer pages when you finish.</div>`}
function opening(){if(customOpening&&images.opening)return `<article class="sheet custom-opening ${trimClass()}" style="${styleFor('opening')}"><img class="custom-opening-artwork" src="${images.opening}" alt="Custom opening page"><div class="sheet-bg custom-opening-overlay" aria-hidden="true"></div></article>`;let t=templates[Number($('template').value)],mix=LEVELS.filter(x=>puzzles.some(p=>p.n===x.n)).map(x=>`${x.name} ${x.n}×${x.n}`).join(' · ');return pageShell('opening',`<div class="opening-inner"><span class="page-kicker">RAILWAY PUZZLE BOOK</span><div class="deco">✦ ─── ◉ ─── ✦</div><h1>${esc($('title').value||'Railway Tracks')}</h1><p class="lead">${esc(t[4])}</p><p>${esc($('subtitle').value)}</p><div class="ticket">${puzzles.length} original railway puzzles<br>${mix}</div><small>Created by ${esc($('author').value||'Your Name')}</small></div>`,t[3])}
function howto(){let t=templates[Number($('template').value)];return pageShell('howto',`<span class="page-kicker">BEFORE YOU START</span><h1>${esc(t[0].startsWith('How')?t[4]:'How to play')}</h1><p class="lead">Connect the stations, one track at a time.</p>${rules()}<div class="page-note">Tip: Start with rows and columns that have the largest clues.</div>`,t[3])}
function workedExample(){let p=puzzles[0];return pageShell('howto',`<span class="page-kicker">A QUICK EXAMPLE</span><h1>See a complete route</h1><p class="lead">This is the answer to Puzzle 1. Follow the line from IN to OUT.</p><div class="example-board">${board(p,true)}</div><div class="example-steps"><div><strong>1 · Count</strong><p>Each number matches the track cells in its row or column.</p></div><div><strong>2 · Connect</strong><p>Every track piece joins exactly two sides of its square.</p></div><div><strong>3 · Finish</strong><p>The route enters at IN and leaves at OUT. It never splits.</p></div></div><div class="page-note">The same rules apply to every puzzle in the book.</div>`)}
function trackSvg(piece){let paths={EN:'M50 0 C50 30 70 50 100 50',ES:'M100 50 C70 50 50 70 50 100',EW:'M0 50 L100 50',NS:'M50 0 L50 100',NW:'M50 0 C50 30 30 50 0 50',SW:'M0 50 C30 50 50 70 50 100'},ties={EN:'M35 13 L65 13 M40 33 L67 24 M64 60 L75 33 M87 35 L87 65',ES:'M87 35 L87 65 M64 40 L75 67 M40 67 L67 76 M35 87 L65 87',EW:'M16 33 L16 67 M39 33 L39 67 M62 33 L62 67 M85 33 L85 67',NS:'M33 16 L67 16 M33 39 L67 39 M33 62 L67 62 M33 85 L67 85',NW:'M35 13 L65 13 M33 24 L60 33 M25 33 L36 60 M13 35 L13 65',SW:'M13 35 L13 65 M25 40 L36 67 M33 67 L60 76 M35 87 L65 87'};let d=paths[piece]||'';return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${d}" fill="none" stroke="#111" stroke-width="27" stroke-linecap="butt"/><path d="${d}" fill="none" stroke="#fff" stroke-width="19" stroke-linecap="butt"/><path d="${ties[piece]||''}" fill="none" stroke="#111" stroke-width="4" stroke-linecap="square"/></svg>`}
function board(p,solved){let cells='';for(let r=0;r<p.n;r++)for(let c=0;c<p.n;c++){let piece=(solved?p.solution:p.given)[`${r},${c}`];cells+=`<div class="cell">${piece?trackSvg(piece):''}</div>`}return `<div class="board-wrap size-${p.n}" style="--n:${p.n};--exit:${p.exit}"><div class="top-clues">${p.cols.map(x=>`<b>${x}</b>`).join('')}</div><div class="board-row"><div class="entry" style="--entry:${p.entry}">IN →</div><div class="grid">${cells}</div><div class="row-clues">${p.rows.map(x=>`<b>${x}</b>`).join('')}</div></div><div class="exit-row"><div class="exit">↓ OUT</div></div></div>`}
function puzzlePage(p,i,solved=false){return pageShell(solved?'solution':'puzzle',`<span class="page-kicker">${solved?'ANSWER':'RAILWAY CHALLENGE'} / ${String(i+1).padStart(3,'0')}</span><h1>${solved?'Solution':'Puzzle'} ${i+1}</h1><p class="lead">${p.n} × ${p.n} · Connect IN to OUT</p>${board(p,solved)}<div class="page-note">${solved?'The complete route is shown above.':'Fill the route. Row and column clues count track cells.'}</div>`)}
function pairPage(items,start,solved){return pageShell(solved?'solution':'puzzle',`<span class="page-kicker">${solved?'ANSWERS':'RAILWAY CHALLENGES'} / ${String(start+1).padStart(3,'0')}–${String(start+items.length).padStart(3,'0')}</span><h1>${solved?'Solutions':'Puzzles'}</h1><div class="pair-stack">${items.map((p,j)=>`<div class="pair-item"><h2>${solved?'Solution':'Puzzle'} ${start+j+1} <small>${p.n} × ${p.n}</small></h2>${board(p,solved)}</div>`).join('')}</div><div class="page-note">${solved?'Check your completed routes.':'One continuous route from IN to OUT for each grid.'}</div>`,'pair')}
function solutionsPage(items,start,density){return pageShell('solution',`<span class="page-kicker">ANSWER KEY / ${String(start+1).padStart(3,'0')}–${String(start+items.length).padStart(3,'0')}</span><h1>Solutions</h1><div class="solutions-grid density-${density}">${items.map((p,j)=>`<div class="solution-item"><h2>${start+j+1} <small>${p.n} × ${p.n}</small></h2>${board(p,true)}</div>`).join('')}</div><div class="page-note">Follow each route from IN to OUT.</div>`,'solutions-page')}
function divider(level,count){return pageShell('book',`<div class="opening-inner"><span class="page-kicker">NEXT STOP</span><div class="deco">✦ ─── ◉ ─── ✦</div><h1>${level.name}</h1><p class="lead">${level.n} × ${level.n} railway puzzles</p><div class="ticket">${count} routes to solve</div></div>`,'divider')}
function buildPages(){pages=[];if($('welcome').checked)pages.push({label:'Welcome',html:opening()});if($('howto').checked){pages.push({label:'How to play',html:howto()});if(puzzles.length)pages.push({label:'Worked example',html:workedExample()})}let density=Number($('density').value);for(let level of LEVELS){let start=puzzles.findIndex(p=>p.n===level.n);if(start<0)continue;let end=start;while(end<puzzles.length&&puzzles[end].n===level.n)end++;pages.push({label:`${level.name} section`,html:divider(level,end-start)});for(let i=start;i<end;i+=density){let batch=puzzles.slice(i,Math.min(i+density,end));pages.push({label:`Puzzle ${i+1}${batch.length===2?'–'+(i+2):''}`,html:density===2?pairPage(batch,i,false):puzzlePage(puzzles[i],i)})}}if($('solutions').checked){let answerDensity=Number($('solution-density').value);for(let i=0;i<puzzles.length;i+=answerDensity){let batch=puzzles.slice(i,i+answerDensity);pages.push({label:`Solutions ${i+1}–${i+batch.length}`,html:solutionsPage(batch,i,answerDensity)})}}index=Math.min(index,pages.length-1);render()}
function render(){if(!pages.length)return;$('preview').innerHTML=pages[index].html;$('preview-label').textContent=pages[index].label;$('page-indicator').textContent=`${index+1} / ${pages.length}`;$('prev').disabled=index===0;$('next').disabled=index===pages.length-1}
function setBookBackground(){const value=images.book;document.documentElement.style.setProperty('--book-background',value?`url("${value}")`:'none')}
function setImage(kind,file){if(!file)return;if(!['image/png','image/jpeg','image/webp'].includes(file.type)){$(`${kind}-file`).value='';$('status').textContent='Choose a PNG, JPEG, or WebP image.';return}if(images[kind]?.startsWith('blob:'))URL.revokeObjectURL(images[kind]);images[kind]=URL.createObjectURL(file);imageFiles[kind]=file;if(kind==='opening')customOpening=true;setBookBackground();updateOpeningMode();$('status').textContent=`${kind==='book'?'Book background':'Opening page'} loaded: ${file.name}. Browse the pages to check it.`}
function setup(){$('trim-size').innerHTML=TRIM_SIZES.map(size=>`<option value="${size.key}"${size.key==='8.5x11'?' selected':''}>${size.label}</option>`).join('');$('trim-size').onchange=applyTrimSize;templates.forEach((t,i)=>$('template').add(new Option(`${String(i+1).padStart(2,'0')} · ${t[0]}`,i)));kinds.forEach(k=>{let el=document.createElement('div');el.className='bg-control';el.innerHTML=`<label>${k==='book'?'Book background · every page':'Opening page · replaces template'}<input id="${k}-file" type="file" accept="image/png,image/jpeg,image/webp"></label><label class="opacity-control">Opacity <output id="${k}-value">25%</output><input id="${k}-opacity" type="range" min="0" max="100" value="25"></label><button type="button" id="${k}-clear" class="text-btn">Remove image</button>`;$('backgrounds').append(el);$(`${k}-file`).onchange=e=>setImage(k,e.target.files[0]);$(`${k}-opacity`).oninput=()=>{$(`${k}-value`).textContent=`${$(`${k}-opacity`).value}%`;buildPages()};$(`${k}-clear`).onclick=()=>{if(images[k]?.startsWith('blob:'))URL.revokeObjectURL(images[k]);delete images[k];delete imageFiles[k];$(`${k}-file`).value='';if(k==='opening')customOpening=false;setBookBackground();updateOpeningMode()}});$('template').onchange=()=>{let t=templates[Number($('template').value)];$('template-info').textContent=`${t[3]} layout · ${t[0]}`;buildPages()};$('template').onchange();['title','subtitle','author','welcome','howto','solutions','density'].forEach(id=>$(id).addEventListener('input',buildPages));$('generate').onclick=generate;$('prev').onclick=()=>{index--;render()};$('next').onclick=()=>{index++;render()};applyTrimSize();generate()}
setup();
LEVELS.forEach(level => $(`count-${level.n}`).addEventListener('input', updateTotal));
$('solution-density').addEventListener('change',buildPages);
$('winter-sample').onclick=()=>{kinds.forEach(kind=>{if(images[kind]?.startsWith('blob:'))URL.revokeObjectURL(images[kind]);delete imageFiles[kind];images[kind]='assets/winter-railway-background-bw.png';$(`${kind}-file`).value='';$(`${kind}-opacity`).value=kind==='opening'?25:12;$(`${kind}-value`).textContent=`${$(`${kind}-opacity`).value}%`});setBookBackground();buildPages();$('status').textContent='Winter sample applied to the opening and the rest of the book.'};
function updateOpeningMode(){document.body.classList.toggle('has-custom-opening',customOpening);$('template').disabled=customOpening;$('template-info').textContent=customOpening?'Your uploaded page replaces the opening template.':`${templates[Number($('template').value)][3]} layout · ${templates[Number($('template').value)][0]}`;buildPages()}
const applyWinterSample=$('winter-sample').onclick;$('winter-sample').onclick=()=>{customOpening=false;applyWinterSample();updateOpeningMode()};




// Make print output resilient and wait for every chosen image before opening the dialog.
const originalPrint = $('print').onclick;
$('print').onclick = async () => {
  if (generating) { $('status').textContent = 'Please wait for puzzle generation to finish.'; return; }
  if (!puzzles.length) { $('status').textContent = 'Generate puzzles before saving the book.'; return; }
  $('printbook').innerHTML = pages.map(page => page.html).join('');
  const pending = [...$('printbook').querySelectorAll('img')].map(img => img.decode().catch(() => {}));
  await Promise.all(pending);
  window.print();
};
function ensureExportReady(){if(generating){$('status').textContent='Please wait for puzzle generation to finish.';return false}if(!puzzles.length){$('status').textContent='Generate puzzles first, then download your book.';return false}buildPages();$('printbook').innerHTML=pages.map(page=>page.html).join('');return true}
async function downloadBook(){
  if(!ensureExportReady())return;
  $('download-book').disabled=true;
  try{
    let bookMarkup=$('printbook').innerHTML;
    async function embeddedImage(kind){
      if(!images[kind])return '';
      const blob=imageFiles[kind]||await (async()=>{const response=await fetch(new URL(images[kind],location.href));if(!response.ok)throw new Error('A background image could not be loaded.');return response.blob()})();
      return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('The image could not be read.'));reader.readAsDataURL(blob)});
    }
    const bookImage=await embeddedImage('book');
    const openingImage=await embeddedImage('opening');
    if(openingImage&&images.opening)bookMarkup=bookMarkup.split(images.opening).join(openingImage);
    const styles=await Promise.all([...document.querySelectorAll('link[rel="stylesheet"]')].map(async link=>{const response=await fetch(link.href);if(!response.ok)throw new Error('The print layout could not be loaded.');return response.text()}));
    const css=styles.join('\n');
    const trim=selectedTrim(),trimVars=trimStyle();
    const doc=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc($('title').value||'Railway Puzzle Book')}</title><style>${css}\n:root{--book-background:${bookImage?`url("${bookImage}")`:'none'};${trimVars}}@page{size:${trim.w}in ${trim.h}in;margin:0}body{margin:0;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}#printbook{display:block}.sheet{width:${trim.w}in!important;height:${trim.h}in!important;aspect-ratio:auto;break-after:page;page-break-after:always}.sheet:last-child{break-after:auto}header,main{display:none!important}.sheet-bg{z-index:0}.sheet-content{z-index:1}@media print{#export-guide{display:none}}</style></head><body><div id="export-guide" style="padding:16px;font:16px Arial;background:#fff4ce;color:#342600">Print this book at <strong>${trim.w} × ${trim.h} inches</strong>. In Chrome choose <strong>Save as PDF</strong>, not Microsoft Print to PDF. Check the saved PDF page size before sharing.</div><div id="printbook">${bookMarkup}</div></body></html>`;
    const blob=new Blob([doc],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=`${($('title').value||'railway-puzzle-book').trim().replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').toLowerCase()||'railway-puzzle-book'}.html`;
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
    $('status').textContent='Book downloaded with its backgrounds. Open the HTML file, then choose Print → Save as PDF.';
  }catch(error){$('status').textContent=`Download failed: ${error.message}`}
  finally{$('download-book').disabled=false}
}
$('download-book').onclick=downloadBook;
$('print').onclick=async()=>{if(!ensureExportReady())return;await Promise.all([...$('printbook').querySelectorAll('img')].map(img=>img.decode().catch(()=>{})));let trim=selectedTrim();alert(`Save as PDF at ${trim.w} × ${trim.h} inches. Choose the browser's Save as PDF destination, not Microsoft Print to PDF; the latter may save A4 instead.`);window.print()};

