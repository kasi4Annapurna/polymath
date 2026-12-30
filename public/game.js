const app = document.getElementById('app');
let RAW = null, curPattern = null, curProblem = null, activeTimer = null;

function toast(m) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = m; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 1600);
}
function cleared() { try { return JSON.parse(localStorage.getItem('pm_arcade_done') || '[]'); } catch { return []; } }
function markDone(id) { const c = cleared(); if (!c.includes(id)) { c.push(id); localStorage.setItem('pm_arcade_done', JSON.stringify(c)); } }
function isDone(id) { return cleared().includes(id); }
function stopTimer() { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } }
function updateOverall() {
  const c = cleared(); let total = 0, done = 0;
  Object.values(RAW.patterns).forEach(p => p.problems.forEach(x => { total++; if (c.includes(x.id)) done++; }));
  document.getElementById('overall').textContent = done + ' / ' + total + ' cleared';
}

function renderHome() {
  stopTimer(); app.innerHTML = '';
  const h = document.createElement('h2'); h.textContent = 'Choose a Pattern World'; app.appendChild(h);
  const grid = document.createElement('div'); grid.className = 'home-grid';
  const c = cleared();
  Object.entries(RAW.patterns).forEach(([pat, info]) => {
    const th = THEMES[pat] || { emoji: '🎮', game: 'Game' };
    const done = info.problems.filter(p => c.includes(p.id)).length;
    const pct = Math.round((done / info.problems.length) * 100);
    const card = document.createElement('div'); card.className = 'world';
    card.innerHTML = '<h3>' + th.emoji + ' ' + pat + '</h3>' +
      '<div style="font-size:12px;color:#a5b4fc">Game: ' + th.game + ' · ' + done + '/' + info.problems.length + '</div>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>';
    card.onclick = () => renderPattern(pat);
    grid.appendChild(card);
  });
  app.appendChild(grid); updateOverall();
}

function renderPattern(pat) {
  stopTimer(); curPattern = pat; app.innerHTML = '';
  const th = THEMES[pat] || { emoji: '🎮', game: 'Game' };
  const top = document.createElement('div'); top.className = 'topbar';
  const back = document.createElement('button'); back.className = 'btn'; back.textContent = '← Home'; back.onclick = renderHome;
  const title = document.createElement('h2'); title.textContent = th.emoji + ' ' + th.game + ' — ' + pat;
  top.appendChild(back); top.appendChild(title); app.appendChild(top);

  const list = document.createElement('div'); list.className = 'prob-list';
  RAW.patterns[pat].problems.forEach(p => {
    const done = isDone(p.id);
    const card = document.createElement('div'); card.className = 'prob' + (done ? ' cleared' : '');
    card.innerHTML = '<b>' + p.title + '</b><span class="tag">' + (done ? '✓ CLEARED' : 'PLAY 🎮') + '</span>';
    card.onclick = () => { curProblem = p; renderGame(pat, p); };
    list.appendChild(card);
  });
  app.appendChild(list);
}

function renderGame(pat, p) {
  stopTimer(); app.innerHTML = '';
  const th = THEMES[pat] || { emoji: '🎮', game: 'Game' };
  const top = document.createElement('div'); top.className = 'topbar';
  const back = document.createElement('button'); back.className = 'btn'; back.textContent = '← Back'; back.onclick = () => renderPattern(pat);
  const title = document.createElement('h2'); title.textContent = th.emoji + ' ' + p.title;
  top.appendChild(back); top.appendChild(title); app.appendChild(top);

  const arcade = document.createElement('div'); arcade.className = 'arcade'; app.appendChild(arcade);
  const hud = document.createElement('div'); hud.className = 'hud';
  const leftHud = document.createElement('div'); leftHud.className = 'hud-left';
  const hearts = document.createElement('div'); hearts.className = 'hearts'; hearts.textContent = '❤️❤️❤️';
  const timerEl = document.createElement('div'); timerEl.className = 'timer'; timerEl.textContent = '⏱️ 30s';
  leftHud.appendChild(hearts); leftHud.appendChild(timerEl);
  const score = document.createElement('div'); score.className = 'score';
  hud.appendChild(leftHud); hud.appendChild(score); arcade.appendChild(hud);

  // HORIZONTAL TRACK
  const track = document.createElement('div'); track.className = 'track'; arcade.appendChild(track);
  const msg = document.createElement('div'); msg.className = 'msg'; arcade.appendChild(msg);

  if (pat === 'Sliding Window' || pat === 'Intervals') startStreetLamps(track, msg, hearts, score, p);
  else if (pat === 'Arrays & Hashing') startJuiceStall(track, msg, hearts, score, p);
  else if (pat === 'Two Pointers') startPointerPeek(track, msg, hearts, score, p);
  else if (pat === 'Greedy') startCandyStreak(track, msg, hearts, score, p);
  else if (pat.startsWith('1D') || pat.startsWith('2D')) startRocketFuel(track, msg, hearts, score, p);
  else if (pat === 'Stack') startStackTower(track, msg, hearts, score, p);
  else if (pat === 'Binary Search') startLampSearch(track, msg, hearts, score, p);
  else if (pat === 'Linked List') startChainWalk(track, msg, hearts, score, p);
  else if (pat === 'Trees' || pat === 'Tries' || pat === 'Heap') startTreeClimb(track, msg, hearts, score, p);
  else if (pat.includes('Graphs')) startWebCrawler(track, msg, hearts, score, p);
  else if (pat === 'Backtracking') startPuzzlePath(track, msg, hearts, score, p);
  else if (pat === 'Math & Matrix') startNumberMaze(track, msg, hearts, score, p);
  else startBitSparks(track, msg, hearts, score, p);
}

// HORIZONTAL GAMES (left-to-right lanes, timed, visual!)

function startStreetLamps(track, msg, hearts, score, p) {
  const lamps = p.lamps || [1, 1, 1, 0, 1, 0, 0, 1, 1, 1];
  const k = p.k !== undefined ? p.k : 1;
  let left = 0, right = 0, zeros = lamps[0] === 0 ? 1 : 0, best = 1;
  score.textContent = 'Best: 1';
  msg.textContent = '💡 Street Lamps: tap Grow ▶ to slide the glowing window right. You can fix ' + k + ' broken lamp!';

  function draw() {
    track.innerHTML = '';
    lamps.forEach((v, i) => {
      const t = document.createElement('div'); t.className = 'tile';
      if (i >= left && i <= right) t.classList.add(v === 0 ? 'fixed' : 'lit');
      t.innerHTML = '<div>' + (v === 1 ? '💡' : '🌑') + '</div><div class="sub">' + (i + 1) + '</div>';
      track.appendChild(t);
    });
    score.textContent = 'Lit: ' + (right - left + 1) + ' · Best: ' + best;
    // horizontal scroll follow
    track.scrollTo({ left: Math.max(0, right * 82 - 200), behavior: 'smooth' });
  }

  const controls = document.createElement('div'); controls.className = 'controls';
  const grow = document.createElement('button'); grow.className = 'btn primary'; grow.textContent = 'Grow ▶';
  grow.onclick = () => {
    if (right >= lamps.length - 1) return;
    right++; if (lamps[right] === 0) zeros++;
    while (zeros > k) { if (lamps[left] === 0) zeros--; left++; }
    if (right - left + 1 > best) best = right - left + 1;
    draw();
    if (right === lamps.length - 1) { toast('Street Lamps Cleared! 🏆 Best: ' + best); markDone(p.id); updateOverall(); }
  };
  const shrink = document.createElement('button'); shrink.className = 'btn'; shrink.textContent = '◀ Shrink';
  shrink.onclick = () => { if (left < right) { if (lamps[left] === 0) zeros--; left++; draw(); } };
  const retry = document.createElement('button'); retry.className = 'btn'; retry.textContent = '🔄 Try again';
  retry.onclick = () => { left = 0; right = 0; zeros = lamps[0] === 0 ? 1 : 0; best = 1; draw(); };
  controls.appendChild(grow); controls.appendChild(shrink); controls.appendChild(retry);
  track.parentElement.appendChild(controls);
  draw();
}

function startJuiceStall(track, msg, hearts, score, p) {
  const arr = p.arr || [2, 7, 11, 15]; const target = p.target || 9;
  let picked = [], lives = 3;
  score.textContent = 'Target: ' + target;
  msg.textContent = '🧃 Tap two juice cups that add up to ' + target + '!';
  track.innerHTML = '';
  arr.forEach((v, i) => {
    const t = document.createElement('div'); t.className = 'tile';
    t.innerHTML = '<div>🧃</div><div class="sub">' + v + '</div>';
    t.onclick = () => {
      if (t.classList.contains('good')) return;
      if (picked.includes(i)) { picked = picked.filter(x => x !== i); t.classList.remove('active'); return; }
      t.classList.add('active'); picked.push(i);
      if (picked.length === 2) {
        const [a, b] = picked;
        if (arr[a] + arr[b] === target) {
          track.children[a].classList.replace('active', 'good');
          track.children[b].classList.replace('active', 'good');
          toast('Juice combo! ' + arr[a] + ' + ' + arr[b] + ' = ' + target);
          markDone(p.id); updateOverall();
        } else {
          track.children[a].classList.add('bad'); track.children[b].classList.add('bad');
          lives--; hearts.textContent = '❤️'.repeat(Math.max(lives, 0));
          setTimeout(() => {
            track.children[a].classList.remove('bad', 'active');
            track.children[b].classList.remove('bad', 'active');
            picked = [];
          }, 500);
          if (lives <= 0) { toast('Out of hearts!'); setTimeout(() => startJuiceStall(track, msg, hearts, score, p), 700); }
        }
      }
    };
    track.appendChild(t);
  });
}

function startPointerPeek(track, msg, hearts, score, p) {
  const arr = p.arr || [1, 2, 4, 7, 11]; const target = p.target || 9;
  let l = 0, r = arr.length - 1;
  msg.textContent = '🔍 Move the pointers along the lane to meet at sum = ' + target + '!';
  function draw() {
    track.innerHTML = '';
    arr.forEach((v, i) => {
      const t = document.createElement('div'); t.className = 'tile';
      if (i === l) t.classList.add('active');
      if (i === r) t.classList.add('fixed');
      t.innerHTML = '<div>' + (i === l ? '👉' : i === r ? '👈' : '🔘') + '</div><div class="sub">' + v + '</div>';
      track.appendChild(t);
    });
    score.textContent = 'Sum: ' + (arr[l] + arr[r]) + ' (target ' + target + ')';
    if (arr[l] + arr[r] === target) { toast('Pointer Match! 🎯'); markDone(p.id); updateOverall(); }
  }
  const controls = document.createElement('div'); controls.className = 'controls';
  const moveL = document.createElement('button'); moveL.className = 'btn primary'; moveL.textContent = 'Move Left ▶';
  moveL.onclick = () => { if (l < r) { l++; draw(); } };
  const moveR = document.createElement('button'); moveR.className = 'btn'; moveR.textContent = '◀ Move Right';
  moveR.onclick = () => { if (l < r) { r--; draw(); } };
  const retry = document.createElement('button'); retry.className = 'btn'; retry.textContent = '🔄 Retry';
  retry.onclick = () => { l = 0; r = arr.length - 1; draw(); };
  controls.appendChild(moveL); controls.appendChild(moveR); controls.appendChild(retry);
  track.parentElement.appendChild(controls);
  draw();
}

function startCandyStreak(track, msg, hearts, score, p) {
  const arr = p.arr || [1, 1, 0, 1, 1]; let i = 0, streak = 0, best = 0;
  msg.textContent = '🍬 Tap candies left-to-right to build the longest streak!';
  track.innerHTML = '';
  arr.forEach((v, idx) => {
    const t = document.createElement('div'); t.className = 'tile';
    t.innerHTML = '<div>🍬</div><div class="sub">' + v + '</div>';
    t.onclick = () => {
      if (idx !== i) { t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 400); toast('Next candy #' + (i + 1)); return; }
      t.classList.add('good'); i++;
      streak = v === 1 ? streak + 1 : 0; if (streak > best) best = streak;
      score.textContent = 'Streak: ' + streak + ' · Best: ' + best;
      if (i === arr.length) { toast('Candy Streak Best: ' + best + ' 🎉'); markDone(p.id); updateOverall(); }
    };
    track.appendChild(t);
  });
}

function startRocketFuel(track, msg, hearts, score, p) {
  const steps = p.steps || [['🚀 Boost?', ['🚀 Boost', '🛑 Stop'], '🚀 Boost'], ['Steer?', ['⬅️ Left', '➡️ Right'], '➡️ Right']];
  let idx = 0, fuel = 100, lives = 3;
  score.textContent = 'Fuel: 100%';
  msg.textContent = '🚀 Fly the rocket across the lane!';
  function draw() {
    const [q, choices, answer] = steps[idx];
    track.innerHTML = '';
    const rocket = document.createElement('div'); rocket.className = 'tile active'; rocket.style.width = '100px'; rocket.textContent = '🚀';
    track.appendChild(rocket);
    for (let i = 0; i < 5; i++) {
      const star = document.createElement('div'); star.className = 'tile dim'; star.textContent = '✨'; track.appendChild(star);
    }
    const controls = document.createElement('div'); controls.className = 'controls';
    choices.forEach(c => {
      const b = document.createElement('button'); b.className = 'btn'; b.textContent = c;
      b.onclick = () => {
        if (c === answer) {
          b.classList.add('primary'); idx++; fuel -= 10;
          score.textContent = 'Fuel: ' + Math.max(fuel, 0) + '%';
          if (idx >= steps.length) { toast('Rocket reached orbit! 🏆'); markDone(p.id); updateOverall(); }
          else setTimeout(draw, 250);
        } else {
          lives--; hearts.textContent = '❤️'.repeat(Math.max(lives, 0));
          toast('Rocket stumbled!');
          if (lives <= 0) { toast('Restarting!'); setTimeout(() => { lives = 3; idx = 0; fuel = 100; draw(); }, 700); }
        }
      };
      controls.appendChild(b);
    });
    track.parentElement.appendChild(controls);
  }
  draw();
}

function startStackTower(track, msg, hearts, score, p) {
  const tokens = (p.tokens || '(())').split(''); let idx = 0;
  score.textContent = '0 / ' + tokens.length;
  msg.textContent = '🧱 Tap blocks left-to-right to build the tower!';
  track.innerHTML = '';
  tokens.forEach((ch, i) => {
    const t = document.createElement('div'); t.className = 'tile';
    t.innerHTML = '<div>🧱</div><div class="sub">' + ch + '</div>';
    t.onclick = () => {
      if (i !== idx) { t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 400); toast('Tap block #' + (idx + 1)); return; }
      t.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + tokens.length;
      if (idx === tokens.length) { toast('Stack Tower Complete! 🏆'); markDone(p.id); updateOverall(); }
    };
    track.appendChild(t);
  });
}

function startLampSearch(track, msg, hearts, score, p) {
  const arr = p.arr || [1, 3, 5, 7, 9, 11]; const target = p.target || 7;
  let lo = 0, hi = arr.length - 1;
  score.textContent = 'Find: ' + target;
  msg.textContent = '🔎 Tap the middle lamp to binary search for ' + target + '!';
  track.innerHTML = '';
  arr.forEach((v, i) => {
    const t = document.createElement('div'); t.className = 'tile';
    t.innerHTML = '<div>💡</div><div class="sub">' + v + '</div>';
    t.onclick = () => {
      const mid = Math.floor((lo + hi) / 2);
      if (i !== mid) { t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 400); toast('Tap middle lamp: ' + arr[mid]); return; }
      if (v === target) { t.classList.add('good'); toast('Found ' + target + '! 🎯'); markDone(p.id); updateOverall(); }
      else if (v < target) { lo = mid + 1; t.classList.add('dim'); toast(v + ' < ' + target + ' → right'); }
      else { hi = mid - 1; t.classList.add('dim'); toast(v + ' > ' + target + ' → left'); }
    };
    track.appendChild(t);
  });
}

function startChainWalk(track, msg, hearts, score, p) {
  const arr = p.arr || [1, 2, 3, 4]; let idx = 0;
  score.textContent = '0 / ' + arr.length;
  msg.textContent = '🔗 Walk the chain left-to-right!';
  track.innerHTML = '';
  arr.forEach((v, i) => {
    const n = document.createElement('div'); n.className = 'node'; n.textContent = '🔗 ' + v;
    n.onclick = () => {
      if (i !== idx) { n.classList.add('bad'); setTimeout(() => n.classList.remove('bad'), 400); toast('Next node: ' + arr[idx]); return; }
      n.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + arr.length;
      if (idx === arr.length) { toast('Chain Complete! ⛓️'); markDone(p.id); updateOverall(); }
    };
    track.appendChild(n);
    if (i < arr.length - 1) { const a = document.createElement('span'); a.className = 'arrow'; a.textContent = '→'; track.appendChild(a); }
  });
}

function startTreeClimb(track, msg, hearts, score, p) {
  const nodes = p.nodes || [2, 1, 3]; const order = p.order || [...nodes].sort((a, b) => a - b); let idx = 0;
  score.textContent = '0 / ' + order.length;
  msg.textContent = '🌳 Tap tree nodes in the right order!';
  track.innerHTML = '';
  nodes.forEach(v => {
    const n = document.createElement('div'); n.className = 'node'; n.textContent = '🌳 ' + v;
    n.onclick = () => {
      if (v !== order[idx]) { n.classList.add('bad'); setTimeout(() => n.classList.remove('bad'), 400); toast('Expected ' + order[idx]); return; }
      n.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + order.length;
      if (idx === order.length) { toast('Tree Climb Complete! 🌟'); markDone(p.id); updateOverall(); }
    };
    track.appendChild(n);
    if (idx < order.length) { const a = document.createElement('span'); a.className = 'arrow'; a.textContent = '→'; track.appendChild(a); }
  });
}

function startWebCrawler(track, msg, hearts, score, p) {
  const nodes = p.nodes || [0, 1, 2, 3]; const order = p.order || nodes; let idx = 0;
  score.textContent = '0 / ' + order.length;
  msg.textContent = '🕸️ Crawl nodes in traversal order!';
  track.innerHTML = '';
  nodes.forEach(v => {
    const n = document.createElement('div'); n.className = 'node'; n.textContent = '🕸️ ' + v;
    n.onclick = () => {
      if (v !== order[idx]) { n.classList.add('bad'); setTimeout(() => n.classList.remove('bad'), 400); toast('Expected ' + order[idx]); return; }
      n.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + order.length;
      if (idx === order.length) { toast('Web Crawl Complete! 🕸️'); markDone(p.id); updateOverall(); }
    };
    track.appendChild(n);
    if (idx < order.length) { const a = document.createElement('span'); a.className = 'arrow'; a.textContent = '→'; track.appendChild(a); }
  });
}

function startPuzzlePath(track, msg, hearts, score, p) {
  const steps = p.steps || [['Place piece?', ['🧩 Place', '⏭️ Skip'], '🧩 Place']]; let idx = 0;
  msg.textContent = '🧩 Pick moves to solve the horizontal path!';
  function draw() {
    const [q, choices, answer] = steps[idx];
    track.innerHTML = '';
    for (let i = 0; i < steps.length; i++) {
      const t = document.createElement('div'); t.className = 'tile' + (i < idx ? ' good' : i === idx ? ' active' : ' dim');
      t.textContent = i < idx ? '✅' : '🧩'; track.appendChild(t);
    }
    const controls = document.createElement('div'); controls.className = 'controls';
    choices.forEach(c => {
      const b = document.createElement('button'); b.className = 'btn'; b.textContent = c;
      b.onclick = () => {
        if (c === answer) {
          idx++; score.textContent = idx + ' / ' + steps.length;
          if (idx >= steps.length) { toast('Puzzle Solved! 🧩'); markDone(p.id); updateOverall(); }
          else setTimeout(draw, 200);
        } else {
          toast('Try again!');
        }
      };
      controls.appendChild(b);
    });
    track.parentElement.appendChild(controls);
  }
  draw();
}

function startNumberMaze(track, msg, hearts, score, p) {
  const steps = p.steps || [['Go right?', ['➡️ Right', '⬇️ Down'], '➡️ Right']]; let idx = 0;
  msg.textContent = '🔢 Guide the number ball along the track!';
  function draw() {
    const [q, choices, answer] = steps[idx];
    track.innerHTML = '';
    for (let i = 0; i < steps.length; i++) {
      const t = document.createElement('div'); t.className = 'tile' + (i < idx ? ' good' : i === idx ? ' active' : ' dim');
      t.textContent = '🔢'; track.appendChild(t);
    }
    const controls = document.createElement('div'); controls.className = 'controls';
    choices.forEach(c => {
      const b = document.createElement('button'); b.className = 'btn'; b.textContent = c;
      b.onclick = () => {
        if (c === answer) {
          idx++; score.textContent = idx + ' / ' + steps.length;
          if (idx >= steps.length) { toast('Maze Complete! 🔢'); markDone(p.id); updateOverall(); }
          else setTimeout(draw, 200);
        } else toast('Wrong turn!');
      };
      controls.appendChild(b);
    });
    track.parentElement.appendChild(controls);
  }
  draw();
}

function startBitSparks(track, msg, hearts, score, p) {
  const arr = p.arr || [1, 1, 1, 0]; const target = p.target || 3;
  let picked = [], lives = 3;
  score.textContent = 'Target: ' + target;
  msg.textContent = '⚡ Tap two sparks to match ' + target + '!';
  track.innerHTML = '';
  arr.forEach((v, i) => {
    const t = document.createElement('div'); t.className = 'tile';
    t.innerHTML = '<div>⚡</div><div class="sub">' + v + '</div>';
    t.onclick = () => {
      if (t.classList.contains('good')) return;
      if (picked.includes(i)) { picked = picked.filter(x => x !== i); t.classList.remove('active'); return; }
      t.classList.add('active'); picked.push(i);
      if (picked.length === 2) {
        const [a, b] = picked;
        if (arr[a] + arr[b] === target) {
          track.children[a].classList.replace('active', 'good');
          track.children[b].classList.replace('active', 'good');
          toast('Bit match! ⚡'); markDone(p.id); updateOverall();
        } else {
          track.children[a].classList.add('bad'); track.children[b].classList.add('bad');
          lives--; hearts.textContent = '❤️'.repeat(Math.max(lives, 0));
          setTimeout(() => {
            track.children[a].classList.remove('bad', 'active');
            track.children[b].classList.remove('bad', 'active');
            picked = [];
          }, 500);
          if (lives <= 0) { toast('Out of hearts!'); setTimeout(() => startBitSparks(track, msg, hearts, score, p), 700); }
        }
      }
    };
    track.appendChild(t);
  });
}

fetch('/problems.json').then(r => r.json()).then(d => { RAW = d; renderHome(); });
