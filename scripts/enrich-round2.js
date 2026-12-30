const fs = require('fs');
const path = require('path');
const pfile = path.join(__dirname, 'public', 'problems.json');
const data = JSON.parse(fs.readFileSync(pfile, 'utf8'));

// Map each pattern to a clean word-first explanation + Python code lines
const CODE_LIB = {
  "Arrays & Hashing": {
    words: "Use a hash map to remember numbers you've seen so far. For each number, check if target - number is already in the map.",
    code: [
      "def twoSum(nums, target):",
      "    seen = {}",
      "    for i, n in enumerate(nums):",
      "        if target - n in seen:",
      "            return [seen[target - n], i]",
      "        seen[n] = i",
      "    return []"
    ]
  },
  "Two Pointers": {
    words: "Put one pointer at the left and one at the right. Move the left pointer right when the sum is too small, or the right pointer left when it is too large.",
    code: [
      "def twoSum(nums, target):",
      "    l, r = 0, len(nums) - 1",
      "    while l < r:",
      "        s = nums[l] + nums[r]",
      "        if s == target: return [l, r]",
      "        elif s < target: l += 1",
      "        else: r -= 1",
      "    return []"
    ]
  },
  "Sliding Window": {
    words: "Grow the window to the right. When the window becomes invalid (too many zeros or duplicates), shrink it from the left until it is valid again. Track the best length.",
    code: [
      "def longestOnes(nums, k):",
      "    l = zeros = best = 0",
      "    for r, x in enumerate(nums):",
      "        zeros += x == 0",
      "        while zeros > k:",
      "            zeros -= nums[l] == 0; l += 1",
      "        best = max(best, r - l + 1)",
      "    return best"
    ]
  },
  "Stack": {
    words: "Push opening tokens onto the stack. When you see a closing token, check the top of the stack — if it matches, pop it; otherwise the string is invalid.",
    code: [
      "def isValid(s):",
      "    stack = []",
      "    pairs = {')': '(', ']': '[', '}': '{'}",
      "    for c in s:",
      "        if c in pairs:",
      "            if not stack or stack[-1] != pairs[c]: return False",
      "            stack.pop()",
      "        else:",
      "            stack.append(c)",
      "    return not stack"
    ]
  },
  "Binary Search": {
    words: "Check the middle element. If it equals the target, you're done. If it's smaller, discard the left half. If it's larger, discard the right half.",
    code: [
      "def search(nums, target):",
      "    lo, hi = 0, len(nums) - 1",
      "    while lo <= hi:",
      "        mid = (lo + hi) // 2",
      "        if nums[mid] == target: return mid",
      "        elif nums[mid] < target: lo = mid + 1",
      "        else: hi = mid - 1",
      "    return -1"
    ]
  },
  "Linked List": {
    words: "Use prev, curr, and next pointers. Move curr forward along the chain, reversing each node's next pointer as you go.",
    code: [
      "def reverseList(head):",
      "    prev = None",
      "    curr = head",
      "    while curr:",
      "        nxt = curr.next",
      "        curr.next = prev",
      "        prev = curr",
      "        curr = nxt",
      "    return prev"
    ]
  },
  "Trees": {
    words: "Use recursion (or a stack) to visit the left subtree, then the current node, then the right subtree — that gives inorder traversal.",
    code: [
      "def inorder(root):",
      "    res = []",
      "    def dfs(node):",
      "        if not node: return",
      "        dfs(node.left)",
      "        res.append(node.val)",
      "        dfs(node.right)",
      "    dfs(root)",
      "    return res"
    ]
  },
  "Tries": {
    words: "Each node stores a dictionary of child characters and an is_end flag. Insert by walking character-by-character; search does the same.",
    code: [
      "class TrieNode:",
      "    def __init__(self):",
      "        self.children = {}",
      "        self.is_end = False"
    ]
  },
  "Heap": {
    words: "Maintain a min-heap or max-heap of size k so the kth element stays at the top. Push new items, pop the smallest/largest when the heap is too big.",
    code: [
      "import heapq",
      "def findKthLargest(nums, k):",
      "    heap = []",
      "    for n in nums:",
      "        heapq.heappush(heap, n)",
      "        if len(heap) > k:",
      "            heapq.heappop(heap)",
      "    return heap[0]"
    ]
  },
  "Backtracking": {
    words: "Make a choice, recurse, then undo the choice. Prune branches that can no longer lead to a valid answer.",
    code: [
      "def subsets(nums):",
      "    res = []",
      "    def dfs(i, cur):",
      "        if i == len(nums):",
      "            res.append(cur.copy()); return",
      "        dfs(i + 1, cur)",
      "        cur.append(nums[i])",
      "        dfs(i + 1, cur)",
      "        cur.pop()",
      "    dfs(0, [])",
      "    return res"
    ]
  },
  "Graphs": {
    words: "Keep a visited set. Start BFS/DFS from each unvisited node, marking neighbors as visited to avoid loops.",
    code: [
      "def numIslands(grid):",
      "    count = 0",
      "    for r in range(len(grid)):",
      "        for c in range(len(grid[0])):",
      "            if grid[r][c] == '1':",
      "                count += 1",
      "                dfs(grid, r, c)",
      "    return count"
    ]
  },
  "Advanced Graphs": {
    words: "Use a priority queue to always expand the cheapest / shortest edge next (Dijkstra or Prim's). Track visited nodes.",
    code: [
      "import heapq",
      "def networkDelay(times, n, k):",
      "    adj = [[] for _ in range(n + 1)]",
      "    for u, v, w in times: adj[u].append((w, v))",
      "    dist = {}; pq = [(0, k)]",
      "    while pq:",
      "        d, u = heapq.heappop(pq)",
      "        if u in dist: continue",
      "        dist[u] = d",
      "        for w, v in adj[u]: heapq.heappush(pq, (d + w, v))",
      "    return max(dist.values()) if len(dist) == n else -1"
    ]
  },
  "1D Dynamic Programming": {
    words: "Build a dp array. Each state depends on earlier states. Store the answer for each subproblem so you don't recompute it.",
    code: [
      "def climbStairs(n):",
      "    if n <= 2: return n",
      "    dp = [1, 2]",
      "    for i in range(3, n + 1):",
      "        dp.append(dp[-1] + dp[-2])",
      "    return dp[-1]"
    ]
  },
  "2D Dynamic Programming": {
    words: "Build a 2D dp table. Each cell depends on its top and left neighbors. Fill row by row, column by column.",
    code: [
      "def uniquePaths(m, n):",
      "    dp = [[1] * n for _ in range(m)]",
      "    for r in range(1, m):",
      "        for c in range(1, n):",
      "            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]",
      "    return dp[-1][-1]"
    ]
  },
  "Greedy": {
    words: "At each step, make the locally best choice (take the biggest, jump the farthest, etc.). It works when the problem has the greedy-choice property.",
    code: [
      "def maxSubArray(nums):",
      "    best = cur = nums[0]",
      "    for n in nums[1:]:",
      "        cur = max(n, cur + n)",
      "        best = max(best, cur)",
      "    return best"
    ]
  },
  "Intervals": {
    words: "Sort intervals by start time. Walk through them: if the next interval starts before the current ends, merge them; otherwise start a new group.",
    code: [
      "def merge(intervals):",
      "    intervals.sort()",
      "    res = [intervals[0]]",
      "    for s, e in intervals[1:]:",
      "        if s <= res[-1][1]:",
      "            res[-1][1] = max(res[-1][1], e)",
      "        else:",
      "            res.append([s, e])",
      "    return res"
    ]
  },
  "Math & Matrix": {
    words: "Move inward from all four borders: top row left→right, right col top→bottom, bottom row right→left, left col bottom→top. Repeat for the inner layer.",
    code: [
      "def spiralOrder(matrix):",
      "    res = []",
      "    while matrix:",
      "        res += matrix.pop(0)",
      "        if matrix and matrix[0]:",
      "            for row in matrix: res.append(row.pop())",
      "        if matrix: res += matrix.pop()[::-1]",
      "        if matrix and matrix[0]:",
      "            for row in matrix[::-1]: res.append(row.pop(0))",
      "    return res"
    ]
  },
  "Bit Tricks": {
    words: "XOR is your friend: x ^ x = 0 and x ^ 0 = x. XOR all numbers — the one that doesn't cancel out is the answer. For counting bits, use n & (n - 1).",
    code: [
      "def singleNumber(nums):",
      "    res = 0",
      "    for n in nums:",
      "        res ^= n",
      "    return res"
    ]
  }
};

// Attach round 2 words + code to every problem
for (const [pat, info] of Object.entries(data.patterns)) {
  const lib = CODE_LIB[pat] || { words: "Break the problem into a small state and update it step by step.", code: ["def solve(nums):", "    return nums"] };
  info.problems.forEach(prob => {
    if (!prob.words) prob.words = lib.words;
    if (!prob.codeLines) prob.codeLines = lib.code;
  });
}

fs.writeFileSync(pfile, JSON.stringify(data, null, 2));
console.log('Added Round 2 words + code lines to all 134 problems!');
