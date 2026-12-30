const app = document.getElementById('app');
let RAW = null, curPattern = null, curProblem = null;

function toast(m) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = m; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 1600);
}
function cleared() { try { return JSON.parse(localStorage.getItem('pm_games_done') || '[]'); } catch { return []; } }
function markDone(id) { const c = cleared(); if (!c.includes(id)) { c.push(id); localStorage.setItem('pm_games_done', JSON.stringify(c)); } }
function isDone(id) { return cleared().includes(id); }
function updateOverall() {
  const c = cleared(); let total = 0, done = 0;
  Object.values(RAW.patterns).forEach(p => p.problems.forEach(x => { total++; if (c.includes(x.id)) done++; }));
  document.getElementById('overall').textContent = done + ' / ' + total + ' cleared';
}

function renderHome() {
  app.innerHTML = '';
  const h = document.createElement('h2'); h.textContent = 'Pattern Worlds'; app.appendChild(h);
  const grid = document.createElement('div'); grid.className = 'home-grid';
  const c = cleared();
  Object.entries(RAW.patterns).forEach(([pat, info]) => {
    const th = THEMES[pat] || { emoji: '🎮', game: 'Game' };
    const done = info.problems.filter(p => c.includes(p.id)).length;
    const pct = Math.round((done / info.problems.length) * 100);
    const card = document.createElement('div'); card.className = 'world';
    card.innerHTML = '<h3>' + th.emoji + ' ' + pat + '</h3>' +
      '<div class="meta">Game: ' + th.game + ' · ' + done + '/' + info.problems.length + ' cleared</div>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>';
    card.onclick = () => renderPattern(pat);
    grid.appendChild(card);
  });
  app.appendChild(grid);
  updateOverall();
}

function renderPattern(pat) {
  curPattern = pat; app.innerHTML = '';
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
  app.innerHTML = '';
  const th = THEMES[pat] || { emoji: '🎮', game: 'Game' };
  const top = document.createElement('div'); top.className = 'topbar';
  const back = document.createElement('button'); back.className = 'btn'; back.textContent = '← Back'; back.onclick = () => renderPattern(pat);
  const title = document.createElement('h2'); title.textContent = th.emoji + ' ' + p.title;
  top.appendChild(back); top.appendChild(title); app.appendChild(top);

  const arcade = document.createElement('div'); arcade.className = 'arcade'; app.appendChild(arcade);
  const hud = document.createElement('div'); hud.className = 'hud';
  const hearts = document.createElement('div'); hearts.className = 'hearts'; hearts.textContent = '❤️❤️❤️';
  const score = document.createElement('div'); score.className = 'score';
  hud.appendChild(hearts); hud.appendChild(score); arcade.appendChild(hud);

  const board = document.createElement('div'); board.className = 'board'; arcade.appendChild(board);
  const msg = document.createElement('div'); msg.className = 'msg'; arcade.appendChild(msg);

  // Pick visual game by pattern
  if (pat === 'Sliding Window' || pat === 'Intervals') {
    startStreetLamps(board, msg, hearts, score, p);
  } else if (pat === 'Arrays & Hashing') {
    startJuiceStall(board, msg, hearts, score, p);
  } else if (pat === 'Two Pointers') {
    startPointerPeek(board, msg, hearts, score, p);
  } else if (pat === 'Greedy') {
    startCandyStreak(board, msg, hearts, score, p);
  } else if (pat.startsWith('1D') || pat.startsWith('2D')) {
    startRocketFuel(board, msg, hearts, score, p);
  } else if (pat === 'Stack') {
    startStackTower(board, msg, hearts, score, p);
  } else if (pat === 'Binary Search') {
    startLampSearch(board, msg, hearts, score, p);
  } else if (pat === 'Linked List') {
    startChainWalk(board, msg, hearts, score, p);
  } else if (pat === 'Trees' || pat === 'Tries' || pat === 'Heap') {
    startTreeClimb(board, msg, hearts, score, p);
  } else if (pat.includes('Graphs')) {
    startWebCrawler(board, msg, hearts, score, p);
  } else if (pat === 'Backtracking') {
    startPuzzlePath(board, msg, hearts, score, p);
  } else if (pat === 'Math & Matrix') {
    startNumberMaze(board, msg, hearts, score, p);
  } else {
    startBitSparks(board, msg, hearts, score, p);
  }
}

// ---------- 1. STREET LAMPS (Sliding Window / Intervals) ----------
function startStreetLamps(board, msg, hearts, score, p) {
  const lamps = p.lamps || [1, 1, 1, 0, 1, 0, 0, 1, 1, 1];
  const k = p.k !== undefined ? p.k : 1;
  let left = 0, right = 0, zeros = lamps[0] === 0 ? 1 : 0, best = 1;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = 'Lit: 1 · Best: 1';
  msg.textContent = p.story || 'You can fix ' + k + ' broken lamp. Grow the lit window to find the longest stretch!';

  function draw() {
    board.innerHTML = '';
    lamps.forEach((v, i) => {
      const t = document.createElement('div'); t.className = 'tile';
      if (i >= left && i <= right) t.classList.add(v === 0 ? 'fixed' : 'lit');
      t.textContent = v === 1 ? '💡' : '🌑';
      board.appendChild(t);
    });
    score.textContent = 'Lit: ' + (right - left + 1) + ' · Best: ' + best;
  }

  const controls = document.createElement('div'); controls.className = 'controls';
  const grow = document.createElement('button'); grow.className = 'btn primary'; grow.textContent = 'Grow ▶';
  grow.onclick = () => {
    if (right >= lamps.length - 1) return;
    right++; if (lamps[right] === 0) zeros++;
    while (zeros > k) { if (lamps[left] === 0) zeros--; left++; }
    if (right - left + 1 > best) best = right - left + 1;
    draw();
    if (right === lamps.length - 1) { toast('Cleared! Best: ' + best); markDone(p.id); updateOverall(); }
  };
  const shrink = document.createElement('button'); shrink.className = 'btn'; shrink.textContent = '◀ Shrink';
  shrink.onclick = () => { if (left < right) { if (lamps[left] === 0) zeros--; left++; draw(); } };
  const retry = document.createElement('button'); retry.className = 'btn'; retry.textContent = '🔄 Try again';
  retry.onclick = () => { left = 0; right = 0; zeros = lamps[0] === 0 ? 1 : 0; best = 1; draw(); };
  const hint = document.createElement('button'); hint.className = 'btn'; hint.textContent = '💡 Hint';
  hint.onclick = () => toast(p.hint || 'Expand window and skip extra broken lamps.');
  controls.appendChild(grow); controls.appendChild(shrink); controls.appendChild(retry); controls.appendChild(hint);
  arcadeControls(board, controls);
  draw();
}

// ---------- 2. JUICE STALL (Arrays & Hashing) ----------
function startJuiceStall(board, msg, hearts, score, p) {
  const arr = p.arr || [2, 7, 11, 15];
  const target = p.target || 9;
  let picked = [], lives = 3;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = 'Target: ' + target;
  msg.textContent = '🧃 Tap two juice cups that add up to ' + target + '!';
  board.innerHTML = '';
  arr.forEach((v, i) => {
    const t = document.createElement('div'); t.className = 'tile'; t.textContent = '🧃' + v;
    t.onclick = () => {
      if (t.classList.contains('good')) return;
      if (picked.includes(i)) { picked = picked.filter(x => x !== i); t.classList.remove('active'); return; }
      t.classList.add('active'); picked.push(i);
      if (picked.length === 2) {
        const [a, b] = picked;
        if (arr[a] + arr[b] === target) {
          board.children[a].classList.replace('active', 'good');
          board.children[b].classList.replace('active', 'good');
          toast('Juice combo! ' + arr[a] + ' + ' + arr[b] + ' = ' + target);
          markDone(p.id); updateOverall();
        } else {
          board.children[a].classList.add('bad'); board.children[b].classList.add('bad');
          lives--; hearts.textContent = '❤️'.repeat(Math.max(lives, 0));
          toast('Too sour! ' + (arr[a] + arr[b]) + ' ≠ ' + target);
          setTimeout(() => {
            board.children[a].classList.remove('bad', 'active');
            board.children[b].classList.remove('bad', 'active');
            picked = [];
          }, 500);
          if (lives <= 0) { toast('Out of hearts!'); setTimeout(() => startJuiceStall(board, msg, hearts, score, p), 800); }
        }
      }
    };
    board.appendChild(t);
  });
}

// ---------- 3. POINTER PEEK (Two Pointers) ----------
function startPointerPeek(board, msg, hearts, score, p) {
  const arr = p.arr || [1, 2, 4, 7, 11];
  const target = p.target || 9;
  let l = 0, r = arr.length - 1, lives = 3;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = '🔍 ' + arr[l] + ' + ' + arr[r];
  msg.textContent = 'Move the 🔍 pointers toward each other until sum = ' + target + '!';

  function draw() {
    board.innerHTML = '';
    arr.forEach((v, i) => {
      const t = document.createElement('div'); t.className = 'tile'; t.textContent = v;
      if (i === l) t.classList.add('active');
      if (i === r) t.classList.add('fixed');
      board.appendChild(t);
    });
    score.textContent = 'Sum: ' + (arr[l] + arr[r]) + ' (target ' + target + ')';
    if (arr[l] + arr[r] === target) {
      toast('Pointer Match! 🎯 ' + arr[l] + ' + ' + arr[r] + ' = ' + target);
      markDone(p.id); updateOverall();
    }
  }

  const controls = document.createElement('div'); controls.className = 'controls';
  const moveL = document.createElement('button'); moveL.className = 'btn primary'; moveL.textContent = 'Move Left ▶';
  moveL.onclick = () => { if (l < r) { l++; draw(); } };
  const moveR = document.createElement('button'); moveR.className = 'btn'; moveR.textContent = '◀ Move Right';
  moveR.onclick = () => { if (l < r) { r--; draw(); } };
  const retry = document.createElement('button'); retry.className = 'btn'; retry.textContent = '🔄 Try again';
  retry.onclick = () => { l = 0; r = arr.length - 1; draw(); };
  controls.appendChild(moveL); controls.appendChild(moveR); controls.appendChild(retry);
  arcadeControls(board, controls);
  draw();
}

// ---------- 4. CANDY STREAK (Greedy) ----------
function startCandyStreak(board, msg, hearts, score, p) {
  const arr = p.arr || [1, 1, 0, 1, 1];
  let i = 0, streak = 0, best = 0;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = 'Streak: 0 · Best: 0';
  msg.textContent = '🍬 Tap candies in order to build the longest streak!';
  board.innerHTML = '';
  arr.forEach((v, idx) => {
    const t = document.createElement('div'); t.className = 'tile'; t.textContent = '🍬' + v;
    t.onclick = () => {
      if (idx !== i) { t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 400); toast('Tap candy #' + (i + 1)); return; }
      t.classList.add('good'); i++;
      streak = v === 1 ? streak + 1 : 0;
      if (streak > best) best = streak;
      score.textContent = 'Streak: ' + streak + ' · Best: ' + best;
      if (i === arr.length) { toast('Candy Streak Best: ' + best + ' 🎉'); markDone(p.id); updateOverall(); }
    };
    board.appendChild(t);
  });
}

// ---------- 5. ROCKET FUEL (1D / 2D DP) ----------
function startRocketFuel(board, msg, hearts, score, p) {
  const steps = p.steps || [['Launch?', ['🚀 Boost', '🛑 Stop'], '🚀 Boost'], ['Steer?', ['⬅️ Left', '➡️ Right'], '➡️ Right']];
  let idx = 0, lives = 3, fuel = 100;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = 'Fuel: 100%';
  msg.textContent = '🚀 Choose the right action to fly the rocket!';

  function draw() {
    const [q, choices, answer] = steps[idx];
    board.innerHTML = '';
    const rocket = document.createElement('div'); rocket.className = 'tile'; rocket.style.width = '110px'; rocket.textContent = '🚀';
    board.appendChild(rocket);
    const controls = document.createElement('div'); controls.className = 'controls';
    choices.forEach(c => {
      const b = document.createElement('button'); b.className = 'btn'; b.textContent = c;
      b.onclick = () => {
        if (c === answer) {
          b.classList.add('primary'); idx++; fuel -= 10;
          score.textContent = 'Fuel: ' + Math.max(fuel, 0) + '%';
          if (idx >= steps.length) { toast('🚀 Rocket reached orbit! 🏆'); markDone(p.id); updateOverall(); }
          else setTimeout(draw, 250);
        } else {
          lives--; hearts.textContent = '❤️'.repeat(Math.max(lives, 0));
          toast('Rocket stumbled! Try again');
          if (lives <= 0) { toast('Out of fuel! Restarting'); setTimeout(() => { lives = 3; idx = 0; fuel = 100; draw(); }, 800); }
        }
      };
      controls.appendChild(b);
    });
    board.appendChild(controls);
  }
  draw();
}

// ---------- 6. STACK TOWER (Stack) ----------
function startStackTower(board, msg, hearts, score, p) {
  const tokens = (p.tokens || '(())').split('');
  let idx = 0;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = '0 / ' + tokens.length;
  msg.textContent = '🧱 Tap the blocks in order to build the Stack Tower!';
  board.innerHTML = '';
  tokens.forEach((ch, i) => {
    const t = document.createElement('div'); t.className = 'tile'; t.textContent = '🧱' + ch;
    t.onclick = () => {
      if (i !== idx) { t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 400); toast('Tap block #' + (idx + 1)); return; }
      t.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + tokens.length;
      if (idx === tokens.length) { toast('Stack Tower Complete! 🏆'); markDone(p.id); updateOverall(); }
    };
    board.appendChild(t);
  });
}

// ---------- 7. LAMP SEARCH (Binary Search) ----------
function startLampSearch(board, msg, hearts, score, p) {
  const arr = p.arr || [1, 3, 5, 7, 9, 11];
  const target = p.target || 7;
  let lo = 0, hi = arr.length - 1;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = 'Find: ' + target;
  msg.textContent = '🔎 Tap the middle lamp to binary search for ' + target + '!';
  board.innerHTML = '';
  arr.forEach((v, i) => {
    const t = document.createElement('div'); t.className = 'tile'; t.textContent = '💡' + v;
    t.onclick = () => {
      const mid = Math.floor((lo + hi) / 2);
      if (i !== mid) { t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 400); toast('Tap middle lamp: ' + arr[mid]); return; }
      if (v === target) { t.classList.add('good'); toast('Found ' + target + '! 🎯'); markDone(p.id); updateOverall(); }
      else if (v < target) { lo = mid + 1; t.classList.add('dim'); toast(v + ' < ' + target + ' → right'); }
      else { hi = mid - 1; t.classList.add('dim'); toast(v + ' > ' + target + ' → left'); }
    };
    board.appendChild(t);
  });
}

// ---------- 8. CHAIN WALK (Linked List) ----------
function startChainWalk(board, msg, hearts, score, p) {
  const arr = p.arr || [1, 2, 3, 4];
  let idx = 0;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = '0 / ' + arr.length;
  msg.textContent = '🔗 Walk the chain by tapping nodes in order!';
  board.innerHTML = '';
  arr.forEach((v, i) => {
    const n = document.createElement('div'); n.className = 'node'; n.textContent = '🔗 ' + v;
    n.onclick = () => {
      if (i !== idx) { n.classList.add('bad'); setTimeout(() => n.classList.remove('bad'), 400); toast('Next node: ' + arr[idx]); return; }
      n.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + arr.length;
      if (idx === arr.length) { toast('Chain Complete! ⛓️'); markDone(p.id); updateOverall(); }
    };
    board.appendChild(n);
    if (i < arr.length - 1) { const a = document.createElement('span'); a.className = 'arrow'; a.textContent = '→'; board.appendChild(a); }
  });
}

// ---------- 9. TREE CLIMB (Trees / Tries / Heap) ----------
function startTreeClimb(board, msg, hearts, score, p) {
  const nodes = p.nodes || [2, 1, 3];
  const order = p.order || [...nodes].sort((a, b) => a - b);
  let idx = 0;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = '0 / ' + order.length;
  msg.textContent = '🌳 Climb the tree by tapping nodes in the right order!';
  board.innerHTML = '';
  nodes.forEach(v => {
    const n = document.createElement('div'); n.className = 'node'; n.textContent = '🌳 ' + v;
    n.onclick = () => {
      if (v !== order[idx]) { n.classList.add('bad'); setTimeout(() => n.classList.remove('bad'), 400); toast('Expected ' + order[idx]); return; }
      n.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + order.length;
      if (idx === order.length) { toast('Tree Climb Complete! 🌟'); markDone(p.id); updateOverall(); }
    };
    board.appendChild(n);
  });
}

// ---------- 10. WEB CRAWLER (Graphs / Advanced Graphs) ----------
function startWebCrawler(board, msg, hearts, score, p) {
  const nodes = p.nodes || [0, 1, 2, 3];
  const order = p.order || nodes;
  let idx = 0;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = '0 / ' + order.length;
  msg.textContent = '🕸️ Crawl the web by tapping nodes in BFS/DFS order!';
  board.innerHTML = '';
  nodes.forEach(v => {
    const n = document.createElement('div'); n.className = 'node'; n.textContent = '🕸️ ' + v;
    n.onclick = () => {
      if (v !== order[idx]) { n.classList.add('bad'); setTimeout(() => n.classList.remove('bad'), 400); toast('Expected ' + order[idx]); return; }
      n.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + order.length;
      if (idx === order.length) { toast('Web Crawl Complete! 🕸️'); markDone(p.id); updateOverall(); }
    };
    board.appendChild(n);
  });
}

// ---------- 11. PUZZLE PATH (Backtracking) ----------
function startPuzzlePath(board, msg, hearts, score, p) {
  const steps = p.steps || [['Place piece?', ['🧩 Place', '⏭️ Skip'], '🧩 Place']];
  let idx = 0, lives = 3;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = 'Step 1 / ' + steps.length;
  msg.textContent = '🧩 Choose the right move to solve the puzzle path!';

  function draw() {
    const [q, choices, answer] = steps[idx];
    board.innerHTML = '';
    const piece = document.createElement('div'); piece.className = 'tile'; piece.style.width = '100px'; piece.textContent = '🧩';
    board.appendChild(piece);
    const controls = document.createElement('div'); controls.className = 'controls';
    choices.forEach(c => {
      const b = document.createElement('button'); b.className = 'btn'; b.textContent = c;
      b.onclick = () => {
        if (c === answer) {
          b.classList.add('primary'); idx++;
          score.textContent = 'Step ' + Math.min(idx + 1, steps.length) + ' / ' + steps.length;
          if (idx >= steps.length) { toast('Puzzle Solved! 🧩'); markDone(p.id); updateOverall(); }
          else setTimeout(draw, 250);
        } else {
          lives--; hearts.textContent = '❤️'.repeat(Math.max(lives, 0));
          toast('Wrong path! Try again');
          if (lives <= 0) { toast('Out of hearts! Restarting'); setTimeout(() => { lives = 3; idx = 0; draw(); }, 800); }
        }
      };
      controls.appendChild(b);
    });
    board.appendChild(controls);
  }
  draw();
}

// ---------- 12. NUMBER MAZE (Math & Matrix) ----------
function startNumberMaze(board, msg, hearts, score, p) {
  const steps = p.steps || [['Go right?', ['➡️ Right', '⬇️ Down'], '➡️ Right']];
  let idx = 0, lives = 3;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = '0 / ' + steps.length;
  msg.textContent = '🔢 Navigate the Number Maze!';

  function draw() {
    const [q, choices, answer] = steps[idx];
    board.innerHTML = '';
    const tile = document.createElement('div'); tile.className = 'tile'; tile.style.width = '100px'; tile.textContent = '🔢';
    board.appendChild(tile);
    const controls = document.createElement('div'); controls.className = 'controls';
    choices.forEach(c => {
      const b = document.createElement('button'); b.className = 'btn'; b.textContent = c;
      b.onclick = () => {
        if (c === answer) {
          b.classList.add('primary'); idx++;
          score.textContent = idx + ' / ' + steps.length;
          if (idx >= steps.length) { toast('Maze Complete! 🔢'); markDone(p.id); updateOverall(); }
          else setTimeout(draw, 250);
        } else {
          lives--; hearts.textContent = '❤️'.repeat(Math.max(lives, 0));
          toast('Wrong path!');
          if (lives <= 0) { toast('Out of hearts!'); setTimeout(() => { lives = 3; idx = 0; draw(); }, 800); }
        }
      };
      controls.appendChild(b);
    });
    board.appendChild(controls);
  }
  draw();
}

// ---------- 13. BIT SPARKS (Bit Tricks) ----------
function startBitSparks(board, msg, hearts, score, p) {
  const arr = p.arr || [1, 1, 1, 0];
  const target = p.target || 3;
  let picked = [], lives = 3;
  hearts.textContent = '❤️❤️❤️';
  score.textContent = 'Target: ' + target;
  msg.textContent = '⚡ Tap two sparks to match ' + target + '!';
  board.innerHTML = '';
  arr.forEach((v, i) => {
    const t = document.createElement('div'); t.className = 'tile'; t.textContent = '⚡' + v;
    t.onclick = () => {
      if (t.classList.contains('good')) return;
      if (picked.includes(i)) { picked = picked.filter(x => x !== i); t.classList.remove('active'); return; }
      t.classList.add('active'); picked.push(i);
      if (picked.length === 2) {
        const [a, b] = picked;
        if (arr[a] + arr[b] === target) {
          board.children[a].classList.replace('active', 'good');
          board.children[b].classList.replace('active', 'good');
          toast('Bit match! ⚡'); markDone(p.id); updateOverall();
        } else {
          board.children[a].classList.add('bad'); board.children[b].classList.add('bad');
          lives--; hearts.textContent = '❤️'.repeat(Math.max(lives, 0));
          setTimeout(() => {
            board.children[a].classList.remove('bad', 'active');
            board.children[b].classList.remove('bad', 'active');
            picked = [];
          }, 500);
          if (lives <= 0) { toast('Out of hearts!'); setTimeout(() => startBitSparks(board, msg, hearts, score, p), 800); }
        }
      }
    };
    board.appendChild(t);
  });
}

// Helper to append controls under board
function arcadeControls(board, controls) {
  if (board.nextSibling) board.parentElement.insertBefore(controls, board.nextSibling);
  else board.parentElement.appendChild(controls);
}

fetch('/problems.json').then(r => r.json()).then(d => {
  RAW = d; renderHome();
});
