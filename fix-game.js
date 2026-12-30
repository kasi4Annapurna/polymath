const fs = require('fs');
const gf = './public/game.js';
let s = fs.readFileSync(gf, 'utf8');
if (!s.includes('step 1')) {
  s = s.replace(
    /const order = p\.codeLines \|\| \[\];/,
    "const order = (p.codeLines && p.codeLines.length) ? p.codeLines : ['def solve(nums):', '    # step 1', '    return nums'];"
  );
  s = s.replace(
    /\(p\.words \|\| 'Follow the steps below\.'\)/,
    "(p.words || 'Use a map or pointer and update state at each step.')"
  );
  fs.writeFileSync(gf, s);
  console.log('Patched public/game.js');
} else {
  console.log('public/game.js already patched');
}
