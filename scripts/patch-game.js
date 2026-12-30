const fs = require('fs');
const path = require('path');
const gf = path.join(__dirname, 'public', 'game.js');
let src = fs.readFileSync(gf, 'utf8');

// Add fallback inside renderRound2
src = src.replace(
  "const order = p.codeLines || [];",
  "const order = (p.codeLines && p.codeLines.length) ? p.codeLines : ['def solve(nums):', '    # step 1', '    return nums'];"
);

// Also display words fallback
src = src.replace(
  "(p.words || 'Follow the steps below.')",
  "(p.words || 'Use a map/pointer and update state at each step.')"
);

fs.writeFileSync(gf, src);
console.log('Patched public/game.js with fallback codeLines!');
