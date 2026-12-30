const fs = require('fs'), path = require('path');
const P = (id, title, mechanic, extra) => Object.assign({ id, title, mechanic }, extra);

const DATA = {
  "Arrays & Hashing": [
    P("two-sum","Two Sum","pick-pair",{arr:[2,7,11,15],target:9,story:"Tap two juice cups that add up to 9.",hint:"2 + 7 = 9"}),
    P("contains-dup","Contains Duplicate","pick-pair",{arr:[1,2,3,1],target:2,story:"Find the matching pair of cups.",hint:"Tap 1 and 1"}),
    P("valid-anagram","Valid Anagram","pick-pair",{arr:[3,1,2],target:3,story:"Match a pair to 3.",hint:"1 + 2"}),
    P("group-anagrams","Group Anagrams","pick-pair",{arr:[4,2,4,1],target:8,story:"Pair to 8.",hint:"4 + 4"}),
    P("top-k","Top K Frequent","pick-pair",{arr:[1,1,2,2,3],target:4,story:"Pair to 4.",hint:"2 + 2"}),
    P("product-except","Product Except Self","pick-pair",{arr:[1,2,3,4],target:12,story:"Pair to 12.",hint:"3 × 4"}),
    P("valid-sudoku","Valid Sudoku","pick-pair",{arr:[5,3,7],target:8,story:"Pair to 8.",hint:"5 + 3"}),
    P("encode-decode","Encode / Decode","pick-pair",{arr:[2,1,3],target:4,story:"Pair to 4.",hint:"2 + 2"}),
    P("longest-consec","Longest Consecutive","pick-pair",{arr:[100,4,200,1,3,2],target:5,story:"Pair to 5.",hint:"2 + 3"})
  ],
  "Two Pointers": [
    P("valid-palindrome","Valid Palindrome","pick-pair",{arr:[1,2,2,1],target:3,story:"Pair matching mirrors.",hint:"1 + 2"}),
    P("two-sum-ii","Two Sum II","pick-pair",{arr:[1,2,4,7,11],target:9,story:"Pair to 9.",hint:"2 + 7"}),
    P("three-sum","3Sum","pick-pair",{arr:[-1,0,1,2,-1,-4],target:0,story:"Pair to 0.",hint:"-1 + 1"}),
    P("container-water","Container Most Water","pick-pair",{arr:[1,8,6,2,5,4,8,3,7],target:9,story:"Pair to 9.",hint:"1 + 8"}),
    P("trapping-rain","Trapping Rain Water","pick-pair",{arr:[0,1,0,2,1,0,1,3],target:3,story:"Pair to 3.",hint:"1 + 2"}),
    P("sort-colors","Sort Colors","pick-pair",{arr:[2,0,1],target:2,story:"Pair to 2.",hint:"2 + 0"}),
    P("remove-dupes","Remove Duplicates","pick-pair",{arr:[1,1,2],target:2,story:"Pair to 2.",hint:"1 + 1"}),
    P("move-zeroes","Move Zeroes","pick-pair",{arr:[0,1,0,3],target:3,story:"Pair to 3.",hint:"0 + 3"})
  ],
  "Sliding Window": [
    P("max-ones-iii","Max Consecutive Ones III","street-lamps",{
      lamps:[1,1,1,0,1,0,0,1,1,1], k:1,
      story:"You can fix only 1 broken lamp. Find the longest fully lit stretch.",
      hint:"Fix the broken lamp in the middle and grow.",
      codeTitle:"Max Consecutive Ones III",
      codePrompt:"# tap the first line",
      codeNext:"Next step: Take 0s, 1s and k fixes",
      codeLines:[
        "def longestOnes(nums, k):",
        "    l = zeros = best = 0",
        "    for r, x in enumerate(nums):",
        "        zeros += x == 0",
        "        while zeros > k:",
        "            zeros -= nums[l] == 0; l += 1",
        "        best = max(best, r - l + 1)",
        "    return best"
      ]
    }),
    P("best-time","Best Time Buy/Sell","pick-window",{arr:[7,1,5,3,6,4],k:2,story:"Slide the window to find the best 2-day stretch."}),
    P("longest-substr","Longest Substring","pick-window",{arr:[1,2,3,1,2,3],k:3,story:"Find the best 3-cup streak."}),
    P("longest-replace","Longest Repeating Char","pick-window",{arr:[1,1,1,2,2],k:3,story:"Find the best 3-cup streak."}),
    P("perm-string","Permutation in String","pick-window",{arr:[1,2,3,4],k:2,story:"Find the best 2-cup streak."}),
    P("min-window","Min Window Substring","pick-window",{arr:[4,2,7,1,9],k:3,story:"Find the best 3-cup streak."}),
    P("sliding-max","Sliding Window Max","pick-window",{arr:[1,3,-1,-3,5,3],k:3,story:"Find the best 3-cup streak."}),
    P("max-sum-k","Max Sum Size K","pick-window",{arr:[2,1,5,1,3,2],k:3,story:"Find the best 3-cup streak."}),
    P("avg-subarray","Max Average Subarray","pick-window",{arr:[1,12,-5,-6,50,3],k:4,story:"Find the best 4-cup streak."})
  ],
  "Stack": [
    P("valid-parens","Valid Parentheses","stack-push",{tokens:"(())",story:"Push opening tiles, pop matching closing ones."}),
    P("min-stack","Min Stack","stack-push",{tokens:"537",story:"Push stack and track minimum."}),
    P("eval-rpn","Evaluate RPN","stack-push",{tokens:"234*+",story:"Compute using the stack."}),
    P("gen-parens","Generate Parentheses","stack-push",{tokens:"(())",story:"Build valid parentheses."}),
    P("daily-temp","Daily Temperatures","stack-push",{tokens:"739",story:"Find next warmer day."}),
    P("car-fleet","Car Fleet","stack-push",{tokens:"123",story:"Count the car fleets."}),
    P("largest-rect","Largest Rectangle","stack-push",{tokens:"2142",story:"Find max rectangle area."}),
    P("simplify-path","Simplify Path","stack-push",{tokens:"abc",story:"Collapse path tokens."})
  ],
  "Binary Search": [
    P("binary-search","Binary Search","pick-index",{arr:[1,3,5,7,9,11],target:7,story:"Binary search for 7 by tapping the middle lamp."}),
    P("search-2d","Search 2D Matrix","pick-index",{arr:[1,3,5,7,9],target:5,story:"Binary search for 5."}),
    P("koko","Koko Eating Bananas","pick-index",{arr:[3,6,7,11],target:7,story:"Find 7."}),
    P("find-min-rot","Find Min Rotated","pick-index",{arr:[4,5,6,7,0,1,2],target:0,story:"Find 0."}),
    P("search-rot","Search Rotated","pick-index",{arr:[4,5,6,7,0,1,2],target:6,story:"Find 6."}),
    P("median-arrays","Median Two Arrays","pick-index",{arr:[1,3,5],target:3,story:"Find 3."}),
    P("search-range","Search Range","pick-index",{arr:[5,7,7,8,8,10],target:8,story:"Find 8."}),
    P("time-based","Time Based KV","pick-index",{arr:[1,2,3,4],target:3,story:"Find 3."})
  ],
  "Linked List": [
    P("reverse-list","Reverse Linked List","walk-list",{arr:[1,2,3,4],story:"Walk the chain in order."}),
    P("merge-two","Merge Two Lists","walk-list",{arr:[1,1,2,3,4,4],story:"Walk merged chain."}),
    P("reorder-list","Reorder List","walk-list",{arr:[1,2,3,4],story:"Walk reorder chain."}),
    P("remove-nth","Remove Nth Node","walk-list",{arr:[1,2,3,4,5],story:"Walk all nodes."}),
    P("cycle-detect","Linked List Cycle","walk-list",{arr:[3,2,0,-4],story:"Walk cycle chain."}),
    P("lru-cache","LRU Cache","walk-list",{arr:[1,2,3],story:"Walk cache chain."}),
    P("add-two","Add Two Numbers","walk-list",{arr:[2,4,3,5,6,4],story:"Walk digits."}),
    P("copy-list","Copy List Random","walk-list",{arr:[7,13,11],story:"Walk copied nodes."}),
    P("palindrome-list","Palindrome List","walk-list",{arr:[1,2,2,1],story:"Walk mirror nodes."})
  ],
  "Trees": [
    P("invert-tree","Invert Binary Tree","walk-tree",{nodes:[4,2,7,1,3,6,9],order:[1,3,2,6,9,7,4],story:"Tap tree nodes inorder."}),
    P("max-depth","Max Depth","walk-tree",{nodes:[3,9,20,15,7],order:[9,3,15,20,7],story:"Tap tree nodes inorder."}),
    P("diameter","Diameter","walk-tree",{nodes:[1,2,3,4,5],order:[4,2,5,1,3],story:"Tap tree nodes inorder."}),
    P("balanced","Balanced Tree","walk-tree",{nodes:[3,9,20,15,7],order:[9,3,15,20,7],story:"Tap tree nodes inorder."}),
    P("same-tree","Same Tree","walk-tree",{nodes:[1,2,3],order:[1,2,3],story:"Tap tree nodes preorder."}),
    P("subtree","Subtree","walk-tree",{nodes:[3,4,5,1,2],order:[4,1,2,3,5],story:"Tap tree nodes inorder."}),
    P("lca","Lowest Common Ancestor","walk-tree",{nodes:[6,2,8,0,4,7,9],order:[0,2,4,6,7,8,9],story:"Tap tree nodes inorder."}),
    P("level-order","Level Order","walk-tree",{nodes:[3,9,20,15,7],order:[3,9,20,15,7],story:"Tap level by level."}),
    P("right-side","Right Side View","walk-tree",{nodes:[1,2,3,4,5],order:[1,3,4,5],story:"Tap rightmost nodes."}),
    P("good-nodes","Count Good Nodes","walk-tree",{nodes:[3,1,4,3,1,5],order:[3,4,5],story:"Tap good nodes."})
  ],
  "Tries": [
    P("implement-trie","Implement Trie","walk-tree",{nodes:[1,2,3,4,5],order:[1,2,3,4,5],story:"Walk trie prefix."}),
    P("word-dict","Word Dictionary","walk-tree",{nodes:[2,1,4],order:[2,1,4],story:"Walk word."}),
    P("word-search-ii","Word Search II","walk-tree",{nodes:[1,3,2,4],order:[1,3,2,4],story:"Find words."})
  ],
  "Heap": [
    P("kth-largest","Kth Largest","walk-tree",{nodes:[3,2,1,5,6,4],order:[6,5,4,3,2,1],story:"Tap max heap order."}),
    P("last-stone","Last Stone Weight","walk-tree",{nodes:[2,7,4,1,8,1],order:[8,7,4,2,1,1],story:"Tap max order."}),
    P("k-closest","K Closest Points","walk-tree",{nodes:[1,3,2],order:[1,2,3],story:"Tap min order."}),
    P("task-sched","Task Scheduler","walk-tree",{nodes:[3,3,2],order:[3,3,2],story:"Tap freq order."}),
    P("k-freq","K Frequent Elements","walk-tree",{nodes:[1,1,2],order:[1,1,2],story:"Tap freq order."}),
    P("median-stream","Median Stream","walk-tree",{nodes:[1,2,3],order:[1,2,3],story:"Tap order."})
  ],
  "Backtracking": [
    P("subsets","Subsets","simulate-run",{steps:[["Add 1?",["Yes","No"],"Yes"],["Add 2?",["Yes","No"],"Yes"]],story:"Build subset."}),
    P("comb-sum","Combination Sum","simulate-run",{steps:[["Pick 2?",["Yes","No"],"Yes"],["Pick 3?",["Yes","No"],"Yes"]],story:"Sum to 5."}),
    P("permutations","Permutations","simulate-run",{steps:[["Start 1?",["Yes","No"],"Yes"],["Next 2?",["Yes","No"],"Yes"]],story:"Build permutation."}),
    P("word-search","Word Search","simulate-run",{steps:[["Go right?",["Yes","No"],"Yes"],["Go down?",["Yes","No"],"Yes"]],story:"Find word."}),
    P("pal-part","Palindrome Partition","simulate-run",{steps:[["Cut here?",["Yes","No"],"Yes"],["Cut here?",["Yes","No"],"Yes"]],story:"Split palindrome."}),
    P("letter-combo","Letter Combinations","simulate-run",{steps:[["Pick a?",["Yes","No"],"Yes"],["Pick d?",["Yes","No"],"Yes"]],story:"Build combos."}),
    P("n-queens","N-Queens","simulate-run",{steps:[["Place Q1?",["Yes","No"],"Yes"],["Place Q2?",["Yes","No"],"Yes"]],story:"Place queens safely."}),
    P("sudoku-solve","Sudoku Solver","simulate-run",{steps:[["Fill 5?",["Yes","No"],"Yes"],["Fill 3?",["Yes","No"],"Yes"]],story:"Fill valid."})
  ],
  "Graphs": [
    P("num-islands","Number of Islands","walk-graph",{nodes:[0,1,2,3,4],order:[0,1,2,3,4],story:"Visit island nodes."}),
    P("clone-graph","Clone Graph","walk-graph",{nodes:[1,2,3,4],order:[1,2,3,4],story:"Visit all graph nodes."}),
    P("max-area","Max Area Island","walk-graph",{nodes:[0,1,2,3],order:[0,1,2,3],story:"Visit all island nodes."}),
    P("pacific","Pacific Atlantic","walk-graph",{nodes:[0,1,2,3],order:[0,1,2,3],story:"Visit all nodes."}),
    P("course-sched","Course Schedule","walk-graph",{nodes:[0,1,2],order:[0,1,2],story:"Topo order."}),
    P("rotting","Rotting Oranges","walk-graph",{nodes:[0,1,2,3,4],order:[0,1,2,3,4],story:"BFS spread order."}),
    P("walls-gates","Walls and Gates","walk-graph",{nodes:[0,1,2,3],order:[0,1,2,3],story:"Distance order."}),
    P("course-sched-ii","Course Schedule II","walk-graph",{nodes:[0,1,2,3],order:[0,1,2,3],story:"Course order."}),
    P("redundant","Redundant Connection","walk-graph",{nodes:[1,2,3],order:[1,2,3],story:"Find cycle order."}),
    P("word-ladder","Word Ladder","walk-graph",{nodes:[0,1,2,3],order:[0,1,2,3],story:"Shortest path order."})
  ],
  "Advanced Graphs": [
    P("reconstruct","Reconstruct Itinerary","walk-graph",{nodes:[0,1,2],order:[0,1,2],story:"Euler path."}),
    P("min-cost","Min Cost Connect","walk-graph",{nodes:[0,1,2],order:[0,1,2],story:"MST order."}),
    P("network-delay","Network Delay","walk-graph",{nodes:[1,2,3],order:[1,2,3],story:"Shortest path."}),
    P("swim","Swim Rising Water","walk-graph",{nodes:[0,1,2,3],order:[0,1,2,3],story:"Minimax order."}),
    P("alien-dict","Alien Dictionary","walk-graph",{nodes:[0,1,2],order:[0,1,2],story:"Topo order."})
  ],
  "1D Dynamic Programming": [
    P("climbing","Climbing Stairs","simulate-run",{steps:[["1 step?",["Yes","No"],"Yes"],["2 steps?",["Yes","No"],"Yes"]],story:"Count ways up."}),
    P("house-robber","House Robber","simulate-run",{steps:[["Rob house 1?",["Yes","No"],"Yes"],["Rob house 3?",["Yes","No"],"Yes"]],story:"Max loot."}),
    P("house-robber-ii","House Robber II","simulate-run",{steps:[["Skip first?",["Yes","No"],"Yes"],["Rob last?",["Yes","No"],"Yes"]],story:"Circular houses."}),
    P("longest-pal","Longest Palindromic","simulate-run",{steps:[["Expand?",["Yes","No"],"Yes"],["Expand more?",["Yes","No"],"Yes"]],story:"Expand palindrome."}),
    P("pal-substrings","Palindromic Substrings","simulate-run",{steps:[["Count center?",["Yes","No"],"Yes"],["Expand?",["Yes","No"],"Yes"]],story:"Count palindromes."}),
    P("decode-ways","Decode Ways","simulate-run",{steps:[["Take 1 digit?",["Yes","No"],"Yes"],["Take 2 digits?",["Yes","No"],"Yes"]],story:"Count decodings."}),
    P("coin-change","Coin Change","simulate-run",{steps:[["Use 1?",["Yes","No"],"Yes"],["Use 2?",["Yes","No"],"Yes"]],story:"Min coins."}),
    P("max-product","Max Product Subarray","simulate-run",{steps:[["Multiply?",["Yes","No"],"Yes"],["Keep max?",["Yes","No"],"Yes"]],story:"Max product."}),
    P("word-break","Word Break","simulate-run",{steps:[["Cut word?",["Yes","No"],"Yes"],["Cut next?",["Yes","No"],"Yes"]],story:"Segment word."}),
    P("lis","Longest Increasing Subseq","simulate-run",{steps:[["Take 1?",["Yes","No"],"Yes"],["Take 3?",["Yes","No"],"Yes"]],story:"Increasing."}),
    P("partition-equal","Partition Equal Subset","simulate-run",{steps:[["Pick 1?",["Yes","No"],"Yes"],["Pick 5?",["Yes","No"],"Yes"]],story:"Equal sum."})
  ],
  "2D Dynamic Programming": [
    P("unique-paths","Unique Paths","simulate-run",{steps:[["Right?",["Yes","No"],"Yes"],["Down?",["Yes","No"],"Yes"]],story:"Count paths."}),
    P("lcs","Longest Common Subseq","simulate-run",{steps:[["Match a?",["Yes","No"],"Yes"],["Match b?",["Yes","No"],"Yes"]],story:"LCS."}),
    P("edit-dist","Edit Distance","simulate-run",{steps:[["Insert?",["Yes","No"],"Yes"],["Delete?",["Yes","No"],"Yes"]],story:"Min edits."}),
    P("coin-change-ii","Coin Change II","simulate-run",{steps:[["Use 1?",["Yes","No"],"Yes"],["Use 2?",["Yes","No"],"Yes"]],story:"Count ways."}),
    P("target-sum","Target Sum","simulate-run",{steps:[["Add 1?",["Yes","No"],"Yes"],["Subtract 1?",["Yes","No"],"Yes"]],story:"Ways to target."}),
    P("interleave","Interleaving String","simulate-run",{steps:[["Take from a?",["Yes","No"],"Yes"],["Take from b?",["Yes","No"],"Yes"]],story:"Interleave."}),
    P("burst-balloons","Burst Balloons","simulate-run",{steps:[["Burst 1?",["Yes","No"],"Yes"],["Burst 5?",["Yes","No"],"Yes"]],story:"Max coins."})
  ],
  "Greedy": [
    P("max-subarray","Maximum Subarray","simulate-run",{steps:[["Add 2?",["Yes","No"],"Yes"],["Add -1?",["Yes","No"],"Yes"]],story:"Max sum."}),
    P("jump-game","Jump Game","simulate-run",{steps:[["Jump 2?",["Yes","No"],"Yes"],["Jump 1?",["Yes","No"],"Yes"]],story:"Reach end."}),
    P("jump-game-ii","Jump Game II","simulate-run",{steps:[["Jump far?",["Yes","No"],"Yes"],["Jump again?",["Yes","No"],"Yes"]],story:"Min jumps."}),
    P("gas-station","Gas Station","simulate-run",{steps:[["Start 1?",["Yes","No"],"Yes"],["Start 3?",["Yes","No"],"Yes"]],story:"Full circle."}),
    P("hand-straights","Hand of Straights","simulate-run",{steps:[["Play 1?",["Yes","No"],"Yes"],["Play 2?",["Yes","No"],"Yes"]],story:"Group runs."}),
    P("merge-triplets","Merge Triplets","simulate-run",{steps:[["Take 1?",["Yes","No"],"Yes"],["Take 2?",["Yes","No"],"Yes"]],story:"Match target."})
  ],
  "Intervals": [
    P("insert-interval","Insert Interval","pick-window",{arr:[1,3,6,9],k:2,story:"Merge intervals window."}),
    P("merge-intervals","Merge Intervals","pick-window",{arr:[1,4,2,3],k:2,story:"Merge window."}),
    P("non-overlap","Non-overlapping","pick-window",{arr:[1,2,3,4],k:2,story:"Keep non-overlapping."}),
    P("meeting-rooms","Meeting Rooms","pick-window",{arr:[0,30,5,10],k:2,story:"Check overlap."})
  ],
  "Math & Matrix": [
    P("rotate-image","Rotate Image","simulate-run",{steps:[["Transpose?",["Yes","No"],"Yes"],["Reverse?",["Yes","No"],"Yes"]],story:"Rotate matrix."}),
    P("spiral","Spiral Matrix","simulate-run",{steps:[["Go right?",["Yes","No"],"Yes"],["Go down?",["Yes","No"],"Yes"]],story:"Spiral order."}),
    P("set-zeroes","Set Matrix Zeroes","simulate-run",{steps:[["Mark row?",["Yes","No"],"Yes"],["Mark col?",["Yes","No"],"Yes"]],story:"Zero rows and cols."}),
    P("happy-number","Happy Number","simulate-run",{steps:[["Square digits?",["Yes","No"],"Yes"],["Repeat?",["Yes","No"],"Yes"]],story:"To 1."}),
    P("plus-one","Plus One","simulate-run",{steps:[["Carry?",["Yes","No"],"Yes"],["Done?",["Yes","No"],"Yes"]],story:"Add 1."}),
    P("pow","Pow(x,n)","simulate-run",{steps:[["Square?",["Yes","No"],"Yes"],["Multiply?",["Yes","No"],"Yes"]],story:"Fast power."}),
    P("multiply-strings","Multiply Strings","simulate-run",{steps:[["Multiply digits?",["Yes","No"],"Yes"],["Carry?",["Yes","No"],"Yes"]],story:"Product."})
  ],
  "Bit Tricks": [
    P("single-number","Single Number","pick-pair",{arr:[4,1,2,1,2],target:4,story:"Find unique pair.",hint:"Pair equal"}),
    P("num-bits","Number of 1 Bits","pick-pair",{arr:[1,1,1,0],target:3,story:"Pair to 3.",hint:"1 + 1"}),
    P("counting-bits","Counting Bits","pick-pair",{arr:[0,1,1,2],target:2,story:"Pair to 2.",hint:"1 + 1"}),
    P("reverse-bits","Reverse Bits","pick-pair",{arr:[1,0,0,1],target:2,story:"Pair to 2.",hint:"1 + 1"}),
    P("missing-number","Missing Number","pick-pair",{arr:[3,0,1],target:2,story:"Pair to 2.",hint:"0 + 2"}),
    P("sum-two","Sum of Two Integers","pick-pair",{arr:[1,2],target:3,story:"Pair to 3.",hint:"1 + 2"})
  ]
};

const out = { patterns: {} };
let total = 0;
for (const [pat, list] of Object.entries(DATA)) {
  out.patterns[pat] = { problems: list };
  total += list.length;
}
fs.mkdirSync(path.join(__dirname, '..', 'public'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '..', 'public', 'problems.json'), JSON.stringify(out, null, 2));
console.log('Built', total, 'problems');
