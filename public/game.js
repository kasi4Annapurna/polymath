const app = document.getElementById('app');
let DATA = null, curPattern = null, curProblem = null, curTab = 'game';
function toast(m){ let t=document.querySelector('.toast'); if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);} t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1600); }
function cleared(){ try{return JSON.parse(localStorage.getItem('pm_done')||'[]');}catch{return[];} }
function markDone(id){ const c=cleared(); if(!c.includes(id)){c.push(id);localStorage.setItem('pm_done',JSON.stringify(c));} }
function updateOverall(){ const c=cleared(); let total=0,done=0; Object.values(DATA.patterns).forEach(p=>p.problems.forEach(x=>{total++;if(c.includes(x.id))done++;})); document.getElementById('overall').textContent=done+' / '+total+' cleared'; }

function renderHome(){
  curPattern=null; curProblem=null; app.innerHTML='';
  const h=document.createElement('h2'); h.textContent='Pattern Worlds'; app.appendChild(h);
  const grid=document.createElement('div'); grid.className='home-grid';
  const c=cleared();
  Object.entries(DATA.patterns).forEach(([pat,info])=>{
    const done=info.problems.filter(p=>c.includes(p.id)).length;
    const card=document.createElement('div'); card.className='world';
    card.innerHTML='<h3>'+(THEMES[pat]||'🎮')+' '+pat+'</h3><div class="meta">'+done+'/'+info.problems.length+' cleared</div>';
    card.onclick=()=>renderPattern(pat);
    grid.appendChild(card);
  });
  app.appendChild(grid); updateOverall();
}

function renderPattern(pat){
  curPattern=pat; app.innerHTML='';
  const top=document.createElement('div'); top.className='topbar';
  const back=document.createElement('button'); back.className='btn'; back.textContent='← Home'; back.onclick=renderHome;
  const title=document.createElement('h2'); title.textContent=(THEMES[pat]||'🎮')+' '+pat;
  top.appendChild(back); top.appendChild(title); app.appendChild(top);
  const c=cleared(); const list=document.createElement('div'); list.className='prob-list';
  DATA.patterns[pat].problems.forEach(p=>{
    const isDone=c.includes(p.id);
    const row=document.createElement('div'); row.className='prob'+(isDone?' cleared':'');
    row.innerHTML='<div><b>'+p.title+'</b></div><div class="status '+(isDone?'':'todo')+'">'+(isDone?'✓ cleared':'play →')+'</div>';
    row.onclick=()=>{ curPattern=pat; curProblem=p; curTab='game'; renderProblem(); };
    list.appendChild(row);
  });
  app.appendChild(list); updateOverall();
}

function renderProblem(){
  const p=curProblem; app.innerHTML='';
  const top=document.createElement('div'); top.className='topbar';
  const back=document.createElement('button'); back.className='btn'; back.textContent='← Home'; back.onclick=()=>renderPattern(curPattern);
  top.appendChild(back); app.appendChild(top);
  const title=document.createElement('h2'); title.textContent=p.title; app.appendChild(title);
  if(p.story){ const s=document.createElement('p'); s.style.color='#cbd5e1'; s.textContent=p.story; app.appendChild(s); }
  const tabs=document.createElement('div'); tabs.className='tabs';
  [['game','🎮 Game'],['story','📖 Story'],['watch','👀 Watch the smart way']].forEach(([k,label])=>{
    const b=document.createElement('button'); b.className='tab'+(curTab===k?' active':''); b.textContent=label;
    b.onclick=()=>{ curTab=k; renderProblem(); }; tabs.appendChild(b);
  });
  app.appendChild(tabs);
  const panel=document.createElement('div'); panel.className='panel'; app.appendChild(panel);
  if(curTab==='story'){ panel.innerHTML='<p><b>'+p.title+'</b></p><p>'+(p.story||'')+'</p>'; return; }
  if(curTab==='watch'){ panel.innerHTML='<p>Smart approach for <b>'+p.title+'</b>:</p><div class="say">'+(p.hint||'Follow the highlighted moves in the game.')+'</div>'; return; }
  if(p.mechanic==='street-lamps') renderLampGame(panel,p);
  else if(p.mechanic==='pick-window') renderWindowGame(panel,p);
  else if(p.mechanic==='pick-pair') renderPairGame(panel,p);
  else if(p.mechanic==='stack-push') renderStackGame(panel,p);
  else if(p.mechanic==='pick-index') renderBsearchGame(panel,p);
  else if(p.mechanic==='walk-list') renderListGame(panel,p);
  else if(p.mechanic==='walk-tree') renderTreeGame(panel,p);
  else if(p.mechanic==='walk-graph') renderGraphGame(panel,p);
  else renderRunGame(panel,p);
}

function renderLampGame(panel,p){
  const hearts=document.createElement('div'); hearts.className='hearts'; hearts.textContent='❤️❤️❤️ 0/8';
  panel.appendChild(hearts);
  const prompt=document.createElement('div'); prompt.className='say'; prompt.textContent=p.codePrompt||'# tap the first line';
  panel.appendChild(prompt);
  const next=document.createElement('div'); next.style.margin='10px 0'; next.style.color='#cbd5e1'; next.textContent=p.codeNext||'';
  panel.appendChild(next);
  const order=p.codeLines||[];
  let step=0, lives=3;
  const shuffled=[...order].sort(()=>Math.random()-0.5);
  shuffled.forEach(line=>{
    const d=document.createElement('div'); d.className='code-line'; d.textContent=line;
    d.onclick=()=>{
      if(line===order[step]){ d.classList.add('right'); step++; hearts.textContent='❤️'.repeat(lives)+' '+step+'/'+order.length;
        if(step===order.length){ toast('Code ordered! 🎉'); markDone(p.id); updateOverall(); }
      } else { d.classList.add('wrong'); lives--; hearts.textContent='❤️'.repeat(Math.max(lives,0))+' '+step+'/'+order.length;
        setTimeout(()=>d.classList.remove('wrong'),400);
        if(lives<=0){ toast('Out of hearts — Try again'); setTimeout(renderProblem,800); }
      }
    };
    panel.appendChild(d);
  });
  const lampsWrap=document.createElement('div'); lampsWrap.style.marginTop='16px'; panel.appendChild(lampsWrap);
  const lamps=p.lamps||[1,1,1,0,1,0,0,1,1,1]; const k=p.k!==undefined?p.k:1;
  const stage=document.createElement('div'); stage.className='stage'; lampsWrap.appendChild(stage);
  let left=0,right=0,zeros=lamps[0]===0?1:0,best=1;
  const stat=document.createElement('div'); stat.className='stat'; const substat=document.createElement('div'); substat.className='substat';
  lampsWrap.appendChild(stat); lampsWrap.appendChild(substat);
  function draw(){
    stage.innerHTML='';
    lamps.forEach((v,i)=>{
      const t=document.createElement('div'); t.className='tile';
      if(i>=left&&i<=right) t.classList.add('lit');
      if(v===0&&i>=left&&i<=right) t.classList.add('fixed');
      t.textContent=v===1?'💡':'🌑'; stage.appendChild(t);
    });
    stat.textContent='Lit length: '+(right-left+1);
    substat.textContent='Your best: '+best;
  }
  const controls=document.createElement('div'); controls.className='controls';
  const grow=document.createElement('button'); grow.className='btn primary'; grow.textContent='Grow ▶';
  grow.onclick=()=>{
    if(right>=lamps.length-1)return;
    right++; if(lamps[right]===0)zeros++;
    while(zeros>k){ if(lamps[left]===0)zeros--; left++; }
    if(right-left+1>best)best=right-left+1;
    draw();
    if(right===lamps.length-1){ toast('Best lit stretch: '+best); markDone(p.id); updateOverall(); }
  };
  const shrink=document.createElement('button'); shrink.className='btn'; shrink.textContent='◀ Shrink';
  shrink.onclick=()=>{ if(left<right){ if(lamps[left]===0)zeros--; left++; draw(); } };
  const retry=document.createElement('button'); retry.className='btn'; retry.textContent='Try again';
  retry.onclick=()=>{ left=0;right=0;zeros=lamps[0]===0?1:0;best=1;draw(); };
  const hint=document.createElement('button'); hint.className='btn'; hint.textContent='💡 Hint';
  hint.onclick=()=>toast(p.hint||'Expand your window and fix zeros.');
  controls.appendChild(grow); controls.appendChild(shrink); controls.appendChild(retry); controls.appendChild(hint);
  lampsWrap.appendChild(controls); draw();
}

function renderWindowGame(panel,p){
  const arr=p.arr, k=p.k; const stage=document.createElement('div'); stage.className='stage'; panel.appendChild(stage);
  const say=document.createElement('div'); say.className='say'; say.textContent='Tap any tile to slide the '+k+'-tile window.'; panel.appendChild(say);
  const info=document.createElement('div'); info.className='substat'; info.textContent='Best sum so far: —'; panel.appendChild(info);
  const row=document.createElement('div'); row.style.display='flex'; row.style.gap='10px'; row.style.flexWrap='wrap'; row.style.justifyContent='center';
  arr.forEach(v=>{ const t=document.createElement('div'); t.className='tile'; t.textContent=v; row.appendChild(t); });
  stage.appendChild(row);
  let best=-Infinity,bestStart=-1;
  row.addEventListener('click',e=>{
    const idx=[...row.children].indexOf(e.target.closest('.tile'));
    if(idx<0)return;
    const start=Math.min(idx,arr.length-k);
    [...row.children].forEach(c=>c.classList.remove('window','good'));
    let sum=0;
    for(let i=start;i<start+k;i++){ row.children[i].classList.add('window'); sum+=arr[i]; }
    info.textContent='Window ['+start+'..'+(start+k-1)+'] sum = '+sum+(sum>best?' — new best!':'');
    if(sum>best){ best=sum; bestStart=start;
      setTimeout(()=>{ [...row.children].forEach((c,i)=>{ if(i>=bestStart&&i<bestStart+k)c.classList.add('good'); });
        toast('Best window sum = '+best); markDone(p.id); updateOverall(); },400);
    }
  });
}

function renderPairGame(panel,p){
  const stage=document.createElement('div'); stage.className='stage'; panel.appendChild(stage);
  let picked=[];
  p.arr.forEach((v,i)=>{
    const t=document.createElement('div'); t.className='tile'; t.textContent=v;
    t.onclick=()=>{
      if(t.classList.contains('good'))return;
      if(picked.includes(i)){ picked=picked.filter(x=>x!==i); t.classList.remove('window'); return; }
      t.classList.add('window'); picked.push(i);
      if(picked.length===2){
        const [a,b]=picked;
        if(p.arr[a]+p.arr[b]===p.target){
          stage.children[a].classList.remove('window'); stage.children[a].classList.add('good');
          stage.children[b].classList.remove('window'); stage.children[b].classList.add('good');
          toast('Found '+p.arr[a]+' + '+p.arr[b]+' = '+p.target); markDone(p.id); updateOverall();
        } else {
          stage.children[a].classList.add('bad'); stage.children[b].classList.add('bad');
          toast(p.arr[a]+' + '+p.arr[b]+' ≠ '+p.target);
          setTimeout(()=>{ stage.children[a].classList.remove('bad','window'); stage.children[b].classList.remove('bad','window'); picked=[]; },500);
        }
      }
    };
    stage.appendChild(t);
  });
  const retry=document.createElement('button'); retry.className='btn'; retry.textContent='Try again'; retry.onclick=renderProblem; panel.appendChild(retry);
}

function renderStackGame(panel,p){
  const stage=document.createElement('div'); stage.className='stage'; panel.appendChild(stage);
  const tokens=(p.tokens||'()').split(''); let idx=0;
  tokens.forEach((ch,i)=>{
    const t=document.createElement('div'); t.className='tile'; t.textContent=ch;
    t.onclick=()=>{
      if(i!==idx){ t.classList.add('bad'); setTimeout(()=>t.classList.remove('bad'),400); toast('Tap in order'); return; }
      t.classList.add('good'); idx++;
      if(idx===tokens.length){ toast('Stack complete!'); markDone(p.id); updateOverall(); }
    };
    stage.appendChild(t);
  });
}

function renderBsearchGame(panel,p){
  const stage=document.createElement('div'); stage.className='stage'; panel.appendChild(stage);
  let lo=0,hi=p.arr.length-1;
  p.arr.forEach((v,i)=>{
    const t=document.createElement('div'); t.className='tile'; t.textContent=v;
    t.onclick=()=>{
      const mid=Math.floor((lo+hi)/2);
      if(i!==mid){ t.classList.add('bad'); setTimeout(()=>t.classList.remove('bad'),400); toast('Tap the middle: index '+mid); return; }
      if(v===p.target){ t.classList.add('good'); toast('Found '+p.target+' at index '+i); markDone(p.id); updateOverall(); }
      else if(v<p.target){ lo=mid+1; t.classList.add('dim'); toast(v+' < '+p.target+' → right'); }
      else { hi=mid-1; t.classList.add('dim'); toast(v+' > '+p.target+' → left'); }
    };
    stage.appendChild(t);
  });
}

function renderListGame(panel,p){
  const stage=document.createElement('div'); stage.className='stage'; panel.appendChild(stage);
  let idx=0;
  p.arr.forEach((v,i)=>{
    const n=document.createElement('div'); n.className='node'; n.textContent=v;
    n.onclick=()=>{
      if(i!==idx){ n.classList.add('bad'); setTimeout(()=>n.classList.remove('bad'),400); toast('Next is '+p.arr[idx]); return; }
      n.classList.add('good'); idx++;
      if(idx===p.arr.length){ toast('Chain complete!'); markDone(p.id); updateOverall(); }
    };
    stage.appendChild(n);
    if(i<p.arr.length-1){ const a=document.createElement('span'); a.textContent='→'; a.style.color='#64748b'; stage.appendChild(a); }
  });
}

function renderTreeGame(panel,p){
  const stage=document.createElement('div'); stage.className='stage'; panel.appendChild(stage);
  const order=p.order||[...p.nodes].sort((a,b)=>a-b); let idx=0;
  p.nodes.forEach(v=>{
    const n=document.createElement('div'); n.className='node'; n.textContent=v;
    n.onclick=()=>{
      if(v!==order[idx]){ n.classList.add('bad'); setTimeout(()=>n.classList.remove('bad'),400); toast('Expected '+order[idx]); return; }
      n.classList.add('good'); idx++;
      if(idx===order.length){ toast('Traversal complete!'); markDone(p.id); updateOverall(); }
    };
    stage.appendChild(n);
  });
}

function renderGraphGame(panel,p){
  const stage=document.createElement('div'); stage.className='stage'; panel.appendChild(stage);
  const order=p.order||p.nodes; let idx=0;
  p.nodes.forEach(v=>{
    const n=document.createElement('div'); n.className='node'; n.textContent=v;
    n.onclick=()=>{
      if(v!==order[idx]){ n.classList.add('bad'); setTimeout(()=>n.classList.remove('bad'),400); toast('Expected '+order[idx]); return; }
      n.classList.add('good'); idx++;
      if(idx===order.length){ toast('Graph complete!'); markDone(p.id); updateOverall(); }
    };
    stage.appendChild(n);
  });
}

function renderRunGame(panel,p){
  const say=document.createElement('div'); say.className='say'; panel.appendChild(say);
  const controls=document.createElement('div'); controls.className='controls'; panel.appendChild(controls);
  let idx=0;
  function draw(){
    const [q,choices,answer]=p.steps[idx];
    say.innerHTML='<b>Step '+(idx+1)+'/'+p.steps.length+'</b><br>'+q;
    controls.innerHTML='';
    choices.forEach(c=>{
      const b=document.createElement('button'); b.className='btn'; b.textContent=c;
      b.onclick=()=>{
        if(c===answer){ b.classList.add('primary'); idx++; if(idx>=p.steps.length){ toast('Done!'); markDone(p.id); updateOverall(); } else setTimeout(draw,250); }
        else toast('Try again');
      };
      controls.appendChild(b);
    });
  }
  draw();
}

fetch('/problems.json').then(r=>r.json()).then(d=>{ DATA=d; renderHome(); });
