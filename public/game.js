const app = document.getElementById('app');
let RAW = null, curPattern = null, curProblem = null;

function toast(m) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = m; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 1600);
}
function cleared() { try { return JSON.parse(localStorage.getItem('pm_arcade_done') || '[]'); } catch { return []; } }
function markDone(id) { const c = cleared(); if (!c.includes(id)) { c.push(id); localStorage.setItem('pm_arcade_done', JSON.stringify(c)); } }
function isDone(id) { return cleared().includes(id); }
function updateOverall() {
  const c = cleared(); let total = 0, done = 0;
  Object.values(RAW.patterns).forEach(p => p.problems.forEach(x => { total++; if (c.includes(x.id)) done++; }));
  document.getElementById('overall').textContent = done + ' / ' + total + ' cleared';
}

function renderHome() {
  app.innerHTML = '';
  const h = document.createElement('h2'); h.textContent = 'Choose a Data Structure World'; app.appendChild(h);
  const grid = document.createElement('div'); grid.className = 'home-grid';
  const c = cleared();
  Object.entries(RAW.patterns).forEach(([pat, info]) => {
    const th = THEMES[pat] || { emoji: '🎮', game: 'Game' };
    const done = info.problems.filter(p => c.includes(p.id)).length;
    const pct = Math.round((done / info.problems.length) * 100);
    const card = document.createElement('div'); card.className = 'world';
    card.innerHTML = '<h3>' + th.emoji + ' ' + pat + '</h3>' +
      '<div style="font-size:12px;color:#a5b4fc">' + th.game + ' · ' + done + '/' + info.problems.length + '</div>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>';
    card.onclick = () => renderPattern(pat);
    grid.appendChild(card);
  });
  app.appendChild(grid); updateOverall();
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
  const leftHud = document.createElement('div'); leftHud.className = 'hud-left';
  const hearts = document.createElement('div'); hearts.className = 'hearts'; hearts.textContent = '❤️❤️❤️';
  leftHud.appendChild(hearts);
  const score = document.createElement('div'); score.className = 'score';
  hud.appendChild(leftHud); hud.appendChild(score); arcade.appendChild(hud);

  const stage = document.createElement('div'); stage.className = 'stage-area'; arcade.appendChild(stage);
  const msg = document.createElement('div'); msg.className = 'msg'; arcade.appendChild(msg);

  function onRound1Done() {
    markDone(p.id); updateOverall();
    toast('Round 1 Cleared! 🎉 Now Round 2: Code Walkthrough');
    setTimeout(() => renderRound2(pat, p), 700);
  }

  if (pat === 'Sliding Window' || pat === 'Intervals' || pat === 'Greedy') {
    startHorizontalWindow(stage, msg, hearts, score, p, pat, arcade, onRound1Done);
  } else if (pat === 'Arrays & Hashing' || pat === 'Two Pointers' || pat === 'Bit Tricks') {
    startHorizontalPair(stage, msg, hearts, score, p, pat, arcade, onRound1Done);
  } else if (pat === 'Stack') {
    startVerticalStack(stage, msg, hearts, score, p, arcade, onRound1Done);
  } else if (pat === 'Binary Search') {
    startHorizontalBinarySearch(stage, msg, hearts, score, p, arcade, onRound1Done);
  } else if (pat === 'Linked List') {
    startLinkedListChain(stage, msg, hearts, score, p, arcade, onRound1Done);
  } else if (pat === 'Trees' || pat === 'Tries' || pat === 'Heap') {
    startTreeShape(stage, msg, hearts, score, p, pat, arcade, onRound1Done);
  } else if (pat.includes('Graphs')) {
    startGraphShape(stage, msg, hearts, score, p, arcade, onRound1Done);
  } else if (pat === 'Math & Matrix') {
    startMatrixGrid(stage, msg, hearts, score, p, arcade, onRound1Done);
  } else if (pat === '1D Dynamic Programming' || pat === '2D Dynamic Programming') {
    startRocketLane(stage, msg, hearts, score, p, pat, arcade, onRound1Done);
  } else {
    startPuzzleLane(stage, msg, hearts, score, p, arcade, onRound1Done);
  }
}

/* ========== ROUND 2: WORDS FIRST, THEN TAPPABLE CODE LINES ========== */
function renderRound2(pat, p) {
  app.innerHTML = '';
  const top = document.createElement('div'); top.className = 'topbar';
  const back = document.createElement('button'); back.className = 'btn'; back.textContent = '← Back to Games'; back.onclick = () => renderPattern(pat);
  const title = document.createElement('h2'); title.textContent = '🧠 Round 2: ' + p.title;
  top.appendChild(back); top.appendChild(title); app.appendChild(top);

  const arcade = document.createElement('div'); arcade.className = 'arcade'; app.appendChild(arcade);
  const hud = document.createElement('div'); hud.className = 'hud';
  const leftHud = document.createElement('div'); leftHud.className = 'hud-left';
  const hearts = document.createElement('div'); hearts.className = 'hearts'; hearts.textContent = '❤️❤️❤️ 0/' + (p.codeLines ? p.codeLines.length : 0);
  leftHud.appendChild(hearts);
  const score = document.createElement('div'); score.className = 'score'; score.textContent = 'Code Walkthrough';
  hud.appendChild(leftHud); hud.appendChild(score); arcade.appendChild(hud);

  // 1. WORDS FIRST
  const wordsBox = document.createElement('div'); wordsBox.className = 'msg';
  wordsBox.style.borderLeftColor = '#fbbf24';
  wordsBox.style.fontSize = '15px';
  wordsBox.innerHTML = '<b>💬 How it works (in words):</b><br>' + (p.words || 'Use a map or pointer and update state at each step.');
  arcade.appendChild(wordsBox);

  // 2. NEXT STEP HINT
  const nextHint = document.createElement('div'); nextHint.className = 'msg';
  nextHint.textContent = '# tap the first line';
  arcade.appendChild(nextHint);

  // 3. TAPPABLE CODE LINES (shuffled)
  const codeWrap = document.createElement('div'); codeWrap.style.marginTop = '14px'; arcade.appendChild(codeWrap);
  const order = (p.codeLines && p.codeLines.length) ? p.codeLines : ['def solve(nums):', '    # step 1', '    return nums'];
  let step = 0, lives = 3;
  const shuffled = [...order].sort(() => Math.random() - 0.5);
  shuffled.forEach(line => {
    const d = document.createElement('div');
    d.style.cssText = 'background:#17102e;border:2px solid #2d2354;border-radius:12px;padding:14px 18px;margin:10px 0;font-family:ui-monospace,monospace;font-size:15px;color:#34d399;cursor:pointer;transition:.15s;';
    d.textContent = line;
    d.onclick = () => {
      if (line === order[step]) {
        d.style.borderColor = '#10b981';
        d.style.background = '#062e22';
        d.style.cursor = 'default';
        step++;
        hearts.textContent = '❤️'.repeat(lives) + ' ' + step + '/' + order.length;
        if (step < order.length) nextHint.textContent = '✅ Next line: ' + order[step].trim().slice(0, 40) + '...';
        else {
          nextHint.textContent = '🎉 Code Walkthrough Complete!';
          toast('Round 2 Complete! 🧠🏆');
        }
      } else {
        d.style.borderColor = '#ef4444';
        d.style.animation = 'shake .3s';
        lives--;
        hearts.textContent = '❤️'.repeat(Math.max(lives, 0)) + ' ' + step + '/' + order.length;
        toast('Wrong line — tap the next logical line!');
        setTimeout(() => { d.style.borderColor = '#2d2354'; d.style.animation = ''; }, 400);
        if (lives <= 0) {
          toast('Out of hearts! Restarting Round 2');
          setTimeout(() => renderRound2(pat, p), 800);
        }
      }
    };
    codeWrap.appendChild(d);
  });

  // 4. Retry button
  const controls = document.createElement('div'); controls.className = 'controls';
  const retry = document.createElement('button'); retry.className = 'btn'; retry.textContent = '🔄 Replay Round 2';
  retry.onclick = () => renderRound2(pat, p);
  const backBtn = document.createElement('button'); backBtn.className = 'btn primary'; backBtn.textContent = '✓ Back to Games';
  backBtn.onclick = () => renderPattern(pat);
  controls.appendChild(retry); controls.appendChild(backBtn);
  arcade.appendChild(controls);
}

/* ========== ROUND 1 GAMES (same structure-accurate visuals, now call onRound1Done) ========== */

function startHorizontalWindow(stage, msg, hearts, score, p, pat, arcade, onRound1Done) {
  const lamps = p.lamps || p.arr || [1, 1, 1, 0, 1, 0, 0, 1, 1, 1];
  const isNumeric = pat === 'Greedy' || (p.arr && !p.lamps);
  const k = p.k !== undefined ? p.k : 1;
  let left = 0, right = 0, zeros = 0, best = 0;
  if (isNumeric) { right = Math.min(k - 1, lamps.length - 1); }
  else { zeros = lamps[0] === 0 ? 1 : 0; }
  msg.textContent = pat === 'Greedy'
    ? '🍬 Candy Streak: slide the glowing window to find the best streak!'
    : '💡 Street Lamps: slide the glowing window horizontally. You can fix ' + k + ' broken lamp!';
  const lane = document.createElement('div'); lane.className = 'h-lane'; stage.appendChild(lane);
  function calcBest() {
    let sum = 0;
    for (let i = left; i <= right && i < lamps.length; i++) { if (isNumeric) sum += lamps[i]; else sum++; }
    return isNumeric ? sum : (right - left + 1);
  }
  function draw() {
    lane.innerHTML = '';
    lamps.forEach((v, i) => {
      const t = document.createElement('div'); t.className = 'tile';
      if (i >= left && i <= right) {
        if (isNumeric) t.classList.add('active');
        else t.classList.add(v === 0 ? 'fixed' : 'lit');
      }
      t.innerHTML = '<div>' + (isNumeric ? (pat === 'Greedy' ? '🍬' + v : '🧃' + v) : (v === 1 ? '💡' : '🌑')) + '</div><div class="sub">' + (i + 1) + '</div>';
      lane.appendChild(t);
    });
    const curBest = calcBest();
    if (curBest > best) best = curBest;
    score.textContent = (isNumeric ? 'Sum: ' : 'Lit: ') + curBest + ' · Best: ' + best;
  }
  const controls = document.createElement('div'); controls.className = 'controls';
  const grow = document.createElement('button'); grow.className = 'btn primary'; grow.textContent = 'Grow ▶';
  grow.onclick = () => {
    if (right >= lamps.length - 1) return;
    right++;
    if (!isNumeric && lamps[right] === 0) zeros++;
    while (!isNumeric && zeros > k) { if (lamps[left] === 0) zeros--; left++; }
    if (isNumeric && right - left + 1 > k) left++;
    draw();
    if (right === lamps.length - 1) { toast('Round 1 Cleared! Best: ' + best); onRound1Done(); }
  };
  const shrink = document.createElement('button'); shrink.className = 'btn'; shrink.textContent = '◀ Shrink';
  shrink.onclick = () => { if (left < right) { if (!isNumeric && lamps[left] === 0) zeros--; left++; draw(); } };
  const retry = document.createElement('button'); retry.className = 'btn'; retry.textContent = '🔄 Retry';
  retry.onclick = () => { left = 0; right = 0; zeros = lamps[0] === 0 ? 1 : 0; best = 0; draw(); };
  controls.appendChild(grow); controls.appendChild(shrink); controls.appendChild(retry);
  arcade.appendChild(controls);
  draw();
}

function startHorizontalPair(stage, msg, hearts, score, p, pat, arcade, onRound1Done) {
  const arr = p.arr || [2, 7, 11, 15];
  const target = p.target || 9;
  let picked = [], lives = 3;
  msg.textContent = pat === 'Two Pointers' ? '🔍 Move pointers toward each other until sum = ' + target
    : pat === 'Bit Tricks' ? '⚡ Tap two sparks to match ' + target
    : '🧃 Tap two juice cups adding to ' + target;
  score.textContent = 'Target: ' + target;
  const lane = document.createElement('div'); lane.className = 'h-lane'; stage.appendChild(lane);
  arr.forEach((v, i) => {
    const t = document.createElement('div'); t.className = 'tile';
    t.innerHTML = '<div>' + (pat === 'Bit Tricks' ? '⚡' : pat === 'Two Pointers' ? '🔍' : '🧃') + '</div><div class="sub">' + v + '</div>';
    t.onclick = () => {
      if (t.classList.contains('good')) return;
      if (picked.includes(i)) { picked = picked.filter(x => x !== i); t.classList.remove('active'); return; }
      t.classList.add('active'); picked.push(i);
      if (picked.length === 2) {
        const [a, b] = picked;
        if (arr[a] + arr[b] === target) {
          lane.children[a].classList.replace('active', 'good');
          lane.children[b].classList.replace('active', 'good');
          toast('Match! ' + arr[a] + ' + ' + arr[b] + ' = ' + target);
          onRound1Done();
        } else {
          lane.children[a].classList.add('bad'); lane.children[b].classList.add('bad');
          lives--; hearts.textContent = '❤️'.repeat(Math.max(lives, 0));
          setTimeout(() => {
            lane.children[a].classList.remove('bad', 'active');
            lane.children[b].classList.remove('bad', 'active');
            picked = [];
          }, 500);
          if (lives <= 0) { toast('Out of hearts!'); setTimeout(() => startHorizontalPair(stage, msg, hearts, score, p, pat, arcade, onRound1Done), 700); }
        }
      }
    };
    lane.appendChild(t);
  });
}

function startVerticalStack(stage, msg, hearts, score, p, arcade, onRound1Done) {
  const tokens = (p.tokens || '(())').split('');
  let idx = 0;
  msg.textContent = '🧱 STACK TOWER: tap blocks in exact LIFO push order — bottom to top!';
  score.textContent = '0 / ' + tokens.length;
  const wrap = document.createElement('div'); wrap.style.display = 'flex'; wrap.style.gap = '40px'; wrap.style.alignItems = 'flex-end'; stage.appendChild(wrap);
  const src = document.createElement('div'); src.className = 'h-lane'; wrap.appendChild(src);
  const stack = document.createElement('div'); stack.className = 'v-stack'; wrap.appendChild(stack);
  tokens.forEach((ch, i) => {
    const t = document.createElement('div'); t.className = 'tile';
    t.innerHTML = '<div>🧱</div><div class="sub">' + ch + '</div>';
    t.onclick = () => {
      if (i !== idx) { t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 400); toast('Push block #' + (idx + 1) + ' first!'); return; }
      t.classList.add('dim');
      const b = document.createElement('div'); b.className = 'block good'; b.textContent = ch;
      stack.appendChild(b);
      idx++;
      score.textContent = idx + ' / ' + tokens.length;
      if (idx === tokens.length) { toast('Stack Tower Built! 🏆'); onRound1Done(); }
    };
    src.appendChild(t);
  });
}

function startHorizontalBinarySearch(stage, msg, hearts, score, p, arcade, onRound1Done) {
  const arr = p.arr || [1, 3, 5, 7, 9, 11];
  const target = p.target || 7;
  let lo = 0, hi = arr.length - 1;
  msg.textContent = '🔎 Tap the MIDDLE lamp to halve the search range until you find ' + target;
  score.textContent = 'Find: ' + target;
  const lane = document.createElement('div'); lane.className = 'h-lane'; stage.appendChild(lane);
  arr.forEach((v, i) => {
    const t = document.createElement('div'); t.className = 'tile';
    t.innerHTML = '<div>💡</div><div class="sub">' + v + '</div>';
    t.onclick = () => {
      const mid = Math.floor((lo + hi) / 2);
      if (i !== mid) { t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 400); toast('Tap the middle lamp: ' + arr[mid]); return; }
      if (v === target) { t.classList.add('good'); toast('Found ' + target + '! 🎯'); onRound1Done(); }
      else if (v < target) { lo = mid + 1; t.classList.add('dim'); toast(v + ' < ' + target + ' → go right'); }
      else { hi = mid - 1; t.classList.add('dim'); toast(v + ' > ' + target + ' → go left'); }
    };
    lane.appendChild(t);
  });
}

function startLinkedListChain(stage, msg, hearts, score, p, arcade, onRound1Done) {
  const arr = p.arr || [1, 2, 3, 4];
  let idx = 0;
  msg.textContent = '🔗 LINKED LIST: tap each node following the next pointer!';
  score.textContent = '0 / ' + arr.length;
  const wrap = document.createElement('div'); wrap.className = 'linked-wrap'; stage.appendChild(wrap);
  arr.forEach((v, i) => {
    const n = document.createElement('div'); n.className = 'll-node';
    n.innerHTML = '<div class="val">' + v + '</div><div class="ptr">' + (i < arr.length - 1 ? 'next →' : 'null') + '</div>';
    n.onclick = () => {
      if (i !== idx) { n.classList.add('bad'); setTimeout(() => n.classList.remove('bad'), 400); toast('Next node: ' + arr[idx]); return; }
      n.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + arr.length;
      if (idx === arr.length) { toast('Chain Complete! ⛓️'); onRound1Done(); }
    };
    wrap.appendChild(n);
    if (i < arr.length - 1) { const a = document.createElement('span'); a.className = 'll-arrow'; a.textContent = '→'; wrap.appendChild(a); }
  });
}

function startTreeShape(stage, msg, hearts, score, p, pat, arcade, onRound1Done) {
  const nodes = p.nodes || [4, 2, 7, 1, 3, 6, 9];
  const order = p.order || nodes;
  let idx = 0;
  msg.textContent = '🌳 TREE: tap nodes in the correct traversal order (root at top)!';
  score.textContent = '0 / ' + order.length;
  const tree = document.createElement('div'); tree.className = 'tree-wrap'; stage.appendChild(tree);
  const levels = [];
  nodes.forEach((v, i) => {
    const level = Math.floor(Math.log2(i + 1));
    if (!levels[level]) levels[level] = [];
    levels[level].push(v);
  });
  levels.forEach(levelNodes => {
    const row = document.createElement('div'); row.className = 'tree-row';
    levelNodes.forEach(v => {
      const n = document.createElement('div'); n.className = 'tree-node'; n.textContent = v;
      n.onclick = () => {
        if (v !== order[idx]) { n.classList.add('bad'); setTimeout(() => n.classList.remove('bad'), 400); toast('Expected ' + order[idx]); return; }
        n.classList.add('good'); idx++;
        score.textContent = idx + ' / ' + order.length;
        if (idx === order.length) { toast('Tree Complete! 🌟'); onRound1Done(); }
      };
      row.appendChild(n);
    });
    tree.appendChild(row);
  });
}

function startGraphShape(stage, msg, hearts, score, p, arcade, onRound1Done) {
  const nodes = p.nodes || [0, 1, 2, 3];
  const order = p.order || nodes;
  let idx = 0;
  msg.textContent = '🕸️ GRAPH: tap connected nodes in BFS/DFS order!';
  score.textContent = '0 / ' + order.length;
  const gw = document.createElement('div'); gw.className = 'graph-wrap'; stage.appendChild(gw);
  const positions = [[20, 50], [50, 20], [80, 50], [50, 80], [30, 80], [70, 20]];
  nodes.forEach((v, i) => {
    const pos = positions[i % positions.length];
    const n = document.createElement('div'); n.className = 'graph-node'; n.textContent = v;
    n.style.left = pos[0] + '%'; n.style.top = pos[1] + '%';
    n.onclick = () => {
      if (v !== order[idx]) { n.classList.add('bad'); setTimeout(() => n.classList.remove('bad'), 400); toast('Expected ' + order[idx]); return; }
      n.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + order.length;
      if (idx === order.length) { toast('Graph Crawled! 🕸️'); onRound1Done(); }
    };
    gw.appendChild(n);
  });
}

function startMatrixGrid(stage, msg, hearts, score, p, arcade, onRound1Done) {
  const size = 4; const nums = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];
  let idx = 0;
  msg.textContent = '🔢 MATRIX: tap grid cells in spiral / target order!';
  score.textContent = '0 / ' + size;
  const grid = document.createElement('div'); grid.className = 'grid-wrap'; grid.style.gridTemplateColumns = 'repeat(' + size + ', 56px)'; stage.appendChild(grid);
  nums.forEach((v) => {
    const c = document.createElement('div'); c.className = 'grid-cell'; c.textContent = v;
    c.onclick = () => {
      if (v > size) { c.classList.add('bad'); setTimeout(() => c.classList.remove('bad'), 400); toast('Find cell #' + (idx + 1)); return; }
      if (v !== idx + 1) { c.classList.add('bad'); setTimeout(() => c.classList.remove('bad'), 400); toast('Next is ' + (idx + 1)); return; }
      c.classList.add('good'); idx++;
      score.textContent = idx + ' / ' + size;
      if (idx === size) { toast('Matrix Solved! 🔢'); onRound1Done(); }
    };
    grid.appendChild(c);
  });
}

function startRocketLane(stage, msg, hearts, score, p, pat, arcade, onRound1Done) {
  const steps = p.steps || [['Boost?', ['🚀 Boost', '🛑 Stop'], '🚀 Boost'], ['Steer?', ['⬅️ Left', '➡️ Right'], '➡️ Right']];
  let idx = 0, fuel = 100, lives = 3;
  msg.textContent = '🚀 ROCKET FUEL: choose the right action to fly across the track!';
  score.textContent = 'Fuel: 100%';
  const lane = document.createElement('div'); lane.className = 'rocket-lane'; stage.appendChild(lane);
  const rocketEl = document.createElement('div'); rocketEl.className = 'rocket-tile active'; rocketEl.textContent = '🚀'; lane.appendChild(rocketEl);
  for (let i = 0; i < steps.length; i++) { const t = document.createElement('div'); t.className = 'rocket-tile dim'; t.textContent = '💨'; lane.appendChild(t); }
  const controls = document.createElement('div'); controls.className = 'controls';
  function update() {
    const [q, choices, answer] = steps[idx];
    controls.innerHTML = '';
    choices.forEach(c => {
      const b = document.createElement('button'); b.className = 'btn'; b.textContent = c;
      b.onclick = () => {
        if (c === answer) {
          b.classList.add('primary'); idx++; fuel -= 10;
          score.textContent = 'Fuel: ' + Math.max(fuel, 0) + '%';
          [...lane.children].forEach((el, i) => { el.className = 'rocket-tile ' + (i < idx + 1 ? 'good' : i === idx + 1 ? 'active' : 'dim'); });
          if (idx >= steps.length) { toast('Rocket in orbit! 🏆'); onRound1Done(); }
          else update();
        } else {
          lives--; hearts.textContent = '❤️'.repeat(Math.max(lives, 0));
          toast('Rocket stumbled!');
          if (lives <= 0) { toast('Restarting!'); setTimeout(() => { lives = 3; idx = 0; fuel = 100; update(); }, 700); }
        }
      };
      controls.appendChild(b);
    });
  }
  arcade.appendChild(controls);
  update();
}

function startPuzzleLane(stage, msg, hearts, score, p, arcade, onRound1Done) {
  const steps = p.steps || [['Place?', ['🧩 Place', '⏭️ Skip'], '🧩 Place'], ['Next?', ['✅ Yes', '❌ No'], '✅ Yes']];
  let idx = 0;
  msg.textContent = '🧩 BACKTRACKING: choose the right move to complete the puzzle!';
  score.textContent = '0 / ' + steps.length;
  const lane = document.createElement('div'); lane.className = 'h-lane'; stage.appendChild(lane);
  for (let i = 0; i < steps.length; i++) { const t = document.createElement('div'); t.className = 'tile' + (i === 0 ? ' active' : ' dim'); t.textContent = '🧩'; lane.appendChild(t); }
  const controls = document.createElement('div'); controls.className = 'controls';
  function update() {
    const [q, choices, answer] = steps[idx];
    controls.innerHTML = '';
    choices.forEach(c => {
      const b = document.createElement('button'); b.className = 'btn'; b.textContent = c;
      b.onclick = () => {
        if (c === answer) {
          idx++; score.textContent = idx + ' / ' + steps.length;
          [...lane.children].forEach((el, i) => { el.className = 'tile ' + (i < idx ? 'good' : i === idx ? 'active' : 'dim'); });
          if (idx >= steps.length) { toast('Puzzle Solved! 🧩'); onRound1Done(); }
          else update();
        } else toast('Try another move!');
      };
      controls.appendChild(b);
    });
  }
  arcade.appendChild(controls);
  update();
}

fetch('/problems.json').then(r => r.json()).then(d => { RAW = d; renderHome(); });
