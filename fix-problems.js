const fs = require('fs');
const p = './public/problems.json';
const data = JSON.parse(fs.readFileSync(p, 'utf8'));

const LIB = {
  "Arrays & Hashing": {
    words: "Use a hash map to remember numbers seen so far. For each number, check if target - number is already in the map.",
    code: ["def twoSum(nums, target):","    seen = {}","    for i, n in enumerate(nums):","        if target - n in seen:","            return [seen[target - n], i]","        seen[n] = i","    return []"]
  },
  "Two Pointers": {
    words: "Place one pointer at the left and one at the right. Move left right when sum is too small, right left when sum is too big.",
    code: ["def twoSum(nums, target):","    l, r = 0, len(nums) - 1","    while l < r:","        s = nums[l] + nums[r]","        if s == target: return [l, r]","        elif s < target: l += 1","        else: r -= 1","    return []"]
  },
  "Sliding Window": {
    words: "Grow the window to the right. When zeros > k, shrink from the left. Track the maximum valid window length.",
    code: ["def longestOnes(nums, k):","    l = zeros = best = 0","    for r, x in enumerate(nums):","        zeros += x == 0","        while zeros > k:","            zeros -= nums[l] == 0; l += 1","        best = max(best, r - l + 1)","    return best"]
  },
  "Stack": {
    words: "Push opening brackets. On a closing bracket, check the top of the stack. If it matches, pop; else invalid.",
    code: ["def isValid(s):","    stack = []","    pairs = {')': '(', ']': '[', '}': '{'}","    for c in s:","        if c in pairs:","            if not stack or stack[-1] != pairs[c]: return False","            stack.pop()","        else:","            stack.append(c)","    return not stack"]
  },
  "Binary Search": {
    words: "Check the middle element. Equal → done. Smaller → discard left half. Larger → discard right half.",
    code: ["def search(nums, target):","    lo, hi = 0, len(nums) - 1","    while lo <= hi:","        mid = (lo + hi) // 2","        if nums[mid] == target: return mid","        elif nums[mid] < target: lo = mid + 1","        else: hi = mid - 1","    return -1"]
  },
  "Linked List": {
    words: "Keep prev, curr, next pointers. Reverse each node's next pointer while moving forward.",
    code: ["def reverseList(head):","    prev = None","    curr = head","    while curr:","        nxt = curr.next","        curr.next = prev","        prev = curr","        curr = nxt","    return prev"]
  },
  "Trees": {
    words: "Recursively visit left subtree, current node, right subtree for inorder traversal.",
    code: ["def inorder(root):","    res = []","    def dfs(node):","        if not node: return","        dfs(node.left)","        res.append(node.val)","        dfs(node.right)","    dfs(root)","    return res"]
  },
  "Tries": {
    words: "Each trie node stores child characters and an is_end flag. Walk char-by-char to insert or search.",
    code: ["class TrieNode:","    def __init__(self):","        self.children = {}","        self.is_end = False"]
  },
  "Heap": {
    words: "Keep a heap of size k so the kth element stays on top. Push items and pop when heap too big.",
    code: ["import heapq","def findKthLargest(nums, k):","    heap = []","    for n in nums:","        heapq.heappush(heap, n)","        if len(heap) > k:","            heapq.heappop(heap)","    return heap[0]"]
  },
  "Backtracking": {
    words: "Make a choice, recurse, then undo the choice. Prune branches that cannot lead to valid answers.",
    code: ["def subsets(nums):","    res = []","    def dfs(i, cur):","        if i == len(nums):","            res.append(cur.copy()); return","        dfs(i + 1, cur)","        cur.append(nums[i])","        dfs(i + 1, cur)","        cur.pop()","    dfs(0, [])","    return res"]
  },
  "Graphs": {
    words: "Use a visited set. Start BFS/DFS from each unvisited node and mark neighbors visited.",
    code: ["def numIslands(grid):","    count = 0","    for r in range(len(grid)):","        for c in range(len(grid[0])):","            if grid[r][c] == '1':","                count += 1","                dfs(grid, r, c)","    return count"]
  },
  "Advanced Graphs": {
    words: "Use a priority queue to always expand the cheapest/shortest edge (Dijkstra / Prim).",
    code: ["import heapq","def networkDelay(times, n, k):","    adj = [[] for _ in range(n + 1)]","    for u, v, w in times: adj[u].append((w, v))","    dist = {}; pq = [(0, k)]","    while pq:","        d, u = heapq.heappop(pq)","        if u in dist: continue","        dist[u] = d","        for w, v in adj[u]: heapq.heappush(pq, (d + w, v))","    return max(dist.values()) if len(dist) == n else -1"]
  },
  "1D Dynamic Programming": {
    words: "Build a dp array. Each state depends on earlier states; store answers to avoid recomputation.",
    code: ["def climbStairs(n):","    if n <= 2: return n","    dp = [1, 2]","    for i in range(3, n + 1):","        dp.append(dp[-1] + dp[-2])","    return dp[-1]"]
  },
  "2D Dynamic Programming": {
    words: "Build a 2D dp table. Each cell uses top + left neighbor. Fill row by row.",
    code: ["def uniquePaths(m, n):","    dp = [[1] * n for _ in range(m)]","    for r in range(1, m):","        for c in range(1, n):","            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]","    return dp[-1][-1]"]
  },
  "Greedy": {
    words: "At each step make the locally best choice (biggest, farthest, etc.).",
    code: ["def maxSubArray(nums):","    best = cur = nums[0]","    for n in nums[1:]:","        cur = max(n, cur + n)","        best = max(best, cur)","    return best"]
  },
  "Intervals": {
    words: "Sort intervals by start. Merge when next starts before current ends; otherwise start a new group.",
    code: ["def merge(intervals):","    intervals.sort()","    res = [intervals[0]]","    for s, e in intervals[1:]:","        if s <= res[-1][1]:","            res[-1][1] = max(res[-1][1], e)","        else:","            res.append([s, e])","    return res"]
  },
  "Math & Matrix": {
    words: "Move inward from 4 borders: top row left→right, right col top→bottom, bottom row right→left, left col bottom→top.",
    code: ["def spiralOrder(matrix):","    res = []","    while matrix:","        res += matrix.pop(0)","        if matrix and matrix[0]:","            for row in matrix: res.append(row.pop())","        if matrix: res += matrix.pop()[::-1]","        if matrix and matrix[0]:","            for row in matrix[::-1]: res.append(row.pop(0))","    return res"]
  },
  "Bit Tricks": {
    words: "XOR cancels equal numbers: x ^ x = 0, x ^ 0 = x. XOR all numbers to find the survivor.",
    code: ["def singleNumber(nums):","    res = 0","    for n in nums:","        res ^= n","    return res"]
  }
};

let count = 0;
for (const [pat, info] of Object.entries(data.patterns)) {
  const lib = LIB[pat] || { words: "Step through the data structure updating state.", code: ["def solve(nums):","    return nums"] };
  info.problems.forEach(prob => {
    prob.words = lib.words;
    prob.codeLines = lib.code;
    count++;
  });
}
fs.writeFileSync(p, JSON.stringify(data, null, 2));
console.log("Updated", count, "problems in public/problems.json");
