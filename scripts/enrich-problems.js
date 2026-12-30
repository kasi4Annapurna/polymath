const fs = require('fs');
const path = require('path');
const pfile = path.join(__dirname, 'public', 'problems.json');
const data = JSON.parse(fs.readFileSync(pfile, 'utf8'));

const DEFAULTS = {
  'Arrays & Hashing': { arr: [2, 7, 11, 15], target: 9 },
  'Two Pointers': { arr: [1, 2, 4, 7, 11], target: 9 },
  'Sliding Window': { lamps: [1, 1, 1, 0, 1, 0, 0, 1, 1, 1], k: 1 },
  'Stack': { tokens: '(())' },
  'Binary Search': { arr: [1, 3, 5, 7, 9, 11], target: 7 },
  'Linked List': { arr: [1, 2, 3, 4] },
  'Trees': { nodes: [4, 2, 7, 1, 3, 6, 9], order: [1, 3, 2, 6, 9, 7, 4] },
  'Tries': { nodes: [1, 2, 3, 4], order: [1, 2, 3, 4] },
  'Heap': { nodes: [3, 2, 1, 5, 6, 4], order: [6, 5, 4, 3, 2, 1] },
  'Backtracking': { steps: [['Place?', ['🧩 Place', '⏭️ Skip'], '🧩 Place'], ['Next?', ['✅ Yes', '❌ No'], '✅ Yes']] },
  'Graphs': { nodes: [0, 1, 2, 3], order: [0, 1, 2, 3] },
  'Advanced Graphs': { nodes: [0, 1, 2, 3], order: [0, 1, 2, 3] },
  '1D Dynamic Programming': { steps: [['Boost?', ['🚀 Boost', '🛑 Stop'], '🚀 Boost'], ['Steer?', ['⬅️ Left', '➡️ Right'], '➡️ Right']] },
  '2D Dynamic Programming': { steps: [['Right?', ['➡️ Right', '⬇️ Down'], '➡️ Right'], ['Down?', ['⬇️ Down', '➡️ Right'], '⬇️ Down']] },
  'Greedy': { arr: [1, 1, 0, 1, 1] },
  'Intervals': { lamps: [1, 1, 0, 1, 1, 0, 1], k: 1 },
  'Math & Matrix': { steps: [['Right?', ['➡️ Right', '⬇️ Down'], '➡️ Right'], ['Down?', ['⬇️ Down', '➡️ Right'], '⬇️ Down']] },
  'Bit Tricks': { arr: [4, 1, 2, 1, 2], target: 4 }
};

for (const [pat, info] of Object.entries(data.patterns)) {
  info.problems.forEach(prob => {
    if (!prob.lamps && !prob.arr && !prob.nodes && !prob.steps && !prob.tokens) {
      Object.assign(prob, DEFAULTS[pat] || {});
    }
  });
}
fs.writeFileSync(pfile, JSON.stringify(data, null, 2));
console.log('Enriched all problems with horizontal game data!');
