export const DSA_PATTERNS_CONTENT = {

  // ============================================================
  // 1. TWO POINTERS
  // ============================================================
  pat_two_pointers: {
    title: 'Two Pointers',
    why: 'Two Pointers is one of the most frequently tested patterns in coding interviews. It reduces O(n²) brute force solutions to O(n) by using two index variables that move through the data intelligently. Mastering this pattern unlocks a large category of array, string, and linked list problems.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
The Two Pointers pattern uses two index variables (pointers) that traverse a data structure — usually an array or string — simultaneously. Instead of using nested loops to check every pair, both pointers move based on conditions, drastically reducing comparisons.

WHY DOES IT EXIST?
Many problems ask you to find pairs, triplets, or subarrays satisfying some condition. The naive approach checks every possible combination — O(n²) or worse. Two pointers exploit structure (usually sorted order) to eliminate whole ranges of candidates in one step.

WHAT PROBLEM DOES IT SOLVE?
  • Finding pairs in a sorted array that sum to a target
  • Removing duplicates in-place
  • Reversing arrays or strings in-place
  • Checking palindromes
  • Merging two sorted arrays
  • Container with most water

REAL-WORLD ANALOGY:
Imagine two people searching for each other in a long hallway. Instead of one person walking the entire hallway checking every spot (O(n²)), they start from opposite ends and walk toward each other. They meet in the middle — O(n) total steps.

Another analogy: editing a manuscript. One editor starts at page 1, another at the last page. They compare pages and move inward — much faster than one editor comparing every page to every other page.`,
        ascii: `Two Pointers — Opposite Direction (most common):

  Array:  [ 1,  2,  3,  4,  5,  6,  7,  8 ]
  Index:    0   1   2   3   4   5   6   7
            ↑                           ↑
           LEFT                       RIGHT
           pointer                   pointer
           moves →                  ← moves

  Both pointers march toward the center.
  Total work: at most n steps. Time: O(n).

Two Pointers — Same Direction (fast/slow variant):

  Array:  [ 1,  1,  2,  3,  3,  4 ]
            ↑
           SLOW (write position)
                 ↑
               FAST (read position)
  Fast scans ahead; slow marks the next write position.`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • The array or string is SORTED (or can be sorted without losing the answer)
  • You need to find a PAIR or TRIPLET satisfying a condition (sum, difference, product)
  • You need to work IN-PLACE (no extra memory)
  • The problem involves COMPARING elements from both ends
  • "Remove duplicates", "reverse in place", "check palindrome"
  • Merging two sorted structures

TYPICAL PROBLEM STATEMENTS:
  • "Find two numbers in a sorted array that sum to target"
  • "Given a sorted array, remove duplicates in-place"
  • "Is this string a palindrome?"
  • "Move all zeros to the end of the array"
  • "Merge two sorted arrays"
  • "Find the container with the most water"

KEYWORDS:
  sorted, pair, sum equals target, in-place, no extra space, palindrome,
  two sum, three sum, opposite ends, squaring a sorted array

WHEN NOT TO USE:
  ✗ Array is unsorted AND sorting changes the answer (e.g., index-dependent problems)
  ✗ You need all subsets or combinations (use backtracking)
  ✗ The problem requires a sliding window of variable size (use sliding window pattern)
  ✗ You need frequency counts (use hash map)`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
In a sorted array, if the sum of arr[left] + arr[right] is too large, moving right leftward reduces the sum. If too small, moving left rightward increases it. One comparison eliminates half the remaining candidates — like binary search but for pairs.

BRUTE FORCE APPROACH:
  For every pair (i, j) where i < j, check if arr[i] + arr[j] == target.
  Two nested loops → O(n²) time, O(1) space.

WHY BRUTE FORCE IS INEFFICIENT:
  For n=10,000: brute force checks 50 million pairs.
  Two pointers checks at most 10,000 steps.

HOW THIS PATTERN IMPROVES IT:
  Uses the SORTED property: array is ordered, so moving a pointer in one direction predictably increases or decreases the value being computed. Each step eliminates a range, not just one element.

THE TWO VARIANTS:
  1. OPPOSITE DIRECTION: left starts at 0, right starts at end. Both move inward.
     Use for: pair sum, palindrome check, container with water.

  2. SAME DIRECTION (slow-fast): both start at 0, fast moves ahead.
     Use for: removing duplicates, partitioning, Dutch national flag.`,
        ascii: `Core Decision Logic — Opposite Direction:

  target = 9
  arr = [1, 3, 5, 6, 8, 9]
         L               R   → sum=10 > 9 → move R left
         L           R       → sum=9  == 9 → FOUND!

  Core Decision Logic — Same Direction:

  Remove duplicates from [1,1,2,3,3,4]
  slow=0, fast=0
  
  fast reads:  1  1  2  3  3  4
  slow writes: 1  -  2  3  -  4   (skip duplicates)
  Result: [1, 2, 3, 4, _, _] — first 4 elements are the answer`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Two Sum in Sorted Array
Target = 9, arr = [1, 2, 4, 5, 7, 9]

Step 1: L=0(val=1), R=5(val=9). Sum=10. Too big → move R left.
Step 2: L=0(val=1), R=4(val=7). Sum=8.  Too small → move L right.
Step 3: L=1(val=2), R=4(val=7). Sum=9.  FOUND! Return [1,4].

STEP-BY-STEP: Remove Duplicates from [1,1,2,3,3,4]
slow=0, fast=1

Step 1: arr[fast]=1 == arr[slow]=1 → skip, fast++
Step 2: arr[fast]=2 != arr[slow]=1 → slow++, write 2, fast++
Step 3: arr[fast]=3 != arr[slow]=2 → slow++, write 3, fast++
Step 4: arr[fast]=3 == arr[slow]=3 → skip, fast++
Step 5: arr[fast]=4 != arr[slow]=3 → slow++, write 4, fast++
Result: [1,2,3,4] — slow+1 = 4 unique elements`,
        ascii: `Diagram 1 — Opposite Direction Movement:

  Index:  0    1    2    3    4    5
  Array: [1,   2,   4,   5,   7,   9]   target=9
          L                        R    sum=1+9=10 > 9 → R--
          L                   R         sum=1+7=8  < 9 → L++
               L              R         sum=2+7=9 == 9 → ✓ FOUND

Diagram 2 — Same Direction (Remove Duplicates):

  [1, 1, 2, 3, 3, 4]
   S
   F    → arr[F]==arr[S] → F++

  [1, 1, 2, 3, 3, 4]
   S  F  → arr[F]!=arr[S] → S++, arr[S]=arr[F], F++

  [1, 2, 2, 3, 3, 4]
      S     F  → arr[F]!=arr[S] → S++, arr[S]=arr[F], F++

  [1, 2, 3, 3, 3, 4]
         S     F  → arr[F]==arr[S] → F++

  [1, 2, 3, 3, 3, 4]
         S        F → arr[F]!=arr[S] → S++, arr[S]=arr[F]

  Result: [1, 2, 3, 4 | _, _]  answer = S+1 = 4

Diagram 3 — Pattern Workflow:

  START
    │
    ▼
  Initialize L=0, R=n-1 (or both at 0 for same-dir)
    │
    ▼
  While L < R (or fast < n):
    │
    ├─ Condition met? → Record answer
    │
    ├─ Value too large? → Move R left (or skip fast)
    │
    └─ Value too small? → Move L right
    │
    ▼
  END — all candidates checked in O(n)`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n)
  Each pointer moves at most n steps total. Left can only move right, right can only move left. Together they traverse the array once. No nested loops → linear time.

SPACE COMPLEXITY: O(1)
  Only two extra variables (the pointers themselves). No extra arrays, hash maps, or recursion stack. Truly in-place.

WHY THESE COMPLEXITIES OCCUR:
  The key insight is that each pointer is MONOTONE — left only increases, right only decreases. This means each element is visited at most twice total (once by each pointer). Compare to brute force where each element is paired with every other → O(n²).

COMPARISON TABLE:
  Approach         Time      Space    Notes
  ─────────────────────────────────────────
  Brute Force      O(n²)     O(1)     Nested loops
  Hash Map         O(n)      O(n)     Stores visited elements
  Two Pointers     O(n)      O(1)     Requires sorted input
  ─────────────────────────────────────────
  Two Pointers wins on space over hash map, with same time complexity.`,
      },
      {
        name: '6. Solved Easy — Valid Palindrome',
        body: `PROBLEM STATEMENT:
Given a string s, return true if it is a palindrome considering only alphanumeric characters (ignore case). A palindrome reads the same forward and backward.
Example: "A man, a plan, a canal: Panama" → true
Example: "race a car" → false

WHY THIS PATTERN FITS:
We need to compare characters from both ends simultaneously. If they match, move inward. If any mismatch, it's not a palindrome. This is the classic opposite-direction two pointers scenario.

PATTERN RECOGNITION PROCESS:
  1. We're comparing two elements simultaneously
  2. The elements are at opposite ends
  3. We move inward — classic two-pointer setup
  4. No sorting needed — structure is positional
  Signal: "compare from both ends" → Two Pointers, opposite direction.

VISUAL WALKTHROUGH:
  s = "racecar" (cleaned)
  L=0(r), R=6(r) → match → move inward
  L=1(a), R=5(a) → match → move inward
  L=2(c), R=4(c) → match → move inward
  L=3(e), R=3(e) → L==R → single middle char → palindrome!`,
        ascii: `  "r  a  c  e  c  a  r"
    0  1  2  3  4  5  6
    L                 R   → r==r ✓ → L++, R--
       L           R      → a==a ✓ → L++, R--
          L     R         → c==c ✓ → L++, R--
             L=R          → middle char, L≥R → TRUE

  Non-palindrome: "race a car" → cleaned: "raceacar"
    r  a  c  e  a  c  a  r
    L                    R  → r==r ✓
       L              R     → a==a ✓
          L        R        → c==c ✓
             L  R           → e != a → FALSE ✗`,
      },
      {
        name: '6b. Dry Run & Pseudocode — Valid Palindrome',
        body: `DRY RUN on "A man, a plan, a canal: Panama":
  Step 1: Clean string → "amanaplanacanalpanama"
  Step 2: L=0, R=19
  L='a', R='a' → match → L=1, R=18
  L='m', R='m' → match → L=2, R=17
  L='a', R='a' → match → ... (continues matching)
  All pairs match → return true

COMPLEXITY:
  Time: O(n) — single pass with two pointers
  Space: O(1) — if we skip non-alphanumeric in-place, or O(n) if we clean string first

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function isPalindrome(s):
    left = 0
    right = length(s) - 1

    while left < right:
        // skip non-alphanumeric from left
        while left < right AND s[left] is not alphanumeric:
            left++
        // skip non-alphanumeric from right
        while left < right AND s[right] is not alphanumeric:
            right--

        if lowercase(s[left]) != lowercase(s[right]):
            return false

        left++
        right--

    return true`,
      },
      {
        name: '7. Solved Medium — 3Sum',
        body: `PROBLEM STATEMENT:
Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that i, j, k are distinct and nums[i] + nums[j] + nums[k] == 0.
Example: nums = [-1, 0, 1, 2, -1, -4] → [[-1,-1,2], [-1,0,1]]

WHY THIS PATTERN FITS:
After fixing one element nums[i], we need to find a pair in the remaining sorted subarray that sums to -nums[i]. That inner pair search is exactly the two-pointer pair sum problem.

PATTERN RECOGNITION PROCESS:
  1. Three numbers summing to 0 → fix one, find a pair
  2. Finding a pair in a sorted array → Two Pointers!
  3. Sort first, then for each i, apply two pointers on i+1..end
  Signal: "triplet sum" → sort + fix one + two pointers for the pair.

VISUAL WALKTHROUGH:
  Sort: [-4, -1, -1, 0, 1, 2]
  Fix i=0 (val=-4): need pair summing to 4
    L=1(-1), R=5(2) → sum=1 < 4 → L++
    L=2(-1), R=5(2) → sum=1 < 4 → L++
    L=3(0),  R=5(2) → sum=2 < 4 → L++
    L=4(1),  R=5(2) → sum=3 < 4 → L++
    L==R → no pair for i=0
  Fix i=1 (val=-1): need pair summing to 1
    L=2(-1), R=5(2) → sum=1 == 1 → record [-1,-1,2] → L++, R--
    L=3(0),  R=4(1) → sum=1 == 1 → record [-1,0,1]  → L++, R--
    L==R → done for i=1
  Fix i=2 (val=-1): same as i=1, SKIP (duplicate)
  Fix i=3 (val=0): need pair summing to 0
    L=4(1), R=5(2) → sum=3 > 0 → R--
    L≥R → done`,
        ascii: `Sorted: [-4, -1, -1,  0,  1,  2]
          i=1   L=2  ...        R=5

  Fix i=1 (val = -1), need pair summing to 1:

  [-4, -1, -1,  0,  1,  2]
        i   L            R   → (-1)+2=1 ✓ → found [-1,-1,2]
        i       L    R       → 0+1=1   ✓ → found [-1,0,1]
        i           L=R      → stop

Outer loop skips duplicates at i:
  If nums[i] == nums[i-1] → skip (already processed)

Inner pointers skip duplicates too:
  After recording a pair, skip all equal values before moving L/R`,
      },
      {
        name: '7b. Dry Run & Pseudocode — 3Sum',
        body: `DRY RUN:
  Input: [-1, 0, 1, 2, -1, -4]
  After sort: [-4, -1, -1, 0, 1, 2]
  
  i=0 (-4): target=4. L=1,R=5 → sums 1,1,2,3 all < 4 → no pair
  i=1 (-1): target=1. 
    L=2(-1),R=5(2): -1+2=1 ✓ → add [-1,-1,2]; skip dup L, skip dup R
    L=3(0), R=4(1): 0+1=1  ✓ → add [-1,0,1];  L++,R--; L≥R stop
  i=2 (-1): nums[2]==nums[1] → SKIP
  i=3 (0):  target=0. L=4(1),R=5(2): 1+2=3>0 → R--; L≥R stop
  i=4 (1):  only one element left → stop
  Result: [[-1,-1,2], [-1,0,1]]

COMPLEXITY:
  Time: O(n²) — outer loop O(n) × inner two-pointer O(n)
  Space: O(1) extra (output list doesn't count)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function threeSum(nums):
    sort(nums)
    result = []

    for i from 0 to length(nums) - 3:
        if i > 0 AND nums[i] == nums[i-1]:
            continue   // skip duplicate i

        left  = i + 1
        right = length(nums) - 1

        while left < right:
            total = nums[i] + nums[left] + nums[right]

            if total == 0:
                add [nums[i], nums[left], nums[right]] to result
                while left < right AND nums[left]  == nums[left+1]:  left++
                while left < right AND nums[right] == nums[right-1]: right--
                left++
                right--
            else if total < 0:
                left++
            else:
                right--

    return result`,
      },
      {
        name: '8. Solved Hard — Trapping Rain Water',
        body: `PROBLEM STATEMENT:
Given n non-negative integers representing an elevation map where each bar has width 1, compute how much water it can trap after raining.
Example: height = [0,1,0,2,1,0,1,3,2,1,2,1] → 6

WHY THIS PATTERN FITS:
Water trapped at any position = min(maxLeft, maxRight) - height[pos].
Using two pointers, we can compute this in a single pass by maintaining running left and right maximums — whichever side has the smaller max is the limiting factor, so we process that side first.

PATTERN RECOGNITION PROCESS:
  1. We need info from both ends (left max, right max) for each position
  2. Opposite direction traversal — two pointers from both ends
  3. The limiting side (smaller of maxLeft, maxRight) can be processed immediately
  4. Signal: "need values from both sides" → Two Pointers, process the smaller side

VISUAL WALKTHROUGH:
  height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
  
  Start: L=0, R=11, leftMax=0, rightMax=0, water=0
  
  Process left (height[L]=0 ≤ height[R]=1):
    leftMax = max(0, 0) = 0. water += 0-0 = 0. L++.
  L=1, height=1. leftMax=max(0,1)=1. water+=1-1=0. L++.
  L=2, height=0. leftMax=1. water+=1-0=1. L++.
  L=3, height=2. leftMax=2. water+=2-2=0. L++.
  ... continues until L meets R
  
  Total water accumulated = 6`,
        ascii: `Elevation map with trapped water:

  height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
  
  3        |
  2    |   |           | *   |
  1  | |   |   | * | | | |   |
  0  0  1  0   2  1  0  1  3  2  1  2  1
     L                                R

  Water (*) fills at positions 2,5,7... total = 6 units

  Key insight: water[i] = min(maxLeft[i], maxRight[i]) - height[i]

  Two-pointer approach avoids precomputing all left/right maxes:
  
  leftMax ─────►        ◄───── rightMax
      L  →                ← R
  
  If leftMax ≤ rightMax: process LEFT (leftMax is the bottleneck)
  Else: process RIGHT (rightMax is the bottleneck)`,
      },
      {
        name: '8b. Dry Run & Pseudocode — Trapping Rain Water',
        body: `DRY RUN (abbreviated):
  height = [0,1,0,2,1,0,1,3,2,1,2,1]
  L=0,R=11, leftMax=0,rightMax=0, water=0

  h[L]=0, h[R]=1 → leftMax side: leftMax=max(0,0)=0, water+=0, L=1
  h[L]=1, h[R]=1 → leftMax side: leftMax=max(0,1)=1, water+=0, L=2
  h[L]=0, h[R]=1 → leftMax side: leftMax=1, water+=1-0=1, L=3
  h[L]=2, h[R]=1 → rightMax side: rightMax=max(0,1)=1, water+=0, R=10
  h[L]=2, h[R]=2 → rightMax side: rightMax=max(1,2)=2, water+=0, R=9
  h[L]=2, h[R]=1 → rightMax side: rightMax=2, water+=2-1=1, R=8
  ... (continues, total water = 6)

COMPLEXITY:
  Time: O(n) — single pass, each element visited once
  Space: O(1) — only 4 extra variables

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function trapRainWater(height):
    left = 0,  right = length(height) - 1
    leftMax = 0,  rightMax = 0
    water = 0

    while left < right:
        if height[left] <= height[right]:
            if height[left] >= leftMax:
                leftMax = height[left]
            else:
                water += leftMax - height[left]
            left++
        else:
            if height[right] >= rightMax:
                rightMax = height[right]
            else:
                water += rightMax - height[right]
            right--

    return water`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Two Sum II (Input Array is Sorted)
Difficulty: Easy
Why this pattern applies: Array is already sorted. Need a pair summing to target. Classic opposite-direction two pointers — if sum too large, shrink from right; too small, grow from left.
Hint: Start L at index 0, R at last index. Adjust based on whether current sum is above or below the target.

Problem 2 — Reverse String
Difficulty: Easy
Why this pattern applies: Need to reverse in-place. One pointer at start, one at end. Swap and move inward. Pure opposite-direction two-pointer.
Hint: Swap characters at L and R simultaneously, then move both pointers inward until they cross.

MEDIUM:

Problem 1 — Container With Most Water
Difficulty: Medium
Why this pattern applies: Two walls, need to maximize the area between them. The area depends on the shorter wall. Start from both ends — always move the shorter wall inward (the only way to potentially get more water).
Hint: Area = min(height[L], height[R]) × (R - L). Always move the pointer at the shorter height.

Problem 2 — Sort Colors (Dutch National Flag)
Difficulty: Medium
Why this pattern applies: In-place partition of 0s, 1s, 2s. Use three pointers — low, mid, high — a generalization of two pointers for three-way partitioning.
Hint: Keep 0s to the left of low, 2s to the right of high, 1s in between. Process elements at mid.

HARD:

Problem 1 — Minimum Window Substring
Difficulty: Hard (boundary with sliding window)
Why this pattern applies: Two pointers define the window boundaries. Expand right to include chars, contract left to minimize — but here the two pointers move in the same direction (both forward), so it's a sliding window variant of two pointers.
Hint: Use a frequency map. Expand R until all required chars are present, then shrink L to minimize.

Problem 2 — 4Sum
Difficulty: Hard
Why this pattern applies: Extension of 3Sum — fix two outer pointers i and j, then apply two-pointer search for the inner pair. Careful duplicate skipping at all four levels.
Hint: Sort first, use two nested loops for i and j, then two pointers for the innermost pair. Skip duplicates at every level.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — TWO POINTERS

Pattern Purpose:
  Use two index variables to traverse a data structure in O(n), replacing O(n²) brute force pair/triplet searches.

Recognition Clues:
  • Sorted array + pair/triplet condition
  • Palindrome check
  • In-place modification
  • Compare elements from both ends
  • "Remove duplicates", "move zeros", "merge sorted"

Common Use Cases:
  • Two Sum in sorted array
  • 3Sum / 4Sum
  • Valid Palindrome
  • Container With Most Water
  • Remove Duplicates In-Place
  • Trapping Rain Water
  • Merge two sorted arrays

Complexity:
  Time:  O(n) for single-array problems; O(n²) for 3Sum (outer loop × inner two pointers)
  Space: O(1) — truly in-place

Key Takeaways:
  1. TWO VARIANTS: opposite direction (pair problems) and same direction (partition/dedup problems)
  2. SORTED INPUT is usually required for opposite-direction to work correctly
  3. MONOTONE movement: each pointer only moves one way — this guarantees O(n)
  4. SKIP DUPLICATES carefully in 3Sum/4Sum to avoid duplicate triplets/quadruplets
  5. The bottleneck principle (Trapping Water): always process the SMALLER side first`,
      },
    ],
  },

  // ============================================================
  // 2. SLIDING WINDOW
  // ============================================================
  pat_sliding_window: {
    title: 'Sliding Window',
    why: 'Sliding Window is the go-to pattern for any problem asking about contiguous subarrays or substrings. It turns O(n²) or O(n³) brute force into O(n) by reusing computation from the previous window instead of restarting from scratch.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
The Sliding Window pattern maintains a "window" — a contiguous subarray or substring — defined by two pointers (left and right). The window expands by moving right and shrinks by moving left, sliding across the array in one pass.

WHY DOES IT EXIST?
Subarray problems often involve computing something (sum, max, count of distinct chars) over every possible contiguous segment. Recomputing from scratch each time is wasteful because adjacent windows share most of their elements. Sliding window reuses previous results by adding the new right element and removing the old left element.

WHAT PROBLEM DOES IT SOLVE?
  • Maximum sum subarray of size k
  • Longest substring without repeating characters
  • Minimum window containing all required characters
  • Number of subarrays with sum equal to k (with prefix sum)
  • Longest substring with at most k distinct characters

REAL-WORLD ANALOGY:
Think of a train with exactly k seats moving through a station. When the train moves one stop forward, the last passenger boards at the front and the first passenger exits at the back. You don't rebuild the entire passenger list — you just add one and remove one. That's sliding window.

Another analogy: a moving average in finance. Each new daily average drops the oldest day and adds the newest — O(1) per update instead of recomputing the full sum each time.`,
        ascii: `Fixed-Size Window (size k=3):

  Array: [ 2,  3,  4,  1,  5,  6,  7 ]
  Index:   0   1   2   3   4   5   6

  Window 1: [2, 3, 4] sum=9
  Window 2:    [3, 4, 1] sum=8  (remove 2, add 1)
  Window 3:       [4, 1, 5] sum=10 (remove 3, add 5)
  Window 4:          [1, 5, 6] sum=12
  Window 5:             [5, 6, 7] sum=18  ← maximum

  Each step: O(1) update instead of O(k) recompute.

Variable-Size Window:

  Array: [ a,  b,  c,  b,  b,  c ]
          L                        ← window expands right
                   R  ← if duplicate found, shrink left`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Subarray" or "substring" (contiguous elements)
  • "Maximum", "minimum", "longest", "shortest" with a constraint
  • Fixed window size k given explicitly
  • "At most k distinct", "exactly k", "no repeating"
  • The data is a linear sequence (array, string)

TYPICAL PROBLEM STATEMENTS:
  • "Maximum sum of any subarray of size k"
  • "Longest substring without repeating characters"
  • "Find minimum length subarray with sum ≥ target"
  • "Longest substring with at most 2 distinct characters"
  • "Count subarrays with product less than k"

KEYWORDS:
  subarray, substring, contiguous, window, consecutive, sliding,
  longest, shortest, maximum, minimum, k elements, without repeating,
  at most k distinct, all characters included

FIXED vs VARIABLE WINDOW:
  Fixed window (size k given): expand to k, then slide 1 step at a time.
  Variable window (condition given): expand right until condition violated, shrink left until valid again.

WHEN NOT TO USE:
  ✗ Non-contiguous elements (use DP or backtracking)
  ✗ Need all subsets or subsequences (not just subarrays)
  ✗ Pair problems in sorted arrays (use two pointers)
  ✗ The "window" doesn't have a meaningful contiguous interpretation`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
A brute force approach tries every possible (start, end) pair: O(n²) windows. The key observation is that as we move from window [i..j] to [i..j+1], we add element j+1 and keep everything from i..j. And when we move from [i..j] to [i+1..j], we remove element i. So the update is O(1), not O(k).

BRUTE FORCE APPROACH (Fixed Window k=3):
  For every starting index i from 0 to n-k:
    Compute sum of arr[i..i+k-1]  ← O(k) each time
  Total: O(n × k)

HOW SLIDING WINDOW IMPROVES IT:
  Precompute first window sum: O(k)
  Each subsequent step: sum = sum - arr[left] + arr[right]  ← O(1)
  Total: O(n)

THE TWO TYPES IN DETAIL:

TYPE 1 — FIXED WINDOW:
  Window size is exactly k.
  Algorithm: fill first window, then slide — remove leftmost, add new right.
  Use for: max/min/avg of every window of size k.

TYPE 2 — VARIABLE WINDOW:
  Window size varies; expand/shrink based on a condition.
  Algorithm: right pointer always moves forward. Left pointer moves forward only when the window violates the condition.
  The "condition" might be: window sum > target, window has > k distinct chars, etc.
  Use for: longest/shortest subarray/substring satisfying a constraint.`,
        ascii: `Fixed Window sliding (k=3, array=[1,3,2,4,5]):

  Step 0: Init   [1, 3, 2] sum = 6
                  L     R
  Step 1: Slide  [3, 2, 4] sum = 6 - 1 + 4 = 9
                     L     R
  Step 2: Slide  [2, 4, 5] sum = 9 - 3 + 5 = 11 ← max
                        L     R

Variable Window (longest without repeat, "abcbbd"):

  R→  a b c b b d
  L=0,R=0: window="a" → valid
  L=0,R=1: window="ab" → valid
  L=0,R=2: window="abc" → valid
  L=0,R=3: window="abcb" → 'b' repeats! shrink L
  L=2,R=3: window="cb" → valid
  L=2,R=4: window="cbb" → 'b' repeats! shrink L
  L=3,R=4: window="bb" → 'b' repeats! shrink L
  L=4,R=4: window="b" → valid
  L=4,R=5: window="bd" → valid, length=2
  Max length = 3 ("abc")`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Longest Substring Without Repeating Characters
s = "abcabcbb"

Initialize: left=0, maxLen=0, seen={}

right=0, char='a': not in seen → seen={a:0}, maxLen=max(0,1)=1
right=1, char='b': not in seen → seen={a:0,b:1}, maxLen=2
right=2, char='c': not in seen → seen={a:0,b:1,c:2}, maxLen=3
right=3, char='a': 'a' in seen at 0, left=max(left,0+1)=1 → seen={a:3,b:1,c:2}, maxLen=3
right=4, char='b': 'b' in seen at 1, left=max(1,1+1)=2 → seen={a:3,b:4,c:2}, maxLen=3
right=5, char='c': 'c' in seen at 2, left=max(2,2+1)=3 → seen={a:3,b:4,c:5}, maxLen=3
right=6, char='b': 'b' in seen at 4, left=max(3,4+1)=5 → seen={b:6}, maxLen=3
right=7, char='b': 'b' in seen at 6, left=max(5,6+1)=7 → seen={b:7}, maxLen=3
Answer: 3 ("abc")`,
        ascii: `Diagram 1 — Window State Over Time:

  s = "a  b  c  a  b  c  b  b"
       0  1  2  3  4  5  6  7

  State of window [left..right]:
  r=0: [a]         len=1 ✓
  r=1: [ab]        len=2 ✓
  r=2: [abc]       len=3 ✓  ← current max
  r=3: 'a' seen → shrink left to 1: [bca]    len=3
  r=4: 'b' seen → shrink left to 2: [cab]    len=3
  r=5: 'c' seen → shrink left to 3: [abc]    len=3
  r=6: 'b' seen → shrink left to 5: [cb]     len=2
  r=7: 'b' seen → shrink left to 7: [b]      len=1

Diagram 2 — Pointer Movement:

  L stays or jumps forward; R always moves forward by 1.
  
       L─────────────────────────────────►
       │
       │     window always between L and R
       │
       R─────────────────────────────────►  (never moves back)

Diagram 3 — Variable Window Decision:

  RIGHT expands:
    add arr[right] to window
    update window state
    right++

  Check condition — if VIOLATED:
    while condition violated:
      remove arr[left] from window state
      left++

  Record max/min window size`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n)
  The right pointer traverses the array exactly once: n steps.
  The left pointer also moves at most n steps total (across the entire run, not per iteration of right).
  Combined: at most 2n operations → O(n).

SPACE COMPLEXITY:
  Fixed window with simple aggregate (sum, max): O(1)
  Variable window with character set tracking: O(k) where k is alphabet size or number of distinct elements in window.
  For ASCII strings: O(1) effectively since k ≤ 128.
  For general arrays: O(n) in the worst case (hash map of window elements).

WHY THESE COMPLEXITIES OCCUR:
  The right pointer is monotonically increasing — it never goes back. So each element is added to the window exactly once. The left pointer is also monotonically increasing — never goes back. So each element is removed from the window exactly once. Total work = 2n = O(n).

COMPARISON TABLE:
  Approach         Time      Space    Notes
  ─────────────────────────────────────────
  Brute Force      O(n²)     O(1)     All (start,end) pairs
  Brute w/prefix   O(n²)     O(n)     Still O(n²) iterations
  Sliding Window   O(n)      O(1–k)   Single pass
  ─────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Maximum Average Subarray I',
        body: `PROBLEM STATEMENT:
Given an integer array nums and an integer k, find the maximum average value of any contiguous subarray of length k. Return the maximum average.
Example: nums = [1,12,-5,-6,50,3], k = 4 → 12.75 (subarray [12,-5,-6,50])

WHY THIS PATTERN FITS:
Fixed window size k. Need max sum over all windows. Classic fixed-size sliding window — initialize first window, then slide one step at a time subtracting the leftmost and adding the new rightmost.

PATTERN RECOGNITION PROCESS:
  1. Contiguous subarray ✓
  2. Fixed size k ✓
  3. Maximize a property ✓
  → Fixed-size sliding window.

VISUAL WALKTHROUGH:
  nums = [1, 12, -5, -6, 50, 3], k=4

  Window 1: [1, 12, -5, -6]  sum = 2
  Window 2: [12, -5, -6, 50] sum = 51  ← remove 1, add 50
  Window 3: [-5, -6, 50, 3]  sum = 42  ← remove 12, add 3
  Max sum = 51 → average = 51/4 = 12.75`,
        ascii: `  [1,  12,  -5,  -6,  50,  3]   k=4
   └──────────┘
   sum = 1+12-5-6 = 2

       [12,  -5,  -6,  50]
        └──────────────┘
        sum = 2 - 1 + 50 = 51  ← MAX

             [-5,  -6,  50,  3]
              └───────────────┘
              sum = 51 - 12 + 3 = 42

  Max average = 51 / 4 = 12.75`,
      },
      {
        name: '6b. Dry Run & Pseudocode — Max Average Subarray',
        body: `DRY RUN:
  nums=[1,12,-5,-6,50,3], k=4
  Init: windowSum = 1+12+(-5)+(-6) = 2, maxSum = 2
  i=4: windowSum = 2 - nums[0] + nums[4] = 2 - 1 + 50 = 51, maxSum = 51
  i=5: windowSum = 51 - nums[1] + nums[5] = 51 - 12 + 3 = 42, maxSum = 51
  Answer: 51 / 4 = 12.75

COMPLEXITY:
  Time: O(n) — one pass
  Space: O(1) — just windowSum and maxSum

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function maxAverage(nums, k):
    // Build first window
    windowSum = sum of nums[0..k-1]
    maxSum = windowSum

    // Slide window
    for i from k to length(nums) - 1:
        windowSum = windowSum - nums[i - k] + nums[i]
        maxSum = max(maxSum, windowSum)

    return maxSum / k`,
      },
      {
        name: '7. Solved Medium — Longest Substring Without Repeating Characters',
        body: `PROBLEM STATEMENT:
Given a string s, find the length of the longest substring without repeating characters.
Example: s = "abcabcbb" → 3 ("abc")
Example: s = "pwwkew" → 3 ("wke")

WHY THIS PATTERN FITS:
Variable window — expand right, shrink left when a duplicate enters. The window always maintains the invariant: all characters in [left..right] are unique. This is the textbook variable-size sliding window problem.

PATTERN RECOGNITION PROCESS:
  1. Substring (contiguous) ✓
  2. Longest satisfying a constraint (no repeats) ✓
  3. Need to efficiently add/remove from a set ✓
  → Variable-size sliding window with a hash map.

VISUAL WALKTHROUGH:
  s = "pwwkew"
  L=0,R=0: 'p' → window="p", len=1
  L=0,R=1: 'w' → window="pw", len=2
  L=0,R=2: 'w' duplicate! → shrink: L=2, window="w", len=1
  L=2,R=3: 'k' → window="wk", len=2
  L=2,R=4: 'e' → window="wke", len=3 ← max
  L=2,R=5: 'w' duplicate at idx 2! → shrink: L=3, window="ke"+w="kew", len=3
  Answer: 3`,
        ascii: `  s = "p  w  w  k  e  w"
         0  1  2  3  4  5

  L=0, R moves right:
  [p]         → unique ✓  len=1
  [p,w]       → unique ✓  len=2
  [p,w,w]     → 'w' dup! → shrink L to 2
     [w]      → unique ✓  len=1
     [w,k]    → unique ✓  len=2
     [w,k,e]  → unique ✓  len=3  ← MAX
     [w,k,e,w]→ 'w' dup! → shrink L to 3
        [k,e,w] → unique ✓ len=3

  Max = 3`,
      },
      {
        name: '7b. Dry Run & Pseudocode — Longest No Repeat',
        body: `DRY RUN:
  s = "abcabcbb", left=0, maxLen=0, lastSeen={}
  
  R=0('a'): not seen. lastSeen={a:0}. len=1. maxLen=1
  R=1('b'): not seen. lastSeen={a:0,b:1}. len=2. maxLen=2
  R=2('c'): not seen. lastSeen={a:0,b:1,c:2}. len=3. maxLen=3
  R=3('a'): seen at 0. left=max(0,0+1)=1. lastSeen[a]=3. len=3. maxLen=3
  R=4('b'): seen at 1. left=max(1,1+1)=2. lastSeen[b]=4. len=3. maxLen=3
  R=5('c'): seen at 2. left=max(2,2+1)=3. lastSeen[c]=5. len=3. maxLen=3
  R=6('b'): seen at 4. left=max(3,4+1)=5. lastSeen[b]=6. len=2. maxLen=3
  R=7('b'): seen at 6. left=max(5,6+1)=7. lastSeen[b]=7. len=1. maxLen=3
  Answer: 3

COMPLEXITY:
  Time: O(n) — right pointer traverses once
  Space: O(min(m,n)) where m=charset size, n=string length

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function lengthOfLongestSubstring(s):
    lastSeen = empty map   // char → last index seen
    left = 0
    maxLen = 0

    for right from 0 to length(s) - 1:
        char = s[right]

        if char is in lastSeen AND lastSeen[char] >= left:
            left = lastSeen[char] + 1   // shrink window past duplicate

        lastSeen[char] = right
        maxLen = max(maxLen, right - left + 1)

    return maxLen`,
      },
      {
        name: '8. Solved Hard — Minimum Window Substring',
        body: `PROBLEM STATEMENT:
Given strings s and t, find the minimum window in s that contains all characters of t (including duplicates). Return "" if no such window exists.
Example: s = "ADOBECODEBANC", t = "ABC" → "BANC"

WHY THIS PATTERN FITS:
We need the shortest contiguous substring of s containing all of t. Expand right until all t chars are covered (window is valid), then shrink left to minimize length while still valid. Classic variable sliding window with frequency counting.

PATTERN RECOGNITION PROCESS:
  1. Substring (contiguous) ✓
  2. Minimum length satisfying "contains all of t" ✓
  3. Need frequency counts (hash maps) for t chars ✓
  → Variable sliding window + frequency map approach.

VISUAL WALKTHROUGH:
  s = "ADOBECODEBANC", t = "ABC"
  need = {A:1, B:1, C:1}, have = {}, formed=0, required=3

  R=0(A): have={A:1}, formed=1
  R=1(D): have={A:1,D:1}, formed=1
  R=2(O): ...formed=1
  R=3(B): have={...,B:1}, formed=2
  R=4(E): ...formed=2
  R=5(C): have={...,C:1}, formed=3 → ALL COVERED
  Window="ADOBEC" (0..5), len=6. Try shrink:
    L=0(A): removing A → have[A]=0 < need[A]=1 → formed=2 → stop shrinking.
  Min so far = "ADOBEC"
  R=6(O),R=7(D),R=8(E): formed stays 2
  R=9(B): have[B]=2, formed stays 2
  R=10(A): have[A]=1, formed=3 → ALL COVERED again!
  Window="DOBECODEBA" (1..10), len=10. Shrink:
    L=1(D): remove D → fine (not in need), L=2
    L=2(O): remove O → fine, L=3
    L=3(B): have[B]=2→1 ≥ need[B]=1 → still formed=3, L=4
    L=4(E): remove → fine, L=5
    L=5(C): have[C]=1→0 < need[C]=1 → formed=2 → stop shrinking
  Window="CODEBA"... wait, L=5 to R=10 → "COEBA"? Let me recount:
    After L=5 stops: window is s[5..10]="COBEBA"... no: s[5]='C',s[6]='O',s[7]='D',s[8]='E',s[9]='B',s[10]='A' → "CODEBA", len=6 (same as before)
  Continue R=11(N),R=12(C): at R=12, have[C] back to 1, formed=3
  Window s[5..12]="CODEBANC", len=8. Shrink:
    L=5(C): have[C]=2→1 ≥ 1, formed=3 stays, L=6. Window="ODEBANC", len=7
    L=6(O): fine, L=7. Window="DEBANC", len=6
    L=7(D): fine, L=8. Window="EBANC", len=5
    L=8(E): fine, L=9. Window="BANC", len=4
    L=9(B): have[B]=1→0 < 1, formed=2 → stop
  Min window = "BANC" (len=4) ← answer!`,
        ascii: `s = "A D O B E C O D E B A N C"
      0 1 2 3 4 5 6 7 8 9 10 11 12
t = "ABC"

Phase 1 — Expand right until all covered:
  R reaches 5(C): window [0..5]="ADOBEC" ✓ all covered
  
Phase 2 — Shrink left while still covered:
  L=0(A): removing A breaks coverage → STOP
  Record window "ADOBEC" len=6

Phase 3 — Continue expanding R:
  ...R=10(A): all covered again, window [1..10]
  Shrink L as much as possible while covered...

Phase 4 — R=12(C): all covered, window ends up as:
  L=9, R=12: "BANC" len=4 ← MINIMUM`,
      },
      {
        name: '8b. Dry Run & Pseudocode — Minimum Window Substring',
        body: `COMPLEXITY:
  Time: O(|s| + |t|) — right and left each traverse s once; building need map is O(|t|)
  Space: O(|s| + |t|) — frequency maps for s window and t

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function minWindow(s, t):
    if t is empty: return ""

    need = frequency map of t
    have = empty map
    required = number of unique chars in t
    formed = 0

    left = 0
    minLen = infinity
    minLeft = 0

    for right from 0 to length(s) - 1:
        char = s[right]
        have[char] = have.getOrDefault(char, 0) + 1

        if char is in need AND have[char] == need[char]:
            formed++

        while formed == required:
            // update minimum window
            if (right - left + 1) < minLen:
                minLen = right - left + 1
                minLeft = left

            // shrink from left
            leftChar = s[left]
            have[leftChar]--
            if leftChar in need AND have[leftChar] < need[leftChar]:
                formed--
            left++

    if minLen == infinity: return ""
    return s[minLeft .. minLeft + minLen - 1]`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Maximum Sum Subarray of Size K
Difficulty: Easy
Why this pattern applies: Fixed window of size k. Classic fixed-size sliding window — initialize first window sum, then slide by subtracting leftmost and adding new rightmost element each step.
Hint: Compute sum of first k elements, then iterate and update sum in O(1) per step.

Problem 2 — Contains Duplicate II
Difficulty: Easy
Why this pattern applies: Need to check if any two indices i,j have |i-j| ≤ k and nums[i]==nums[j]. Maintain a sliding window of size k using a hash set.
Hint: Keep a set of the last k elements. If new element is in the set → duplicate found. Otherwise add it and remove oldest if window exceeds k.

MEDIUM:

Problem 1 — Longest Substring with At Most K Distinct Characters
Difficulty: Medium
Why this pattern applies: Variable window — expand right adding characters, shrink left when distinct count exceeds k. Track distinct count with a frequency map.
Hint: Use a map to count frequency of chars in window. When map size > k, shrink from left removing chars and decrementing counts.

Problem 2 — Permutation in String
Difficulty: Medium
Why this pattern applies: Check if any permutation of s1 exists as a substring of s2. A permutation is just an anagram — same character frequencies in a window of size len(s1). Fixed-size sliding window.
Hint: Build frequency map of s1. Slide a window of size len(s1) over s2 comparing frequency maps. When maps match, return true.

HARD:

Problem 1 — Sliding Window Maximum
Difficulty: Hard
Why this pattern applies: Find maximum of every window of size k. Pure sliding window — but need an efficient data structure (monotonic deque) to track the maximum in O(1) per step.
Hint: Use a deque storing indices. Maintain it in decreasing order of values. The front is always the max of the current window. Remove indices that fall outside the window.

Problem 2 — Substring with Concatenation of All Words
Difficulty: Hard
Why this pattern applies: Find all starting indices where a concatenation of all words (each used exactly once) forms a substring. Sliding window of fixed size (total length of all words).
Hint: Window size is fixed at wordCount × wordLength. Use a word-frequency map. Slide the window and compare word-frequency maps at each position.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — SLIDING WINDOW

Pattern Purpose:
  Maintain a contiguous window over an array/string to compute max, min, longest, shortest, or count in O(n) by reusing computation from the previous window.

Recognition Clues:
  • "Subarray" or "substring" (contiguous)
  • Fixed size k OR variable size with a condition
  • Optimize longest/shortest/maximum/minimum
  • "Without repeating", "at most k distinct", "all characters included"

Common Use Cases:
  • Max sum subarray of size k (fixed)
  • Longest substring without repeating characters (variable)
  • Minimum window substring (variable)
  • Longest substring with at most k distinct chars (variable)
  • Sliding window maximum (fixed + deque)
  • Permutation in string (fixed)

Complexity:
  Time:  O(n) — each element added and removed at most once
  Space: O(k) — at most window-size elements in auxiliary structure

Key Takeaways:
  1. TWO TYPES: fixed-size (given k) vs variable-size (given condition)
  2. RIGHT pointer always moves forward; LEFT only moves forward to fix violations
  3. The window invariant must always be maintainable — define it clearly
  4. Hash maps track character/element frequencies within the window
  5. Monotonic deque needed for sliding window MAXIMUM (not just sum)
  6. Both pointers are MONOTONE → O(n) total regardless of inner while loop`,
      },
    ],
  },

  // ============================================================
  // 3. PREFIX SUM
  // ============================================================
  pat_prefix_sum: {
    title: 'Prefix Sum',
    why: 'Prefix Sum is a preprocessing technique that allows any subarray sum query to be answered in O(1) after O(n) setup. It is essential for range sum queries, subarray problems with sum constraints, and 2D grid range queries. Appears constantly in interviews.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
A prefix sum array stores cumulative sums: prefix[i] = arr[0] + arr[1] + ... + arr[i-1]. With this precomputed array, the sum of any subarray arr[l..r] is simply prefix[r+1] - prefix[l]. One subtraction instead of a loop.

WHY DOES IT EXIST?
Computing subarray sums from scratch each time is O(n) per query, making Q queries O(n×Q). Prefix sum reduces each query to O(1) after a single O(n) preprocessing pass.

WHAT PROBLEM DOES IT SOLVE?
  • Range sum queries: "What is the sum from index l to r?"
  • Subarray sum equals k: count subarrays with a specific sum
  • Even/odd subarray splits
  • 2D range sum queries on matrices
  • Finding pivot index (equal sums on both sides)
  • Equilibrium point problems

REAL-WORLD ANALOGY:
Think of odometer readings on a car. To find how far you drove between two checkpoints, you subtract the two odometer readings — you don't need to re-drive the route. The odometer is a prefix sum of distances. Subarray sum = later_reading - earlier_reading.

Another analogy: bank account running balance. To find total deposits in a date range, subtract the balance at the start from the balance at the end. The running balance is a prefix sum.`,
        ascii: `Prefix Sum Array Construction:

  arr    = [ 3,  1,  4,  1,  5,  9,  2 ]
  index:    0   1   2   3   4   5   6

  prefix = [ 0,  3,  4,  8,  9, 14, 23, 25 ]
  index:    0   1   2   3   4   5   6   7

  prefix[i] = sum of arr[0..i-1]
  prefix[0] = 0  (empty prefix)

  Query: sum of arr[2..5] = ?
  Answer: prefix[6] - prefix[2] = 23 - 4 = 19
  Verify: arr[2]+arr[3]+arr[4]+arr[5] = 4+1+5+9 = 19 ✓

  Formula: sum(l, r) = prefix[r+1] - prefix[l]`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Sum of subarray from index l to r" (range query)
  • "Number of subarrays with sum equal to k"
  • "Find subarray with sum divisible by k"
  • "Pivot index" or "equal sum split"
  • Multiple queries on the same array
  • 2D grid "region sum" problems

TYPICAL PROBLEM STATEMENTS:
  • "Range Sum Query — Immutable": given array, answer Q queries asking sum(l,r)
  • "Subarray Sum Equals K": count subarrays whose sum equals k
  • "Find Pivot Index": index where left sum equals right sum
  • "Product of Array Except Self" (prefix product variant)
  • "Matrix Region Sum" (2D prefix sum)
  • "Minimum Size Subarray Sum" (with sliding window + prefix)

KEYWORDS:
  subarray sum, range sum, prefix, cumulative, count subarrays,
  sum equals k, divisible by k, pivot, equilibrium, region sum, 2D sum

WHEN NOT TO USE:
  ✗ Array is modified (prefix sum is for static arrays; use segment tree for dynamic)
  ✗ You need subarray maximum/minimum (use sliding window or segment tree)
  ✗ The "sum" is non-additive (can't subtract earlier from later)
  ✗ Problem needs the actual subarray indices (combine with hash map)`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
If we know the sum of arr[0..r] and the sum of arr[0..l-1], then by subtraction we get arr[l..r]. Store all these "sum from beginning" values in a table. Any range query becomes a table lookup plus a subtraction.

BRUTE FORCE APPROACH:
  For query sum(l, r): loop from l to r summing elements. O(n) per query.
  For "count subarrays with sum=k": double nested loop, O(n²).

HOW PREFIX SUM IMPROVES IT:
  Build prefix array in O(n) once.
  Each query: O(1). Q queries: O(Q) after O(n) setup.
  "Count subarrays sum=k": use hash map of prefix sums. For each index r, count how many l < r have prefix[r] - prefix[l] = k, i.e., prefix[l] = prefix[r] - k. O(n) total!

THE HASH MAP TRICK (most important advanced use):
  We want: prefix[r] - prefix[l] = k
  → prefix[l] = prefix[r] - k
  Keep a hash map counting how many times each prefix sum has appeared.
  For each new prefix[r], check if (prefix[r] - k) is in the map.
  If yes, all those occurrences are valid subarrays ending at r.`,
        ascii: `Basic Prefix Array:
  arr:    [a, b, c, d, e]
  prefix: [0, a, a+b, a+b+c, a+b+c+d, a+b+c+d+e]

  sum(l=1, r=3) = prefix[4] - prefix[1]
                = (a+b+c+d) - (a)
                = b + c + d  ✓

Hash Map Trick for "Count Subarrays Sum = k":

  arr = [1, 1, 1], k = 2
  
  i=0: prefix=1, check map for (1-2)=-1 → not found. map={0:1,1:1}
  i=1: prefix=2, check map for (2-2)=0 → found 1 time → count=1. map={0:1,1:1,2:1}
  i=2: prefix=3, check map for (3-2)=1 → found 1 time → count=2. map={0:1,1:1,2:1,3:1}
  Answer: 2 subarrays ([1,1] starting at 0 and [1,1] starting at 1)`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Subarray Sum Equals K
arr = [1, 2, 3], k = 3
We want subarrays summing to 3: [1,2] and [3].

Build prefix sums: [0, 1, 3, 6]
At each step, check if (currentPrefix - k) exists in map.

Step 0: Init. prefixMap = {0:1} (base case: empty prefix has sum 0)
Step 1 (val=1): prefix=1. Look for (1-3)=-2 in map → not found. count=0. map={0:1, 1:1}
Step 2 (val=2): prefix=3. Look for (3-3)=0 in map → found 1 time! count=1. map={0:1,1:1,3:1}
Step 3 (val=3): prefix=6. Look for (6-3)=3 in map → found 1 time! count=2. map={..., 6:1}
Answer: 2

WHY THE BASE CASE {0:1} IS CRUCIAL:
  When prefix[r] == k exactly, the subarray arr[0..r] is a valid answer.
  prefix[r] - k = 0. We need 0 to be in the map with count 1.
  Without this, we'd miss all subarrays starting from index 0.`,
        ascii: `Diagram 1 — Prefix Sum Table:

  arr    =  [1,   2,   3]
  prefix =  [0,   1,   3,   6]
              ↑              ↑
             p[0]=0        p[3]=6
  
  sum(0,2) = p[3] - p[0] = 6 - 0 = 6 ✓ (1+2+3)
  sum(0,1) = p[2] - p[0] = 3 - 0 = 3 ✓ (1+2)
  sum(1,2) = p[3] - p[1] = 6 - 1 = 5 ✓ (2+3)
  sum(2,2) = p[3] - p[2] = 6 - 3 = 3 ✓ (3)

Diagram 2 — Hash Map Trick Visualization:

  k=3, arr=[1,2,3]
  
  Map tracks: (prefix sum → how many times seen)
  
  start:    {0:1}                          count=0
  after 1:  {0:1, 1:1}  check 1-3=-2 ✗   count=0
  after 2:  {0:1,1:1,3:1} check 3-3=0 ✓  count=1  (subarray [1,2])
  after 3:  {..., 6:1}  check 6-3=3 ✓    count=2  (subarray [3])

Diagram 3 — 2D Prefix Sum (Bonus):

  Matrix:      Prefix Sum Matrix:
  1  2  3      0  0  0  0
  4  5  6      0  1  3  6
  7  8  9      0  5 12 21
               0 12 27 45
  
  sum(r1=0,c1=0 to r2=1,c2=1) = P[2][2]-P[0][2]-P[2][0]+P[0][0]
  = 12 - 6 - 5 + 1 = ... inclusion-exclusion principle`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY:
  Building prefix array: O(n)
  Single range query: O(1)
  Q range queries after build: O(n + Q)
  "Count subarrays sum=k" with hash map: O(n)

SPACE COMPLEXITY:
  Prefix array: O(n) extra space
  Hash map approach: O(n) — at most n distinct prefix sums
  2D prefix sum: O(m×n) for an m×n matrix

WHY THESE COMPLEXITIES OCCUR:
  Building: one pass through the array, each element visited once.
  Query: direct index computation — no loop needed.
  Hash map: one pass, each prefix sum computed and looked up in O(1) amortized.

TRADE-OFF vs SEGMENT TREE:
  Prefix sum: O(n) build, O(1) query, but STATIC (can't update array).
  Segment tree: O(n) build, O(log n) query AND O(log n) update.
  Use prefix sum when array doesn't change. Use segment tree for dynamic arrays.

COMPARISON TABLE:
  Approach           Query Time   Build   Space   Dynamic?
  ──────────────────────────────────────────────────────
  Brute Force         O(n)        O(1)    O(1)    Yes
  Prefix Sum          O(1)        O(n)    O(n)    No
  Segment Tree        O(log n)    O(n)    O(n)    Yes
  ──────────────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Range Sum Query (Immutable)',
        body: `PROBLEM STATEMENT:
Implement a class NumArray that supports initialization with an integer array, and answering sumRange(left, right) queries (sum of nums[left..right] inclusive). Multiple queries will be called.
Example: nums=[-2,0,3,-5,2,-1], sumRange(0,2)→1, sumRange(2,5)→-1, sumRange(0,5)→-3

WHY THIS PATTERN FITS:
Multiple range sum queries on a static array. Building prefix sum once allows O(1) per query. This is the canonical prefix sum problem.

PATTERN RECOGNITION PROCESS:
  1. Multiple queries asking "sum from l to r" ✓
  2. Array doesn't change (immutable) ✓
  3. Need O(1) per query ✓
  → Prefix sum (precompute once, answer in O(1)).

VISUAL WALKTHROUGH:
  nums = [-2, 0, 3, -5, 2, -1]
  prefix = [0, -2, -2, 1, -4, -2, -3]
  
  sumRange(0,2) = prefix[3] - prefix[0] = 1 - 0 = 1  ✓
  sumRange(2,5) = prefix[6] - prefix[2] = -3-(-2) = -1  ✓
  sumRange(0,5) = prefix[6] - prefix[0] = -3 - 0 = -3  ✓`,
        ascii: `  nums:   [-2,  0,  3, -5,  2, -1]
  index:    0   1   2   3   4   5

  prefix:  [0, -2, -2,  1, -4, -2, -3]
  index:    0   1   2   3   4   5   6

  sumRange(l, r) = prefix[r+1] - prefix[l]

  sumRange(0,2): prefix[3] - prefix[0] = 1 - 0 = 1
  sumRange(2,5): prefix[6] - prefix[2] = -3-(-2) = -1
  sumRange(0,5): prefix[6] - prefix[0] = -3 - 0 = -3`,
      },
      {
        name: '6b. Dry Run & Pseudocode — Range Sum Query',
        body: `DRY RUN:
  Constructor([-2,0,3,-5,2,-1]):
    prefix[0] = 0
    prefix[1] = 0 + (-2) = -2
    prefix[2] = -2 + 0   = -2
    prefix[3] = -2 + 3   = 1
    prefix[4] = 1 + (-5) = -4
    prefix[5] = -4 + 2   = -2
    prefix[6] = -2 + (-1)= -3

  sumRange(0,2): prefix[3]-prefix[0] = 1-0 = 1
  sumRange(2,5): prefix[6]-prefix[2] = -3-(-2) = -1
  sumRange(0,5): prefix[6]-prefix[0] = -3-0 = -3

COMPLEXITY:
  Build: O(n)
  Each query: O(1)
  Space: O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

class NumArray:

    constructor(nums):
        n = length(nums)
        prefix = array of size n+1, all zeros

        for i from 0 to n-1:
            prefix[i+1] = prefix[i] + nums[i]

        this.prefix = prefix

    function sumRange(left, right):
        return this.prefix[right+1] - this.prefix[left]`,
      },
      {
        name: '7. Solved Medium — Subarray Sum Equals K',
        body: `PROBLEM STATEMENT:
Given an integer array nums and an integer k, return the total number of subarrays whose sum equals k.
Example: nums = [1,1,1], k = 2 → 2
Example: nums = [1,2,3], k = 3 → 2

WHY THIS PATTERN FITS:
We need to count subarrays with a specific sum. Brute force is O(n²). With prefix sums and a hash map, we can count in O(n): for each index r, count how many previous indices l have prefix[l] = prefix[r] - k (meaning subarray [l..r] sums to k).

PATTERN RECOGNITION PROCESS:
  1. Subarray sum counting ✓
  2. Need subarrays with exact sum k ✓
  3. Works for negative numbers too (unlike sliding window) ✓
  → Prefix sum + hash map.

VISUAL WALKTHROUGH:
  nums=[1,1,1], k=2
  prefixCount={0:1}  ← base case
  
  i=0: prefix=1. Look for (1-2)=-1 → 0 times. count=0. map={0:1,1:1}
  i=1: prefix=2. Look for (2-2)=0 → 1 time. count=1. map={0:1,1:1,2:1}
       This found subarray: nums[0..1]=[1,1] ✓
  i=2: prefix=3. Look for (3-2)=1 → 1 time. count=2. map={0:1,1:1,2:1,3:1}
       This found subarray: nums[1..2]=[1,1] ✓
  Answer: 2`,
        ascii: `Visualizing which subarrays are found:

  nums = [1,  1,  1]
          0   1   2

  All subarrays summing to 2:
  [0..1]: 1+1=2 ✓
  [1..2]: 1+1=2 ✓

  Prefix sums: [0, 1, 2, 3]
  
  At prefix=2 (after index 1):
    Look for prefix=2-2=0 in map → found once
    → subarray [0..1] ✓

  At prefix=3 (after index 2):
    Look for prefix=3-2=1 in map → found once
    → subarray [1..2] ✓

Key insight: "prefix[r] - prefix[l] = k" means prefix[l] = prefix[r] - k
The hash map counts how many valid l's exist for each r.`,
      },
      {
        name: '7b. Dry Run & Pseudocode — Subarray Sum Equals K',
        body: `DRY RUN (with negatives):
  nums=[1,-1,1], k=1
  map={0:1}, prefix=0, count=0
  
  i=0(1): prefix=1, look for 1-1=0 → 1 time. count=1. map={0:1,1:1}
    Found: nums[0..0]=[1] ✓
  i=1(-1): prefix=0, look for 0-1=-1 → 0 times. count=1. map={0:2,1:1}
    Note: prefix=0 added again → map[0] becomes 2
  i=2(1): prefix=1, look for 1-1=0 → 2 times! count=3. map={0:2,1:2}
    Found: nums[0..2]=[1,-1,1] AND nums[1..2]=[-1,1]? Wait:
    Actually found: the two entries at prefix=0 correspond to
    start=before index 0 (subarray [0..2]=[1,-1,1]) ✓
    and start=after index 1 (subarray [2..2]=[1]) ✓
  Answer: 3

COMPLEXITY:
  Time: O(n) — one pass with O(1) hash map ops
  Space: O(n) — at most n distinct prefix sums in map

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function subarraySum(nums, k):
    prefixCount = {0: 1}  // base case: empty prefix
    prefix = 0
    count = 0

    for each num in nums:
        prefix = prefix + num

        if (prefix - k) is in prefixCount:
            count += prefixCount[prefix - k]

        prefixCount[prefix] = prefixCount.getOrDefault(prefix, 0) + 1

    return count`,
      },
      {
        name: '8. Solved Hard — Count of Range Sum',
        body: `PROBLEM STATEMENT:
Given an integer array nums and two integers lower and upper, return the number of range sums that lie in [lower, upper] inclusive. A range sum S(i,j) is the sum of elements between indices i and j (i ≤ j).
Example: nums = [-2,5,-1], lower=-2, upper=2 → 3 (S(0,0)=-2, S(2,2)=-1, S(0,2)=2)

WHY THIS PATTERN FITS:
We need to count pairs (l,r) where lower ≤ prefix[r] - prefix[l] ≤ upper, i.e., prefix[r]-upper ≤ prefix[l] ≤ prefix[r]-lower. This is a range count on prefix sums. With a sorted structure (merge sort or balanced BST), we can count valid prefix[l] values for each prefix[r] efficiently.

PATTERN RECOGNITION PROCESS:
  1. Range sum queries with count ✓
  2. Count pairs where difference of prefix sums falls in [lower, upper] ✓
  3. Prefix sum + count in range → merge sort approach
  Signal: "count subarrays where sum in [lower, upper]" → prefix sum + sorted counting.

VISUAL WALKTHROUGH:
  nums = [-2, 5, -1], lower=-2, upper=2
  prefix = [0, -2, 3, 2]
  
  We need pairs (l,r) with l<r where lower ≤ prefix[r]-prefix[l] ≤ upper:
    (l=0,r=1): -2-0=-2. -2≤-2≤2 ✓ → S(0,0)=-2
    (l=0,r=2): 3-0=3.   Not in [-2,2] ✗
    (l=1,r=2): 3-(-2)=5. Not in [-2,2] ✗
    (l=0,r=3): 2-0=2.   -2≤2≤2 ✓ → S(0,2)=2
    (l=1,r=3): 2-(-2)=4. Not in [-2,2] ✗
    (l=2,r=3): 2-3=-1.  -2≤-1≤2 ✓ → S(2,2)=-1
  Count = 3`,
        ascii: `Prefix array: [0, -2, 3, 2]
               p0  p1  p2  p3

For each pair (i < j):
Check if lower ≤ prefix[j] - prefix[i] ≤ upper

Brute force: O(n²) pairs
Better: For each prefix[j], count how many prefix[i] (i<j)
        fall in [prefix[j]-upper, prefix[j]-lower]

Example at j=3 (prefix=2), lower=-2, upper=2:
  Need prefix[i] in [2-2, 2-(-2)] = [0, 4]
  prefix values so far: {0, -2, 3}
  Values in [0, 4]: {0, 3} → 2 valid i's
  But wait — (l=2,r=3) has prefix[2]=3 in [0,4] → S(2,2)=-1 ✓
  And (l=0,r=3) has prefix[0]=0 in [0,4] → S(0,2)=2 ✓

Use merge sort to count inversions in this range efficiently: O(n log n)`,
      },
      {
        name: '8b. Pseudocode — Count of Range Sum',
        body: `COMPLEXITY:
  Brute force: O(n²)
  With merge sort approach: O(n log n)
  Space: O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE (merge sort approach):

function countRangeSum(nums, lower, upper):
    // Build prefix sum array
    prefix = array of size n+1
    prefix[0] = 0
    for i from 0 to n-1:
        prefix[i+1] = prefix[i] + nums[i]

    return mergeCount(prefix, 0, length(prefix), lower, upper)

function mergeCount(prefix, left, right, lower, upper):
    if right - left <= 1: return 0

    mid = (left + right) / 2
    count = mergeCount(prefix, left, mid, lower, upper)
           + mergeCount(prefix, mid, right, lower, upper)

    // Count valid pairs with one index in [left,mid) and one in [mid,right)
    j = mid,  k = mid
    for each i in [left, mid):
        // find range of j,k in right half where prefix[j/k]-prefix[i] in [lower,upper]
        while k < right AND prefix[k] - prefix[i] < lower:  k++
        while j < right AND prefix[j] - prefix[i] <= upper: j++
        count += j - k

    // Merge the two sorted halves
    merge prefix[left..mid) and prefix[mid..right) into sorted order

    return count`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Find Pivot Index
Difficulty: Easy
Why this pattern applies: Pivot index is where left sum equals right sum. Total sum minus element minus left sum gives right sum. Use prefix sum to compute left sum at each index in O(1).
Hint: For each index i, leftSum = prefix[i]. rightSum = totalSum - prefix[i] - nums[i]. Check if equal.

Problem 2 — Running Sum of 1D Array
Difficulty: Easy
Why this pattern applies: Directly asks for the prefix sum array. Each element becomes the cumulative sum of all previous elements. Pure prefix sum construction.
Hint: Build output array where output[i] = output[i-1] + nums[i]. That's the prefix sum array itself.

MEDIUM:

Problem 1 — Continuous Subarray Sum
Difficulty: Medium
Why this pattern applies: Find subarray of length ≥ 2 with sum divisible by k. Using prefix sums modulo k — if prefix[r] % k == prefix[l] % k, then subarray [l+1..r] is divisible by k.
Hint: Store (prefixSum % k) → first index in a hash map. If same remainder appears again with distance > 1, you found the answer.

Problem 2 — Product of Array Except Self
Difficulty: Medium
Why this pattern applies: Prefix product variant. For each index, result = (product of all elements left of i) × (product of all elements right of i). Build left-prefix-products and right-suffix-products.
Hint: First pass: build prefix product array. Second pass (right to left): maintain running suffix product and multiply with prefix product at each index.

HARD:

Problem 1 — Maximum Sum of Two Non-Overlapping Subarrays
Difficulty: Hard
Why this pattern applies: Find two non-overlapping subarrays of fixed sizes L and M with maximum combined sum. Use prefix sums to compute any subarray sum in O(1), then track running maximums.
Hint: Compute prefix sums. For each split point, find best L-subarray in left half and best M-subarray in right half (and vice versa). Use prefix max arrays.

Problem 2 — Subarray Sums Divisible by K
Difficulty: Hard (Medium-Hard)
Why this pattern applies: Count subarrays with sum divisible by k. Prefix sum modulo k — two indices with same remainder indicate a divisible subarray between them. Use frequency map of remainders.
Hint: Use map counting frequency of each (prefixSum % k) value. For negative remainders, add k to normalize. Count pairs from the map using combination formula.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — PREFIX SUM

Pattern Purpose:
  Precompute cumulative sums in O(n) to answer subarray sum range queries in O(1), or to count subarrays with specific sum properties in O(n) using hash maps.

Recognition Clues:
  • "Sum from index l to r" (range sum query)
  • "Count subarrays with sum = k" or "divisible by k"
  • Multiple queries on static array
  • "Pivot index", "equal sum halves"
  • 2D "region sum" queries

Common Use Cases:
  • Range Sum Query Immutable
  • Subarray Sum Equals K
  • Pivot Index
  • Product of Array Except Self (prefix product)
  • Count Range Sum (with merge sort)
  • 2D prefix sum (matrix region sum)

Complexity:
  Build: O(n) time, O(n) space
  Query: O(1) time
  Count subarrays sum=k: O(n) time with hash map

Key Takeaways:
  1. FORMULA: sum(l, r) = prefix[r+1] - prefix[l]  (0-indexed with size n+1 prefix array)
  2. BASE CASE: Always initialize prefixMap={0:1} before the loop for counting problems
  3. WORKS WITH NEGATIVES: Unlike sliding window (which needs positives for shrinking), prefix sum handles negative numbers
  4. STATIC ONLY: Array must not change; for dynamic updates use segment tree or BIT
  5. HASH MAP TRICK: prefix[r] - prefix[l] = k → look for prefix[r]-k in the map`,
      },
    ],
  },

  // ============================================================
  // 4. FAST & SLOW POINTERS
  // ============================================================
  pat_fast_slow: {
    title: 'Fast & Slow Pointers',
    why: 'Fast & Slow Pointers (Floyd\'s Cycle Detection) is the definitive pattern for all linked list cycle problems, and it elegantly solves problems about finding the middle, detecting loops, and finding the start of a cycle — all in O(1) space.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
The Fast & Slow Pointers pattern uses two pointers that move through a sequence at different speeds — the fast pointer moves 2 steps while the slow pointer moves 1 step. Their relative motion reveals structural properties: if there's a cycle, they must eventually meet inside it. If there's no cycle, the fast pointer reaches the end first.

WHY DOES IT EXIST?
Linked list cycle detection with a hash set costs O(n) space (store visited nodes). The mathematical insight of Floyd's algorithm is that two pointers with different speeds will always meet inside a cycle with no extra memory. This is a purely O(1) space solution to a problem that seems to require memory.

WHAT PROBLEM DOES IT SOLVE?
  • Detect if a linked list has a cycle
  • Find the start node of the cycle
  • Find the middle of a linked list
  • Check if a number is "happy" (cycles in digit-square computation)
  • Find duplicate in array (treating array as linked list via values as pointers)
  • Palindrome linked list detection

REAL-WORLD ANALOGY:
Two runners on a circular track. If the track is circular (has a cycle), a faster runner will eventually lap the slower one and they'll meet. If the track is a straight line (no cycle), the faster runner reaches the end first without ever meeting the slower runner again.

Think of this as the difference between a circular road and a highway. On the highway, the fast car always stays ahead. On a circular road, it wraps around and meets the slow car.`,
        ascii: `Linked List with Cycle:

  1 → 2 → 3 → 4 → 5
              ↑       ↓
              8 ← 7 ← 6

  Slow: moves 1 step per tick
  Fast: moves 2 steps per tick

  Tick 0: Slow=1, Fast=1
  Tick 1: Slow=2, Fast=3
  Tick 2: Slow=3, Fast=5
  Tick 3: Slow=4, Fast=7
  Tick 4: Slow=5, Fast=5  ← MEET! Cycle detected.

No Cycle (straight list):
  1 → 2 → 3 → 4 → 5 → null
  Fast reaches null first → no cycle.`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • Linked list problems involving cycles
  • "Detect cycle", "find cycle start", "is there a loop"
  • Find the middle of a linked list
  • "Happy number" or digit manipulation cycles
  • Find duplicate in array where values are in range [1,n] (array as implicit linked list)
  • Palindrome linked list (find middle, then reverse second half)

TYPICAL PROBLEM STATEMENTS:
  • "Does this linked list have a cycle?"
  • "If there is a cycle, return the node where the cycle begins"
  • "Find the middle node of a linked list"
  • "Is 19 a happy number?"
  • "Find the duplicate number in array [1..n+1]"
  • "Is a linked list a palindrome?"

KEYWORDS:
  cycle, loop, circular, linked list, middle, duplicate,
  happy number, tortoise and hare, Floyd's algorithm

WHEN NOT TO USE:
  ✗ Array-based problems (use two-pointer instead)
  ✗ Need to find ALL cycles (use DFS with coloring)
  ✗ Counting cycle length only (extend with a counter after meeting)
  ✗ Tree problems (trees have no cycles by definition — different patterns apply)`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
If a linked list has a cycle of length C, the fast pointer gains 1 step on the slow pointer every tick (fast moves 2, slow moves 1 → net gain = 1/tick). So after at most C ticks inside the cycle, fast "laps" slow and they meet. The math guarantees they always meet inside the cycle, never just "skip over" each other.

BRUTE FORCE APPROACH:
  Use a hash set. Traverse the list, storing each node. If you encounter a node already in the set → cycle detected. O(n) time, O(n) space.

HOW FAST & SLOW IMPROVES IT:
  O(n) time (same), but O(1) space. No storage needed.

THE MEETING POINT MATH (for finding cycle start):
  Let:
    distance_to_cycle_start = F
    cycle_length = C
    distance_from_cycle_start_to_meeting_point = a

  When they meet:
    Slow has traveled: F + a
    Fast has traveled: F + a + nC (fast went around the cycle n times more)
    Fast = 2 × Slow → F + a + nC = 2(F + a)
    → nC = F + a
    → F = nC - a

  So: if we move one pointer back to head and keep the other at meeting point,
  both moving 1 step at a time, they meet exactly at the cycle start!
  (The pointer from head travels F. The pointer from meeting point travels nC-a = F.)`,
        ascii: `The Math Visualized:

  HEAD ─────── F steps ──────► CYCLE_START
                                   │
                         a steps   │  (C-a) steps
                         to meet   │   to meet from start
                              ▼    │
                           MEETING POINT

  After meeting: reset one pointer to HEAD.
  Both move 1 step/tick.
  After F more steps: both arrive at CYCLE_START simultaneously.

Why they meet at cycle start:
  Pointer from head travels F steps → reaches CYCLE_START.
  Pointer from meeting point travels F=nC-a steps inside cycle
  → also reaches CYCLE_START (it was a steps into cycle, travels nC-a more = n full loops back to start).`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Detect Cycle in [1→2→3→4→5→3] (cycle at node 3)

List: 1 → 2 → 3 → 4 → 5
                ↑_______↑

Tick 0: slow=1, fast=1
Tick 1: slow=2, fast=3
Tick 2: slow=3, fast=5
Tick 3: slow=4, fast=4  ← MEET at node 4!

Find cycle start:
  Reset slow to head (node 1). Fast stays at node 4.
  Both move 1 step.
  slow=2, fast=5
  slow=3, fast=3  ← MEET at node 3! (cycle start)

STEP-BY-STEP: Find Middle of [1→2→3→4→5]

Tick 0: slow=1, fast=1
Tick 1: slow=2, fast=3
Tick 2: slow=3, fast=5 (fast.next=null → stop)
Middle = slow = node 3  ✓ (for even n=4: stops at second middle)`,
        ascii: `Diagram 1 — Cycle Detection:

  List: 1 → 2 → 3 → 4 → 5
                    ↑       ↓
                    └───────┘ (5→3)

  S=slow, F=fast
  Start:  S→1, F→1
  Tick 1: S→2, F→3
  Tick 2: S→3, F→5
  Tick 3: S→4, F→4  ← MEET (cycle detected!)

Diagram 2 — Finding Cycle Start (after meeting at 4):

  Reset S to head (1). F stays at 4.
  Move both 1 step/tick:
  
  S→2, F→5
  S→3, F→3  ← BOTH at 3 = CYCLE START ✓

Diagram 3 — Find Middle:

  List: 1 → 2 → 3 → 4 → 5 → null
  S=1, F=1
  S=2, F=3
  S=3, F=5  → F.next = null → STOP
  Middle = S = 3 ✓

  List: 1 → 2 → 3 → 4 → null
  S=1, F=1
  S=2, F=3
  S=3, F=null → STOP (F.next=null)
  Middle = S = 3 (second middle of even-length list)`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n)
  Cycle detection: in the worst case, both pointers traverse the list once — O(n) steps. After meeting (which happens within O(n) steps), finding the cycle start takes another O(F) ≤ O(n) steps. Total: O(n).
  Find middle: fast reaches the end after n/2 steps (slow is at middle). O(n/2) = O(n).

SPACE COMPLEXITY: O(1)
  Only two pointer variables regardless of list size. No hash set, no visited array.

WHY O(1) SPACE IS THE KEY WIN:
  Hash set approach: O(n) space (store every visited node).
  Fast & slow: O(1) space — this is why it's the preferred interview answer.

COMPARISON TABLE:
  Approach           Time    Space    Notes
  ─────────────────────────────────────────
  Hash Set           O(n)    O(n)     Simple, intuitive
  Fast & Slow        O(n)    O(1)     Space-optimal
  ─────────────────────────────────────────
  Both are O(n) time. Fast & Slow wins on space.`,
      },
      {
        name: '6. Solved Easy — Linked List Cycle Detection',
        body: `PROBLEM STATEMENT:
Given the head of a linked list, determine if the linked list has a cycle in it. A cycle exists if some node can be reached again by continuously following the next pointer.
Example: 3→1→2→(back to 1) → true
Example: 1→2→3→null → false

WHY THIS PATTERN FITS:
Classic fast-and-slow pointer problem. If there's a cycle, the fast pointer wraps around and catches the slow pointer. If no cycle, fast reaches null.

PATTERN RECOGNITION PROCESS:
  1. Linked list ✓
  2. "Cycle" / "loop" ✓
  3. O(1) space desired ✓
  → Fast & Slow pointers.

VISUAL WALKTHROUGH:
  3 → 1 → 2 → (back to 1)
  Tick 0: slow=3, fast=3
  Tick 1: slow=1, fast=2
  Tick 2: slow=2, fast=2 ← MEET → return true`,
        ascii: `  3 → 1 → 2
       ↑_______↑

  Tick 0: S=3  F=3
  Tick 1: S=1  F=2      (F moved 3→1→2)
  Tick 2: S=2  F=2  ✓  (S moved 1→2, F moved 2→back to 1→2... wait: 2.next=back to 1, then 1.next=2 → F=2)
  S == F → CYCLE DETECTED → return true`,
      },
      {
        name: '6b. Pseudocode — Cycle Detection',
        body: `DRY RUN (no cycle): 1 → 2 → 3 → null
  Tick 0: slow=1, fast=1
  Tick 1: slow=2, fast=3
  Tick 2: slow=3, fast=null (fast.next is null) → stop → return false

COMPLEXITY:
  Time: O(n)  |  Space: O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function hasCycle(head):
    if head is null OR head.next is null:
        return false

    slow = head
    fast = head

    while fast is not null AND fast.next is not null:
        slow = slow.next
        fast = fast.next.next

        if slow == fast:
            return true

    return false`,
      },
      {
        name: '7. Solved Medium — Find Cycle Start',
        body: `PROBLEM STATEMENT:
Given the head of a linked list that contains a cycle, return the node where the cycle begins.
Example: List is 1→2→3→4→5→(back to 3). Cycle starts at node 3.

WHY THIS PATTERN FITS:
Extends cycle detection. After detecting the meeting point, mathematical analysis shows that moving one pointer to head and advancing both at speed 1 leads to meeting at the cycle start. O(1) space is the key requirement.

PATTERN RECOGNITION PROCESS:
  1. Linked list with known cycle ✓
  2. Find the START of the cycle ✓
  3. O(1) space required ✓
  → Fast & Slow, then reset trick for cycle start.

VISUAL WALKTHROUGH:
  List: 1 → 2 → 3 → 4 → 5 → (back to 3)
  F=F, distances: F (to cycle start)=2, cycle length C=3, meeting point is node 4

  Phase 1 — Detect:
  Tick 0: S=1,F=1
  Tick 1: S=2,F=3
  Tick 2: S=3,F=5
  Tick 3: S=4,F=4 ← MEET at node 4

  Phase 2 — Find start:
  Reset slow to head (node 1). Fast stays at node 4.
  Tick 1: slow=2, fast=5
  Tick 2: slow=3, fast=3 ← MEET at node 3 = CYCLE START ✓`,
        ascii: `Phase 1 — Meeting inside cycle:

  1 → 2 → 3 → 4 → 5
              ↑       ↓
              └───────┘

  F=2 (steps to reach node 3), then inside cycle:
  
  S: 1→2→3→4 (3 steps after entering cycle)
  F: 1→2→3→4→5→3→4→5→4 (meets at 4, 4 steps in cycle)

Phase 2 — Finding cycle start:

  Slow reset to HEAD (1). Fast at meeting point (4).
  
  Slow: 1 → 2 → 3
  Fast: 4 → 5 → 3
              ↑
            MEET at cycle start (3) ✓`,
      },
      {
        name: '7b. Pseudocode — Find Cycle Start',
        body: `DRY RUN:
  List: 1→2→3→4→5→(3). F=2, C=3.
  
  Phase 1: slow=fast=1
  Tick 1: slow=2, fast=3
  Tick 2: slow=3, fast=5
  Tick 3: slow=4, fast=4 → MEET at 4

  Phase 2: slow=1 (head), fast=4
  Tick 1: slow=2, fast=5
  Tick 2: slow=3, fast=3 → MEET at 3 = cycle start ✓

COMPLEXITY:
  Time: O(n)  |  Space: O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function detectCycleStart(head):
    slow = head
    fast = head

    // Phase 1: detect meeting point
    while fast is not null AND fast.next is not null:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            break

    // No cycle
    if fast is null OR fast.next is null:
        return null

    // Phase 2: find cycle start
    slow = head   // reset one pointer to head
    // fast stays at meeting point

    while slow != fast:
        slow = slow.next
        fast = fast.next   // both move 1 step now

    return slow   // or fast — both point to cycle start`,
      },
      {
        name: '8. Solved Hard — Find the Duplicate Number',
        body: `PROBLEM STATEMENT:
Given an array nums of n+1 integers where each integer is in [1,n], there is exactly one duplicate number. Find it without modifying the array and using only O(1) extra space.
Example: nums = [1,3,4,2,2] → 2
Example: nums = [3,1,3,4,2] → 3

WHY THIS PATTERN FITS:
Treat the array as a linked list where index i points to node nums[i]. Since all values are in [1,n] and the array has n+1 elements, there MUST be a cycle (by pigeonhole). The duplicate value is the cycle entry point — exactly like finding the cycle start in a linked list!

PATTERN RECOGNITION PROCESS:
  1. Values in [1,n], indices in [0,n], array has n+1 elements ✓
  2. "Find duplicate" with O(1) space → can't use hash set ✓
  3. Array as implicit linked list (index → value → next index) ✓
  → Fast & Slow pointers on the implicit linked list!

VISUAL WALKTHROUGH:
  nums = [1, 3, 4, 2, 2]
  idx:    0  1  2  3  4

  Implicit links: 0→1→3→2→4→2→4→2... (cycle at 2!)
  Start both at index 0.

  Phase 1 (detect cycle):
  Tick 1: slow=nums[0]=1, fast=nums[nums[0]]=nums[1]=3
  Tick 2: slow=nums[1]=3, fast=nums[nums[3]]=nums[2]=4
  Tick 3: slow=nums[3]=2, fast=nums[nums[4]]=nums[2]=4
  Tick 4: slow=nums[2]=4, fast=nums[nums[4]]=nums[2]=4
  MEET at index 4

  Phase 2 (find cycle start = duplicate):
  Reset slow to 0. Fast stays at 4.
  Tick 1: slow=nums[0]=1, fast=nums[4]=2
  Tick 2: slow=nums[1]=3, fast=nums[2]=4
  Tick 3: slow=nums[3]=2, fast=nums[4]=2
  MEET at 2 → duplicate = 2 ✓`,
        ascii: `Array as implicit linked list:

  nums = [1, 3, 4, 2, 2]
  idx:    0  1  2  3  4

  0 → 1 → 3 → 2 → 4
                ↑   ↓
                └───┘  ← cycle! (4→nums[4]=2, 2→nums[2]=4)

  Wait, let's retrace: 
  0 → nums[0]=1 → nums[1]=3 → nums[3]=2 → nums[2]=4 → nums[4]=2 → ...
  Cycle: ...→ 2 → 4 → 2 → 4...

  The ENTRY to the cycle is 2 — the duplicate!

  Phase 1 meeting + Phase 2 reset → both converge at index 2 → answer = 2`,
      },
      {
        name: '8b. Pseudocode — Find Duplicate Number',
        body: `COMPLEXITY:
  Time: O(n) — both phases traverse O(n) nodes
  Space: O(1) — only two pointer variables

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function findDuplicate(nums):
    slow = nums[0]
    fast = nums[0]

    // Phase 1: find meeting point
    repeat:
        slow = nums[slow]
        fast = nums[nums[fast]]
    until slow == fast

    // Phase 2: find cycle entry (= duplicate)
    slow = nums[0]   // reset to start

    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]   // both move 1 step (by following links)

    return slow   // the duplicate number`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Middle of the Linked List
Difficulty: Easy
Why this pattern applies: Fast pointer moves twice as fast. When fast reaches end, slow is at the middle. For even-length lists, slow ends up at the second middle node.
Hint: Move fast 2 steps, slow 1 step each tick. When fast.next is null or fast is null, slow is at the middle.

Problem 2 — Happy Number
Difficulty: Easy
Why this pattern applies: Computing the sum of squared digits repeatedly either converges to 1 (happy) or enters a cycle (unhappy). Treat each computed value as the "next" in a linked list. Fast & slow detect if there's a cycle.
Hint: Apply the digit-square-sum function. If fast == slow and they are NOT 1, cycle detected → not happy. If either reaches 1, it's happy.

MEDIUM:

Problem 1 — Reorder List
Difficulty: Medium
Why this pattern applies: Reorder by interleaving first half and reversed second half. Step 1: find middle (fast & slow). Step 2: reverse second half. Step 3: merge. Fast & slow is the first step.
Hint: Find middle with fast/slow. Reverse the second half starting from middle.next. Then merge the two halves alternately.

Problem 2 — Palindrome Linked List
Difficulty: Medium
Why this pattern applies: Find middle (fast & slow), reverse second half, compare both halves. The middle-finding step is pure fast & slow pattern.
Hint: Use fast/slow to find middle. Reverse from middle onward. Compare node by node from head and reversed tail simultaneously.

HARD:

Problem 1 — Linked List Cycle II (extended)
Difficulty: Medium-Hard
Why this pattern applies: Direct application — detect cycle AND return the entry node. This is the full Floyd's algorithm with phase 2.
Hint: Phase 1: detect meeting point. Phase 2: reset slow to head, advance both 1 step/tick. Meeting point = cycle start.

Problem 2 — Find the Smallest Letter Greater Than Target (Fast & Slow on Circular Array)
Difficulty: Hard (conceptual)
Why this pattern applies: Circular structures (like circular linked lists) where you need to detect position or wrap-around — modeled as a cycle detection problem with adapted fast/slow logic.
Hint: Model the circular structure as a linked list where the last element points back to the first. Apply fast/slow cycle detection principles.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — FAST & SLOW POINTERS

Pattern Purpose:
  Use two pointers at different speeds to detect cycles, find midpoints, and identify cycle entry points in linked lists — all in O(1) space.

Recognition Clues:
  • Linked list + "cycle" / "loop" / "circular"
  • Find middle of linked list
  • "Happy number" (digit manipulation cycle)
  • "Find duplicate" in array with values in [1,n] (implicit linked list)
  • Palindrome linked list (middle needed)

Common Use Cases:
  • Linked List Cycle Detection (hasCycle)
  • Find Cycle Start (detectCycleStart)
  • Find Middle of Linked List
  • Happy Number
  • Find Duplicate Number (Floyd on array)
  • Palindrome Linked List

Complexity:
  Time:  O(n) — both phases are linear
  Space: O(1) — only two pointer variables

Key Takeaways:
  1. SPEED RATIO: fast moves 2x, slow moves 1x — this guarantees meeting inside any cycle
  2. CYCLE START TRICK: after meeting, reset ONE pointer to head, move BOTH at speed 1 → they meet at cycle start
  3. ARRAY AS LINKED LIST: values-as-pointers transforms array duplicate problems into cycle detection
  4. FIND MIDDLE: when fast reaches end (null or null.next), slow is at the middle
  5. NO HASH SET NEEDED: the entire power is O(1) space — always emphasize this in interviews`,
      },
    ],
  },

  // ============================================================
  // 5. BINARY SEARCH
  // ============================================================
  pat_binary_search: {
    title: 'Binary Search',
    why: 'Binary Search is the fundamental O(log n) search algorithm. Beyond simple sorted array lookup, it applies to rotated arrays, 2D matrices, and any monotone search space. Every interview tests it — knowing the exact loop invariant and boundary conditions is essential.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
Binary Search repeatedly halves a sorted search space to find a target. It maintains a left and right boundary and narrows them based on whether the middle element is less than, equal to, or greater than the target.

WHY DOES IT EXIST?
Linear search on n=1,000,000 elements: up to 1 million comparisons. Binary search: at most 20 comparisons (log₂(1,000,000) ≈ 20). When data is sorted, it's wasteful not to exploit that order.

WHAT PROBLEM DOES IT SOLVE?
  • Find an element in a sorted array
  • Find first/last occurrence of a value
  • Find insertion position
  • Search in a rotated sorted array
  • Search in a 2D matrix
  • Find peak element
  • Binary search on answer (separate pattern, covered next)

REAL-WORLD ANALOGY:
Guessing a number between 1 and 100. If you guess 50 and are told "too high", you instantly eliminate all 51–100. Guess 25 next. Each guess halves the remaining possibilities. After 7 guesses max, you find any number in 1–100. This is binary search.

Dictionary lookup: you open to the middle. If your word comes before the middle word alphabetically, you search the left half. Otherwise, right half. You never flip through every page.`,
        ascii: `Binary Search on [1,3,5,7,9,11,13], target=7:

  [1, 3, 5, 7, 9, 11, 13]
   L           M           R     mid=6 (val=7)? val==target → FOUND at index 3!

  Longer example, target=11:
  L=0, R=6, mid=3 (val=7). 7 < 11 → search right. L=4
  L=4, R=6, mid=5 (val=11). 11 == 11 → FOUND at index 5!

  Search space halves each step:
  7 elements → 4 → 2 → 1 → found
  Only 3 comparisons for 7 elements.
  For n=1M: only 20 comparisons.`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • The array is SORTED (ascending or descending)
  • You need to search for a target efficiently
  • "Find first/last position of..."
  • The search space is monotone (can be halved each step)
  • Rotated sorted array
  • "Minimum number of X such that condition holds" (binary search on answer)

TYPICAL PROBLEM STATEMENTS:
  • "Search in a sorted array for target"
  • "Find first and last position of element in sorted array"
  • "Search in rotated sorted array"
  • "Find minimum in rotated sorted array"
  • "Find peak element in array"
  • "Search a 2D matrix"

KEYWORDS:
  sorted, search, target, find position, rotated, log n,
  first/last occurrence, lower bound, upper bound, insert position

WHEN NOT TO USE:
  ✗ Array is unsorted and can't be sorted (use linear scan or hash map)
  ✗ Need to find all occurrences (use linear scan after finding one)
  ✗ Problem needs O(1) lookup (use hash map)
  ✗ Data structure is a linked list (can't access middle in O(1))`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
Maintain an invariant: the answer always lies within [left, right]. Each comparison eliminates half the search space. When left and right converge, you have your answer.

BRUTE FORCE:
  Linear scan from left to right: O(n). Simple but wasteful on sorted arrays.

HOW BINARY SEARCH IMPROVES IT:
  Each step, look at the middle. If target < middle, it can only be in the left half. If target > middle, only in the right half. Eliminate half the space per step → O(log n).

THREE TEMPLATES (very important to know all three):

TEMPLATE 1 — Basic (exact match):
  while left <= right:
    mid = (left+right)/2
    if arr[mid] == target: return mid
    elif arr[mid] < target: left = mid+1
    else: right = mid-1
  return -1

TEMPLATE 2 — Left boundary (first occurrence / lower bound):
  while left < right:
    mid = (left+right)/2
    if arr[mid] < target: left = mid+1
    else: right = mid    ← notice: right = mid, not mid-1
  return left  ← check arr[left]==target

TEMPLATE 3 — Right boundary (last occurrence / upper bound):
  while left < right:
    mid = (left+right+1)/2  ← ceiling to avoid infinite loop
    if arr[mid] > target: right = mid-1
    else: left = mid
  return left`,
        ascii: `Template 1 — Basic Search:
  L──────M──────R
         ↓
    arr[M] < target → L = M+1
    arr[M] > target → R = M-1
    arr[M] == target → FOUND

Template 2 — Left Boundary (first occurrence of 5):
  arr = [1, 3, 5, 5, 5, 7, 9]
  
  L=0,R=6, mid=3 (arr[3]=5). 5 >= target(5) → R=3
  L=0,R=3, mid=1 (arr[1]=3). 3 < 5 → L=2
  L=2,R=3, mid=2 (arr[2]=5). 5 >= 5 → R=2
  L=R=2 → stop → arr[2]=5 is first occurrence ✓

Template 3 — Right Boundary (last occurrence of 5):
  arr = [1, 3, 5, 5, 5, 7, 9]
  
  L=0,R=6, mid=3 (arr[3]=5). 5 <= target(5) → L=3 (ceiling mid used)
  L=3,R=6, mid=5 (arr[5]=7). 7 > 5 → R=4
  L=3,R=4, mid=4 (arr[4]=5). 5 <= 5 → L=4
  L=R=4 → stop → arr[4]=5 is last occurrence ✓`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Search in Rotated Sorted Array
arr = [4,5,6,7,0,1,2], target=0

The trick: one half is always sorted. Determine which half, then decide.

L=0,R=6, mid=3 (val=7).
  Is left half [4..7] sorted? Yes (arr[L]=4 ≤ arr[mid]=7).
  Is target(0) in [4..7]? No (0 < 4 or 0 > 7) → search right half. L=4.

L=4,R=6, mid=5 (val=1).
  Is left half [0..1] sorted? Yes (arr[L]=0 ≤ arr[mid]=1).
  Is target(0) in [0..1]? Yes (0 >= 0 AND 0 <= 1) → search left half. R=5.

L=4,R=5, mid=4 (val=0).
  arr[mid]=0 == target(0) → FOUND at index 4!

KEY INSIGHT: In a rotated array, exactly one of the two halves is always guaranteed to be sorted. Use that fact to determine which half to search next.`,
        ascii: `Diagram 1 — Standard Binary Search Convergence:

  [1, 3, 5, 7, 9, 11, 13]  target=9
   L              M      R  → mid=6(val=7) < 9 → L=M+1=4
               L  M   R     → mid=5(val=9) == 9 → FOUND

Diagram 2 — Rotated Array Logic:

  [4, 5, 6, 7 | 0, 1, 2]   target=0
   L       M          R    mid=3(val=7)
   ├── SORTED ──┤           arr[L]=4 ≤ arr[mid]=7 → left sorted
                             target 0 NOT in [4,7] → go right
                   L  M  R  mid=5(val=1)
                   ├─SORT─┤  arr[L]=0 ≤ arr[mid]=1 → left sorted
                             target 0 IS in [0,1] → go left
                   L=R=mid  arr[mid]=0 == 0 → FOUND ✓

Diagram 3 — Left vs Right Boundary Search:

  arr = [2, 2, 3, 3, 3, 4, 4]  Find range of 3s

  LEFT boundary search → narrows to leftmost 3 (index 2)
  RIGHT boundary search → narrows to rightmost 3 (index 4)
  Range = [2, 4]`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(log n)
  Each iteration eliminates half the search space.
  After k iterations, search space = n / 2^k.
  When n / 2^k = 1 → k = log₂(n).
  So at most log₂(n) iterations → O(log n).

SPACE COMPLEXITY: O(1)
  Iterative binary search uses only constant extra variables (left, right, mid).
  Recursive binary search: O(log n) call stack. Always prefer iterative in interviews.

PRACTICAL NUMBERS:
  n = 1,000          → at most 10 comparisons
  n = 1,000,000      → at most 20 comparisons
  n = 1,000,000,000  → at most 30 comparisons
  This is why binary search feels "magical" — it handles enormous inputs trivially.

COMMON PITFALLS:
  1. Integer overflow: use mid = left + (right-left)/2, NOT (left+right)/2
     (left+right can overflow for large indices in some languages)
  2. Off-by-one: carefully choose left=mid+1 vs left=mid, right=mid-1 vs right=mid
     based on whether you want strict or non-strict boundaries
  3. Infinite loop: in Template 3 (right boundary), use ceiling mid = (L+R+1)/2
     to avoid left=mid→left never changes when L+1=R`,
      },
      {
        name: '6. Solved Easy — Binary Search (Classic)',
        body: `PROBLEM STATEMENT:
Given a sorted array of integers nums and a target integer, return the index of target in nums, or -1 if it does not exist.
Example: nums=[-1,0,3,5,9,12], target=9 → 4
Example: nums=[-1,0,3,5,9,12], target=2 → -1

WHY THIS PATTERN FITS:
The array is sorted and we need to find a specific value. This is the textbook binary search scenario — exact template 1.

PATTERN RECOGNITION PROCESS:
  1. Sorted array ✓
  2. Find exact target ✓
  3. Return index or -1 ✓
  → Template 1: basic binary search with left <= right.

VISUAL WALKTHROUGH:
  nums=[-1,0,3,5,9,12], target=9
  L=0,R=5. mid=2(val=3). 3<9 → L=3
  L=3,R=5. mid=4(val=9). 9==9 → return 4 ✓`,
        ascii: `  [-1, 0, 3, 5,  9, 12]
    0  1  2  3   4   5     target=9

  Step 1: L=0,R=5, mid=2, val=3.  3<9  → L=3
  Step 2: L=3,R=5, mid=4, val=9.  9==9 → FOUND at 4 ✓

  Not found (target=2):
  Step 1: L=0,R=5, mid=2, val=3.  3>2  → R=1
  Step 2: L=0,R=1, mid=0, val=-1. -1<2 → L=1
  Step 3: L=1,R=1, mid=1, val=0.  0<2  → L=2
  L(2) > R(1) → return -1`,
      },
      {
        name: '6b. Pseudocode — Classic Binary Search',
        body: `DRY RUN:
  nums=[-1,0,3,5,9,12], target=12
  L=0,R=5. mid=2(val=3). 3<12 → L=3
  L=3,R=5. mid=4(val=9). 9<12 → L=5
  L=5,R=5. mid=5(val=12). 12==12 → return 5 ✓

COMPLEXITY: Time O(log n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function binarySearch(nums, target):
    left = 0
    right = length(nums) - 1

    while left <= right:
        mid = left + (right - left) / 2   // avoid overflow

        if nums[mid] == target:
            return mid
        else if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1   // target not found`,
      },
      {
        name: '7. Solved Medium — Search in Rotated Sorted Array',
        body: `PROBLEM STATEMENT:
A sorted array was rotated at some unknown pivot. Given the array and a target, return the index of target or -1.
Example: nums=[4,5,6,7,0,1,2], target=0 → 4
Example: nums=[4,5,6,7,0,1,2], target=3 → -1

WHY THIS PATTERN FITS:
Even though the array is rotated, binary search still works because one of the two halves defined by mid is ALWAYS sorted. We use that to determine which half to search next.

PATTERN RECOGNITION PROCESS:
  1. Sorted (but rotated) array ✓
  2. Find target ✓
  3. Need O(log n) ✓
  → Modified binary search exploiting "one half is always sorted."

VISUAL WALKTHROUGH (from earlier detailed walkthrough):
  arr=[4,5,6,7,0,1,2], target=0
  Step 1: L=0,R=6,mid=3(val=7). Left [4..7] is sorted. 0∉[4,7] → right. L=4
  Step 2: L=4,R=6,mid=5(val=1). Left [0..1] sorted. 0∈[0,1] → left. R=5
  Step 3: L=4,R=5,mid=4(val=0). 0==0 → return 4 ✓`,
        ascii: `  [4, 5, 6, 7, 0, 1, 2]   target=0
   0  1  2  3  4  5  6

  Step 1: mid=3(7). arr[L]=4≤arr[mid]=7 → LEFT half sorted [4,5,6,7]
          target=0 not in [4,7] → search RIGHT half. L=4.

  Step 2: mid=5(1). arr[L]=0≤arr[mid]=1 → LEFT half sorted [0,1]
          target=0 IS in [0,1] → search LEFT half. R=5.

  Step 3: mid=4(0). arr[mid]=0 == target → FOUND at index 4 ✓

Decision tree for rotated binary search:

  If arr[L] ≤ arr[mid] (left half sorted):
    If target in [arr[L], arr[mid]] → search LEFT
    Else → search RIGHT
  Else (right half sorted):
    If target in [arr[mid], arr[R]] → search RIGHT
    Else → search LEFT`,
      },
      {
        name: '7b. Pseudocode — Rotated Binary Search',
        body: `DRY RUN (target=3, not present):
  arr=[4,5,6,7,0,1,2]
  L=0,R=6,mid=3(7). Left sorted [4,7]. 3∉[4,7] → search right. L=4
  L=4,R=6,mid=5(1). Left sorted [0,1]. 3∉[0,1] → search right. L=6
  L=6,R=6,mid=6(2). Left sorted [2,2]. 3∉[2,2] → search right. L=7
  L(7)>R(6) → return -1 ✓

COMPLEXITY: Time O(log n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function searchRotated(nums, target):
    left = 0
    right = length(nums) - 1

    while left <= right:
        mid = left + (right - left) / 2

        if nums[mid] == target:
            return mid

        // Check which half is sorted
        if nums[left] <= nums[mid]:   // left half is sorted
            if nums[left] <= target AND target < nums[mid]:
                right = mid - 1      // target in left half
            else:
                left = mid + 1       // target in right half
        else:                         // right half is sorted
            if nums[mid] < target AND target <= nums[right]:
                left = mid + 1       // target in right half
            else:
                right = mid - 1      // target in left half

    return -1`,
      },
      {
        name: '8. Solved Hard — Find Minimum in Rotated Sorted Array II (with duplicates)',
        body: `PROBLEM STATEMENT:
Given a rotated sorted array that may contain duplicates, find the minimum element.
Example: nums=[2,2,2,0,1] → 0
Example: nums=[1,3,5] → 1 (not rotated)

WHY THIS PATTERN FITS:
The minimum is at the rotation point. Binary search can find it in O(log n) on average. Duplicates complicate things: when arr[mid]==arr[right], we can't tell which half the minimum is in — we must fall back to linear shrink for that step.

PATTERN RECOGNITION PROCESS:
  1. Rotated sorted array ✓
  2. Find minimum (rotation point) ✓
  3. Duplicates allowed → need special handling ✓
  → Modified binary search comparing mid vs right (not left), with duplicate fallback.

VISUAL WALKTHROUGH:
  nums = [2, 2, 2, 0, 1]
  
  L=0,R=4. mid=2(val=2).
    arr[mid]=2 == arr[R]=1? No. arr[mid]=2 > arr[R]=1 → min in right half. L=3
  L=3,R=4. mid=3(val=0).
    arr[mid]=0 < arr[R]=1 → min in left half (including mid). R=3
  L=R=3. nums[3]=0 → minimum = 0 ✓

  Duplicate case: nums=[2,2,2,2,0,2]
  L=0,R=5. mid=2(val=2). arr[mid]=2 == arr[R]=2 → can't decide → R-- (shrink by 1)
  L=0,R=4. mid=2(val=2). arr[mid]=2 < arr[R]=0? No. arr[mid]=2 > arr[R]=0 → L=3
  L=3,R=4. mid=3(val=2). arr[mid]=2 > arr[R]=0 → L=4
  L=R=4. nums[4]=0 → minimum = 0 ✓`,
        ascii: `Compare mid with RIGHT (not left) to find rotation:

  Case 1: arr[mid] > arr[right]
    Rotation point is in RIGHT half → L = mid+1

  Case 2: arr[mid] < arr[right]
    Rotation point is in LEFT half (or mid is the min) → R = mid

  Case 3: arr[mid] == arr[right]  (DUPLICATE case)
    Can't determine which half → R-- (safe: we only lose a duplicate)

  [2, 2, 2, 0, 1]
   L        M  R    → arr[M]=2 > arr[R]=1 → min in right, L=M+1=4
               L=R  → nums[4]=1... wait
  
  Retrace: L=0,R=4,mid=2(val=2).
  arr[mid]=2 > arr[R]=1 → rotation in right → L=3.
  L=3,R=4,mid=3(val=0). arr[mid]=0 < arr[R]=1 → R=mid=3.
  L=R=3 → nums[3]=0 ← minimum`,
      },
      {
        name: '8b. Pseudocode — Find Minimum with Duplicates',
        body: `COMPLEXITY:
  Average: O(log n)
  Worst case (all duplicates): O(n) — each step only shrinks by 1
  Space: O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function findMin(nums):
    left = 0
    right = length(nums) - 1

    while left < right:
        mid = left + (right - left) / 2

        if nums[mid] > nums[right]:
            // Minimum must be in the right half
            left = mid + 1
        else if nums[mid] < nums[right]:
            // Minimum is in left half (including mid)
            right = mid
        else:
            // nums[mid] == nums[right]: can't decide, safely shrink right
            right--

    return nums[left]   // left == right → minimum element`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — First Bad Version
Difficulty: Easy
Why this pattern applies: Find the first version where isBadVersion(version)=true. The versions form a sorted boolean sequence [F,F,F,T,T,T]. Binary search for the leftmost T — template 2 (left boundary search).
Hint: Use Template 2. If isBadVersion(mid) is true, search left (R=mid). Else search right (L=mid+1). Final answer is L.

Problem 2 — Sqrt(x)
Difficulty: Easy
Why this pattern applies: Find the integer square root of x. Binary search on the answer space [0..x]: find the largest mid such that mid*mid ≤ x. Template 3 (right boundary search).
Hint: Binary search in [0, x]. mid*mid ≤ x → go right (L=mid); mid*mid > x → go left (R=mid-1).

MEDIUM:

Problem 1 — Find First and Last Position of Element
Difficulty: Medium
Why this pattern applies: Find leftmost and rightmost occurrence in sorted array. Two binary searches — one for lower bound (Template 2) and one for upper bound (Template 3).
Hint: Run Template 2 for first occurrence. Run Template 3 for last occurrence. If first > last or not found, return [-1,-1].

Problem 2 — Peak Index in a Mountain Array
Difficulty: Medium
Why this pattern applies: Find the peak of a mountain array (increases then decreases). Binary search: if arr[mid] < arr[mid+1], peak is to the right; otherwise it's at mid or to the left.
Hint: Compare arr[mid] with arr[mid+1]. If arr[mid] < arr[mid+1], set L=mid+1. Otherwise R=mid. When L==R, that's the peak.

HARD:

Problem 1 — Median of Two Sorted Arrays
Difficulty: Hard
Why this pattern applies: Binary search on the partition point of the smaller array. For each partition, check if it's a valid split (max of left halves ≤ min of right halves). O(log(min(m,n))).
Hint: Binary search the smaller array's partition [0..m]. For partition p1 in array1, p2=(m+n+1)/2-p1 in array2. Valid when maxLeft1 ≤ minRight2 AND maxLeft2 ≤ minRight1.

Problem 2 — Split Array Largest Sum
Difficulty: Hard (Binary Search on Answer)
Why this pattern applies: Minimize the largest sum among m subarrays. Binary search on the answer space [max(arr), sum(arr)]. For each candidate answer, check if k or fewer subarrays suffice.
Hint: The answer lies in [max(arr), sum(arr)]. For mid, greedily partition: how many subarrays needed if max sum per subarray = mid? If ≤ k subarrays → valid → search lower half.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — BINARY SEARCH

Pattern Purpose:
  Eliminate half the search space per step to find a target or boundary in O(log n) on any sorted or monotone space.

Recognition Clues:
  • Sorted array, search for target or position
  • "Find first/last occurrence"
  • Rotated sorted array
  • Find peak/minimum/maximum with monotone property
  • O(log n) required

Common Use Cases:
  • Classic search in sorted array
  • First/last position (lower/upper bound)
  • Search in rotated sorted array
  • Find minimum in rotated array
  • Sqrt(x), peak element
  • Median of two sorted arrays

Complexity:
  Time:  O(log n) — halve the search space each step
  Space: O(1) iterative, O(log n) recursive

Key Takeaways:
  1. THREE TEMPLATES: exact match (≤), left boundary (<), right boundary (< with ceiling mid)
  2. OVERFLOW: always use mid = L + (R-L)/2, not (L+R)/2
  3. ROTATED ARRAY: one half is ALWAYS sorted — use that to decide which half to search
  4. COMPARE WITH RIGHT: for finding minimum in rotated array, compare mid with right (not left)
  5. DUPLICATES: when arr[mid]==arr[right], you can't decide → fall back to R-- (costs O(n) worst case)`,
      },
    ],
  },

  // ============================================================
  // 6. BINARY SEARCH ON ANSWER
  // ============================================================
  pat_bs_on_answer: {
    title: 'Binary Search on Answer',
    why: 'Binary Search on Answer is the advanced, powerful form of binary search where instead of searching in the input array, you search the ANSWER SPACE. Whenever a problem asks "minimize the maximum" or "maximize the minimum" or "what is the smallest X such that a condition holds", this pattern applies.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
Instead of searching for a value IN the array, you binary search on the possible ANSWERS themselves. You define a range of possible answers [lo, hi], and for each candidate answer (mid), you check with a "feasibility function" whether that answer is achievable. The search narrows down to the optimal answer.

WHY DOES IT EXIST?
Many optimization problems have a monotone property: if an answer X is achievable, then any answer worse than X is also achievable. This means "can we achieve answer X?" forms a sorted boolean sequence [T,T,T,F,F,F] or [F,F,F,T,T,T]. Binary search finds the boundary in O(log(range)) × O(check) time.

WHAT PROBLEM DOES IT SOLVE?
  • "What is the minimum capacity to ship packages in D days?"
  • "What is the minimum speed to eat all bananas in H hours?"
  • "What is the smallest number of days to complete all tasks with k workers?"
  • "What is the maximum minimum distance between k elements?"
  • "Split array: minimize the largest sum among m subarrays"
  • "Minimize time taken to complete all jobs assigned to k workers"

REAL-WORLD ANALOGY:
Imagine you're trying to find the minimum monthly salary that lets you afford a specific apartment. You know salaries range from $1 to $1,000,000. You don't check each value — you guess $500,000. Can you afford it? If yes, try lower ($250,000). If no, try higher ($750,000). Each guess halves the range. The answer converges in 20 guesses — that's binary search on the answer space.`,
        ascii: `Answer Space Binary Search:

  Can achieve X?  → forms a MONOTONE boolean sequence

  [F, F, F, F, T, T, T, T]
   lo             mid      hi
  
  If check(mid) == True  → answer could be mid or lower → hi = mid
  If check(mid) == False → need to go higher → lo = mid + 1
  
  Final answer: lo (smallest X where check(X) == True)

  OR reversed:
  [T, T, T, T, F, F, F, F]  → largest X where check(X) == True
  → Binary search for the right boundary`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Minimize the maximum..."
  • "Maximize the minimum..."
  • "What is the minimum X such that..."
  • "What is the maximum X such that..."
  • "Can we do this in D days/steps/workers?"
  • The answer is a numerical value with a natural range
  • Feasibility can be checked in O(n) or O(n log n)

TYPICAL PROBLEM STATEMENTS:
  • "Minimum days to complete jobs with k workers"
  • "Koko eating bananas: minimum speed to finish in H hours"
  • "Ship packages in D days: minimum weight capacity"
  • "Divide array into k parts to minimize the largest sum"
  • "Maximum minimum distance between k selected points"
  • "Minimum number of operations to make array non-decreasing"

KEYWORDS:
  minimize, maximize, minimum capacity, maximum speed,
  at most k workers/days, feasible, optimal, answer range

THE TWO-STEP APPROACH:
  Step 1: Define the answer range [lo, hi].
    lo = minimum possible answer (often max(arr) or 0)
    hi = maximum possible answer (often sum(arr) or n*max)
  
  Step 2: Write the feasibility check function.
    check(mid): "Is it possible to achieve answer = mid?"
    This function must be O(n) or O(n log n).

WHEN NOT TO USE:
  ✗ Answer space is not monotone (feasibility doesn't have a single boundary)
  ✗ Can't write a fast feasibility function
  ✗ Answer is not a simple numerical value with clear bounds`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
Define a predicate P(x): "Is answer ≤ x achievable?"
If P(x) is monotone (once true, always true for larger x), binary search finds the smallest x where P(x) is true in O(log(hi-lo)) checks.

THE FEASIBILITY FUNCTION IS EVERYTHING:
The binary search loop itself is standard. The whole challenge is designing the feasibility check. Ask yourself: "Given this candidate answer mid, can I verify feasibility in O(n)?"

BRUTE FORCE:
  Check every possible answer from lo to hi. O((hi-lo) × check_time).
  If range is 10^9 and check is O(n): 10^9 × n operations — too slow.

HOW THIS PATTERN IMPROVES IT:
  log₂(10^9) ≈ 30. So only 30 × O(n) = O(30n) = O(n) effectively.
  A billion candidates reduced to 30 checks.

DESIGNING THE ANSWER RANGE [lo, hi]:
  lo: the smallest possible answer (lower bound that CANNOT be beaten)
    e.g., for "ship packages" → at least max(packages) (ship heaviest package)
  hi: the largest possible answer (upper bound that ALWAYS works)
    e.g., for "ship packages" → sum(packages) (ship all in one day)`,
        ascii: `Template for Binary Search on Answer:

  lo = minimum_possible_answer   (always feasible at hi)
  hi = maximum_possible_answer   (always feasible)

  while lo < hi:
    mid = lo + (hi - lo) / 2

    if check(mid):        // mid is feasible
      hi = mid            // try smaller
    else:
      lo = mid + 1        // need bigger

  return lo               // smallest feasible answer

Example: "Ship packages in D days"
  lo = max(packages)    → must carry at least heaviest package
  hi = sum(packages)    → can carry all in 1 day
  check(mid): Can we ship all packages with capacity=mid in D days?
              Greedy: fill each day as much as possible.`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Koko Eating Bananas
piles=[3,6,7,11], H=8 hours. Find minimum eating speed k.

Answer range: lo=1 (eat 1 banana/hour), hi=11 (eat entire pile in 1 hour)
Feasibility check(k): total hours = sum(ceil(pile/k) for each pile). Is it ≤ H?

lo=1,hi=11. mid=6. check(6):
  ceil(3/6)+ceil(6/6)+ceil(7/6)+ceil(11/6) = 1+1+2+2 = 6 ≤ 8 → feasible
  hi = 6.

lo=1,hi=6. mid=3. check(3):
  ceil(3/3)+ceil(6/3)+ceil(7/3)+ceil(11/3) = 1+2+3+4 = 10 > 8 → not feasible
  lo = 4.

lo=4,hi=6. mid=5. check(5):
  ceil(3/5)+ceil(6/5)+ceil(7/5)+ceil(11/5) = 1+2+2+3 = 8 ≤ 8 → feasible
  hi = 5.

lo=4,hi=5. mid=4. check(4):
  ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1+2+2+3 = 8 ≤ 8 → feasible
  hi = 4.

lo=4,hi=4. STOP. Answer = 4.`,
        ascii: `Diagram 1 — Answer Space:

  Speed k:  1  2  3  4  5  6  7  8  9  10  11
  Feasible: F  F  F  T  T  T  T  T  T   T   T
                     ↑
                 ANSWER = 4 (first True)

Diagram 2 — Binary Search on This Space:

  lo=1, hi=11
  mid=6 → check(6)=T → hi=6
  mid=3 → check(3)=F → lo=4
  mid=5 → check(5)=T → hi=5
  mid=4 → check(4)=T → hi=4
  lo==hi==4 → DONE

Diagram 3 — Feasibility Check Greedy Logic (for Ship Packages):

  capacity = mid
  days_needed = 1, current_load = 0

  for each package:
    if current_load + package <= capacity:
      current_load += package
    else:
      days_needed++        // start new day
      current_load = package

  return days_needed <= D`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n × log(hi - lo))
  Binary search on answer space: log(hi - lo) iterations.
  Each iteration calls the feasibility check: O(n) for most problems.
  Total: O(n log(hi - lo)).

  For "Ship Packages": hi - lo = sum(piles) - max(piles) ≤ n × max_pile.
  Iterations ≈ log(n × max_pile).
  Total: O(n × log(n × max_pile)).

SPACE COMPLEXITY: O(1)
  No extra data structures needed beyond the input array. Just lo, hi, mid, and loop variables in the feasibility function.

THE POWER OF LOG:
  Brute force: try all O(hi-lo) possible answers × O(n) check = O(n × (hi-lo)).
  Binary search: O(n × log(hi-lo)). For hi-lo = 10^9: 10^9 vs 30. Massive difference.

COMMON PATTERNS FOR [lo, hi]:
  Problem type                     lo              hi
  ─────────────────────────────────────────────────────
  Minimize capacity (k workers)    max(arr)        sum(arr)
  Minimize days                    1               n*max
  Maximum minimum distance         1               (max-min)/(k-1)
  Minimize largest sum             max(arr)        sum(arr)
  ─────────────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — First Bad Version',
        body: `PROBLEM STATEMENT:
You have n versions [1..n]. Once a version is bad, all subsequent versions are also bad. Given isBadVersion(version) API, find the first bad version with minimum API calls.
Example: n=5, bad=4. isBadVersion(3)=false, isBadVersion(5)=true → return 4.

WHY THIS PATTERN FITS:
The "answer space" is the version numbers 1..n. The predicate "is bad?" is monotone: [F,F,F,T,T,...,T]. We binary search for the first T — classic binary search on answer.

PATTERN RECOGNITION PROCESS:
  1. Numerical range 1..n ✓
  2. Monotone predicate (isBadVersion) ✓
  3. Find FIRST true value ✓
  → Binary search on answer (left boundary search).

VISUAL WALKTHROUGH:
  n=5, bad=4.
  Versions: [1, 2, 3, 4, 5]
  Bad?:     [F, F, F, T, T]
  lo=1,hi=5. mid=3. isBadVersion(3)=F → lo=4
  lo=4,hi=5. mid=4. isBadVersion(4)=T → hi=4
  lo=4,hi=4. STOP → return 4 ✓`,
        ascii: `  Version:  1   2   3   4   5
  Bad?:     F   F   F   T   T

  lo=1, hi=5
  mid=3 → F → lo = 4    (first bad must be 4 or later)
  mid=4 → T → hi = 4    (first bad could be 4 or earlier; 4 is bad, so hi=4)
  lo==hi==4 → answer = 4`,
      },
      {
        name: '6b. Pseudocode — First Bad Version',
        body: `DRY RUN: n=10, bad=7. Versions 7..10 are bad.
  lo=1,hi=10. mid=5. bad(5)=F → lo=6
  lo=6,hi=10. mid=8. bad(8)=T → hi=8
  lo=6,hi=8. mid=7. bad(7)=T → hi=7
  lo=6,hi=7. mid=6. bad(6)=F → lo=7
  lo=7,hi=7. STOP → return 7 ✓

COMPLEXITY: Time O(log n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function firstBadVersion(n):
    lo = 1
    hi = n

    while lo < hi:
        mid = lo + (hi - lo) / 2

        if isBadVersion(mid):
            hi = mid        // first bad could be at mid or before
        else:
            lo = mid + 1    // mid is good, first bad is after mid

    return lo   // lo == hi == first bad version`,
      },
      {
        name: '7. Solved Medium — Koko Eating Bananas',
        body: `PROBLEM STATEMENT:
Koko has piles of bananas and H hours. She eats at a fixed speed k bananas/hour (one pile per hour, eating all k or finishing the pile). Find the minimum k such that she finishes all piles in H hours.
Example: piles=[3,6,7,11], H=8 → 4

WHY THIS PATTERN FITS:
The answer is k ∈ [1, max(piles)]. For any k, we can check feasibility in O(n). As k increases, feasibility only gets easier (never goes from feasible back to infeasible). Monotone → binary search on answer.

PATTERN RECOGNITION PROCESS:
  1. "Minimum speed / capacity / rate" ✓
  2. Can check feasibility for any candidate in O(n) ✓
  3. Monotone property ✓
  → Binary search on answer with greedy check.

VISUAL WALKTHROUGH: (already shown in section 4)
  lo=1, hi=11. Answer found to be 4.
  check(4): hours = ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4)=1+2+2+3=8 ≤ H=8 ✓`,
        ascii: `Feasibility check for k=4:

  pile=3:  ceil(3/4)  = 1 hour
  pile=6:  ceil(6/4)  = 2 hours
  pile=7:  ceil(7/4)  = 2 hours
  pile=11: ceil(11/4) = 3 hours
  Total: 1+2+2+3 = 8 hours ≤ H=8 ✓ → feasible

Feasibility check for k=3:
  pile=3:  ceil(3/3)  = 1
  pile=6:  ceil(6/3)  = 2
  pile=7:  ceil(7/3)  = 3
  pile=11: ceil(11/3) = 4
  Total: 1+2+3+4 = 10 > H=8 ✗ → not feasible

Binary search narrows [1,11] to answer=4 in log(11)≈4 steps.`,
      },
      {
        name: '7b. Pseudocode — Koko Eating Bananas',
        body: `DRY RUN: piles=[3,6,7,11], H=8
  lo=1,hi=11
  mid=6: check=6≤8 → T → hi=6
  mid=3: check=10>8 → F → lo=4
  mid=5: check=8≤8 → T → hi=5
  mid=4: check=8≤8 → T → hi=4
  lo=hi=4 → answer=4 ✓

COMPLEXITY: Time O(n × log(max(piles))), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function minEatingSpeed(piles, H):
    lo = 1
    hi = max(piles)

    while lo < hi:
        mid = lo + (hi - lo) / 2

        if canFinish(piles, mid, H):
            hi = mid        // mid is feasible, try smaller
        else:
            lo = mid + 1    // mid is too slow, need faster

    return lo

function canFinish(piles, speed, H):
    hours = 0
    for each pile in piles:
        hours += ceiling(pile / speed)
    return hours <= H`,
      },
      {
        name: '8. Solved Hard — Minimize Maximum Workload',
        body: `PROBLEM STATEMENT:
You have k workers and n jobs with integer durations. Assign all jobs to workers (each job to exactly one worker, jobs are contiguous — can't split a job). Minimize the maximum total workload among all workers.
Also known as: "Split Array Largest Sum" — split array into k subarrays to minimize the largest subarray sum.
Example: nums=[7,2,5,10,8], k=2 → 18  (split: [7,2,5] sum=14, [10,8] sum=18; min-max=18)

WHY THIS PATTERN FITS:
Binary search on the answer (maximum allowed sum per subarray). The feasibility function checks: "Can we split into ≤ k subarrays each with sum ≤ mid?" This is a greedy check. Monotone property holds: easier with larger mid.

PATTERN RECOGNITION PROCESS:
  1. "Minimize the maximum" ✓
  2. Answer range: [max(arr), sum(arr)] ✓
  3. Greedy feasibility check in O(n) ✓
  → Binary search on answer.

VISUAL WALKTHROUGH:
  nums=[7,2,5,10,8], k=2
  lo=10(max), hi=32(sum)
  
  mid=21: check(21) — greedily assign:
    [7,2,5] sum=14≤21, then [10,8] sum=18≤21. 2 subarrays ≤ k=2 → feasible. hi=21
  
  mid=15: check(15):
    [7,2,5]=14≤15, then [10] alone (10≤15, add 8 → 18>15 → new group), [8]=8.
    3 subarrays > k=2 → NOT feasible. lo=16
  
  mid=18: check(18):
    [7,2,5]=14≤18, add 10 → 24>18 → new group; [10,8]=18≤18. 2 groups ≤ 2 → feasible. hi=18
  
  mid=17: check(17):
    [7,2,5]=14≤17, add 10 → 24>17 → new group; [10,8]=18>17 → new group; [8]=8. 3 groups > 2 → NOT feasible. lo=18
  
  lo=hi=18 → answer=18 ✓`,
        ascii: `Answer space: [max=10, sum=32]

  Feasible? [10..17]=F, [18..32]=T
                         ↑
                    ANSWER = 18

  Greedy check for capacity=18 on [7,2,5,10,8]:

  Group 1: 7 → 7+2=9 → 9+5=14 → 14+10=24>18! → close group at 14, start new.
  Group 2: 10 → 10+8=18 ≤ 18 → include.
  Total groups = 2 ≤ k=2 → FEASIBLE ✓

  Greedy check for capacity=17:
  Group 1: 7→9→14 → 14+10=24>17 → close at 14.
  Group 2: 10 → 10+8=18>17 → close at 10.
  Group 3: 8.
  Total groups = 3 > k=2 → NOT FEASIBLE ✗`,
      },
      {
        name: '8b. Pseudocode — Split Array Largest Sum',
        body: `COMPLEXITY:
  Binary search: O(log(sum - max)) iterations
  Each check: O(n) greedy scan
  Total: O(n × log(sum(nums)))

Space: O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function splitArray(nums, k):
    lo = max(nums)         // must be at least the max element
    hi = sum(nums)         // at most sum (all in one group)

    while lo < hi:
        mid = lo + (hi - lo) / 2

        if canSplit(nums, k, mid):
            hi = mid       // mid is feasible, try smaller
        else:
            lo = mid + 1   // need larger capacity

    return lo

function canSplit(nums, k, maxSum):
    groups = 1
    currentSum = 0

    for each num in nums:
        if currentSum + num > maxSum:
            groups++            // start a new group
            currentSum = num    // current element starts new group
            if groups > k:
                return false    // need too many groups
        else:
            currentSum += num

    return true`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Capacity to Ship Packages Within D Days
Difficulty: Easy-Medium
Why this pattern applies: Find minimum ship capacity to ship all packages in D days. Answer space: [max(weights), sum(weights)]. Feasibility: greedy load packages day by day.
Hint: Binary search between max(weights) and sum(weights). For each capacity mid, simulate day-by-day loading — count how many days needed. If days ≤ D → feasible.

Problem 2 — Minimized Maximum of Products Distributed to Any Store
Difficulty: Easy-Medium
Why this pattern applies: Distribute n types of products to m stores to minimize the maximum number of products assigned to any store. Binary search on the answer (max per store).
Hint: For each candidate max=mid, check if all stores can be satisfied. Total stores needed = sum(ceil(quantity[i]/mid)). If ≤ m stores → feasible.

MEDIUM:

Problem 1 — Find the Smallest Divisor Given a Threshold
Difficulty: Medium
Why this pattern applies: Find minimum divisor d such that sum(ceil(nums[i]/d)) ≤ threshold. Answer space [1, max(nums)]. Feasibility check: compute the sum for divisor=mid.
Hint: Binary search on divisor in [1, max(nums)]. For each mid, compute the ceiling-sum and compare to threshold.

Problem 2 — Maximum Number of Tasks You Can Assign
Difficulty: Medium-Hard
Why this pattern applies: Binary search on the number of tasks k that can be completed. For each k, check if the k easiest tasks can be assigned to k strongest workers (with optional pill use). Monotone: if k tasks possible, k-1 tasks also possible.
Hint: Binary search on answer k in [0, min(len(tasks), len(workers))]. Feasibility uses greedy matching with a sorted set.

HARD:

Problem 1 — Aggressive Cows (Maximum Minimum Distance)
Difficulty: Hard
Why this pattern applies: Place k cows in stalls to maximize the minimum distance between any two. Binary search on the answer (minimum distance). Feasibility: greedily place cows with at least mid distance between each.
Hint: Sort stalls. Binary search on distance [1, (max-min)/(k-1)]. For each mid, greedily place cows: place at first stall, then only at next stall ≥ previous + mid. Count placements.

Problem 2 — Minimum Time to Complete Trips
Difficulty: Hard
Why this pattern applies: Find minimum time for buses to collectively complete totalTrips trips. Each bus takes a certain time per trip. Binary search on time [1, min(time)*totalTrips]. Feasibility: in time=mid, total trips = sum(mid/time[i]).
Hint: Binary search on time. For each candidate time=mid, compute total trips all buses can complete: sum(floor(mid/time[i])). If ≥ totalTrips → feasible.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — BINARY SEARCH ON ANSWER

Pattern Purpose:
  When the answer is numerical with a monotone feasibility property, binary search the answer space in O(log(range)) × O(check) instead of O(range) × O(check).

Recognition Clues:
  • "Minimize the maximum" or "maximize the minimum"
  • "Minimum X such that condition holds"
  • Feasibility can be checked in O(n) for any candidate answer
  • Answer has clear lower and upper bounds

Common Use Cases:
  • Koko Eating Bananas
  • Ship Packages in D Days
  • Split Array Largest Sum
  • Aggressive Cows (max-min distance)
  • First Bad Version
  • Minimize Maximum Workload

Complexity:
  Time:  O(n × log(hi - lo)) — log iterations × O(n) check each
  Space: O(1)

Key Takeaways:
  1. IDENTIFY ANSWER RANGE: what are the minimum and maximum possible answers?
  2. WRITE FEASIBILITY FUNCTION: "Given candidate answer mid, is it achievable?" — must be O(n)
  3. MONOTONE IS REQUIRED: if mid is feasible, any value > mid must also be feasible (or vice versa)
  4. TEMPLATE: while lo < hi: mid = lo+(hi-lo)/2; if check(mid): hi=mid; else: lo=mid+1; return lo
  5. GREEDY CHECK: the feasibility function is usually a greedy simulation (pack greedily, count groups)`,
      },
    ],
  },

  // ============================================================
  // 7. MERGE INTERVALS
  // ============================================================
  pat_merge_intervals: {
    title: 'Merge Intervals',
    why: 'Merge Intervals is a fundamental pattern for any problem involving ranges, time slots, or overlapping segments. Mastering it unlocks scheduling, calendar, range-overlap, and interval DP problems that appear constantly in interviews.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
The Merge Intervals pattern deals with a collection of intervals (start, end) and asks you to combine overlapping intervals, find gaps, insert new intervals, or check for conflicts. The core operation: sort by start time, then greedily merge overlapping intervals in a single sweep.

WHY DOES IT EXIST?
Raw interval lists may be unsorted and overlapping. Many real-world questions — meeting rooms, event scheduling, range coverage — require knowing the "clean" non-overlapping set or finding overlaps. Sorting by start enables a single O(n) merge pass after O(n log n) sort.

WHAT PROBLEM DOES IT SOLVE?
  • Merge all overlapping intervals
  • Insert a new interval into a sorted, non-overlapping list
  • Check if a person can attend all meetings (no overlaps)
  • Find minimum number of meeting rooms needed (max simultaneous intervals)
  • Find all gaps between intervals
  • Interval list intersections

REAL-WORLD ANALOGY:
Think of TV show schedules. If show A airs 8–9pm and show B airs 8:30–9:30pm, they overlap — you can't watch both without recording. "Merging" the intervals gives you 8–9:30pm as the combined blocked time. That's what this pattern does: consolidate overlapping time slots into clean, non-overlapping blocks.`,
        ascii: `Before merge:
  [1---3]
      [2------5]
               [6---8]
                    [7-----10]
                              [12--14]

After merge:
  [1---------5]
               [6----------10]
                              [12--14]

Overlap condition:
  Interval A = [a1, a2]
  Interval B = [b1, b2]
  They overlap if: b1 <= a2  (B starts before A ends)
  Merged result: [min(a1,b1), max(a2,b2)]`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • Problem involves ranges, intervals, or time slots
  • "Overlapping intervals", "merge ranges", "schedule conflicts"
  • "Meeting rooms" — do meetings overlap?
  • "Insert interval into sorted list"
  • "Find gaps in coverage"
  • Intervals have start and end points

TYPICAL PROBLEM STATEMENTS:
  • "Given a list of intervals, merge all overlapping ones"
  • "Insert newInterval into a sorted non-overlapping list and merge if necessary"
  • "Can a person attend all meetings without conflict?"
  • "Find the minimum number of meeting rooms required"
  • "Find the intersection of two interval lists"
  • "Cover all points with minimum intervals"

KEYWORDS:
  intervals, ranges, overlap, merge, schedule, meeting, start, end,
  non-overlapping, intersection, union, cover, conflict

WHEN NOT TO USE:
  ✗ No intervals — just numbers or points
  ✗ Need to find intervals with maximum overlap (use sweep line with events)
  ✗ Intervals are in a specific structure (use interval tree for repeated queries)
  ✗ Need all pairs of overlapping intervals (use sort + stack/sweep)`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
If intervals are sorted by start time, any interval that overlaps with the previous one can only overlap at the END — its start must be ≤ previous end. So we scan left to right, and whenever the current interval's start ≤ current merged interval's end, we extend the end. Otherwise we start a new merged interval.

BRUTE FORCE APPROACH:
  For every pair of intervals, check if they overlap. If yes, merge them. Repeat until no more merges. O(n²) time, O(n) space.

HOW THIS PATTERN IMPROVES IT:
  Sort by start: O(n log n). One linear scan: O(n). Total: O(n log n).
  After sorting, we only ever need to compare with the LAST merged interval — no nested loop needed.

THE CORE OVERLAP TEST:
  Two intervals [a,b] and [c,d] overlap if c ≤ b.
  (Second starts before first ends.)
  Merged result: [a, max(b,d)].

  Non-overlapping case: c > b → they're completely separate.

VARIANTS:
  1. Merge overlapping: standard — combine intervals.
  2. Insert interval: binary search for position, then merge with neighbors.
  3. Meeting rooms I: check if any two overlap → sort + check adjacent pairs.
  4. Meeting rooms II: max simultaneous meetings → events/sweep line.
  5. Interval intersections: find common parts of two sorted interval lists → two pointers.`,
        ascii: `Merge Process (sorted by start):

  Sorted: [1,3] [2,5] [6,8] [7,10] [12,14]

  merged = [[1,3]]
  
  [2,5]: start=2 ≤ merged_last.end=3 → overlap! merge: [1, max(3,5)] = [1,5]
  merged = [[1,5]]
  
  [6,8]: start=6 > merged_last.end=5 → no overlap! add new.
  merged = [[1,5], [6,8]]
  
  [7,10]: start=7 ≤ merged_last.end=8 → overlap! merge: [6, max(8,10)] = [6,10]
  merged = [[1,5], [6,10]]
  
  [12,14]: start=12 > merged_last.end=10 → add new.
  merged = [[1,5], [6,10], [12,14]]  ← DONE`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Insert Interval
existing = [[1,3],[6,9]], newInterval = [2,5]

Phase 1: Add all intervals that end BEFORE newInterval starts.
  [1,3]: end=3 < start=2? No (3 ≥ 2) → overlap zone, stop.
  → output = []

Phase 2: Merge all overlapping intervals with newInterval.
  [1,3]: 1 ≤ 5 AND 2 ≤ 3 → overlaps. Merge: [min(1,2), max(3,5)] = [1,5].
  [6,9]: 6 ≤ 5? No → stop merging.
  → newInterval = [1,5], output = []

Phase 3: Add newInterval and all remaining intervals.
  output = [[1,5], [6,9]] ← DONE

STEP-BY-STEP: Meeting Rooms (min rooms needed)
intervals = [[0,30],[5,10],[15,20]]
Sort by start: [[0,30],[5,10],[15,20]]

Use a min-heap of end times:
  [0,30]: heap = [30]. Rooms = 1.
  [5,10]: top=30. 5 < 30 → overlaps. New room. heap = [10,30]. Rooms = 2.
  [15,20]: top=10. 15 ≥ 10 → reuse room. heap = [20,30]. Rooms still 2.
  Answer: 2 rooms needed.`,
        ascii: `Diagram 1 — Insert Interval:

  Existing: ──[1─3]────────[6───9]──
  New:          [2────5]

  Phase 1: nothing before new starts (new starts at 2, [1,3] overlaps)
  Phase 2: merge [1,3] with [2,5] → [1,5]
  Phase 3: [6,9] comes after [1,5] → add as-is

  Result: ──[1─────5]──[6───9]──

Diagram 2 — Meeting Rooms (Min Heap):

  [0──────────────────30]
       [5──10]
                  [15──20]

  Heap end times:
  After [0,30]:  {30}      → 1 room
  After [5,10]:  {10,30}   → 2 rooms (5 < 30, can't reuse)
  After [15,20]: {20,30}   → 2 rooms (15 ≥ 10, reuse that room)

  Min rooms = max heap size = 2

Diagram 3 — Interval Intersection (Two Lists):
  A: ──[0──2]──[5─10]──[13─23]──[24─25]
  B: ──[1─5]──[8─12]──[15─24]──[25─26]

  Compare A[0]=[0,2] and B[0]=[1,5]: overlap [1,2]. Advance A (ends earlier).
  Compare A[1]=[5,10] and B[0]=[1,5]: overlap [5,5]. Advance B (ends earlier).
  ...continue with two pointers, always advance the one that ends first.`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n log n)
  Sorting: O(n log n)
  Single pass merge: O(n)
  Total dominated by sort: O(n log n)

  For Insert Interval (already sorted input): O(n) — just scan once.
  For Meeting Rooms II (heap): O(n log n) — each heap push/pop is O(log n), done n times.

SPACE COMPLEXITY:
  Output array: O(n) for the merged result
  Meeting rooms II heap: O(n) for the heap
  In-place merge not possible (different sizes) → O(n) output space is unavoidable

WHY O(n log n)?
  The sort is necessary because intervals can arrive in any order. After sorting, each interval is processed exactly once → O(n) for the sweep. The sort dominates.

COMPARISON TABLE:
  Approach           Time          Space   Notes
  ─────────────────────────────────────────────
  Brute Force        O(n²)         O(n)    Check all pairs
  Sort + Sweep       O(n log n)    O(n)    One pass after sort
  Interval Tree      O(n log n)    O(n)    For repeated queries
  ─────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Merge Intervals',
        body: `PROBLEM STATEMENT:
Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals and return an array of the non-overlapping intervals.
Example: intervals=[[1,3],[2,6],[8,10],[15,18]] → [[1,6],[8,10],[15,18]]

WHY THIS PATTERN FITS:
Direct application of the merge intervals pattern. Sort by start, sweep and merge when current start ≤ previous end.

PATTERN RECOGNITION PROCESS:
  1. Array of intervals ✓
  2. "Merge overlapping" ✓
  3. Output non-overlapping set ✓
  → Sort by start + sweep.

VISUAL WALKTHROUGH:
  Input: [[1,3],[2,6],[8,10],[15,18]] (already sorted)
  merged = [[1,3]]
  [2,6]: 2≤3 → merge → [[1,6]]
  [8,10]: 8>6 → add → [[1,6],[8,10]]
  [15,18]: 15>10 → add → [[1,6],[8,10],[15,18]]`,
        ascii: `  [1───3]
      [2──────6]         → merge: [1───────6]
               [8──10]  → no overlap: add
                   [15──18] → no overlap: add

  Result: [1──────6]  [8──10]  [15──18]`,
      },
      {
        name: '6b. Pseudocode — Merge Intervals',
        body: `DRY RUN:
  intervals=[[1,4],[4,5]]
  Sort: [[1,4],[4,5]] (already sorted)
  merged=[[1,4]]
  [4,5]: 4 ≤ 4 → overlap! merge: [1, max(4,5)]=[1,5]
  merged=[[1,5]]
  Result: [[1,5]] ← intervals touching at endpoint ARE merged

COMPLEXITY: Time O(n log n), Space O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function merge(intervals):
    if intervals is empty: return []

    sort intervals by start time

    merged = [intervals[0]]   // start with first interval

    for i from 1 to length(intervals) - 1:
        current = intervals[i]
        lastMerged = merged[last]

        if current.start <= lastMerged.end:
            // Overlapping: extend the end of last merged interval
            lastMerged.end = max(lastMerged.end, current.end)
        else:
            // Non-overlapping: add new interval
            merged.append(current)

    return merged`,
      },
      {
        name: '7. Solved Medium — Insert Interval',
        body: `PROBLEM STATEMENT:
Given a list of non-overlapping intervals sorted by start time, and a new interval, insert the new interval and merge if necessary. Return the resulting list of non-overlapping intervals.
Example: intervals=[[1,3],[6,9]], newInterval=[2,5] → [[1,5],[6,9]]
Example: intervals=[[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval=[4,8] → [[1,2],[3,10],[12,16]]

WHY THIS PATTERN FITS:
Three-phase approach: (1) add intervals before newInterval, (2) merge overlapping intervals with newInterval, (3) add intervals after. One linear scan.

PATTERN RECOGNITION PROCESS:
  1. Sorted interval list ✓
  2. Insert + merge ✓
  3. Need non-overlapping output ✓
  → Three-phase linear scan.

VISUAL WALKTHROUGH:
  intervals=[[1,2],[3,5],[6,7],[8,10],[12,16]], new=[4,8]
  
  Phase 1 (add intervals ending before 4):
    [1,2]: 2<4 → add. [3,5]: 5≥4, stop. output=[[1,2]]
  
  Phase 2 (merge overlapping with [4,8]):
    [3,5]: 3≤8 AND 4≤5 → overlap. new=[min(4,3),max(8,5)]=[3,8]
    [6,7]: 6≤8 → overlap. new=[min(3,6),max(8,7)]=[3,8]
    [8,10]: 8≤8 → overlap. new=[min(3,8),max(8,10)]=[3,10]
    [12,16]: 12>10 → stop.
  
  Phase 3 (add remaining):
    output=[[1,2],[3,10],[12,16]] ✓`,
        ascii: `  [1─2] [3───5] [6─7] [8──10] [12────16]
              new = [4──────8]

  Phase 1: [1,2] ends before 4 → pass through
  Phase 2: [3,5],[6,7],[8,10] all overlap with [4,8]
           merged new = [3,10]
  Phase 3: [12,16] starts after 10 → pass through

  Result: [1─2] [3──────────10] [12────16]`,
      },
      {
        name: '7b. Pseudocode — Insert Interval',
        body: `DRY RUN:
  intervals=[[1,3],[6,9]], new=[2,5]
  i=0: [1,3].end=3 < new.start=2? No (3≥2) → skip phase 1.
  Phase 2: i=0: [1,3].start=1 ≤ new.end=5 → merge: new=[min(1,2),max(3,5)]=[1,5]
           i=1: [6,9].start=6 ≤ 5? No → stop.
  Add new=[1,5]. Add remaining [6,9].
  Result: [[1,5],[6,9]] ✓

COMPLEXITY: Time O(n), Space O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function insertInterval(intervals, newInterval):
    result = []
    i = 0
    n = length(intervals)

    // Phase 1: add intervals that end before newInterval starts
    while i < n AND intervals[i].end < newInterval.start:
        result.append(intervals[i])
        i++

    // Phase 2: merge all overlapping intervals with newInterval
    while i < n AND intervals[i].start <= newInterval.end:
        newInterval.start = min(newInterval.start, intervals[i].start)
        newInterval.end   = max(newInterval.end,   intervals[i].end)
        i++
    result.append(newInterval)

    // Phase 3: add remaining intervals
    while i < n:
        result.append(intervals[i])
        i++

    return result`,
      },
      {
        name: '8. Solved Hard — Employee Free Time',
        body: `PROBLEM STATEMENT:
Given a list of employees, each with a list of non-overlapping working intervals sorted by start time, find all free time intervals — times when ALL employees are free simultaneously.
Example: schedule = [[[1,3],[6,7]],[[2,4]],[[2,5],[9,12]]] → [[5,6],[7,9]]

WHY THIS PATTERN FITS:
Flatten all intervals, merge them to get the total "occupied" time, then find the gaps between merged intervals. The gaps are the free times.

PATTERN RECOGNITION PROCESS:
  1. Multiple interval lists → flatten and merge ✓
  2. Find gaps in merged coverage ✓
  3. Gap = [prev_merged_end, next_merged_start] ✓
  → Flatten + merge + find gaps.

VISUAL WALKTHROUGH:
  Employee 1: [1,3],[6,7]
  Employee 2: [2,4]
  Employee 3: [2,5],[9,12]
  
  Flatten: [[1,3],[6,7],[2,4],[2,5],[9,12]]
  Sort by start: [[1,3],[2,4],[2,5],[6,7],[9,12]]
  
  Merge:
    [1,3] → merged=[[1,3]]
    [2,4]: 2≤3 → [1,4]
    [2,5]: 2≤4 → [1,5]
    [6,7]: 6>5 → add → [[1,5],[6,7]]
    [9,12]: 9>7 → add → [[1,5],[6,7],[9,12]]
  
  Gaps between merged:
    Between [1,5] and [6,7]: [5,6] ← free time
    Between [6,7] and [9,12]: [7,9] ← free time
  Answer: [[5,6],[7,9]] ✓`,
        ascii: `Employee schedules on timeline:
  E1: [1──3]          [6─7]
  E2:   [2──4]
  E3:   [2────5]               [9────12]

  Combined (after merge): [1────────5] [6─7] [9────12]

  FREE TIME (gaps):
                         [5─6]   [7─9]
                          ↑       ↑
                      gap 1    gap 2

  Finding gaps: scan merged list, gap[i] = [merged[i].end, merged[i+1].start]`,
      },
      {
        name: '8b. Pseudocode — Employee Free Time',
        body: `COMPLEXITY:
  Flatten: O(n × k) where k = avg intervals per employee
  Sort: O(N log N) where N = total intervals
  Merge: O(N)
  Total: O(N log N)
  Space: O(N)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function employeeFreeTime(schedule):
    // Step 1: Flatten all intervals
    all_intervals = []
    for each employee in schedule:
        for each interval in employee:
            all_intervals.append(interval)

    // Step 2: Sort by start time
    sort all_intervals by start

    // Step 3: Merge overlapping intervals
    merged = [all_intervals[0]]
    for i from 1 to length(all_intervals) - 1:
        curr = all_intervals[i]
        last = merged[last]
        if curr.start <= last.end:
            last.end = max(last.end, curr.end)
        else:
            merged.append(curr)

    // Step 4: Find gaps between merged intervals
    free_times = []
    for i from 1 to length(merged) - 1:
        gap_start = merged[i-1].end
        gap_end   = merged[i].start
        if gap_start < gap_end:
            free_times.append([gap_start, gap_end])

    return free_times`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Meeting Rooms I
Difficulty: Easy
Why this pattern applies: Check if any two meetings overlap. Sort by start time, then check each adjacent pair: if intervals[i].start < intervals[i-1].end → conflict.
Hint: Sort by start. Iterate and compare each meeting's start with the previous meeting's end. If start < previous end → return false (conflict found).

Problem 2 — Summary Ranges
Difficulty: Easy
Why this pattern applies: Given sorted unique integers, output the smallest list of ranges covering all numbers. Adjacent integers merge into a range — similar to interval merging where adjacent numbers are "overlapping by 1."
Hint: Track start of current range. If nums[i+1] != nums[i]+1 → range ends. Output [start, nums[i]] or just "nums[i]" if start==nums[i].

MEDIUM:

Problem 1 — Meeting Rooms II (Min Rooms)
Difficulty: Medium
Why this pattern applies: Find minimum meeting rooms = maximum number of simultaneously occurring meetings. Use a min-heap of end times: sort by start, for each meeting reuse a room if its end time ≤ current start, else add a room.
Hint: Sort by start. Maintain min-heap of end times. For each meeting: if heap.top ≤ current.start → pop (reuse room). Always push current.end. Answer = max heap size = final heap size.

Problem 2 — Non-Overlapping Intervals (Minimum Removals)
Difficulty: Medium
Why this pattern applies: Remove minimum intervals so remaining are non-overlapping. Sort by END time (greedy: keep intervals ending earliest). When overlap detected, always remove the interval with later end time.
Hint: Sort by end time. Use a greedy approach — keep track of the end of the last kept interval. If current.start < last.end → overlap → remove current (increment count). Else update last.end.

HARD:

Problem 1 — The Skyline Problem
Difficulty: Hard
Why this pattern applies: Buildings represented as intervals with heights. Find the "skyline" outline — the silhouette formed by their union. Uses sweep line (events at starts and ends) combined with a max-heap of active heights.
Hint: Create events: (start, -height) and (end, height). Sort events. Use a max-heap. For each event, add/remove height. When max height changes, record a key point in the skyline.

Problem 2 — Minimum Number of Arrows to Burst Balloons
Difficulty: Hard (Medium-Hard)
Why this pattern applies: Each balloon is an interval [x_start, x_end]. Minimum arrows = minimum number of points that intersect all intervals. Sort by end time, greedily extend current arrow coverage as far as possible.
Hint: Sort by end. Place first arrow at end of first balloon. For each subsequent balloon, if its start > current arrow position, place a new arrow at its end (arrow count++).`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — MERGE INTERVALS

Pattern Purpose:
  Sort intervals by start time, then sweep once to merge overlapping ranges, find gaps, or check conflicts — all in O(n log n).

Recognition Clues:
  • Problem involves ranges or time intervals
  • "Overlapping", "merge", "conflict", "schedule"
  • "Meeting rooms", "free time", "gaps"
  • Input is a list of [start, end] pairs

Common Use Cases:
  • Merge Overlapping Intervals
  • Insert Interval
  • Meeting Rooms I (conflict check)
  • Meeting Rooms II (min rooms = max overlap)
  • Employee Free Time (find gaps)
  • Non-Overlapping Intervals (min removals)

Complexity:
  Time:  O(n log n) — dominated by sort; O(n) sweep after
  Space: O(n) — output array

Key Takeaways:
  1. ALWAYS SORT BY START TIME first (for merging/insertion)
  2. OVERLAP CONDITION: b.start ≤ a.end → they overlap
  3. MERGE RESULT: [min(a.start, b.start), max(a.end, b.end)]
  4. INSERT INTERVAL: three phases — before, overlapping, after
  5. MIN ROOMS: sort by start + min-heap of end times (max simultaneous = heap size)
  6. SORT BY END TIME for "minimum removals" (greedy: keep earliest-ending intervals)`,
      },
    ],
  },

  // ============================================================
  // 8. CYCLIC SORT
  // ============================================================
  pat_cyclic_sort: {
    title: 'Cyclic Sort',
    why: 'Cyclic Sort is the go-to O(n) in-place sorting technique for arrays containing integers in a known range [1,n] or [0,n-1]. It enables O(n) solutions to "find missing/duplicate/misplaced number" problems that would otherwise require O(n) extra space.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
Cyclic Sort is a comparison-based in-place sort that works specifically when array elements are integers in a known range, e.g., [1,n]. The core idea: every number n should be at index n-1. So we scan and "cycle" each number to its correct position by swapping.

WHY DOES IT EXIST?
When you have n integers in range [1,n] (or [0,n-1]), each number has a "home" index. Instead of using a hash set (O(n) space) to find missing/duplicate numbers, we can physically place each number at its home in one pass, then find anomalies in a second pass. O(n) time, O(1) extra space.

WHAT PROBLEM DOES IT SOLVE?
  • Find the missing number in [1,n]
  • Find all missing numbers in [1,n]
  • Find the duplicate number in [1,n]
  • Find all duplicates in [1,n]
  • Find the corrupt pair (one missing, one duplicate)
  • Find the first missing positive in an unsorted array

REAL-WORLD ANALOGY:
Imagine 5 envelopes labeled 1–5 shuffled randomly. You pick up each envelope and immediately put it in the slot matching its number. After one pass, every envelope is in the right place (or you've found one that can't go home because its spot is taken — a duplicate!). Looking at slots without an envelope reveals missing numbers.`,
        ascii: `Array where each element belongs at index (val-1):

  arr = [3, 1, 5, 4, 2]
  idx:   0  1  2  3  4

  After Cyclic Sort: arr[i] should be i+1.
  
  i=0: arr[0]=3, belongs at index 2. Swap arr[0] with arr[2].
  arr = [5, 1, 3, 4, 2]
  
  i=0: arr[0]=5, belongs at index 4. Swap arr[0] with arr[4].
  arr = [2, 1, 3, 4, 5]
  
  i=0: arr[0]=2, belongs at index 1. Swap arr[0] with arr[1].
  arr = [1, 2, 3, 4, 5]
  
  i=0: arr[0]=1 == i+1=1. Move to i=1.
  ... all in place. SORTED: [1,2,3,4,5]`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • Array contains integers in range [1,n] or [0,n-1]
  • "Find missing number", "find duplicate"
  • "In-place", "constant space"
  • All numbers from a range with exactly one/few anomalies
  • "First missing positive" (elements ≥1)

TYPICAL PROBLEM STATEMENTS:
  • "Array contains n integers in range [1,n], one is missing. Find it."
  • "Array of n+1 integers in [1,n]. All appear once except one duplicate. Find it."
  • "Find all numbers disappeared from [1,n] in an n-length array."
  • "Find all duplicate numbers in n-length array with values in [1,n]."
  • "Find the smallest missing positive integer."

KEYWORDS:
  missing number, duplicate, in-place, constant space, range [1,n],
  first missing positive, corrupt pair, disappeared numbers

WHEN NOT TO USE:
  ✗ Numbers are not in a bounded integer range (use hash set/sort)
  ✗ Array can contain any integers (not constrained to [1,n])
  ✗ Need to preserve original array order
  ✗ Floating point or non-integer values`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
If every number in [1,n] should live at index (number-1), we can sort the array by repeatedly placing the current element at its correct position. When we encounter arr[i] != i+1 (element not in its home), we swap it to its home position. We keep doing this at index i until arr[i] == i+1 (element is home) OR the home slot already has the correct element (duplicate).

THE ALGORITHM:
  i = 0
  while i < n:
    correctIndex = arr[i] - 1    // where arr[i] should live
    if arr[i] != arr[correctIndex]:
      swap(arr[i], arr[correctIndex])  // cycle it home
    else:
      i++    // already in place or duplicate, move forward

AFTER CYCLIC SORT — FINDING ANOMALIES:
  Second pass: for i from 0 to n-1:
    if arr[i] != i+1:
      → arr[i] is a DUPLICATE, i+1 is the MISSING number.

THE KEY INVARIANT:
  After cyclic sort, arr[i] == i+1 for all non-anomalous positions.
  Any position where arr[i] != i+1 is an anomaly.

WHY WE DON'T INFINITE LOOP:
  Each swap places at least one element in its correct position.
  When arr[i] == arr[correctIndex] (duplicate), we advance i without swapping.
  So the total number of swaps is < n, and we advance at least once per step.`,
        ascii: `Core Algorithm Trace:
  arr = [3, 1, 5, 4, 2]

  i=0: val=3, home=2. arr[2]=5≠3. SWAP arr[0]↔arr[2].
  arr = [5, 1, 3, 4, 2]

  i=0: val=5, home=4. arr[4]=2≠5. SWAP arr[0]↔arr[4].
  arr = [2, 1, 3, 4, 5]

  i=0: val=2, home=1. arr[1]=1≠2. SWAP arr[0]↔arr[1].
  arr = [1, 2, 3, 4, 5]

  i=0: val=1, home=0. arr[0]=1==1. i++ → i=1
  i=1: val=2==2. i++ → i=2
  i=2: val=3==3. i++ → ... all correct.
  
  RESULT: [1,2,3,4,5] — perfectly sorted!`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Find Missing Number
arr = [4, 3, 2, 7, 8, 2, 3, 1], n=8 (range [1,8])

Cyclic Sort (place each val at index val-1):
After cyclic sort: [1, 2, 3, 4, 3, 2, 7, 8]
Wait — duplicates prevent some values from going home.
Let's trace:
  i=0(4): home=3. arr[3]=7≠4. swap(0,3)→[7,3,2,4,8,2,3,1]. i=0
  i=0(7): home=6. arr[6]=3≠7. swap(0,6)→[3,3,2,4,8,2,7,1]. i=0
  i=0(3): home=2. arr[2]=2≠3. swap(0,2)→[2,3,3,4,8,2,7,1]. i=0
  i=0(2): home=1. arr[1]=3≠2. swap(0,1)→[3,2,3,4,8,2,7,1]. i=0
  i=0(3): home=2. arr[2]=3==3. DUPLICATE at home. i++
  i=1(2): home=1. arr[1]=2==2. correct. i++
  i=2(3): home=2. arr[2]=3==3. correct. i++
  i=3(4): home=3. arr[3]=4==4. correct. i++
  i=4(8): home=7. arr[7]=1≠8. swap(4,7)→[3,2,3,4,1,2,7,8]. i=0... (continue)
  Eventually: [1,2,3,4,5,2,7,8] — wait, let me show final state.
  Final: [1,2,3,4,3,2,7,8] (5 and 6 are missing, 3 and 2 are duplicates)

Second pass: find where arr[i] != i+1:
  i=4: arr[4]=3 ≠ 5 → 5 is MISSING
  i=5: arr[5]=2 ≠ 6 → 6 is MISSING`,
        ascii: `Diagram 1 — Each element finding its home:

  arr = [3, 1, 5, 4, 2]   (range 1..5)
  
  NUMBER:  1  2  3  4  5
  HOME:    0  1  2  3  4
  
  Initial:     arr[0]=3 → belongs at home 2
  After sort:  [1, 2, 3, 4, 5]  ← all home
  Missing: none. All correct.

Diagram 2 — With Missing Number:
  arr = [4, 0, 3, 1]   (range 0..3, using 0-indexed variant)
  
  After cyclic sort: [0, 1, 3, 4]... hmm, 2 is missing!
  Wait: range [0..3], val lives at index val.
  arr[2]=3≠2 → position 2 is occupied by 3, not 2.
  2 is MISSING.

Diagram 3 — Workflow:

  Phase 1 (Cyclic Sort):
    While i < n:
      correctIdx = arr[i] - 1
      if arr[i] != arr[correctIdx]: SWAP, stay at i
      else: i++ (already home or duplicate)

  Phase 2 (Find Anomalies):
    For i in 0..n-1:
      if arr[i] != i+1:
        DUPLICATE = arr[i]
        MISSING   = i+1`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n)
  Phase 1 (sorting): While the outer loop runs n iterations, each swap places at least one element in its correct place. Total swaps < n. Total operations < 2n → O(n).
  Phase 2 (find anomalies): O(n) linear scan.
  Total: O(n).

SPACE COMPLEXITY: O(1)
  Sorting is done in-place — only a temp variable for swapping. No extra arrays or hash maps.

WHY IT'S O(n) AND NOT O(n²):
  In the while loop, we advance i only when arr[i] is already in its correct position OR when the home slot has the same value (duplicate). Each swap permanently fixes at least one element. So total swap count ≤ n, total iterations ≤ 2n.

COMPARISON TABLE:
  Approach              Time    Space   Notes
  ─────────────────────────────────────────────
  Hash Set              O(n)    O(n)    Simple but O(n) space
  Sort + Scan           O(n²) or O(n log n)  O(1) or O(log n)
  Cyclic Sort           O(n)    O(1)    Best: linear + in-place
  Math (sum formula)    O(n)    O(1)    Only for SINGLE missing number
  ─────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Find the Missing Number',
        body: `PROBLEM STATEMENT:
Given an array nums containing n distinct numbers in the range [0,n], return the only number in the range that is missing from the array.
Example: nums=[3,0,1] → 2. Example: nums=[9,6,4,2,3,5,7,0,1] → 8.

WHY THIS PATTERN FITS:
n distinct numbers, one from [0,n] is missing. Place each val at index val (0-indexed variant). Then scan for arr[i]≠i — that's the missing index.

PATTERN RECOGNITION PROCESS:
  1. Range [0,n] with one missing ✓
  2. "Find missing" with O(1) space ✓
  3. In-place placement possible ✓
  → Cyclic sort (0-indexed: val at index val, skip n since n has no home).

VISUAL WALKTHROUGH:
  nums=[3,0,1], n=3. Valid range [0..3], but array has 3 elements.
  Place val at index val (skip if val==n, it has no home):
  i=0(3): 3==n, skip. i++
  i=1(0): home=0. arr[0]=3≠0. swap(0,1)→[0,3,1]. i=1
  i=1(3): 3==n, skip. i++
  i=2(1): home=1. arr[1]=3≠1. swap(1,2)→[0,1,3]. i=2
  i=2(3): 3==n, skip. i++
  Second pass: arr[0]=0✓, arr[1]=1✓, arr[2]=3≠2 → MISSING = 2 ✓`,
        ascii: `  nums = [3, 0, 1]   range [0,3], n=3

  After cyclic sort: [0, 1, 3]
  (3 gets placed at index 2 since its home=3 doesn't exist in array)

  Scan: arr[0]=0✓, arr[1]=1✓, arr[2]=3≠2 → return 2 ✓

  Alternative check: if nothing fails, missing = n.`,
      },
      {
        name: '6b. Pseudocode — Missing Number',
        body: `DRY RUN: nums=[9,6,4,2,3,5,7,0,1], n=9
  After cyclic sort: [0,1,2,3,4,5,6,7,9] (8 is missing, 9 sits at index 8)
  Scan: arr[8]=9≠8 → return 8 ✓

COMPLEXITY: Time O(n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function missingNumber(nums):
    n = length(nums)
    i = 0

    // Cyclic sort: place val at index val (skip n, no home)
    while i < n:
        correctIndex = nums[i]
        if nums[i] < n AND nums[i] != nums[correctIndex]:
            swap(nums[i], nums[correctIndex])
        else:
            i++

    // Find missing number
    for i from 0 to n-1:
        if nums[i] != i:
            return i

    return n   // n itself is missing`,
      },
      {
        name: '7. Solved Medium — Find All Duplicates in an Array',
        body: `PROBLEM STATEMENT:
Given an integer array of length n where all integers are in [1,n] and each integer appears once or twice, return an array of all integers that appear twice.
Example: nums=[4,3,2,7,8,2,3,1] → [2,3]

WHY THIS PATTERN FITS:
Each number should live at index (val-1). After cyclic sort, any position where arr[i] != i+1 has a duplicate (arr[i]) sitting there, and the number i+1 is missing. The duplicates are the misplaced values.

PATTERN RECOGNITION PROCESS:
  1. Range [1,n], each appears once or twice ✓
  2. Find all duplicates ✓
  3. O(1) space ✓
  → Cyclic sort, then second pass finding arr[i]≠i+1.

VISUAL WALKTHROUGH:
  nums=[4,3,2,7,8,2,3,1]
  After cyclic sort: [1,2,3,4,3,2,7,8]
  (5 and 6 displaced by duplicates 3 and 2)
  
  Second pass:
  i=4: arr[4]=3 ≠ 5 → 3 is a DUPLICATE
  i=5: arr[5]=2 ≠ 6 → 2 is a DUPLICATE
  Answer: [3, 2]`,
        ascii: `Before:  [4, 3, 2, 7, 8, 2, 3, 1]
          home:    3  2  1  6  7  1  2  0

After cyclic sort:
  [1, 2, 3, 4, 3, 2, 7, 8]

Second pass (arr[i] should == i+1):
  i=0: 1==1 ✓
  i=1: 2==2 ✓
  i=2: 3==3 ✓
  i=3: 4==4 ✓
  i=4: 3≠5 → 3 is DUPLICATE
  i=5: 2≠6 → 2 is DUPLICATE
  i=6: 7==7 ✓
  i=7: 8==8 ✓

Result: [3, 2]`,
      },
      {
        name: '7b. Pseudocode — All Duplicates',
        body: `DRY RUN: nums=[1,1,2], n=3
  i=0(1): home=0. arr[0]=1==1. correct. i++
  i=1(1): home=0. arr[0]=1==arr[1]=1 → DUPLICATE at home. i++
  i=2(2): home=1. arr[1]=1≠2. swap(1,2)→[1,2,1]. i=2
  i=2(1): home=0. arr[0]=1==arr[2]=1 → DUPLICATE. i++
  Second pass: i=2: arr[2]=1≠3 → duplicate=1
  Answer: [1] ✓

COMPLEXITY: Time O(n), Space O(1) (output list doesn't count)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function findAllDuplicates(nums):
    i = 0

    // Cyclic sort: place val at index val-1
    while i < length(nums):
        correctIndex = nums[i] - 1
        if nums[i] != nums[correctIndex]:
            swap(nums[i], nums[correctIndex])
        else:
            i++

    // Find duplicates: positions where arr[i] != i+1
    duplicates = []
    for i from 0 to length(nums) - 1:
        if nums[i] != i + 1:
            duplicates.append(nums[i])

    return duplicates`,
      },
      {
        name: '8. Solved Hard — First Missing Positive',
        body: `PROBLEM STATEMENT:
Given an unsorted integer array nums, return the smallest missing positive integer. Must run in O(n) time and O(1) extra space.
Example: nums=[1,2,0] → 3. nums=[3,4,-1,1] → 2. nums=[7,8,9,11,12] → 1.

WHY THIS PATTERN FITS:
The answer must be in [1, n+1] (at most n+1 if all of [1,n] present). Ignore negatives and numbers > n. Then apply cyclic sort: place each positive val in [1,n] at index val-1. Then find first index where arr[i]≠i+1.

PATTERN RECOGNITION PROCESS:
  1. Find missing positive → answer in [1,n+1] ✓
  2. Must be O(n), O(1) space ✓
  3. Can place positives in [1,n] at their home indices ✓
  → Cyclic sort variant (ignore out-of-range values).

VISUAL WALKTHROUGH:
  nums=[3,4,-1,1], n=4
  Cyclic sort (skip negative, zero, or >n values):
  i=0(3): home=2. arr[2]=-1≠3. swap(0,2)→[-1,4,3,1]. i=0
  i=0(-1): negative. i++
  i=1(4): home=3. arr[3]=1≠4. swap(1,3)→[-1,1,3,4]. i=1
  i=1(1): home=0. arr[0]=-1≠1. swap(0,1)→[1,-1,3,4]. i=1
  i=1(-1): negative. i++
  i=2(3): home=2. arr[2]=3==3. correct. i++
  i=3(4): home=3. arr[3]=4==4. correct. i++
  Result: [1,-1,3,4]
  Second pass: arr[0]=1✓, arr[1]=-1≠2 → FIRST MISSING POSITIVE = 2 ✓`,
        ascii: `Input: [3, 4, -1, 1]  (n=4)

Cyclic sort (only move positive vals in [1,n]):
  [3, 4, -1, 1] → place 3 at idx 2, place 4 at idx 3, etc.
  After: [1, -1, 3, 4]

Scan for first arr[i] ≠ i+1:
  i=0: 1 == 1 ✓
  i=1: -1 ≠ 2 → return 2 ✓

Edge case: nums=[1,2,3] → after sort [1,2,3] → all correct → return n+1 = 4

Key insight: Negatives/zeros/numbers>n are "placeholders" — they can't fill
any positive slot, so we just leave them wherever cyclic sort puts them.`,
      },
      {
        name: '8b. Pseudocode — First Missing Positive',
        body: `DRY RUN: nums=[7,8,9,11,12], n=5
  All values > n=5. Cyclic sort skips all of them (no swaps).
  Array unchanged: [7,8,9,11,12]
  Second pass: arr[0]=7≠1 → return 1 ✓

  nums=[1,2,3], n=3
  After cyclic sort: [1,2,3]
  Scan: all correct → return n+1=4 ✓

COMPLEXITY: Time O(n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function firstMissingPositive(nums):
    n = length(nums)
    i = 0

    // Cyclic sort: only move if val in [1,n] and not already home
    while i < n:
        correctIndex = nums[i] - 1
        if nums[i] > 0 AND nums[i] <= n AND nums[i] != nums[correctIndex]:
            swap(nums[i], nums[correctIndex])
        else:
            i++

    // Find first missing positive
    for i from 0 to n-1:
        if nums[i] != i + 1:
            return i + 1

    return n + 1   // all [1,n] present, answer is n+1`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Find All Numbers Disappeared in an Array
Difficulty: Easy
Why this pattern applies: Array of n integers in [1,n], some appear twice (so some are missing). After cyclic sort, positions where arr[i]≠i+1 mark missing numbers. The missing number is i+1 at each such position.
Hint: Cyclic sort to place all values at home. Second pass: collect all i+1 where arr[i]≠i+1.

Problem 2 — Set Mismatch
Difficulty: Easy
Why this pattern applies: Array has one duplicate and one missing. Cyclic sort, then scan: where arr[i]≠i+1, arr[i] is duplicate and i+1 is missing. Return [duplicate, missing].
Hint: After cyclic sort, find the position where arr[i]≠i+1. Duplicate = arr[i], Missing = i+1.

MEDIUM:

Problem 1 — Find the Duplicate Number
Difficulty: Medium
Why this pattern applies: Array of n+1 integers in [1,n], exactly one duplicate. Either cyclic sort approach (place at home, find the one that can't go home) or Floyd's cycle detection (covered in fast/slow pattern).
Hint: Using cyclic sort: when placing arr[i], if the home index already has arr[i] → that's the duplicate (it appears twice).

Problem 2 — Couples Holding Hands
Difficulty: Medium (conceptual extension)
Why this pattern applies: Each couple (2k, 2k+1) should sit together. Find minimum swaps. Model as a cyclic permutation — cyclic sort concepts apply to counting cycle lengths in a permutation.
Hint: Think of each seat as a position that a couple should occupy. Count misplacements using the cyclic structure of the permutation.

HARD:

Problem 1 — Longest Consecutive Sequence
Difficulty: Hard (O(n) with hash set, can be done with cyclic sort variant for bounded ranges)
Why this pattern applies: Find the length of the longest consecutive sequence. If values are in [1,n], cyclic sort places all values at home then find the longest run of correct positions. Hash set approach is more general.
Hint: Place each num at its "home" index if in valid range [1,n]. Then find the longest consecutive run of correctly placed numbers.

Problem 2 — Find the Corrupt Pair (Missing + Duplicate)
Difficulty: Hard variation
Why this pattern applies: Array has exactly one duplicate and one missing. After cyclic sort, scan for the anomaly. One pass gives both the duplicate (the value at the wrong position) and the missing (the position itself + 1).
Hint: After cyclic sort on [1,n], find i where arr[i]≠i+1. Return [arr[i], i+1] as [duplicate, missing].`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — CYCLIC SORT

Pattern Purpose:
  Place each integer in a bounded range [1,n] at its "home" index in O(n) in-place, then detect anomalies (missing/duplicate) in a second scan.

Recognition Clues:
  • Array with integers in range [1,n] or [0,n-1]
  • "Find missing", "find duplicate", "find all disappeared"
  • "O(1) extra space" constraint
  • "First missing positive"
  • n distinct values with one or few anomalies

Common Use Cases:
  • Find Missing Number
  • Find All Duplicates
  • Find All Disappeared Numbers
  • Set Mismatch (corrupt pair)
  • First Missing Positive

Complexity:
  Time:  O(n) — at most 2n operations total
  Space: O(1) — in-place

Key Takeaways:
  1. HOME INDEX: val lives at index (val-1) for 1-indexed, index val for 0-indexed
  2. SWAP CONDITION: if nums[i] != nums[correctIndex] → swap; else → advance i
  3. DUPLICATE DETECTION: when home already has correct value → current is a duplicate
  4. FIRST MISSING POSITIVE: ignore out-of-range values (negative, zero, >n) — just skip them
  5. TWO PHASES: Phase 1 = cyclic sort (O(n) swaps total). Phase 2 = scan for anomalies (O(n)).`,
      },
    ],
  },

  // ============================================================
  // 9. LINKED LIST IN-PLACE REVERSAL
  // ============================================================
  pat_ll_reversal: {
    title: 'Linked List In-Place Reversal',
    why: 'Linked List In-Place Reversal is the foundational technique for all linked list manipulation. It appears directly (reverse a list) and as a building block (palindrome check, reorder list, k-group reversal). O(1) space mastery is required.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
In-place reversal of a linked list means reversing the direction of node pointers without using extra memory. We traverse the list once, redirecting each node's next pointer to point backward instead of forward.

WHY DOES IT EXIST?
Arrays can be reversed by swapping elements (O(1) space). Linked lists don't support direct index access, so we must manipulate pointers. The in-place reversal technique uses three pointers (prev, curr, next) to reverse links one at a time — O(1) extra space.

WHAT PROBLEM DOES IT SOLVE?
  • Reverse an entire linked list
  • Reverse a sublist from position m to n (partial reversal)
  • Reverse every k nodes in a group
  • Palindrome linked list (reverse second half, compare)
  • Reorder list (L0→Ln→L1→Ln-1...) — reverse second half then merge
  • Rotate list by k positions

REAL-WORLD ANALOGY:
Imagine a chain of train cars, each connected to the next. Reversing a linked list is like uncoupling each car and reconnecting it in the opposite direction — one car at a time. You need three hands: one holding the car you just disconnected (curr), one holding where it came from (prev), and one saving where it was going (next) before you reconnect it backward.`,
        ascii: `Before Reversal:   null ← 1 → 2 → 3 → 4 → 5 → null
                          ↑
                         prev=null, curr=1

Step 1: save next=2, set 1.next=null(prev), prev=1, curr=2
  null ← 1    2 → 3 → 4 → 5 → null
         ↑    ↑
        prev curr

Step 2: save next=3, set 2.next=1, prev=2, curr=3
  null ← 1 ← 2    3 → 4 → 5 → null

Step 3: save next=4, set 3.next=2, prev=3, curr=4
  null ← 1 ← 2 ← 3    4 → 5 → null

... (continue until curr == null)

After:  null ← 1 ← 2 ← 3 ← 4 ← 5
                                  ↑
                                new head = prev = 5`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Reverse a linked list" (whole or partial)
  • "Reverse every k nodes"
  • "Check if linked list is a palindrome" (reverse second half)
  • "Reorder list" (interleave first and reversed second half)
  • "Rotate linked list" (involves reversal or pointer manipulation)
  • "Reverse nodes between positions m and n"

TYPICAL PROBLEM STATEMENTS:
  • "Reverse a singly linked list"
  • "Reverse a linked list from position m to n"
  • "Reverse every k-group of nodes; leave remaining as-is"
  • "Is the linked list a palindrome?"
  • "Reorder: L0→L1→...→Ln becomes L0→Ln→L1→Ln-1→L2→..."

KEYWORDS:
  reverse, linked list, k-group, palindrome, reorder, rotate,
  in-place, pointer manipulation, partial reverse, sublist

WHEN NOT TO USE:
  ✗ Array (use two-pointer swap instead)
  ✗ Just need to READ the list in reverse (use stack or recursion)
  ✗ Need to sort the list (use merge sort for linked list)
  ✗ The problem is about values, not structure`,
      },
      {
        name: '3. Core Idea',
        body: `THE THREE-POINTER TECHNIQUE:
  prev = null    (the node that curr will point BACK to)
  curr = head    (the node being processed)
  nextNode = null  (saves curr.next before we overwrite it)

  LOOP:
    nextNode = curr.next    // 1. Save next
    curr.next = prev        // 2. Reverse the link
    prev = curr             // 3. Advance prev
    curr = nextNode         // 4. Advance curr

  When curr == null: we've processed all nodes.
  prev is now the new head.

PARTIAL REVERSAL (from position m to n):
  Phase 1: advance to position m-1 (the node just before reversal starts).
  Phase 2: reverse the sublist from m to n using the three-pointer technique.
  Phase 3: reconnect: the node at m-1 should point to the new head of reversed sublist (old position n). The tail of reversed sublist (old position m) should point to node at n+1.

K-GROUP REVERSAL:
  Repeatedly: check if k nodes remain. If yes, reverse next k nodes, advance to next group. If no, leave remaining as-is (or reverse depending on problem).`,
        ascii: `Partial Reversal — Reverse [2,3,4] in 1→2→3→4→5:
  (m=2, n=4, 1-indexed)

  Phase 1: Find node before m=2, which is node 1.
    beforeStart = node1

  Phase 2: Reverse nodes 2,3,4:
    prev=null, curr=node2
    Reverse: null←2←3←4 (prev=node4, curr=node5)

  Phase 3: Reconnect:
    node1.next = prev = node4   (beforeStart.next = new_head_of_reversed)
    old_tail(node2).next = curr = node5

  Result: 1 → 4 → 3 → 2 → 5 ✓`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Reverse Entire Linked List 1→2→3→4→5

State: prev=null, curr=1, head=1

Iteration 1:
  nextNode = 2 (save)
  1.next = null (reverse: 1 now points back to prev=null)
  prev = 1
  curr = 2
  State: null←1  2→3→4→5

Iteration 2:
  nextNode = 3
  2.next = 1 (reverse)
  prev = 2, curr = 3
  State: null←1←2  3→4→5

Iteration 3: prev=3, curr=4. State: null←1←2←3  4→5
Iteration 4: prev=4, curr=5. State: null←1←2←3←4  5
Iteration 5: nextNode=null. 5.next=4. prev=5, curr=null.
  State: null←1←2←3←4←5

curr==null. Return prev=5 as new head.
Result: 5→4→3→2→1 ✓`,
        ascii: `Diagram 1 — Three Pointer Movement:

  Initially:
  prev=null  curr=1  next_=2
  
  Each step:
  ┌────────────────────────────┐
  │ save:  next_ = curr.next  │
  │ flip:  curr.next = prev   │
  │ move:  prev = curr        │
  │ move:  curr = next_       │
  └────────────────────────────┘

  Visually: the arrow on curr flips from → to ←
  
  null ← 1 ← 2 ← 3    4 → 5
                  ↑     ↑
                prev   curr

Diagram 2 — Partial Reversal Reconnect:

  Original: A → [B → C → D] → E
                m=2        n=4

  After reversing B,C,D:
  tailOfReversed = B (original first = new last of reversed)
  newHeadOfReversed = D (original last = new first)

  A.next = D (newHead)
  B.next = E (connect tail to what comes after)
  
  Result: A → D → C → B → E ✓`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n)
  Each node is visited exactly once. Whether reversing the full list, a sublist, or in k-groups — each node's pointer is redirected once. O(n) total.
  K-group reversal: O(n) — each node processed once despite multiple "group" passes.

SPACE COMPLEXITY: O(1)
  Only three pointer variables (prev, curr, nextNode). No extra data structures. True in-place manipulation.

RECURSIVE REVERSAL:
  It's possible to reverse a linked list recursively in O(n) time, but uses O(n) stack space. Always prefer iterative for O(1) space in interviews.

COMPARISON TABLE:
  Approach          Time    Space   Notes
  ─────────────────────────────────────────────
  Copy to array     O(n)    O(n)    Reverse array, rebuild list
  Stack             O(n)    O(n)    Push all, pop to rebuild
  Recursive         O(n)    O(n)    Elegant but O(n) stack
  Iterative (this)  O(n)    O(1)    Best for interviews
  ─────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Reverse Linked List',
        body: `PROBLEM STATEMENT:
Given the head of a singly linked list, reverse the list and return the reversed list's head.
Example: 1→2→3→4→5 → 5→4→3→2→1

WHY THIS PATTERN FITS:
Direct application of the three-pointer reversal technique. Each node's next pointer is flipped to point backward. Classic O(1) space linked list manipulation.

PATTERN RECOGNITION PROCESS:
  1. Linked list ✓
  2. "Reverse" ✓
  3. O(1) space ✓
  → Three-pointer iterative reversal.

VISUAL WALKTHROUGH (from section 4 above):
  1→2→3→4→5 becomes 5→4→3→2→1 in 5 iterations.
  Final prev = 5 = new head.`,
        ascii: `Snapshot at each iteration:

  Start: null | 1→2→3→4→5
  Iter1: null←1 | 2→3→4→5    (prev=1, curr=2)
  Iter2: null←1←2 | 3→4→5   (prev=2, curr=3)
  Iter3: null←1←2←3 | 4→5   (prev=3, curr=4)
  Iter4: null←1←2←3←4 | 5   (prev=4, curr=5)
  Iter5: null←1←2←3←4←5|    (prev=5, curr=null)

  Return prev = 5 ← new head`,
      },
      {
        name: '6b. Pseudocode — Reverse Linked List',
        body: `DRY RUN: head = [1,2,3]
  prev=null, curr=1
  iter1: next=2, 1.next=null, prev=1, curr=2
  iter2: next=3, 2.next=1, prev=2, curr=3
  iter3: next=null, 3.next=2, prev=3, curr=null
  return prev=3 → [3,2,1] ✓

COMPLEXITY: Time O(n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function reverseList(head):
    prev = null
    curr = head

    while curr is not null:
        nextNode  = curr.next   // 1. save next
        curr.next = prev        // 2. flip the link
        prev      = curr        // 3. advance prev
        curr      = nextNode    // 4. advance curr

    return prev   // prev is now the new head`,
      },
      {
        name: '7. Solved Medium — Reverse Linked List II (Sublist)',
        body: `PROBLEM STATEMENT:
Given the head of a singly linked list and two integers left and right (1-indexed), reverse the nodes from position left to right. Return the modified list.
Example: head=1→2→3→4→5, left=2, right=4 → 1→4→3→2→5

WHY THIS PATTERN FITS:
Partial reversal between two positions. The reversal itself is the same three-pointer technique, but we need to carefully track the nodes just before and just after the reversed sublist to reconnect correctly.

PATTERN RECOGNITION PROCESS:
  1. Linked list with partial reversal ✓
  2. Positions m and n given ✓
  3. Need to reconnect properly ✓
  → Three-phase: reach m-1, reverse m..n, reconnect.

VISUAL WALKTHROUGH:
  head=1→2→3→4→5, left=2, right=4

  Phase 1: Move to node before left=2, which is node 1.
    beforeStart = node1, curr = node2

  Phase 2: Reverse nodes 2,3,4 (right-left+1=3 times):
    First iteration: prev=null, curr=2. next=3, 2.next=null, prev=2, curr=3
    Second: next=4, 3.next=2, prev=3, curr=4
    Third: next=5, 4.next=3, prev=4, curr=5
    Now: reversed sublist = 4→3→2→null. curr=5.

  Phase 3: Reconnect.
    node1.next = prev = node4   (beforeStart connects to new head of reversed)
    node2.next = curr = node5   (tail of reversed connects to rest of list)
    Result: 1→4→3→2→5 ✓`,
        ascii: `  Before:  1 → [2 → 3 → 4] → 5
                  ↑    ↑              ↑
             before  currStart    afterEnd
             Start   =node2       =node5

  After reversing [2,3,4]:
    Reversed: 4→3→2→null, prev=4, curr=5

  Reconnect:
    beforeStart.next = 4   (node1 → node4)
    node2.next = 5         (node2 → node5, where curr is)

  Result: 1 → 4 → 3 → 2 → 5`,
      },
      {
        name: '7b. Pseudocode — Reverse Sublist',
        body: `DRY RUN: 1→2→3, left=1, right=2 (reverse first two nodes)
  Create dummy node: dummy→1→2→3 (dummy.next=head helps when left=1)
  beforeStart = dummy. curr = node1.
  Reverse 2 nodes: prev=null,curr=1
    next=2, 1.next=null, prev=1, curr=2
    next=3, 2.next=1, prev=2, curr=3
  Reconnect: dummy.next=2, node1.next=3.
  Result: dummy→2→1→3 → return dummy.next = 2→1→3 ✓

COMPLEXITY: Time O(n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function reverseBetween(head, left, right):
    dummy = new Node(0)     // dummy simplifies edge case when left=1
    dummy.next = head
    beforeStart = dummy

    // Phase 1: advance to node before 'left'
    for i from 1 to left-1:
        beforeStart = beforeStart.next

    // Phase 2: reverse from left to right
    prev = null
    curr = beforeStart.next    // this is the leftmost node to reverse
    tailOfReversed = curr      // this node will become the tail after reversal

    for i from 0 to right-left:
        nextNode  = curr.next
        curr.next = prev
        prev      = curr
        curr      = nextNode

    // Phase 3: reconnect
    beforeStart.next      = prev    // connect to new head of reversed sublist
    tailOfReversed.next   = curr    // connect old tail to remaining list

    return dummy.next`,
      },
      {
        name: '8. Solved Hard — Reverse Nodes in k-Group',
        body: `PROBLEM STATEMENT:
Given the head of a linked list, reverse the nodes of the list k at a time, and return the modified list. If the number of nodes is not a multiple of k, leave the remaining nodes as-is.
Example: head=1→2→3→4→5, k=2 → 2→1→4→3→5
Example: head=1→2→3→4→5, k=3 → 3→2→1→4→5

WHY THIS PATTERN FITS:
Repeated partial reversals of fixed-size groups. For each group: check if k nodes exist, reverse them, reconnect, advance to next group.

PATTERN RECOGNITION PROCESS:
  1. "Reverse every k nodes" ✓
  2. Partial reversal × multiple groups ✓
  3. Leave remainder unchanged ✓
  → Iterative k-group reversal.

VISUAL WALKTHROUGH: k=2, 1→2→3→4→5
  Group 1 [1,2]: reverse → 2→1. Reconnect. List: 2→1→3→4→5
  Group 2 [3,4]: reverse → 4→3. Reconnect. List: 2→1→4→3→5
  Group 3 [5]: only 1 node < k=2 → leave as-is.
  Result: 2→1→4→3→5 ✓

k=3, 1→2→3→4→5:
  Group 1 [1,2,3]: has k=3 nodes → reverse → 3→2→1. List: 3→2→1→4→5
  Group 2 [4,5]: only 2 < k=3 → leave as-is.
  Result: 3→2→1→4→5 ✓`,
        ascii: `k=2, list: 1 → 2 → 3 → 4 → 5

  Round 1: Group = [1,2], has 2 nodes.
    dummy → [1→2] → 3→4→5
    Reverse [1,2]: 2→1
    dummy → [2→1] → 3→4→5
             ↑  ↑
           new  tail(1) connects to 3

  Round 2: Group = [3,4], has 2 nodes.
    2→1 → [3→4] → 5
    Reverse: 4→3
    2→1 → [4→3] → 5
            ↑  ↑
          new  tail(3) connects to 5

  Round 3: Group = [5], only 1 < k=2. Leave as-is.
  Result: 2→1→4→3→5`,
      },
      {
        name: '8b. Pseudocode — Reverse k-Group',
        body: `COMPLEXITY:
  Time: O(n) — each node processed exactly once
  Space: O(1) — iterative, only pointer variables

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function reverseKGroup(head, k):
    dummy = new Node(0)
    dummy.next = head
    groupPrev = dummy

    while true:
        // Check if k nodes remain starting from groupPrev.next
        kth = getKthNode(groupPrev, k)
        if kth is null: break   // fewer than k nodes remain

        groupNext = kth.next    // first node AFTER this group

        // Reverse the group [groupPrev.next ... kth]
        prev = groupNext        // tail of reversed group connects to groupNext
        curr = groupPrev.next   // first node of group

        while curr != groupNext:
            nextNode  = curr.next
            curr.next = prev
            prev      = curr
            curr      = nextNode

        // Reconnect: groupPrev → kth (new head of reversed) → ...
        temp = groupPrev.next   // this is the original first = new tail after reverse
        groupPrev.next = kth    // connect previous group's tail to new head
        groupPrev = temp        // advance groupPrev to the new tail of this reversed group

    return dummy.next

function getKthNode(node, k):
    while node is not null AND k > 0:
        node = node.next
        k--
    return node`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Reverse Linked List (Iterative and Recursive)
Difficulty: Easy
Why this pattern applies: The foundational reversal — three pointers, single pass. O(1) space iteratively, O(n) space recursively.
Hint: Iterative: maintain prev=null, curr=head. For each node: save next, flip curr.next to prev, advance both. Return prev.

Problem 2 — Palindrome Linked List
Difficulty: Easy
Why this pattern applies: Find middle (fast/slow), reverse second half, compare with first half. The reversal of second half is the core operation.
Hint: Step 1: find middle with fast/slow. Step 2: reverse from middle.next to end. Step 3: compare node-by-node from head and reversed tail simultaneously.

MEDIUM:

Problem 1 — Swap Nodes in Pairs
Difficulty: Medium
Why this pattern applies: Swap every two adjacent nodes. Special case of k-group reversal with k=2. Each pair is reversed using the standard technique.
Hint: Use a dummy node. For each pair: adjust pointers so second node comes first. Advance pointer by 2 each time.

Problem 2 — Rotate List
Difficulty: Medium
Why this pattern applies: Rotating by k is equivalent to taking the last k nodes and placing them at the front. Find new tail (length-k-1 from head), new head (length-k from head), make it circular then break at right point.
Hint: Compute length. effective_k = k % length. Find (length - effective_k)th node as new tail. The next node is new head. Set old tail.next = head, then new_tail.next = null.

HARD:

Problem 1 — Reverse Nodes in k-Group (Even Only)
Difficulty: Hard
Why this pattern applies: Extension of k-group reversal with an additional condition (reverse even-numbered groups, leave odd-numbered as-is). Requires tracking group number.
Hint: Add a group counter. Alternate between reversing (even groups) and skipping (odd groups). The reversal logic is identical to standard k-group.

Problem 2 — Sort Linked List
Difficulty: Hard
Why this pattern applies: Merge sort on a linked list — requires finding the middle (fast/slow), splitting, and merging sorted halves. The merge step uses in-place pointer manipulation identical to the reversal paradigm.
Hint: Find middle (slow/fast). Split. Recursively sort left and right. Merge the two sorted halves by redirecting pointers.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — LINKED LIST IN-PLACE REVERSAL

Pattern Purpose:
  Flip next pointers of linked list nodes in-place using three pointers (prev, curr, next) to reverse entire lists, sublists, or k-groups in O(n) time and O(1) space.

Recognition Clues:
  • "Reverse a linked list" (full or partial)
  • "Reverse every k nodes"
  • "Palindrome linked list" (reverse second half needed)
  • "Reorder list" (merge first half with reversed second half)
  • "Rotate linked list"

Common Use Cases:
  • Reverse Entire List
  • Reverse Sublist (positions m to n)
  • Reverse k-Group
  • Palindrome Linked List
  • Reorder List

Complexity:
  Time:  O(n) — each node processed once
  Space: O(1) — three pointer variables only

Key Takeaways:
  1. THREE POINTERS: prev, curr, nextNode — save next FIRST, then flip, then advance
  2. DUMMY NODE: use a dummy (sentinel) node at the start to simplify edge cases when left=1 or when the head changes
  3. RECONNECT CAREFULLY: after partial reversal, always reconnect beforeStart.next → newHead AND oldTail.next → afterEnd
  4. K-GROUP: check if k nodes exist before reversing each group; leave remainder unchanged
  5. RECURSIVE: elegant but O(n) stack space — prefer iterative for O(1) space in interviews`,
      },
    ],
  },

  // ============================================================
  // 10. MONOTONIC STACK
  // ============================================================
  pat_mono_stack: {
    title: 'Monotonic Stack',
    why: 'Monotonic Stack solves "next greater/smaller element" problems in O(n) that would otherwise require O(n²). It is the key pattern behind temperature forecasts, stock span calculations, histogram max rectangle, and trapping rain water (stack version).',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
A Monotonic Stack is a stack that maintains its elements in a strictly increasing or strictly decreasing order. As we push elements, we pop elements that violate the monotone property first. The popped elements receive their "answer" (next greater/smaller element) at the moment they're popped.

WHY DOES IT EXIST?
Problems asking "for each element, find the next element that is greater/smaller" have O(n²) brute force (for every element, scan rightward). A monotonic stack processes each element at most twice (once pushed, once popped), giving O(n) total.

WHAT PROBLEM DOES IT SOLVE?
  • Next Greater Element for each element in an array
  • Previous Smaller Element (useful for histograms, stock span)
  • Daily Temperatures (next warmer day)
  • Largest Rectangle in Histogram
  • Trapping Rain Water (stack approach)
  • Stock Span Problem
  • Sum of Subarray Minimums

REAL-WORLD ANALOGY:
Imagine you're standing in a line of people of varying heights, looking for the next person taller than you. If you're 160cm and person behind is 170cm, they're your "next taller." But for the 155cm person in front of you — they're still waiting. The monotonic stack represents "people still waiting to find someone taller": when a tall person arrives, all shorter waiters get their answer simultaneously.`,
        ascii: `Monotonic Decreasing Stack — Next Greater Element:

  arr = [2, 1, 2, 4, 3]
  result = [-1, -1, -1, -1, -1] (initialize with -1)

  Process 2: stack = [2]
  Process 1: 1 < 2 (top), push. stack = [2, 1]
  Process 2: 2 > 1 (top): pop 1 → result[1]=2. 
             2 >= 2 (top): pop 2 → result[0]=2. stack empty, push. stack = [2]
  Process 4: 4 > 2 (top): pop 2 → result[2]=4. stack empty, push. stack = [4]
  Process 3: 3 < 4, push. stack = [4, 3]
  End: remaining [4,3] have no next greater → result stays -1.

  result = [2, 2, 4, -1, -1]`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Next greater element" / "previous smaller element"
  • "For each element, find the nearest element that is larger/smaller"
  • "Daily temperatures" / "stock span"
  • Histogram problems
  • Problems where the answer for one element depends on nearby elements in a monotone fashion
  • "Nearest/next/previous smaller/larger" to the left or right

TYPICAL PROBLEM STATEMENTS:
  • "For each day, find how many days until a warmer temperature"
  • "Find next greater element for each element in the array"
  • "Find the largest rectangle in a histogram"
  • "Stock span: how many consecutive days before was the price ≤ today's price?"
  • "Sum of subarray minimums"
  • "Find the nearest smaller values to the left/right"

KEYWORDS:
  next greater, previous smaller, nearest, span, histogram, rectangle,
  monotone, increasing stack, decreasing stack, dominant element

MONOTONE INCREASING vs DECREASING:
  Increasing stack (bottom to top increases):
    Popping happens when current < top → finds "next smaller to the right"
    Useful for: next smaller element, previous larger element
  
  Decreasing stack (bottom to top decreases):
    Popping happens when current > top → finds "next greater to the right"
    Useful for: next greater element, daily temperatures

WHEN NOT TO USE:
  ✗ Need to maintain a sliding window maximum (use monotonic deque)
  ✗ Need the k-th largest/smallest (use heap)
  ✗ No "nearest" or "next/previous" constraint in the problem`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
We process elements left to right. We maintain a stack of elements (or their indices) that have NOT yet found their "next greater/smaller" answer. When a new element arrives:
  • If it answers the "next greater" question for elements on the stack → pop those elements, recording this new element as their answer.
  • Otherwise, it goes on the stack to wait for its own answer later.

BRUTE FORCE:
  For each element, scan all elements to its right. O(n²).

HOW MONOTONIC STACK IMPROVES IT:
  Each element is pushed once and popped once → O(2n) = O(n) total.
  When we pop an element, we immediately know its answer — the element that caused the pop is the "next greater."

THE ALGORITHM (Next Greater Element):
  Initialize stack = empty, result = array of -1.
  For each index i from 0 to n-1:
    while stack not empty AND arr[stack.top] < arr[i]:
      poppedIdx = stack.pop()
      result[poppedIdx] = arr[i]    // arr[i] is next greater for poppedIdx
    stack.push(i)
  // Remaining elements in stack have no next greater → result[them] = -1`,
        ascii: `Next Greater Element — Animation:

  arr: [3, 1, 4, 1, 5, 9]
  idx:  0  1  2  3  4  5

  i=0(3): stack=[0]
  i=1(1): 1<3, push. stack=[0,1]
  i=2(4): 4>1 → pop idx1, result[1]=4. 4>3 → pop idx0, result[0]=4. push. stack=[2]
  i=3(1): 1<4, push. stack=[2,3]
  i=4(5): 5>1 → pop idx3, result[3]=5. 5>4 → pop idx2, result[2]=5. push. stack=[4]
  i=5(9): 9>5 → pop idx4, result[4]=9. push. stack=[5]
  End: stack=[5], idx5 has no next greater → result[5]=-1.

  result = [4, 4, 5, 5, 9, -1]`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Daily Temperatures
temps = [73, 74, 75, 71, 69, 72, 76, 73]
Find: how many days until a warmer temperature?

Stack stores indices. Monotone decreasing (by temperature).

i=0(73): stack=[0]
i=1(74): 74>73 → pop 0, answer[0]=1-0=1. push. stack=[1]
i=2(75): 75>74 → pop 1, answer[1]=2-1=1. push. stack=[2]
i=3(71): 71<75, push. stack=[2,3]
i=4(69): 69<71, push. stack=[2,3,4]
i=5(72): 72>69 → pop 4, answer[4]=5-4=1. 72>71 → pop 3, answer[3]=5-3=2. 72<75, push. stack=[2,5]
i=6(76): 76>72 → pop 5, answer[5]=6-5=1. 76>75 → pop 2, answer[2]=6-2=4. push. stack=[6]
i=7(73): 73<76, push. stack=[6,7]
End: stack=[6,7] → answer[6]=0, answer[7]=0.

answer = [1, 1, 4, 2, 1, 1, 0, 0]`,
        ascii: `Diagram 1 — Stack State Over Time (Daily Temperatures):

  temps = [73, 74, 75, 71, 69, 72, 76, 73]
  
  Time:    i=0  i=1  i=2  i=3  i=4  i=5  i=6  i=7
  Stack:  [73] [74] [75] [75  [75  [75  [76] [76
                         71]  71   72]       73]
                              69]

  Arrow shows "next warmer" relationship:
  73 ─────────► 74 (1 day)
  74 ─────────► 75 (1 day)
  75 ───────────────────────► 76 (4 days)
  71 ───────────► 72 (2 days)

Diagram 2 — Monotone Stack Property:

  DECREASING stack (for "next greater"):
  Bottom ──────────────────── Top
  large                        small
  
  When new element arrives and is LARGER than top:
    → Top found its "next greater" → pop and record answer

Diagram 3 — Previous Smaller (used in histograms):

  Traverse LEFT TO RIGHT, use INCREASING stack.
  When popping: top found its "previous smaller" = new bottom after pop.
  
  OR traverse RIGHT TO LEFT with DECREASING stack.`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n)
  Each element is pushed onto the stack exactly once and popped at most once. Total push operations: n. Total pop operations: ≤ n. Total: O(2n) = O(n).

SPACE COMPLEXITY: O(n)
  The stack can hold at most n elements (if array is monotone decreasing, nothing ever gets popped until the end). Space: O(n).

WHY IT'S O(n) DESPITE THE INNER WHILE LOOP:
  The inner while loop pops elements. The total number of pops across ALL iterations of the outer loop is at most n (each element is pushed exactly once → can be popped at most once). Amortized analysis: O(n) total pops across all iterations → O(n) overall.

COMPARISON TABLE:
  Approach          Time    Space   Notes
  ─────────────────────────────────────────────
  Brute Force       O(n²)   O(1)    Nested loops
  Monotonic Stack   O(n)    O(n)    Amortized linear
  ─────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Next Greater Element I',
        body: `PROBLEM STATEMENT:
Given two arrays nums1 and nums2 (nums1 is a subset of nums2), for each element in nums1, find its next greater element in nums2. Return -1 if none exists.
Example: nums1=[4,1,2], nums2=[1,3,4,2] → [-1,3,-1]
(4: no greater in [1,3,4,2] after position of 4; 1: next greater is 3; 2: no greater)

WHY THIS PATTERN FITS:
Find next greater element in nums2 for specific values. Process nums2 with a monotonic decreasing stack, storing results in a hash map. Then look up each nums1 element in the map.

PATTERN RECOGNITION PROCESS:
  1. "Next greater" for elements ✓
  2. Find for specific subset ✓
  → Monotonic decreasing stack on nums2 + hash map lookup.

VISUAL WALKTHROUGH:
  nums2 = [1, 3, 4, 2]
  map = {}
  
  i=0(1): stack=[1]
  i=1(3): 3>1 → pop 1 → map[1]=3. push 3. stack=[3]
  i=2(4): 4>3 → pop 3 → map[3]=4. push 4. stack=[4]
  i=3(2): 2<4, push. stack=[4,2]
  End: stack=[4,2] → map[4]=-1, map[2]=-1.
  
  map = {1:3, 3:4, 4:-1, 2:-1}
  
  nums1=[4,1,2]: look up → [-1, 3, -1] ✓`,
        ascii: `nums2 = [1, 3, 4, 2]

  i=0: val=1, stack=[1]. (push 1, stack stores values here)
  i=1: val=3. 3>1(top) → pop 1, map[1]=3. push 3.
  i=2: val=4. 4>3(top) → pop 3, map[3]=4. push 4.
  i=3: val=2. 2<4, push. stack=[4,2].

  After loop: remaining elements have no next greater → map[4]=-1, map[2]=-1.

  Query: nums1=[4,1,2]
  map[4]=-1, map[1]=3, map[2]=-1 → [-1, 3, -1]`,
      },
      {
        name: '6b. Pseudocode — Next Greater Element I',
        body: `DRY RUN: nums1=[2,4], nums2=[1,2,3,4]
  i=0(1): stack=[1]
  i=1(2): 2>1 → pop 1, map[1]=2. push 2. stack=[2]
  i=2(3): 3>2 → pop 2, map[2]=3. push 3. stack=[3]
  i=3(4): 4>3 → pop 3, map[3]=4. push 4. stack=[4]
  End: map[4]=-1.
  map={1:2, 2:3, 3:4, 4:-1}
  nums1=[2,4] → [3,-1] ✓

COMPLEXITY: Time O(m+n), Space O(n) for stack and map

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function nextGreaterElement(nums1, nums2):
    map = {}        // value → its next greater
    stack = []      // monotone decreasing stack of values

    for each num in nums2:
        while stack is not empty AND stack.top < num:
            smaller = stack.pop()
            map[smaller] = num   // num is next greater for smaller
        stack.push(num)

    // Remaining stack elements have no next greater
    while stack is not empty:
        map[stack.pop()] = -1

    // Answer queries
    result = []
    for each num in nums1:
        result.append(map[num])
    return result`,
      },
      {
        name: '7. Solved Medium — Daily Temperatures',
        body: `PROBLEM STATEMENT:
Given an array temperatures, return an array answer where answer[i] is the number of days you have to wait after day i for a warmer temperature. If no future day is warmer, put 0.
Example: temperatures=[73,74,75,71,69,72,76,73] → [1,1,4,2,1,1,0,0]

WHY THIS PATTERN FITS:
"How many days until warmer" = "next greater to the right." We store indices in the stack to compute the day difference. Monotone decreasing stack by temperature.

PATTERN RECOGNITION PROCESS:
  1. "Next warmer day" = "next greater element" ✓
  2. Need the distance, not just the value → store indices ✓
  3. Monotone decreasing stack by temperature value.

VISUAL WALKTHROUGH: (done in section 4, result = [1,1,4,2,1,1,0,0])`,
        ascii: `Key insight: store INDICES in stack (not values), to compute distance.

  temps = [73, 74, 75, 71, 69, 72, 76, 73]
   idx:     0   1   2   3   4   5   6   7

  When we pop index j because temps[i] > temps[j]:
    answer[j] = i - j  (days until warmer)

  Stack (indices, temp at top shown):
  Start:    [0(73)]
  i=1(74):  pop 0(73)→ans[0]=1. push 1. [1(74)]
  i=2(75):  pop 1(74)→ans[1]=1. push 2. [2(75)]
  i=3(71):  push.  [2(75),3(71)]
  i=4(69):  push.  [2(75),3(71),4(69)]
  i=5(72):  pop 4→ans[4]=1, pop 3→ans[3]=2. push 5. [2(75),5(72)]
  i=6(76):  pop 5→ans[5]=1, pop 2→ans[2]=4. push 6. [6(76)]
  i=7(73):  push.  [6(76),7(73)]
  End:      ans[6]=0, ans[7]=0.`,
      },
      {
        name: '7b. Pseudocode — Daily Temperatures',
        body: `DRY RUN: temps=[30,40,50,60], all ascending
  i=0(30): stack=[0]
  i=1(40): 40>30 → pop 0, ans[0]=1-0=1. push 1. stack=[1]
  i=2(50): 50>40 → pop 1, ans[1]=2-1=1. push 2. stack=[2]
  i=3(60): 60>50 → pop 2, ans[2]=3-2=1. push 3. stack=[3]
  End: ans[3]=0.
  Result: [1,1,1,0] ✓

COMPLEXITY: Time O(n), Space O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function dailyTemperatures(temperatures):
    n = length(temperatures)
    answer = array of n zeros
    stack = []   // stores indices, monotone decreasing by temperature

    for i from 0 to n-1:
        while stack is not empty AND temperatures[stack.top] < temperatures[i]:
            prevIdx = stack.pop()
            answer[prevIdx] = i - prevIdx   // days to wait

        stack.push(i)

    // Remaining indices in stack: no warmer day found → answer stays 0
    return answer`,
      },
      {
        name: '8. Solved Hard — Largest Rectangle in Histogram',
        body: `PROBLEM STATEMENT:
Given an array heights representing a histogram (each bar has width 1), find the area of the largest rectangle in the histogram.
Example: heights=[2,1,5,6,2,3] → 10 (rectangle of height 5 spanning indices 2-3, width 2)

WHY THIS PATTERN FITS:
For each bar, the largest rectangle with that bar as the height extends left until we hit a shorter bar (left boundary) and right until we hit a shorter bar (right boundary). Finding "previous smaller to the left" and "next smaller to the right" for each bar is exactly the monotonic stack's job.

PATTERN RECOGNITION PROCESS:
  1. For each bar, find left boundary (prev smaller) and right boundary (next smaller) ✓
  2. "Previous/Next smaller" → monotonic stack ✓
  3. Area = height × (rightBoundary - leftBoundary - 1)
  → Monotone increasing stack (find next smaller on the right).

VISUAL WALKTHROUGH:
  heights = [2, 1, 5, 6, 2, 3]
  Process each bar, computing area when it's popped (right boundary found).

  Stack stores indices. Monotone increasing.
  i=0(2): push. stack=[0]
  i=1(1): 1<2(top) → pop 0. Pop! Bar 0 (h=2) has right boundary at 1, left boundary = stack empty → -1.
           Width = 1-(-1)-1 = 1. Area = 2×1 = 2. Push 1. stack=[1]
  i=2(5): 5>1, push. stack=[1,2]
  i=3(6): 6>5, push. stack=[1,2,3]
  i=4(2): 2<6(top) → pop 3 (h=6). right=4, left=stack.top=2. Width=4-2-1=1. Area=6×1=6.
           2<5(top) → pop 2 (h=5). right=4, left=stack.top=1. Width=4-1-1=2. Area=5×2=10. ← MAX!
           2>1, push. stack=[1,4]
  i=5(3): 3>2, push. stack=[1,4,5]
  End: pop remaining:
    pop 5(h=3): right=6(sentinel), left=stack.top=4. Width=6-4-1=1. Area=3.
    pop 4(h=2): right=6, left=stack.top=1. Width=6-1-1=4. Area=8.
    pop 1(h=1): right=6, left=-1. Width=6-(-1)-1=6. Area=6.
  Max area = 10 ✓`,
        ascii: `heights = [2, 1, 5, 6, 2, 3]

  Histogram:
       █
     █ █
     █ █   █
  █  █ █ █ █
  2  1  5  6  2  3

  Largest rectangle: ████ (height=5, width=2, area=10)
                      spanning indices 2 and 3

  Key: when bar i is POPPED (right boundary found at j):
    left boundary = index below it in stack (or -1 if empty)
    width = j - leftBoundary - 1
    area  = height[i] × width`,
      },
      {
        name: '8b. Pseudocode — Largest Rectangle in Histogram',
        body: `COMPLEXITY:
  Time: O(n) — each bar pushed and popped at most once
  Space: O(n) — stack size

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function largestRectangleArea(heights):
    stack = []        // monotone increasing stack of indices
    maxArea = 0
    n = length(heights)

    for i from 0 to n:   // include i=n to flush remaining bars
        currHeight = (i == n) ? 0 : heights[i]   // sentinel 0 at end

        while stack is not empty AND heights[stack.top] > currHeight:
            h = heights[stack.pop()]
            
            if stack is empty:
                width = i
            else:
                width = i - stack.top - 1

            area = h * width
            maxArea = max(maxArea, area)

        stack.push(i)

    return maxArea`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Baseball Game
Difficulty: Easy
Why this pattern applies: Simulates a stack where operations modify a running score. Not strictly monotonic, but demonstrates the stack-as-state pattern that underpins monotonic stack thinking.
Hint: Use a plain stack. For each operation: integer → push; '+' → push sum of top two; 'D' → push double of top; 'C' → pop. Sum remaining stack.

Problem 2 — Remove Duplicate Letters (Lexicographically Smallest)
Difficulty: Easy-Medium
Why this pattern applies: Build the lexicographically smallest string with each letter appearing once. Maintain a monotone increasing stack of characters — when a smaller char arrives and the top can appear later, pop it.
Hint: Use a monotone increasing stack of characters. Pop top if top > current char AND top appears again later in the string. Mark visited characters to avoid re-adding.

MEDIUM:

Problem 1 — 132 Pattern
Difficulty: Medium
Why this pattern applies: Find indices i<j<k where nums[i]<nums[k]<nums[j]. Use a monotone decreasing stack traversed RIGHT TO LEFT. Track the "third value" (nums[k]) — the largest number popped so far.
Hint: Traverse right to left. Keep a monotone decreasing stack. When popping, update the "third" value (the 2 in 1-3-2 pattern). If current element < third → pattern found.

Problem 2 — Sum of Subarray Minimums
Difficulty: Medium
Why this pattern applies: For each element, find how many subarrays have it as the minimum. Use monotonic increasing stack to find "previous less or equal" and "next less" boundaries for each element.
Hint: For each element arr[i], find left[i] = elements to the left where arr[i] is the min, right[i] = elements to the right. contribution = arr[i] × left[i] × right[i]. Sum all contributions.

HARD:

Problem 1 — Trapping Rain Water (Stack Approach)
Difficulty: Hard
Why this pattern applies: When a taller bar is found, water fills between it and the bar at the new stack top. Use a monotone decreasing stack — when a taller bar pops the top, compute water volume trapped.
Hint: Stack stores indices. When heights[i] > heights[top], pop top and compute water between heights[i] and heights[new top], bounded by the minimum of both sides.

Problem 2 — Maximum Rectangle in Binary Matrix
Difficulty: Hard
Why this pattern applies: For each row, compute the histogram height (consecutive 1s above). Then apply "Largest Rectangle in Histogram" on each row's histogram. Monotonic stack is used per row.
Hint: Build histogram heights row by row: heights[j] = heights[j]+1 if matrix[i][j]=='1', else 0. Apply the largest rectangle in histogram algorithm to each row's heights array.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — MONOTONIC STACK

Pattern Purpose:
  Maintain a stack in monotone (increasing or decreasing) order to find "next/previous greater/smaller" elements for each position in O(n) time.

Recognition Clues:
  • "Next greater element" / "previous smaller element"
  • "How many days until warmer temperature"
  • Histogram / rectangle area problems
  • "Span" problems
  • Elements waiting for a "trigger" (larger/smaller element)

Common Use Cases:
  • Next Greater Element
  • Daily Temperatures
  • Largest Rectangle in Histogram
  • Trapping Rain Water (stack version)
  • Stock Span
  • Sum of Subarray Minimums

Complexity:
  Time:  O(n) — each element pushed and popped at most once
  Space: O(n) — stack size

Key Takeaways:
  1. DECREASING STACK → finds next GREATER elements (pop when curr > top)
  2. INCREASING STACK → finds next SMALLER elements (pop when curr < top)
  3. STORE INDICES (not values) when you need distance or left/right boundaries
  4. AMORTIZED O(n): inner while loop looks expensive but total pops ≤ n across all iterations
  5. HISTOGRAM: when popping, left boundary = new stack top, right boundary = current index
  6. SENTINEL: add a 0 at the end of histogram heights to flush all remaining stack elements`,
      },
    ],
  },

  // ============================================================
  // 11. MONOTONIC DEQUE
  // ============================================================
  pat_mono_deque: {
    title: 'Monotonic Deque',
    why: 'Monotonic Deque extends the monotonic stack concept to a sliding window. It enables O(n) sliding window maximum/minimum queries — a problem that even a monotonic stack cannot solve because the window also removes elements from the front as it slides.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
A Monotonic Deque (double-ended queue) maintains elements in monotone order AND supports removal from both ends. As the sliding window moves right: (1) we remove expired elements from the front (they've left the window), and (2) we remove smaller/larger elements from the back (they'll never be the answer). The front always holds the current window's maximum or minimum.

WHY DOES IT EXIST?
Sliding window maximum cannot be solved with a simple stack (stack only removes from the top/back). It can't be solved with a regular queue (we'd need to remove arbitrary elements). The deque combines both: front removals for expired elements, back removals for useless elements.

WHAT PROBLEM DOES IT SOLVE?
  • Sliding window maximum (or minimum)
  • Jump Game VI (max score sliding window DP)
  • Shortest Subarray with Sum at Least K (deque-based prefix sum)
  • Maximum of each window of size k in a stream
  • Constrained Subset Sum

REAL-WORLD ANALOGY:
A "VIP queue" at an event. People enter from the back. A celebrity arriving at the back causes all less-famous people behind them to be removed (they'll never be the most famous). When the window moves forward, the oldest person (front) leaves if their ticket number is out of window range. At any time, the front is always the most famous person currently in the window.`,
        ascii: `Sliding Window Maximum (k=3, arr=[1,3,-1,-3,5,3,6,7]):

Window    Deque (indices)   Max
[1,3,-1]   [1(3),-1(0)...]   Hmm let's trace properly:

arr  = [1, 3,-1,-3, 5, 3, 6, 7]
idx:    0  1  2  3  4  5  6  7

Process i=0(1): deque=[0]
Process i=1(3): 3>arr[0]=1 → remove 0. deque=[1]
Process i=2(-1): -1<3. push. deque=[1,2]. Window complete (k=3): max=arr[deque.front=1]=3
Process i=3(-3): -3<-1. push. deque=[1,2,3]. Remove front if idx<(3-3+1)=1? idx1=1 is valid. max=3
Process i=4(5): 5>arr[3]→pop3, 5>arr[2]→pop2, 5>arr[1]→pop1. deque=[4]. Remove front if idx<2? idx4≥2. max=5
Process i=5(3): 3<5. push. deque=[4,5]. max=arr[4]=5
Process i=6(6): 6>arr[5]→pop5, 6>arr[4]→pop4. deque=[6]. max=6
Process i=7(7): 7>arr[6]→pop6. deque=[7]. max=7
Result: [3,3,5,5,6,7]`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Maximum (or minimum) of every window of size k"
  • Sliding window with max/min needed efficiently
  • "Shortest subarray with sum ≥ k" (deque-based approach)
  • DP transitions that need the best value within a sliding range
  • "Constrained" window problems where you need best value in last k positions

TYPICAL PROBLEM STATEMENTS:
  • "Find the maximum value in each sliding window of size k"
  • "Find the minimum of every subarray of length k"
  • "Constrained Subset Sum: DP where you look back at most k positions for the maximum"
  • "Shortest Subarray with Sum at Least K"
  • "Jump Game VI: from each position, jump 1..k positions, maximize score"

KEYWORDS:
  sliding window maximum, sliding window minimum, window of size k,
  deque, double-ended queue, look back k positions, stream max

DIFFERENCE FROM MONOTONIC STACK:
  Monotonic Stack: elements only exit from one end (top/back). Good for "next greater" globally.
  Monotonic Deque: elements exit from BOTH ends. Front = window expiry, Back = monotone order.
  
WHEN NOT TO USE:
  ✗ No sliding window (use monotonic stack for "next greater")
  ✗ Need k-th largest (use heap)
  ✗ Dynamic updates to array (use segment tree)`,
      },
      {
        name: '3. Core Idea',
        body: `INVARIANT:
The deque stores indices of elements in the current window. Elements in the deque are in DECREASING order of their array values (for max). The front is always the index of the current window's maximum.

TWO OPERATIONS PER STEP:
1. EXPIRE OLD ELEMENTS (from front):
   If deque.front falls outside current window [i-k+1, i] → remove from front.
   
2. MAINTAIN MONOTONE ORDER (from back):
   Before pushing index i, remove all indices j from the back where arr[j] ≤ arr[i].
   (arr[j] will never be a window maximum again — any window containing j also contains i, and arr[i] ≥ arr[j].)

3. PUSH current index i to the back.

4. RECORD ANSWER: deque.front is the current window maximum (once window is full).

THE KEY INSIGHT:
When we're about to push a new element arr[i], any element in the back of the deque that is ≤ arr[i] can be discarded PERMANENTLY. If they're not the max now, and they'll leave the window BEFORE arr[i] (since they came first), they can never be the maximum of any future window that includes arr[i].`,
        ascii: `Algorithm Trace — Sliding Window Max, k=3:

  arr = [2, 3, 4, 1, 2]
  idx:   0  1  2  3  4

  i=0: push 0. deque=[0(val2)]. window not full yet.
  i=1: arr[0]=2 ≤ arr[1]=3 → pop 0. push 1. deque=[1(val3)]. not full.
  i=2: arr[1]=3 ≤ arr[2]=4 → pop 1. push 2. deque=[2(val4)]. WINDOW FULL. ans[0]=arr[2]=4
  i=3: arr[2]=4 > arr[3]=1 → just push. deque=[2(4),3(1)].
       front idx=2 >= i-k+1=1 → valid. ans[1]=arr[2]=4
  i=4: arr[3]=1 ≤ arr[4]=2 → pop 3. arr[2]=4 > 2 → stop. push 4. deque=[2(4),4(2)].
       front idx=2 >= i-k+1=2 → valid. ans[2]=arr[2]=4
  Result: [4, 4, 4]`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Sliding Window Maximum
arr=[1,3,-1,-3,5,3,6,7], k=3

i=0(1): deque=[] → push 0. deque=[0]
i=1(3): arr[0]=1<3 → pop 0. push 1. deque=[1]
i=2(-1): -1<3 → push. deque=[1,2]. Window [i-k+1..i]=[0,2] full. front=1, ans=[3]
i=3(-3): -3<-1 → push. deque=[1,2,3]. front=1, idx1 in [1,3]? Yes. ans=[3,3]
i=4(5): -3<5→pop3. -1<5→pop2. 3<5→pop1. push 4. deque=[4]. front=4, idx4 in [2,4]? Yes. ans=[3,3,5]
i=5(3): 3<5 → push. deque=[4,5]. front=4, idx4 in [3,5]? Yes. ans=[3,3,5,5]
i=6(6): 3<6→pop5. 5<6→pop4. push 6. deque=[6]. front=6 in [4,6]? Yes. ans=[3,3,5,5,6]
i=7(7): 6<7→pop6. push 7. deque=[7]. front=7 in [5,7]? Yes. ans=[3,3,5,5,6,7]
Answer: [3,3,5,5,6,7] ✓`,
        ascii: `Diagram 1 — Window Sliding with Deque:

  arr = [1, 3, -1, -3, 5, 3, 6, 7]
  k=3

  Window [0,2]: max=3. Deque=[idx1(3), idx2(-1)]
                                 ↑front
  Window [1,3]: max=3. Deque=[idx1(3), idx2(-1), idx3(-3)]
  Window [2,4]: max=5. Deque=[idx4(5)]   (5 dominates all)
  Window [3,5]: max=5. Deque=[idx4(5), idx5(3)]
  Window [4,6]: max=6. Deque=[idx6(6)]
  Window [5,7]: max=7. Deque=[idx7(7)]

Diagram 2 — Why Elements are Discarded:

  If arr[j] ≤ arr[i] and j < i:
    j expires from window BEFORE i (j came first)
    j is never larger than i
    → j can NEVER be the max of any future window that includes i
    → j is USELESS → remove from back

Diagram 3 — Deque Operations Summary:

  For each new index i:
  ┌─────────────────────────────────────────────┐
  │ BACK: while deque.back exists AND           │
  │       arr[deque.back] ≤ arr[i]: pop back   │
  │       Then: push i to back                  │
  │                                             │
  │ FRONT: if deque.front < i-k+1: pop front   │
  │        (element left the window)            │
  │                                             │
  │ ANSWER: arr[deque.front] = window max       │
  └─────────────────────────────────────────────┘`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n)
  Each index is added to the deque exactly once and removed at most once. Total operations across all n steps: at most 2n pushes + 2n pops = 4n = O(n).

SPACE COMPLEXITY: O(k)
  The deque holds at most k indices at any time (the window size). In the worst case (sorted descending array), all k indices are in the deque simultaneously.

COMPARISON TABLE:
  Approach              Time        Space   Notes
  ─────────────────────────────────────────────────
  Brute Force           O(n×k)      O(1)    Scan each window
  Sparse Table          O(n log n)  O(n log n)  Static query
  Segment Tree          O(n log n)  O(n)    Dynamic updates
  Monotonic Deque       O(n)        O(k)    Optimal for this problem
  ─────────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Moving Average from Data Stream',
        body: `PROBLEM STATEMENT:
Implement a moving average data structure that computes the average of the last k numbers in a stream.
Example: k=3. next(1)=1.0, next(10)=5.5, next(3)=4.67, next(5)=6.0

WHY THIS PATTERN FITS:
Sliding window sum over a stream. Use a deque (or circular buffer) to maintain the last k elements, adding new and removing old. Sum updates in O(1) per step.

PATTERN RECOGNITION PROCESS:
  1. Sliding window of fixed size k ✓
  2. Stream of values, maintain last k ✓
  3. O(1) per update needed ✓
  → Simple queue (deque used as circular buffer).`,
        ascii: `  Stream: 1, 10, 3, 5   k=3
  
  After 1:   queue=[1],      sum=1,   avg=1/1=1.0
  After 10:  queue=[1,10],   sum=11,  avg=11/2=5.5
  After 3:   queue=[1,10,3], sum=14,  avg=14/3=4.67
  After 5:   queue=[10,3,5], sum=18,  avg=18/3=6.0
              ↑ remove 1 (expired)`,
      },
      {
        name: '6b. Pseudocode — Moving Average',
        body: `DRY RUN: k=3, values=[1,10,3,5]
  After 1: q=[1], sum=1, return 1/1=1.0
  After 10: q=[1,10], sum=11, return 11/2=5.5
  After 3: q=[1,10,3], sum=14, return 14/3=4.67
  After 5: remove 1→sum-=1, add 5→sum+=5. q=[10,3,5], sum=18. return 18/3=6.0

COMPLEXITY: Time O(1) per insert, Space O(k)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

class MovingAverage:
    constructor(size):
        this.k = size
        this.queue = deque()
        this.windowSum = 0

    function next(val):
        if length(this.queue) == this.k:
            this.windowSum -= this.queue.popleft()   // remove oldest

        this.queue.append(val)
        this.windowSum += val
        return this.windowSum / length(this.queue)`,
      },
      {
        name: '7. Solved Medium — Sliding Window Maximum',
        body: `PROBLEM STATEMENT:
Given an integer array nums and a sliding window of size k, return the maximum value of each window as it slides from left to right.
Example: nums=[1,3,-1,-3,5,3,6,7], k=3 → [3,3,5,5,6,7]

WHY THIS PATTERN FITS:
The canonical monotonic deque problem. For each window position, we need the maximum in O(1). Deque maintains maximum at front — front expiry removes old elements, back cleanup removes useless smaller elements.

PATTERN RECOGNITION PROCESS:
  1. Sliding window ✓
  2. Maximum of each window ✓
  3. O(n) required ✓
  → Monotone decreasing deque.

VISUAL WALKTHROUGH: (done fully in sections 3 and 4)
  Result: [3,3,5,5,6,7]`,
        ascii: `Full trace already shown in section 4.

Key pattern:
  Deque always holds indices of USEFUL candidates in DECREASING value order.
  Front = current window max. Back = smallest candidate.
  
  Window:     [1, 3,-1] [3,-1,-3] [-1,-3,5] [-3,5,3] [5,3,6] [3,6,7]
  Deque idx:    [1,2]    [1,2,3]    [4]       [4,5]   [6]     [7]
  Max:            3         3         5         5       6       7`,
      },
      {
        name: '7b. Pseudocode — Sliding Window Maximum',
        body: `DRY RUN: nums=[2,1,5,3,6,4,8,7], k=4
  i=0(2): deque=[0]
  i=1(1): 1<2, push. deque=[0,1]
  i=2(5): 5>1→pop1. 5>2→pop0. deque=[2]
  i=3(3): 3<5. push. deque=[2,3]. Window full. ans=[5]
  i=4(6): 6>3→pop3. 6>5→pop2. deque=[4]. front4 in [1,4]? Yes. ans=[5,6]
  i=5(4): 4<6. push. deque=[4,5]. front4 in [2,5]? Yes. ans=[5,6,6]
  i=6(8): 8>4→pop5. 8>6→pop4. deque=[6]. front6 in [3,6]? Yes. ans=[5,6,6,8]
  i=7(7): 7<8. push. deque=[6,7]. front6 in [4,7]? Yes. ans=[5,6,6,8,8]
  Result: [5,6,6,8,8] ✓

COMPLEXITY: Time O(n), Space O(k)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function maxSlidingWindow(nums, k):
    deque = []     // stores indices, front = max index
    result = []
    n = length(nums)

    for i from 0 to n-1:
        // Remove indices outside window from front
        while deque is not empty AND deque.front < i - k + 1:
            deque.popleft()

        // Remove indices of smaller elements from back
        while deque is not empty AND nums[deque.back] <= nums[i]:
            deque.popback()

        deque.pushback(i)

        // Record answer once window is full
        if i >= k - 1:
            result.append(nums[deque.front])

    return result`,
      },
      {
        name: '8. Solved Hard — Jump Game VI',
        body: `PROBLEM STATEMENT:
You are given a 0-indexed integer array nums and an integer k. You start at index 0 and can jump 1 to k steps forward. On each jump, your score increases by nums[destination]. Return the maximum score you can accumulate to reach index n-1.
Example: nums=[1,-1,-2,4,-7,3], k=2 → 7 (jump 0→1→3→5, score=1+(-1)+4+3=7)

WHY THIS PATTERN FITS:
DP where dp[i] = max score to reach index i. dp[i] = nums[i] + max(dp[i-k], dp[i-k+1], ..., dp[i-1]). We need the maximum of the last k dp values — sliding window maximum of a DP array. Use monotonic deque on dp values.

PATTERN RECOGNITION PROCESS:
  1. DP with "max of last k values" ✓
  2. Sliding window maximum over DP array ✓
  → Monotonic deque on dp array.

VISUAL WALKTHROUGH:
  nums=[1,-1,-2,4,-7,3], k=2
  dp[0]=1 (start)
  dp[1]=nums[1]+max(dp[0])=-1+1=0. deque for max(dp[0..0])=[0(val1)]
  dp[2]=nums[2]+max(dp[0],dp[1])=-2+max(1,0)=-2+1=-1. deque=[0(1),1(0)]
  dp[3]=nums[3]+max(dp[1],dp[2])=4+max(0,-1)=4+0=4. deque=[1(0),2(-1)]; max=dp[1]=0
  dp[4]=nums[4]+max(dp[2],dp[3])=-7+max(-1,4)=-7+4=-3. deque=[3(4)]
  dp[5]=nums[5]+max(dp[3],dp[4])=3+max(4,-3)=3+4=7. Answer=dp[5]=7 ✓`,
        ascii: `DP transition: dp[i] = nums[i] + max(dp[j]) for j in [i-k, i-1]

  nums = [1, -1, -2, 4, -7, 3]
  k=2

  dp[0] = 1
  dp[1] = nums[1] + max(dp[0])       = -1 + 1 = 0
  dp[2] = nums[2] + max(dp[0],dp[1]) = -2 + 1 = -1
  dp[3] = nums[3] + max(dp[1],dp[2]) =  4 + 0 =  4
  dp[4] = nums[4] + max(dp[2],dp[3]) = -7 + 4 = -3
  dp[5] = nums[5] + max(dp[3],dp[4]) =  3 + 4 =  7  ← answer

  Monotonic deque maintains the max of the last k dp values in O(1) per step.`,
      },
      {
        name: '8b. Pseudocode — Jump Game VI',
        body: `COMPLEXITY:
  Time: O(n) — each dp index pushed and popped at most once
  Space: O(n) for dp array + O(k) for deque

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function maxResult(nums, k):
    n = length(nums)
    dp = array of size n
    dp[0] = nums[0]
    deque = [0]    // stores indices, front = max dp index

    for i from 1 to n-1:
        // Remove indices outside window [i-k, i-1] from front
        while deque is not empty AND deque.front < i - k:
            deque.popleft()

        // dp[i] = nums[i] + best dp value in window
        dp[i] = nums[i] + dp[deque.front]

        // Maintain monotone decreasing deque (by dp value)
        while deque is not empty AND dp[deque.back] <= dp[i]:
            deque.popback()
        deque.pushback(i)

    return dp[n-1]`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Maximum of All Subarrays of Size K (basic version)
Difficulty: Easy
Why this pattern applies: Fundamental monotonic deque application. For each window of exactly k elements, report the maximum. Standard sliding window max.
Hint: Use a monotonic decreasing deque storing indices. For each index i: remove expired front (< i-k+1), remove smaller back elements, push i. Output arr[deque.front] for each i ≥ k-1.

Problem 2 — Minimum Value to Get Positive Step by Step Sum
Difficulty: Easy
Why this pattern applies: Although solvable by prefix sum, the sliding minimum concept helps understand deque behavior. Use sliding minimum to find the worst prefix sum point.
Hint: Compute prefix sums. Find the minimum prefix sum. Answer = max(1, 1 - minPrefixSum).

MEDIUM:

Problem 1 — Longest Subarray with Sum ≤ K (Sliding Window + Deque)
Difficulty: Medium
Why this pattern applies: Use a deque to maintain a monotone increasing prefix sum. For each right endpoint, find the leftmost valid left endpoint using deque. Deque-based optimization on prefix sums.
Hint: Build prefix sums. Maintain monotone increasing deque of indices. For each right endpoint j, pop from front while deque.front is valid (prefix[j]-prefix[front] ≥ k). Record length.

Problem 2 — Constrained Subsequence Sum
Difficulty: Medium
Why this pattern applies: DP where dp[i] = max(nums[i], nums[i] + max(dp[i-k..i-1])). Same as Jump Game VI. Sliding window max over last k DP values using monotonic deque.
Hint: dp[i] = nums[i] + max(0, max(dp[i-k..i-1])). Use deque to maintain max of last k dp values.

HARD:

Problem 1 — Shortest Subarray with Sum at Least K
Difficulty: Hard
Why this pattern applies: Find shortest subarray with sum ≥ k (note: array has negative numbers — sliding window alone won't work). Use prefix sums + monotone increasing deque of prefix sum indices.
Hint: Build prefix array. Maintain monotone increasing deque. For each j, while prefix[j]-prefix[deque.front] ≥ k, record length j-deque.front and pop front. Pop back while prefix[back] ≥ prefix[j].

Problem 2 — Maximum Sum Circular Subarray (Deque Variant)
Difficulty: Hard
Why this pattern applies: In circular array max subarray, the maximum spanning the circular boundary equals totalSum - minimum subarray. Minimum subarray can be found using a deque-based sliding window on prefix sums.
Hint: Case 1: max subarray is non-circular → Kadane's algorithm. Case 2: circular → totalSum - minSubarraySum. Take max of both cases (handle all-negative case separately).`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — MONOTONIC DEQUE

Pattern Purpose:
  Maintain sliding window maximum/minimum in O(1) per step by storing only "useful" candidates in a deque, removing expired elements from the front and dominated elements from the back.

Recognition Clues:
  • "Maximum/minimum of every window of size k"
  • Sliding window with max/min query
  • DP with "max of last k states"
  • Stream-based problems needing running max/min

Common Use Cases:
  • Sliding Window Maximum
  • Sliding Window Minimum
  • Jump Game VI (DP + window max)
  • Shortest Subarray with Sum ≥ K
  • Moving Average (simple deque as queue)
  • Constrained Subsequence Sum

Complexity:
  Time:  O(n) — each element pushed/popped at most once
  Space: O(k) — deque holds at most k elements

Key Takeaways:
  1. DECREASING DEQUE → sliding window MAXIMUM (front = max)
  2. INCREASING DEQUE → sliding window MINIMUM (front = min)
  3. TWO CLEANUP STEPS per iteration: expire front (window), clean back (monotone)
  4. STORE INDICES, not values — needed to check if front element has expired
  5. DP CONNECTION: monotonic deque optimizes DP[i] = f(i) + max/min(DP[i-k..i-1]) from O(nk) to O(n)`,
      },
    ],
  },

  // ============================================================
  // 12. TOP K ELEMENTS (HEAP)
  // ============================================================
  pat_top_k: {
    title: 'Top K Elements (Heap)',
    why: 'The Top K Elements pattern uses a heap (priority queue) to find the k largest, k smallest, or k most frequent elements efficiently in O(n log k) — far better than full sorting O(n log n) when k << n.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
When asked for the k best (largest, smallest, most frequent, closest) elements from a collection, we use a heap of size k. The heap always maintains the k "best" elements seen so far. When a new element is better than the worst element in the heap, we swap them.

WHY DOES IT EXIST?
Sorting the entire array to get top k is O(n log n). If k is small relative to n (e.g., k=5 and n=1 million), we waste time sorting 999,995 elements we don't need. A heap of size k does O(n log k) — only log k per element.

WHAT PROBLEM DOES IT SOLVE?
  • K largest elements in an array
  • K smallest elements in an array
  • K most frequent elements
  • K closest points to the origin
  • Kth largest element in a stream
  • Find the median from a data stream (two heaps)
  • K-way merge (merge k sorted lists)

REAL-WORLD ANALOGY:
A talent show with 1 million auditions and only 5 finalist spots. You don't need to rank all 1 million. Maintain a "worst of the best 5" list. As each audition happens: if they're better than the worst finalist, replace the worst. After all auditions, you have the top 5. That's a min-heap of size k.`,
        ascii: `Min-Heap of size k=3 (to find top 3 largest):

  Stream: [3, 1, 5, 12, 2, 11, 7]

  Start:
  heap = [3,1,5] → heapify → [1,3,5] (min-heap, 1 is top)
  
  Process 12: 12 > heap.min=1 → pop 1, push 12. heap=[3,5,12]
  Process 2:  2 < heap.min=3 → skip.
  Process 11: 11 > heap.min=3 → pop 3, push 11. heap=[5,11,12]
  Process 7:  7 > heap.min=5 → pop 5, push 7. heap=[7,11,12]
  
  Top 3 = [7, 11, 12] ✓`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Find k largest / k smallest" elements
  • "Top k most frequent"
  • "K closest points"
  • "Kth largest element in stream"
  • "Find median from data stream"
  • Results need to be the "k best" by some criterion

TYPICAL PROBLEM STATEMENTS:
  • "Return the k largest elements in the array"
  • "Find the k most frequent elements"
  • "Find k closest points to the origin"
  • "Design a class to find the kth largest in a stream"
  • "Find the running median of a stream"
  • "Merge k sorted arrays"

KEYWORDS:
  k largest, k smallest, k most frequent, k closest, kth largest,
  top k, heap, priority queue, running median, stream

HEAP CHOICE:
  Top k LARGEST → use MIN-HEAP of size k.
    Min-heap keeps the smallest of the top-k at the top → easy to evict if new element is larger.
  
  Top k SMALLEST → use MAX-HEAP of size k.
    Max-heap keeps the largest of the top-k at the top → easy to evict if new element is smaller.
  
  RUNNING MEDIAN → two heaps (max-heap for lower half, min-heap for upper half).

WHEN NOT TO USE:
  ✗ k == n (just sort the whole array)
  ✗ Need sorted order of top k (use sort or heap + extraction)
  ✗ Array is already sorted (use binary search to find k elements)`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
A min-heap of size k is like a "bouncer" for the top-k list. The bouncer only lets in elements larger than the worst current top-k element (the heap's minimum). When someone better arrives, the worst is evicted.

BRUTE FORCE:
  Sort all n elements: O(n log n). Take last k. Wasteful when k << n.

HOW HEAP IMPROVES IT:
  1. Build heap from first k elements: O(k log k)
  2. For each remaining element (n-k elements): O((n-k) log k)
  3. Total: O(n log k)
  When k=10 and n=1M: log(10)≈3 vs log(1M)≈20. Heap is ~7x faster per element.

THE ALGORITHM (Top K Largest):
  heap = min-heap, size k
  For each element x in array:
    Push x to heap
    If heap.size > k: pop heap.min   // evict the smallest
  // Heap now contains exactly k largest elements

RUNNING MEDIAN (Two Heaps):
  Lower half: max-heap (largest of lower half at top)
  Upper half: min-heap (smallest of upper half at top)
  Invariant: size(lowerHalf) == size(upperHalf) OR size(lowerHalf) == size(upperHalf)+1
  Median: lower.top if odd count, or (lower.top + upper.top)/2 if even.`,
        ascii: `Top K Largest — Min-Heap of size k:

  Insert each element:
  ┌─────────────────────────┐
  │ push(x)                 │
  │ if size > k: pop min    │   (evict smallest of top-k)
  └─────────────────────────┘
  
  After all elements: heap contains top-k largest.
  Heap.min = kth largest element.

Two-Heap Median:

  lower (max-heap):  [1, 2, 3]  ← top=3
                          ↕ (balance between heaps)
  upper (min-heap):  [4, 5, 6]  ← top=4
  
  Median = 3.5 (average of tops when equal size)
  
  When adding x:
    if x ≤ lower.top: add to lower
    else: add to upper
    Rebalance: move tops between heaps to maintain size invariant.`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Kth Largest Element in Array
nums=[3,2,1,5,6,4], k=2. Find 2nd largest.

Use min-heap of size k=2.

Process 3: heap=[3]. size=1 ≤ 2. heap=[3].
Process 2: heap=[2,3]. size=2 ≤ 2. heap=[2,3]. (min at top = 2)
Process 1: heap=[1,3,2]... push → pop min. pop 1. heap=[2,3].
Process 5: push → heap size=3 → pop min=2. heap=[3,5].
Process 6: push → size=3 → pop min=3. heap=[5,6].
Process 4: push → size=3 → pop min=4. heap=[5,6].
Wait: pop min=4, 5 stays? heap=[5,6]. min-heap of [4,5,6]→pop 4→heap=[5,6]. Yes.
Actually: after push 4, heap=[4,5,6]. pop min=4. heap=[5,6].
heap.min = 5 = 2nd largest ✓

K MOST FREQUENT:
nums=[1,1,1,2,2,3], k=2
freq={1:3, 2:2, 3:1}
Use min-heap keyed by frequency, size k=2:
Process (1,3): heap=[(1,3)]. size=1≤2.
Process (2,2): heap=[(2,2),(1,3)]. size=2.
Process (3,1): push. size=3 → pop min-freq=(3,1). heap=[(2,2),(1,3)].
Answer: [1,2] (elements 1 and 2) ✓`,
        ascii: `Diagram 1 — Min-Heap of Size 2, processing [3,2,1,5,6,4]:

  Input: 3  2  1  5  6  4
         ↓  ↓  ↓  ↓  ↓  ↓
  Heap:  3  2  2  3  5  5
            3  3  5  6  6
               ↑
              evict 1 (< min=2, push 1, size=3→pop min=1=new val)

  Actually: push 1 → heap=[1,2,3] → pop 1 → heap=[2,3]
  Final heap: [5,6]. Min=5 = 2nd largest. ✓

Diagram 2 — Running Median (Two Heaps):

  Stream: 5, 10, 3, 2, 7

  After 5:    lower=[5],  upper=[].    Median=5
  After 10:   lower=[5],  upper=[10].  Median=(5+10)/2=7.5
  After 3:    lower=[3,5],upper=[10].  Rebalance: lower bigger by 1. Median=5
  After 2:    lower=[2,3,5],upper=[10]. size diff=2 → move 5 to upper.
              lower=[2,3], upper=[5,10]. Median=(3+5)/2=4
  After 7:    lower=[2,3,7], upper=[5,10]... 7>upper.min=5→goes to upper.
              lower=[2,3], upper=[5,7,10]... rebalance: upper bigger → move 5 to lower.
              lower=[2,3,5], upper=[7,10]. Median=5`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n log k)
  Processing n elements, each heap operation (push/pop) is O(log k).
  Total: n × O(log k) = O(n log k).
  
  For Finding Kth Largest: O(n log k)
  For Building K Most Frequent: O(n + m log k) where m = unique elements
  For Find Median from Stream: O(n log n) total — O(log n) per insertion

SPACE COMPLEXITY: O(k)
  The heap holds at most k elements at any time.
  Two-heap median: O(n) total — lower + upper heaps hold all elements.

COMPARISON TABLE:
  Approach          Time          Space   Notes
  ─────────────────────────────────────────────────
  Full Sort         O(n log n)    O(1)    Simple, wasteful for k<<n
  QuickSelect       O(n) avg      O(1)    O(n²) worst case, in-place
  Heap of Size k    O(n log k)    O(k)    Consistent, works for streams
  ─────────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Kth Largest Element in an Array',
        body: `PROBLEM STATEMENT:
Given an integer array nums and an integer k, return the kth largest element in the array (not kth distinct).
Example: nums=[3,2,1,5,6,4], k=2 → 5
Example: nums=[3,2,3,1,2,4,5,5,6], k=4 → 4

WHY THIS PATTERN FITS:
"Kth largest" → min-heap of size k. After processing all elements, the heap minimum is the kth largest (there are exactly k-1 elements larger than it in the heap).

PATTERN RECOGNITION PROCESS:
  1. "Kth largest" ✓
  2. Need the k-th from top ✓
  → Min-heap of size k.

VISUAL WALKTHROUGH:
  nums=[3,2,1,5,6,4], k=2
  Process all: heap ends as [5,6]. heap.min = 5 = 2nd largest. ✓`,
        ascii: `  nums = [3, 2, 1, 5, 6, 4]  k=2

  Min-heap of size 2:
  After 3:     [3]
  After 2:     [2,3]
  After 1:     [2,3] (push 1, size=3, pop min=1)
  After 5:     [3,5] (push 5, size=3, pop min=2)
  After 6:     [5,6] (push 6, size=3, pop min=3)
  After 4:     [5,6] (push 4, size=3, pop min=4)

  heap.min = 5 → 2nd largest ✓`,
      },
      {
        name: '6b. Pseudocode — Kth Largest',
        body: `DRY RUN: nums=[3,2,3,1,2,4,5,5,6], k=4
  Push all, maintaining heap size ≤ 4:
  [3]→[2,3]→[2,3,3]→[1,2,3,3]→size OK→
  push 2: [1,2,2,3,3]→pop1→[2,2,3,3]→
  push 4: [2,2,3,3,4]→pop2→[2,3,3,4]→
  push 5: [2,3,3,4,5]→pop2→[3,3,4,5]→
  push 5: [3,3,4,5,5]→pop3→[3,4,5,5]→
  push 6: [3,4,5,5,6]→pop3→[4,5,5,6]
  heap.min=4 → 4th largest ✓

COMPLEXITY: Time O(n log k), Space O(k)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function findKthLargest(nums, k):
    minHeap = min-heap (priority queue)

    for each num in nums:
        minHeap.push(num)
        if minHeap.size > k:
            minHeap.pop()   // remove smallest, keep top-k

    return minHeap.top   // smallest of top-k = kth largest`,
      },
      {
        name: '7. Solved Medium — Top K Frequent Elements',
        body: `PROBLEM STATEMENT:
Given an integer array nums and integer k, return the k most frequent elements. Answer can be returned in any order.
Example: nums=[1,1,1,2,2,3], k=2 → [1,2]

WHY THIS PATTERN FITS:
Frequency counting + find top k by frequency. Min-heap keyed by frequency of size k: when heap size exceeds k, pop the least frequent element.

PATTERN RECOGNITION PROCESS:
  1. "Most frequent" k elements ✓
  2. Frequency map + heap ✓
  → Build frequency map, then use min-heap of size k keyed by frequency.

VISUAL WALKTHROUGH:
  nums=[1,1,1,2,2,3], k=2
  freq={1:3, 2:2, 3:1}
  Min-heap by frequency:
  Push (1,3): heap=[(1,3)]. size=1.
  Push (2,2): heap=[(2,2),(1,3)]. size=2.
  Push (3,1): size would be 3 > k=2 → push then pop min-freq=(3,1). heap=[(2,2),(1,3)].
  Result: elements in heap = [1,2] ✓`,
        ascii: `  freq = {1:3, 2:2, 3:1}

  Min-heap keyed by FREQUENCY, size k=2:

  Push (freq=3, val=1): heap=[(3,1)]
  Push (freq=2, val=2): heap=[(2,2),(3,1)]  ← min-freq=2 at top
  Push (freq=1, val=3): heap becomes size 3 → pop min-freq=(1,3).
                         heap=[(2,2),(3,1)]
  
  Elements remaining: value=1 (freq3) and value=2 (freq2) → [1,2] ✓`,
      },
      {
        name: '7b. Pseudocode — Top K Frequent',
        body: `DRY RUN: nums=[4,4,4,3,3,2], k=2
  freq={4:3, 3:2, 2:1}
  Heap after all: [(2,2),(3,3)] pop min-freq when size>2.
  After (4,3): [(3,4)]... let me retrace.
  Push (3,4): heap=[(3,4)]
  Push (2,3): heap=[(2,3),(3,4)]
  Push (1,2): size=3>2 → pop min-freq=(1,2). heap=[(2,3),(3,4)]
  Result: [3,4] (elements 3 and 4) ✓

COMPLEXITY: Time O(n + m log k) where m=unique elements, Space O(n+k)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function topKFrequent(nums, k):
    // Build frequency map
    freq = {}
    for each num in nums:
        freq[num] = freq.getOrDefault(num, 0) + 1

    // Min-heap keyed by frequency, size k
    minHeap = min-heap (ordered by frequency)

    for each (val, count) in freq:
        minHeap.push((count, val))
        if minHeap.size > k:
            minHeap.pop()   // remove least frequent

    // Extract elements from heap
    result = []
    while minHeap is not empty:
        result.append(minHeap.pop().val)
    return result`,
      },
      {
        name: '8. Solved Hard — Find Median from Data Stream',
        body: `PROBLEM STATEMENT:
Design a data structure that supports addNum(int num) and findMedian(). Median is the middle value of a sorted list; if even length, it's the average of the two middle values.
Example: addNum(1), addNum(2), findMedian()→1.5, addNum(3), findMedian()→2.0

WHY THIS PATTERN FITS:
Median needs the middle element(s). Maintaining two heaps — max-heap for lower half and min-heap for upper half — always gives the median at the tops in O(1). Adding a number requires O(log n) heap operations.

PATTERN RECOGNITION PROCESS:
  1. Running median on a stream ✓
  2. Need O(1) query and O(log n) insert ✓
  3. Median = boundary between lower and upper halves ✓
  → Two heaps: max-heap (lower) + min-heap (upper).

VISUAL WALKTHROUGH:
  addNum(1): lower=[1], upper=[]. Median=1.
  addNum(2): 2>lower.top=1 → upper=[2]. lower=[1], upper=[2]. Median=(1+2)/2=1.5
  addNum(3): 3>lower.top=1 → upper=[2,3]. size(upper)=2 > size(lower)+1=2 → rebalance: move min of upper to lower.
             lower=[1,2], upper=[3]. Median=lower.top=2.
  addNum(4): 4>lower.top=2 → upper=[3,4]. Sizes equal. Median=(2+3)/2=2.5.`,
        ascii: `Two-Heap Structure:

  lower (max-heap): [1, 2]    upper (min-heap): [3]
                    max=2                        min=3
  
  Invariant: lower.size = upper.size OR lower.size = upper.size + 1
  Median:
    If sizes equal: (lower.max + upper.min) / 2
    If lower larger: lower.max

  Adding a new number:
  ┌─────────────────────────────────────────────┐
  │ if num <= lower.max: add to lower           │
  │ else: add to upper                          │
  │                                             │
  │ Rebalance:                                  │
  │ if lower.size > upper.size + 1:             │
  │   move lower.max to upper                   │
  │ if upper.size > lower.size:                 │
  │   move upper.min to lower                   │
  └─────────────────────────────────────────────┘`,
      },
      {
        name: '8b. Pseudocode — Running Median',
        body: `DRY RUN: add 5,2,8,1
  add 5: lower=[5]. Median=5.
  add 2: 2≤5→lower=[2,5]. lower bigger by 2 → move 5 to upper. lower=[2],upper=[5]. Median=(2+5)/2=3.5
  add 8: 8>lower.max=2→upper=[5,8]. upper bigger → move 5 to lower. lower=[2,5],upper=[8]. Median=5.
  add 1: 1≤5→lower=[1,2,5]. lower bigger by 2 → move 5 to upper. lower=[1,2],upper=[5,8]. Median=(2+5)/2=3.5

COMPLEXITY: Time O(log n) per addNum, O(1) findMedian. Space O(n).

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

class MedianFinder:
    constructor():
        this.lower = max-heap  // lower half
        this.upper = min-heap  // upper half

    function addNum(num):
        if this.lower is empty OR num <= this.lower.top:
            this.lower.push(num)
        else:
            this.upper.push(num)

        // Rebalance
        if this.lower.size > this.upper.size + 1:
            this.upper.push(this.lower.pop())
        else if this.upper.size > this.lower.size:
            this.lower.push(this.upper.pop())

    function findMedian():
        if this.lower.size == this.upper.size:
            return (this.lower.top + this.upper.top) / 2.0
        else:
            return this.lower.top   // lower is always larger or equal`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Last Stone Weight
Difficulty: Easy
Why this pattern applies: Repeatedly take two heaviest stones and smash them. Need the maximum efficiently. Use a max-heap — pop the two largest, push remainder if non-zero.
Hint: Max-heap. Each round: pop y=max, pop x=second-max. If x!=y, push y-x. Repeat until ≤1 stone remains.

Problem 2 — K Closest Points to Origin
Difficulty: Easy
Why this pattern applies: Find k points with smallest distance from origin. Distance² = x²+y². Max-heap of size k (by distance) — when size exceeds k, pop the farthest point.
Hint: Max-heap keyed by distance². Push each point. If heap.size > k, pop max-distance point. Heap contains k closest at end.

MEDIUM:

Problem 1 — K Pairs with Smallest Sums
Difficulty: Medium
Why this pattern applies: From two sorted arrays, find k pairs (nums1[i], nums2[j]) with smallest sums. Use min-heap: start with (nums1[0]+nums2[j]) for all j, or more efficiently, start with all (nums1[i]+nums2[0]) and expand.
Hint: Min-heap of (sum, i, j). Start with (nums1[i]+nums2[0], i, 0) for all i. Each pop: add to result, push (nums1[i]+nums2[j+1], i, j+1).

Problem 2 — Task Scheduler
Difficulty: Medium
Why this pattern applies: Schedule tasks with cooldown n. Greedily pick the most frequent available task. Max-heap of frequencies handles the "most frequent" selection efficiently.
Hint: Max-heap of task frequencies. At each time unit, pop highest-freq task (if available), execute it, and put it in a cooldown queue. After cooldown, return to heap.

HARD:

Problem 1 — Find Median from Data Stream
Difficulty: Hard
Why this pattern applies: Exactly as described above — two heaps maintain the lower and upper halves. Median is O(1) using heap tops.
Hint: Lower half = max-heap. Upper half = min-heap. Balance sizes on every insert. Median = (lower.top+upper.top)/2 or just lower.top.

Problem 2 — IPO (Maximize Capital)
Difficulty: Hard
Why this pattern applies: Pick k projects to maximize capital. At each step, pick the most profitable available project (max profit heap), but only consider projects with capital ≤ current. Min-heap by capital for availability, max-heap by profit for selection.
Hint: Min-heap of projects by capital. Max-heap of available profits. For each of k rounds: unlock projects whose capital ≤ current capital into max-profit heap. Pick the most profitable.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — TOP K ELEMENTS (HEAP)

Pattern Purpose:
  Maintain the k best elements from a stream or array using a heap of size k, enabling O(n log k) processing instead of O(n log n) full sort.

Recognition Clues:
  • "K largest / k smallest / k most frequent / k closest"
  • "Kth largest element"
  • "Running median" (two heaps)
  • Need best k elements without full sort

Common Use Cases:
  • Kth Largest Element
  • Top K Frequent Elements
  • K Closest Points to Origin
  • Find Median from Stream
  • Last Stone Weight
  • K-Way Merge

Complexity:
  Time:  O(n log k) — n elements, each heap op is O(log k)
  Space: O(k) — heap holds k elements

Key Takeaways:
  1. TOP K LARGEST → MIN-HEAP of size k (heap.min = kth largest)
  2. TOP K SMALLEST → MAX-HEAP of size k (heap.max = kth smallest)
  3. EVICT WHEN SIZE > K: pop the heap top (worst of top-k) when adding new element
  4. RUNNING MEDIAN → two heaps: max-heap (lower half) + min-heap (upper half), balance sizes
  5. FREQUENCY PROBLEMS: build frequency map first, then apply heap keyed by frequency`,
      },
    ],
  },

  // ============================================================
  // 13. K-WAY MERGE
  // ============================================================
  pat_k_way_merge: {
    title: 'K-Way Merge',
    why: 'K-Way Merge handles the class of problems where you need to merge k sorted structures or find the k-th element across k sorted sources. A min-heap of size k manages the "current minimum across all sources" efficiently.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
K-Way Merge uses a min-heap to merge k sorted lists/arrays/streams simultaneously. The heap always holds one element from each source. The global minimum is always the heap minimum. After popping it, we add the next element from the same source.

WHY DOES IT EXIST?
Merging 2 sorted lists is O(n+m) with two pointers. But merging k sorted lists with two-pointer repeated k times is O(n × k). A min-heap of size k reduces this to O(n log k) because each heap operation is O(log k).

WHAT PROBLEM DOES IT SOLVE?
  • Merge k sorted linked lists
  • Merge k sorted arrays
  • Find the kth smallest element from k sorted arrays
  • Find smallest range covering elements from k sorted lists
  • Kth smallest in a sorted matrix
  • Find k pairs with smallest sum from two sorted arrays

REAL-WORLD ANALOGY:
You have k runners competing in k separate time trials (all sorted by finishing time). You want the overall ranking across all k races. Instead of re-sorting everyone (O(N log N) where N = total runners), you hold a "current leader board" showing only the current fastest unranked runner from each race (k runners). The overall winner is always the minimum of these k. Remove them, advance to the next from their race. O(N log k).`,
        ascii: `K-Way Merge — 3 Sorted Lists:

  List 1: [1,  4,  7]
  List 2: [2,  5,  8]
  List 3: [3,  6,  9]

  Min-Heap (value, listIndex, elementIndex):
  Start: push first element of each: [(1,0,0),(2,1,0),(3,2,0)]
  
  Pop (1,0,0) → output 1. Push next from list0: (4,0,1). Heap: [(2,1,0),(3,2,0),(4,0,1)]
  Pop (2,1,0) → output 2. Push (5,1,1). Heap: [(3,2,0),(4,0,1),(5,1,1)]
  Pop (3,2,0) → output 3. Push (6,2,1). Heap: [(4,0,1),(5,1,1),(6,2,1)]
  ... continues: 4,5,6,7,8,9
  
  Result: [1,2,3,4,5,6,7,8,9] ✓`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Merge k sorted lists / arrays"
  • Multiple sorted data sources
  • "Kth smallest across k sorted arrays"
  • "Smallest range that includes at least one number from each of k lists"
  • Matrix with rows sorted, find kth smallest
  • "k pairs with smallest sum" from two sorted arrays

TYPICAL PROBLEM STATEMENTS:
  • "Merge k sorted linked lists into one sorted list"
  • "Find the kth smallest element in a sorted matrix"
  • "Find the smallest range covering k sorted lists"
  • "Merge k sorted arrays into a single sorted output"
  • "Find k pairs (i,j) from two arrays with smallest sum"

KEYWORDS:
  k sorted lists, merge, k-way, kth smallest, sorted matrix,
  multiple sorted arrays, smallest range, k pairs smallest sum

WHEN NOT TO USE:
  ✗ Only 2 lists — use simple two-pointer merge
  ✗ Unsorted lists — sort first (different problem)
  ✗ Finding a specific element by value (use binary search)`,
      },
      {
        name: '3. Core Idea',
        body: `THE ALGORITHM:
  1. Initialize min-heap with the first element from each of the k lists.
     Each heap entry = (value, listIndex, elementIndex).
  2. Repeat until heap is empty:
     a. Pop the minimum (value, listIdx, elemIdx).
     b. Add this value to the result.
     c. If the list listIdx has more elements, push the next one: (arr[listIdx][elemIdx+1], listIdx, elemIdx+1).

BRUTE FORCE:
  Combine all elements into one array and sort: O(N log N) where N = total elements.

HOW K-WAY MERGE IMPROVES IT:
  Process elements in sorted order without sorting everything. Each step: O(log k) heap operation. Total: O(N log k). For k=10 and N=1M: log10≈3 vs log(1M)≈20. 7x less work per element.

KITH SMALLEST IN SORTED MATRIX:
  Matrix rows and columns are sorted. Model as k-way merge of k rows. Or: model differently — push (matrix[0][0]), then for each popped (r,c), push (r,c+1) and (r+1,c) (avoiding duplicates).`,
        ascii: `Algorithm Visualization:

  k=3 lists: L0=[1,4,7], L1=[2,5,8], L2=[3,6,9]

  Heap  →  Output  →  Next Pushed
  [(1,L0),(2,L1),(3,L2)]
  pop(1,L0) → [1]    push(4,L0)
  [(2,L1),(3,L2),(4,L0)]
  pop(2,L1) → [1,2]  push(5,L1)
  [(3,L2),(4,L0),(5,L1)]
  pop(3,L2) → [1,2,3] push(6,L2)
  [(4,L0),(5,L1),(6,L2)]
  pop(4,L0) → [1,2,3,4] push(7,L0)
  ... [1,2,3,4,5,6,7,8,9]

  Heap ALWAYS has exactly k elements (one per list)
  until a list is exhausted.`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Merge K Sorted Linked Lists
lists = [[1,4,5], [1,3,4], [2,6]]

Push first elements: heap = [(1,list0,node1), (1,list1,node1), (2,list2,node2)]
Pop (1,list0): output=1. Push list0.next=(4,list0,node4). heap=[(1,list1),(2,list2),(4,list0)]
Pop (1,list1): output=1. Push list1.next=(3,list1). heap=[(2,list2),(3,list1),(4,list0)]
Pop (2,list2): output=2. Push list2.next=(6,list2). heap=[(3,list1),(4,list0),(6,list2)]
Pop (3,list1): output=3. Push (4,list1). heap=[(4,list0),(4,list1),(6,list2)]
Pop (4,list0): output=4. Push (5,list0). heap=[(4,list1),(5,list0),(6,list2)]
Pop (4,list1): output=4. list1 exhausted. heap=[(5,list0),(6,list2)]
Pop (5,list0): output=5. list0 exhausted. heap=[(6,list2)]
Pop (6,list2): output=6. list2 exhausted. heap=[]
Result: 1→1→2→3→4→4→5→6 ✓`,
        ascii: `Diagram 1 — Heap State Evolution:

  Lists: [1→4→5] [1→3→4] [2→6]

  Step 1: Heap=[(1,L0),(1,L1),(2,L2)]. Output: 1 (from L0). Push 4.
  Step 2: Heap=[(1,L1),(2,L2),(4,L0)]. Output: 1 (from L1). Push 3.
  Step 3: Heap=[(2,L2),(3,L1),(4,L0)]. Output: 2 (from L2). Push 6.
  Step 4: Heap=[(3,L1),(4,L0),(6,L2)]. Output: 3. Push 4.
  Step 5: Heap=[(4,L0),(4,L1),(6,L2)]. Output: 4. Push 5.
  Step 6: Heap=[(4,L1),(5,L0),(6,L2)]. Output: 4. L1 done.
  ...

Diagram 2 — Kth Smallest in Sorted Matrix:

  Matrix:    Heap traversal:
  1  5  9    Start: push (1,0,0)
  10 11 13   Pop 1 → push (5,0,1) and (10,1,0) — but track visited!
  12 13 15   Pop 5 → push (9,0,2) and (11,1,1)
             Pop 9 → push (13,0,3)... out of bounds, skip
             ... kth pop = kth smallest`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(N log k)
  N = total elements across all k lists.
  Each element is pushed once and popped once: 2N heap operations.
  Each operation costs O(log k): heap size ≤ k.
  Total: O(N log k).

SPACE COMPLEXITY: O(k)
  Heap holds at most k elements (one per list).
  Output list: O(N) — but this is required by the problem.

MERGE K SORTED LISTS SPECIFICALLY:
  N total nodes. k lists. O(N log k) time, O(k) extra space.
  Compare to repeated 2-way merge: O(N log k) as well (but harder to implement).

COMPARISON:
  Approach            Time       Space    Notes
  ──────────────────────────────────────────────
  Combine + Sort      O(N log N)  O(N)   Simple
  Repeated 2-way      O(N log k)  O(1)   Complex to implement
  K-way Heap         O(N log k)  O(k)   Clean and correct
  ──────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Kth Smallest in a Sorted Matrix',
        body: `PROBLEM STATEMENT:
Given an n×n matrix where each row and column is sorted in ascending order, return the kth smallest element.
Example: matrix=[[1,5,9],[10,11,13],[12,13,15]], k=8 → 13

WHY THIS PATTERN FITS:
Model each row as a sorted list. Start with column 0 of each row. Use k-way merge — pop the minimum, advance that row's pointer. After k pops, we have the kth smallest.

PATTERN RECOGNITION PROCESS:
  1. Multiple sorted rows ✓
  2. Find kth smallest across all rows ✓
  → K-way merge — pop k times.

VISUAL WALKTHROUGH:
  matrix=[[1,5,9],[10,11,13],[12,13,15]], k=8
  Heap: [(1,r0,c0),(10,r1,c0),(12,r2,c0)]
  Pop1=1: push(5,r0,c1). heap=[(5,r0),(10,r1),(12,r2)]
  Pop2=5: push(9,r0,c2). heap=[(9,r0),(10,r1),(12,r2)]
  Pop3=9: r0 exhausted. heap=[(10,r1),(12,r2)]
  Pop4=10: push(11,r1,c1). heap=[(11,r1),(12,r2)]
  Pop5=11: push(13,r1,c2). heap=[(12,r2),(13,r1)]
  Pop6=12: push(13,r2,c1). heap=[(13,r1),(13,r2)]
  Pop7=13: push(15,r2,c2) or r1 done. heap=[(13,r2),(15,r2)]
  Pop8=13 → 8th smallest = 13 ✓`,
        ascii: `  Matrix:  1   5   9
           10  11  13
           12  13  15

  Pop sequence: 1,5,9,10,11,12,13,...
  8th pop = 13 ✓

  Heap tracks: (value, row, col)
  After each pop: advance to next column in same row.`,
      },
      {
        name: '6b. Pseudocode — Kth Smallest in Matrix',
        body: `DRY RUN: matrix=[[1,2],[3,4]], k=3
  Heap: [(1,0,0),(3,1,0)]
  Pop 1: push(2,0,1). Heap=[(2,0,1),(3,1,0)]. count=1.
  Pop 2: push—col out of range (n=2, c=2≥2). Heap=[(3,1,0)]. count=2.
  Pop 3: push(4,1,1). Heap=[(4,1,1)]. count=3. Return 3 ✓

COMPLEXITY: Time O(k log n), Space O(n) for heap

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function kthSmallest(matrix, k):
    n = length(matrix)
    minHeap = min-heap

    // Initialize with first element of each row
    for row from 0 to n-1:
        minHeap.push((matrix[row][0], row, 0))

    count = 0
    while minHeap is not empty:
        (val, row, col) = minHeap.pop()
        count++

        if count == k:
            return val

        if col + 1 < n:
            minHeap.push((matrix[row][col+1], row, col+1))

    return -1   // k > n*n`,
      },
      {
        name: '7. Solved Medium — Merge K Sorted Lists',
        body: `PROBLEM STATEMENT:
Given an array of k linked lists, each sorted in ascending order, merge all the linked lists into one sorted linked list and return it.
Example: lists = [1→4→5, 1→3→4, 2→6] → 1→1→2→3→4→4→5→6

WHY THIS PATTERN FITS:
K sorted linked lists → K-way merge with min-heap. Push head of each list, pop minimum, advance that list's pointer, push next.

PATTERN RECOGNITION PROCESS:
  1. K sorted linked lists ✓
  2. Merge into one sorted list ✓
  → K-way merge with min-heap.

VISUAL WALKTHROUGH: (detailed in section 4)
  Result: 1→1→2→3→4→4→5→6`,
        ascii: `k=3 lists: L0=[1→4→5], L1=[1→3→4], L2=[2→6]

  Heap (min by node value):
  Initial: [1(L0), 1(L1), 2(L2)]

  Each step: pop min node, append to result, push its .next.
  
  Merged result built node by node in sorted order.
  Total pops = total nodes = N.
  Each pop: O(log k).
  Total: O(N log k).`,
      },
      {
        name: '7b. Pseudocode — Merge K Sorted Lists',
        body: `DRY RUN: lists=[[1,3],[2,6],[0,9]]
  Initial heap: [(0,L2),(1,L0),(2,L1)]
  Pop 0(L2): result=0. Push 9(L2). heap=[(1,L0),(2,L1),(9,L2)]
  Pop 1(L0): result=0→1. Push 3(L0). heap=[(2,L1),(3,L0),(9,L2)]
  Pop 2(L1): result=→2. Push 6(L1). heap=[(3,L0),(6,L1),(9,L2)]
  Pop 3(L0): result=→3. L0 done. heap=[(6,L1),(9,L2)]
  Pop 6(L1): result=→6. L1 done. heap=[(9,L2)]
  Pop 9(L2): result=→9. Done.
  Result: 0→1→2→3→6→9 ✓

COMPLEXITY: Time O(N log k), Space O(k) heap + O(N) output

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function mergeKLists(lists):
    minHeap = min-heap (ordered by node value)
    dummy = new ListNode(0)
    curr = dummy

    // Initialize heap with head of each list
    for each list in lists:
        if list is not null:
            minHeap.push(list)   // push the node itself

    while minHeap is not empty:
        node = minHeap.pop()   // smallest current node
        curr.next = node
        curr = curr.next

        if node.next is not null:
            minHeap.push(node.next)

    return dummy.next`,
      },
      {
        name: '8. Solved Hard — Smallest Range Covering K Lists',
        body: `PROBLEM STATEMENT:
Given k sorted lists of integers, find the smallest range [a,b] such that at least one number from each list falls in [a,b].
Example: nums=[[4,10,15,24,26],[0,9,12,20],[5,18,22,30]] → [20,24]

WHY THIS PATTERN FITS:
We need to maintain a "window" with at least one element from each list. Use a min-heap containing one element from each list. The range at any time is [heap_min, current_max]. Advance the list with the minimum to try shrinking the range.

PATTERN RECOGNITION PROCESS:
  1. K sorted lists ✓
  2. Find smallest range covering all k ✓
  3. One element from each list must be in range ✓
  → K-way merge maintaining range = [heap_min, current_max_in_heap].

VISUAL WALKTHROUGH:
  lists=[[4,10,15,24,26],[0,9,12,20],[5,18,22,30]]
  
  Start: push first elements. heap=[(0,L1),(4,L0),(5,L2)]. max=5. range=[0,5].
  Pop 0(L1): push 9(L1). heap=[(4,L0),(5,L2),(9,L1)]. max=9. range=[4,9].
  Pop 4(L0): push 10(L0). heap=[(5,L2),(9,L1),(10,L0)]. max=10. range=[5,10].
  Pop 5(L2): push 18(L2). heap=[(9,L1),(10,L0),(18,L2)]. max=18. range=[9,18].
  Pop 9(L1): push 12(L1). heap=[(10,L0),(12,L1),(18,L2)]. max=18. range=[10,18].
  Pop 10(L0): push 15(L0). heap=[(12,L1),(15,L0),(18,L2)]. max=18. range=[12,18].
  Pop 12(L1): push 20(L1). heap=[(15,L0),(18,L2),(20,L1)]. max=20. range=[15,20].
  Pop 15(L0): push 24(L0). heap=[(18,L2),(20,L1),(24,L0)]. max=24. range=[18,24].
  Pop 18(L2): push 22(L2). heap=[(20,L1),(22,L2),(24,L0)]. max=24. range=[20,24]. ← size=4 < prev 6!
  Pop 20(L1): push —L1 has no more after 20. L1 exhausted → STOP.
  
  Best range = [20,24] (size 4) ✓`,
        ascii: `Key Insight:
  Range = [heap_min, current_max_of_elements_in_heap]
  
  When we advance the minimum list's pointer, we POTENTIALLY shrink the range.
  
  Timeline of ranges found:
  [0,5] size=5
  [4,9] size=5
  [5,10] size=5
  [9,18] size=9
  [10,18] size=8
  [12,18] size=6
  [15,20] size=5
  [18,24] size=6
  [20,24] size=4  ← SMALLEST!
  
  Stop when any list is exhausted (can't cover all k lists anymore).`,
      },
      {
        name: '8b. Pseudocode — Smallest Range',
        body: `COMPLEXITY:
  Time: O(N log k) — N total elements, k lists
  Space: O(k) — heap holds one per list

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function smallestRange(nums):
    minHeap = min-heap
    currentMax = -infinity

    // Initialize: push (value, listIndex, elementIndex)
    for i from 0 to k-1:
        minHeap.push((nums[i][0], i, 0))
        currentMax = max(currentMax, nums[i][0])

    bestRange = [-infinity, infinity]

    while minHeap is not empty:
        (minVal, listIdx, elemIdx) = minHeap.pop()

        // Update best range if current is smaller
        if (currentMax - minVal) < (bestRange[1] - bestRange[0]):
            bestRange = [minVal, currentMax]

        // Advance the list that had the minimum
        if elemIdx + 1 < length(nums[listIdx]):
            nextVal = nums[listIdx][elemIdx + 1]
            minHeap.push((nextVal, listIdx, elemIdx + 1))
            currentMax = max(currentMax, nextVal)
        else:
            break   // this list is exhausted — can't cover all k lists

    return bestRange`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Kth Smallest Element in a Sorted Matrix
Difficulty: Easy-Medium
Why this pattern applies: Each row is sorted. Use min-heap with one element from each row. Pop k times to find kth smallest — pure k-way merge.
Hint: Initialize heap with first element of each row. Pop k times, each time pushing the next element in that row.

Problem 2 — Merge Two Sorted Lists
Difficulty: Easy
Why this pattern applies: Special case of k=2 k-way merge. Use two-pointer or min-heap of size 2.
Hint: Simple two-pointer merge: compare heads of both lists, advance the smaller one.

MEDIUM:

Problem 1 — Find K Pairs with Smallest Sums
Difficulty: Medium
Why this pattern applies: From two sorted arrays nums1, nums2, find k pairs with smallest sums. Start with (nums1[0]+nums2[0]), then for each popped (i,j), push (i+1,j) and (i,j+1) — like k-way merge over 2D space.
Hint: Min-heap of (sum, i, j). Initialize with (nums1[i]+nums2[0], i, 0) for all i. Pop k times, each time push (nums1[i]+nums2[j+1]).

Problem 2 — Sort an Array of k-Sorted Elements
Difficulty: Medium
Why this pattern applies: Array is k-sorted — each element is at most k positions away from its sorted position. Use a sliding min-heap of size k+1: process first k+1 elements, then slide.
Hint: Use a min-heap of size k+1. First, push k+1 elements. Then for each new element, pop minimum (add to result) and push new element.

HARD:

Problem 1 — Merge K Sorted Lists
Difficulty: Hard
Why this pattern applies: Classic k-way merge. K linked lists, merge into one. Min-heap with node from each list. O(N log k).
Hint: Push head of each list. Pop minimum node, add to result, push its .next.

Problem 2 — Smallest Range Covering Elements from K Lists
Difficulty: Hard
Why this pattern applies: Maintain a sliding window with one element from each list using k-way merge. Range = [heap_min, current_max]. Advance minimum list's pointer to try shrinking range.
Hint: Initialize with first elements, track currentMax. Each step: record range if smaller, advance the min-element's list. Stop when any list exhausted.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — K-WAY MERGE

Pattern Purpose:
  Merge k sorted sources or find the kth element across them in O(N log k) using a min-heap that always holds one element from each source.

Recognition Clues:
  • "Merge k sorted lists/arrays"
  • "Kth smallest across k sorted sources"
  • "Smallest range covering k sorted lists"
  • Sorted matrix with row/column ordering
  • Multiple sorted streams

Common Use Cases:
  • Merge K Sorted Lists
  • Kth Smallest in Sorted Matrix
  • Find K Pairs with Smallest Sums
  • Smallest Range Covering K Lists
  • Sort K-Sorted Array

Complexity:
  Time:  O(N log k) — N total elements, k-size heap
  Space: O(k) — heap holds one element per source

Key Takeaways:
  1. HEAP ENTRY: always store (value, sourceIndex, elementIndex) to advance the right source after popping
  2. INITIALIZATION: push first element from each of the k sources
  3. AFTER POP: push the NEXT element from the SAME source (not all sources)
  4. TERMINATION: when a source is exhausted, don't push anything (or stop if problem requires all k sources covered)
  5. SMALLEST RANGE: range = [heap.min, current_tracked_max] — advance minimum source to shrink range`,
      },
    ],
  },

  // ============================================================
  // 14. BFS (LEVEL ORDER)
  // ============================================================
  pat_bfs: {
    title: 'BFS (Level Order)',
    why: 'BFS with a queue explores all neighbors at distance d before distance d+1, making it the definitive algorithm for shortest paths in unweighted graphs, level-by-level tree processing, and multi-source spreading problems.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
Breadth-First Search (BFS) explores a graph or tree level by level using a queue (FIFO). It guarantees that the first time we reach a node, we've taken the shortest path to it (in terms of number of edges).

WHY DOES IT EXIST?
When you need the shortest path (in unweighted graphs) or level-by-level processing (trees), DFS doesn't guarantee finding the shortest path first. BFS's FIFO order ensures we explore all paths of length k before any path of length k+1.

WHAT PROBLEM DOES IT SOLVE?
  • Shortest path in unweighted graph
  • Level order traversal of a binary tree
  • Level-by-level processing (connect nodes at same level, zigzag traversal)
  • Multi-source BFS (0/1 matrix, rotting oranges)
  • Word ladder (transform one word to another)
  • Connected components in grid
  • Knight's minimum moves on chessboard

REAL-WORLD ANALOGY:
Epidemic spreading: on day 0, patient zero is infected. On day 1, all neighbors of patient zero get infected. On day 2, all their uninfected neighbors. BFS models this exactly — level = day. The minimum number of days to infect someone = BFS shortest path distance.

GPS navigation: find the minimum number of turns to reach a destination in a city grid. BFS on the street network finds the path with fewest turns (if edges are unweighted).`,
        ascii: `BFS on a Tree (Level Order):

        1
       / \\
      2   3
     / \\   \\
    4   5   6

  Queue: [1]
  Level 1: pop 1, output [1]. Push 2,3. Queue=[2,3]
  Level 2: pop 2, output [2]. Push 4,5. Pop 3, output [3]. Push 6. Queue=[4,5,6]
  Level 3: pop 4,5,6. Output [4,5,6]. Queue=[].

  Level order: [[1],[2,3],[4,5,6]]

BFS on Grid (Shortest Path):

  S . . #
  . # . .
  . . . E

  S=start, E=end, #=wall
  BFS finds shortest path in steps.`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Shortest path" in an unweighted graph/grid
  • "Minimum number of steps/moves/transformations"
  • "Level by level" traversal
  • "How many levels/rounds until..."
  • Connected components in grid or graph
  • Multi-source spreading (all sources infect simultaneously)

TYPICAL PROBLEM STATEMENTS:
  • "Level order traversal of binary tree"
  • "Minimum number of knight moves to reach target"
  • "Shortest path in a binary matrix"
  • "Word Ladder: minimum transformations from beginWord to endWord"
  • "Rotting Oranges: minimum time until all oranges rot"
  • "Number of Islands" (connected components)
  • "Walls and Gates: fill each empty room with distance to nearest gate"

KEYWORDS:
  shortest path, minimum steps, level order, BFS, queue, neighbors,
  unweighted, spreading, connected components, flood fill

WHEN NOT TO USE:
  ✗ Weighted shortest path → use Dijkstra
  ✗ Exploring ALL paths (not shortest) → use DFS/backtracking
  ✗ Memory-constrained and path is deep → DFS uses O(depth), BFS uses O(width)
  ✗ Topological ordering → use topological sort (modified BFS/DFS)`,
      },
      {
        name: '3. Core Idea',
        body: `THE ALGORITHM:
  1. Enqueue starting node(s). Mark as visited.
  2. While queue is not empty:
     a. Dequeue the front node.
     b. Process it.
     c. For each unvisited neighbor: mark visited, enqueue.
  3. When target is dequeued: return current distance (level count).

LEVEL-BY-LEVEL BFS:
  To process level by level, note the queue size at the start of each level.
  Process exactly that many nodes (one level's worth), then increment level counter.

MULTI-SOURCE BFS:
  Add ALL sources to the queue initially (all marked visited/distance=0).
  BFS then simultaneously spreads from all sources.
  The distance recorded for any cell = minimum distance to any source.

VISITED MARKING:
  CRITICAL: mark a node visited when you ENQUEUE it, not when you dequeue it.
  If you mark when dequeuing, the same node may be enqueued multiple times, causing O(n²) or worse.`,
        ascii: `Standard BFS Template:

  queue = [start_node]
  visited = {start_node}
  distance = 0

  while queue not empty:
    level_size = queue.size
    
    for _ in range(level_size):
      node = queue.pop_front()
      if node == target: return distance
      
      for each neighbor of node:
        if neighbor not in visited:
          visited.add(neighbor)
          queue.append(neighbor)
    
    distance += 1
  
  return -1  // target not reachable

Multi-Source BFS (e.g., all gates simultaneously):
  queue = [all_source_nodes]
  visited = {all_source_nodes}
  distances initialized to 0 for sources, INF for others
  ... same BFS proceeds.`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Word Ladder
beginWord="hit", endWord="cog", wordList=["hot","dot","dog","lot","log","cog"]

Build adjacency: words that differ by exactly 1 letter.
hit → hot (differ in 1)
hot → dot, lot
dot → dog, lot
dog → cog, log
lot → dot, log
log → cog

BFS:
Level 1 (from "hit"): neighbors=["hot"]. Queue=["hot"]. dist=1.
Level 2 (from "hot"): neighbors=["dot","lot"]. Queue=["dot","lot"]. dist=2.
Level 3: from "dot": ["dog","lot"(visited)]. from "lot": ["dot"(v),"log"]. Queue=["dog","log"]. dist=3.
Level 4: from "dog": ["cog","log"(visited)]. from "log": ["cog"(already queued)]. Queue=["cog"]. dist=4.
Level 5: from "cog": it's the endWord! Return dist+1=5. ✓

Answer: 5 transformations: hit→hot→dot→dog→cog`,
        ascii: `Diagram 1 — Word Ladder BFS Tree:

  Level 1: [hit]
           ↓
  Level 2: [hot]
           ↙ ↘
  Level 3: [dot] [lot]
           ↙       ↘
  Level 4: [dog]  [log]
             ↘    ↙
  Level 5:  [cog]  ← FOUND! Answer = 5 levels.

Diagram 2 — Multi-Source BFS (Rotting Oranges):

  Grid (1=fresh, 2=rotten, 0=empty):
  2  1  1
  1  1  0
  0  1  1

  Start: all rotten oranges (2s) in queue simultaneously.
  Round 1: rotten spreads to neighbors.
  Round 2: continues spreading.
  Answer: min rounds until all fresh become rotten (or -1 if impossible).

Diagram 3 — Level-By-Level Queue State:

  Queue after level 0: [root]
  Pop root, push children.
  Queue after level 1: [leftChild, rightChild]
  Pop each, push their children.
  Queue after level 2: [all grandchildren]
  Track size at start of each level to know when level ends.`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(V + E)
  V = vertices (nodes), E = edges.
  Each vertex is enqueued and dequeued at most once: O(V).
  Each edge is examined at most twice (once from each endpoint): O(E).
  Total: O(V + E).

  For grid problems: V = m×n cells, E = 4×m×n (4 neighbors each) → O(m×n).
  For word ladder: V = number of words, E = pairs of words differing by 1 letter.

SPACE COMPLEXITY: O(V)
  Queue holds at most O(V) nodes in the worst case (e.g., a star graph — all nodes at distance 1 from center).
  Visited set: O(V).
  For level-order tree: queue holds at most O(width) nodes = O(max nodes in one level).

BFS vs DFS SPACE:
  BFS: O(width) — can be large for wide trees/graphs.
  DFS: O(depth) — can be large for deep trees/graphs.
  For balanced trees: width ≈ n/2, depth ≈ log n. DFS uses less space.
  Choose BFS for shortest path; DFS for memory efficiency in deep graphs.`,
      },
      {
        name: '6. Solved Easy — Binary Tree Level Order Traversal',
        body: `PROBLEM STATEMENT:
Given the root of a binary tree, return the level order traversal of its nodes' values as a list of lists (each list = one level).
Example: root=[3,9,20,null,null,15,7] → [[3],[9,20],[15,7]]

WHY THIS PATTERN FITS:
"Level by level" processing is the definition of BFS. Use a queue, process level by level by tracking queue size at the start of each level.

PATTERN RECOGNITION PROCESS:
  1. Tree traversal ✓
  2. "Level by level" output ✓
  3. FIFO order needed ✓
  → BFS with queue, process level_size nodes per level.

VISUAL WALKTHROUGH:
  Tree: 3→[9,20], 20→[15,7]
  Queue=[3]. level=[]
  Level 1: size=1. Pop 3→level=[3]. Push 9,20. Queue=[9,20].
  Level 2: size=2. Pop 9→[9]. no children. Pop 20→[9,20]. Push 15,7. Queue=[15,7].
  Level 3: size=2. Pop 15,7→[15,7]. No children.
  Result: [[3],[9,20],[15,7]] ✓`,
        ascii: `        3           ← Level 1: [3]
       / \\
      9   20          ← Level 2: [9, 20]
         / \\
        15  7         ← Level 3: [15, 7]

  Queue progression:
  [3] → [9,20] → [15,7] → []`,
      },
      {
        name: '6b. Pseudocode — Level Order Traversal',
        body: `DRY RUN: root=[1,2,3,4,5]
  Queue=[1]. Level=[]. Result=[].
  Size=1: pop 1 → level=[1]. Push 2,3. Queue=[2,3]. Result=[[1]].
  Size=2: pop 2 → level=[2]. Push 4,5. pop 3 → level=[2,3]. No children. Queue=[4,5]. Result=[[1],[2,3]].
  Size=2: pop 4,5 → level=[4,5]. No children. Result=[[1],[2,3],[4,5]] ✓

COMPLEXITY: Time O(n), Space O(n) — queue holds at most n/2 nodes

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function levelOrder(root):
    if root is null: return []
    
    result = []
    queue = [root]

    while queue is not empty:
        levelSize = length(queue)
        currentLevel = []

        for i from 0 to levelSize - 1:
            node = queue.dequeue()   // pop from front
            currentLevel.append(node.val)

            if node.left  is not null: queue.enqueue(node.left)
            if node.right is not null: queue.enqueue(node.right)

        result.append(currentLevel)

    return result`,
      },
      {
        name: '7. Solved Medium — Rotting Oranges',
        body: `PROBLEM STATEMENT:
You are given an m×n grid where 0=empty, 1=fresh, 2=rotten. Each minute, rotten oranges infect adjacent fresh oranges (4-directional). Return the minimum minutes until no fresh orange remains, or -1 if impossible.
Example: grid=[[2,1,1],[1,1,0],[0,1,1]] → 4

WHY THIS PATTERN FITS:
Multi-source BFS: all rotten oranges spread simultaneously. Level = one minute of spreading. BFS naturally computes the minimum minutes.

PATTERN RECOGNITION PROCESS:
  1. Multi-source spreading ✓
  2. Minimum time ✓
  3. Grid, 4-directional neighbors ✓
  → Multi-source BFS from all rotten cells simultaneously.

VISUAL WALKTHROUGH:
  grid=[[2,1,1],[1,1,0],[0,1,1]]
  
  Start: queue=[(0,0)]. freshCount=6.
  
  Minute 0 (initial state):
    2 1 1
    1 1 0
    0 1 1
  
  Minute 1: (0,0) rots (0,1) and (1,0). freshCount=4.
    2 2 1
    2 1 0
    0 1 1
  
  Minute 2: (0,1)→(0,2),(1,1). (1,0)→(1,1)(already). freshCount=2.
    2 2 2
    2 2 0
    0 1 1
  
  Minute 3: (0,2): no fresh neighbor. (1,1)→(2,1). freshCount=1.
    2 2 2
    2 2 0
    0 2 1
  
  Minute 4: (2,1)→(2,2). freshCount=0. DONE. Return 4 ✓`,
        ascii: `Grid evolution (rotten spreads each minute):

  Start:     Min1:      Min2:      Min3:      Min4:
  2  1  1    2  2  1    2  2  2    2  2  2    2  2  2
  1  1  0    2  1  0    2  2  0    2  2  0    2  2  0
  0  1  1    0  1  1    0  1  1    0  2  1    0  2  2
  
  BFS processes all current rotten cells simultaneously each "level."
  Level count = minutes elapsed.
  
  After 4 levels: freshCount=0 → return 4 ✓`,
      },
      {
        name: '7b. Pseudocode — Rotting Oranges',
        body: `DRY RUN: grid=[[2,1],[1,1]]
  Rotten: (0,0). Fresh: 3 cells.
  Queue=[(0,0)].
  Minute 1: pop (0,0). Rot (0,1),(1,0). freshCount=1. Queue=[(0,1),(1,0)].
  Minute 2: pop (0,1),(1,0). Rot (1,1) from both (only once). freshCount=0. Queue=[(1,1)].
  Wait — minute 2 processes (0,1) and (1,0). From (0,1): rot (1,1). From (1,0): (1,1) already rotten. Queue=[(1,1)].
  Minute 3 would process (1,1), but freshCount already 0. Return minutes=2? Hmm.
  Actually freshCount hits 0 after minute 2's processing → return 2 ✓

COMPLEXITY: Time O(m×n), Space O(m×n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function orangesRotting(grid):
    rows, cols = dimensions of grid
    queue = []
    freshCount = 0

    for r,c in grid:
        if grid[r][c] == 2: queue.append((r, c, 0))   // (row, col, time)
        if grid[r][c] == 1: freshCount++

    if freshCount == 0: return 0

    maxTime = 0
    directions = [(0,1),(0,-1),(1,0),(-1,0)]

    while queue is not empty:
        (r, c, time) = queue.dequeue()

        for each (dr, dc) in directions:
            nr, nc = r+dr, c+dc
            if in bounds AND grid[nr][nc] == 1:
                grid[nr][nc] = 2   // rot it
                freshCount--
                maxTime = max(maxTime, time+1)
                queue.append((nr, nc, time+1))

    return maxTime if freshCount == 0 else -1`,
      },
      {
        name: '8. Solved Hard — Word Ladder II (All Shortest Paths)',
        body: `PROBLEM STATEMENT:
Given beginWord, endWord, and a wordList, return all the shortest transformation sequences from beginWord to endWord (each step: change one letter, must be in wordList).
Example: beginWord="hit", endWord="cog", wordList=["hot","dot","dog","lot","log","cog"] → [["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]

WHY THIS PATTERN FITS:
BFS gives shortest paths. But this requires ALL shortest paths. BFS level by level records which words are reachable at each level and from which parents. Then backtrack from endWord to beginWord using parent pointers built during BFS.

PATTERN RECOGNITION PROCESS:
  1. Shortest transformation path ✓ (BFS)
  2. ALL shortest paths ✓ (backtrack from BFS parent map)
  3. Word transformation (change 1 letter) ✓
  → BFS level-by-level with parent tracking + DFS backtrack.

VISUAL WALKTHROUGH:
  BFS from "hit":
  Level 0: {hit}
  Level 1: {hot} (hit→hot)
  Level 2: {dot,lot} (hot→dot, hot→lot)
  Level 3: {dog,log} (dot→dog, lot→log)
  Level 4: {cog} (dog→cog, log→cog) ← FOUND!
  
  Parent map: cog←[dog,log], dog←[dot], log←[lot], dot←[hot], lot←[hot], hot←[hit]
  
  Backtrack from cog:
  cog←dog←dot←hot←hit → [hit,hot,dot,dog,cog]
  cog←log←lot←hot←hit → [hit,hot,lot,log,cog]`,
        ascii: `BFS Level Graph (parent relationships):

  hit
   |
  hot
  / \\
dot   lot
 |     |
dog   log
  \\  /
  cog

Two paths of equal length 5:
Path 1: hit→hot→dot→dog→cog
Path 2: hit→hot→lot→log→cog

Both are shortest (5 words, 4 transformations).`,
      },
      {
        name: '8b. Pseudocode — Word Ladder II',
        body: `COMPLEXITY:
  BFS: O(N × L²) where N=word count, L=word length (generating neighbors)
  Backtracking: O(number of paths × path length)
  Space: O(N × L)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function findLadders(beginWord, endWord, wordList):
    wordSet = set(wordList)
    if endWord not in wordSet: return []

    // BFS to build parent map
    parents = {beginWord: []}   // word → list of parents
    currentLevel = {beginWord}
    found = false

    while currentLevel is not empty AND not found:
        wordSet -= currentLevel   // remove current level words (avoid revisiting)
        nextLevel = {}

        for word in currentLevel:
            for each neighbor in getNeighbors(word, wordSet):
                nextLevel.add(neighbor)
                parents[neighbor].append(word)
                if neighbor == endWord: found = true

        currentLevel = nextLevel

    if not found: return []

    // DFS backtrack from endWord using parent map
    result = []
    backtrack(endWord, beginWord, parents, [endWord], result)
    return result

function backtrack(word, beginWord, parents, path, result):
    if word == beginWord:
        result.append(reversed(path))
        return
    for parent in parents[word]:
        path.append(parent)
        backtrack(parent, beginWord, parents, path, result)
        path.pop()`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Binary Tree Right Side View
Difficulty: Easy
Why this pattern applies: Level order BFS — for each level, record only the last node (rightmost). Process level by level, the last dequeued node per level is the right side view.
Hint: BFS level by level. For each level, the last node processed is visible from the right side. Add it to result.

Problem 2 — Symmetric Tree
Difficulty: Easy
Why this pattern applies: Check if tree is symmetric. BFS level by level — check if each level's values are a palindrome.
Hint: Use BFS with pairs: enqueue (left, right) mirror pairs. At each step, check if both null, both same value, then enqueue (left.left, right.right) and (left.right, right.left).

MEDIUM:

Problem 1 — Number of Islands
Difficulty: Medium
Why this pattern applies: Find connected components of '1's in a 2D grid. BFS from each unvisited '1', marking all connected '1's as visited. Each BFS call = one island.
Hint: Loop over all cells. If cell='1' and unvisited: BFS/DFS to mark entire island as visited, increment count.

Problem 2 — Shortest Path in Binary Matrix
Difficulty: Medium
Why this pattern applies: Find shortest path from (0,0) to (n-1,n-1) in binary matrix (0=open, 1=blocked). BFS with 8-directional neighbors. First time we reach (n-1,n-1) = shortest path.
Hint: BFS from (0,0) if it's 0. Track distance. 8-directional neighbors. Mark visited when enqueued. Return distance when (n-1,n-1) popped.

HARD:

Problem 1 — Word Ladder
Difficulty: Hard
Why this pattern applies: Minimum transformations from beginWord to endWord. BFS where each word = a node and edges = words differing by 1 letter. Shortest path = fewest transformations.
Hint: For each word in queue, generate all possible 1-letter changes and check against wordSet. Use bidirectional BFS to cut time in half.

Problem 2 — Minimum Genetic Mutation
Difficulty: Hard (Medium)
Why this pattern applies: Similar to Word Ladder — mutate one character per step. Each valid mutation is a neighbor. BFS finds minimum mutations from start to end.
Hint: BFS where each state = gene string. Generate all 1-character mutations, check if in bank. Level = number of mutations. First time reaching end = answer.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — BFS (LEVEL ORDER)

Pattern Purpose:
  Explore a graph/tree level by level using a queue to find shortest paths (unweighted), process nodes level by level, or spread from multiple sources simultaneously.

Recognition Clues:
  • "Shortest path" / "minimum steps" (unweighted)
  • "Level order traversal"
  • "Minimum transformations/mutations"
  • Grid spreading (rotting oranges, walls and gates)
  • Connected components
  • "How many rounds until..."

Common Use Cases:
  • Level Order Tree Traversal
  • Shortest Path in Grid/Graph
  • Word Ladder
  • Rotting Oranges (multi-source)
  • Number of Islands
  • Binary Tree Right Side View

Complexity:
  Time:  O(V + E) for graphs, O(m×n) for grids
  Space: O(V) for queue and visited set

Key Takeaways:
  1. QUEUE (FIFO): BFS uses a queue — this is what guarantees level-by-level exploration
  2. MARK VISITED AT ENQUEUE TIME: not at dequeue — prevents duplicate processing
  3. LEVEL TRACKING: note queue size at start of each level; process that many nodes per level
  4. MULTI-SOURCE: add ALL sources to queue at the start with distance=0
  5. SHORTEST PATH GUARANTEE: in unweighted graphs, BFS always finds the shortest path first`,
      },
    ],
  },

  // ============================================================
  // 15. DFS + BACKTRACKING
  // ============================================================
  pat_dfs_backtrack: {
    title: 'DFS + Backtracking',
    why: 'DFS with Backtracking is the universal pattern for all enumeration and search problems: generate all subsets, permutations, combinations, and paths. It explores every possibility but prunes dead ends early, making it exponential but practical for small inputs.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
DFS + Backtracking explores all possible candidates recursively. At each step, we "choose" an option, explore it (recurse deeper), and then "unchoose" it (backtrack) to try the next option. It's like a systematic trial-and-error with memory.

WHY DOES IT EXIST?
Some problems have no polynomial solution — they're inherently exponential (generate ALL subsets, ALL permutations). Backtracking is the structured way to enumerate these: instead of generating every combination blindly, it prunes entire branches when a partial solution can't possibly lead to a valid complete solution.

WHAT PROBLEM DOES IT SOLVE?
  • Generate all subsets of an array
  • Generate all permutations
  • Generate all combinations summing to a target
  • N-Queens placement
  • Sudoku solver
  • Word search in a grid
  • Letter combinations of a phone number
  • Palindrome partitioning

REAL-WORLD ANALOGY:
Solving a maze. You walk forward until you hit a dead end. Then you backtrack to the last junction and try the other path. You keep doing this, systematically exploring every possible path. Backtracking is this systematic maze-solving strategy — with one optimization: if you know a path is going nowhere (pruning), you immediately backtrack without going further.`,
        ascii: `Subsets of [1,2,3] — Decision Tree:

  Start: []
  ├─ include 1: [1]
  │   ├─ include 2: [1,2]
  │   │   ├─ include 3: [1,2,3] ← record
  │   │   └─ skip 3: [1,2] ← record
  │   └─ skip 2: [1]
  │       ├─ include 3: [1,3] ← record
  │       └─ skip 3: [1] ← record
  └─ skip 1: []
      ├─ include 2: [2]
      │   ├─ include 3: [2,3] ← record
      │   └─ skip 3: [2] ← record
      └─ skip 2: []
          ├─ include 3: [3] ← record
          └─ skip 3: [] ← record

  All 2^3 = 8 subsets: [], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3]`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Generate all..." (all subsets, all permutations, all combinations)
  • "Find all valid configurations"
  • "Is there any path/arrangement satisfying this constraint?"
  • Constraints are complex but n is small (n ≤ 20 or so)
  • "Partition", "divide into groups"
  • Grid-based search with explicit path

TYPICAL PROBLEM STATEMENTS:
  • "Generate all subsets" / "power set"
  • "Generate all permutations" (with/without duplicates)
  • "Combination Sum: find all combinations summing to target"
  • "N-Queens: place N queens on NxN board with no conflicts"
  • "Word Search: does the word exist in the grid?"
  • "Palindrome partitioning: all ways to partition string into palindromes"
  • "Sudoku solver"

KEYWORDS:
  all, generate, find all, valid, combinations, permutations, subsets,
  placement, partition, search, path, constraint satisfaction

WHEN NOT TO USE:
  ✗ n is large (exponential blows up for n > ~25)
  ✗ Only need ONE solution quickly (use greedy/DP if possible)
  ✗ Shortest path problem (use BFS/Dijkstra)
  ✗ Counting problems (use DP, not enumeration)`,
      },
      {
        name: '3. Core Idea',
        body: `THE THREE-STEP PATTERN:
  1. CHOOSE: make a decision (include element, place a queen, pick a letter)
  2. EXPLORE: recurse with this choice
  3. UNCHOOSE: undo the choice (backtrack) before trying the next option

THE TEMPLATE:
  function backtrack(start, currentPath):
    if currentPath is a valid complete solution:
      record currentPath
      return

    for each choice from start to end:
      if choice is valid (pruning check):
        currentPath.add(choice)   // CHOOSE
        backtrack(next_start, currentPath)  // EXPLORE
        currentPath.remove(choice)  // UNCHOOSE (backtrack)

PRUNING:
  The power of backtracking is in pruning. If the current partial solution CANNOT possibly lead to a valid complete solution, stop immediately. For example:
  - Combination sum: if current_sum > target → prune (no point adding more positive numbers)
  - N-Queens: if placing a queen attacks another → don't recurse further

AVOIDING DUPLICATES:
  When input has duplicates (e.g., [1,1,2]):
  - Sort first
  - Skip arr[i] == arr[i-1] at the same recursion level (not within the same path)`,
        ascii: `General Backtracking Template:

  backtrack(choices, path, result):
    if path is complete:
      result.add(copy of path)
      return

    for choice in choices:
      if not valid(choice, path): continue   // PRUNE
      
      path.add(choice)                       // CHOOSE
      backtrack(remaining_choices, path)     // EXPLORE
      path.remove(choice)                    // UNCHOOSE

State Space Tree (Permutations of [1,2,3]):

  []
  ├─ [1]
  │   ├─ [1,2] → [1,2,3] ✓
  │   └─ [1,3] → [1,3,2] ✓
  ├─ [2]
  │   ├─ [2,1] → [2,1,3] ✓
  │   └─ [2,3] → [2,3,1] ✓
  └─ [3]
      ├─ [3,1] → [3,1,2] ✓
      └─ [3,2] → [3,2,1] ✓`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Combination Sum
candidates=[2,3,6,7], target=7. Find all combinations.

backtrack(start=0, path=[], remaining=7):
  Choose 2: path=[2], remaining=5.
    Choose 2: path=[2,2], remaining=3.
      Choose 2: path=[2,2,2], remaining=1.
        Choose 2: remaining=-1 < 0. PRUNE.
        Choose 3: remaining=-2. PRUNE.
        Choose 6,7: PRUNE.
      Choose 3: path=[2,2,3], remaining=0 → RECORD [2,2,3]!
      Choose 6,7: PRUNE (exceed remaining).
    Choose 3: path=[2,3], remaining=2.
      Choose 3: remaining=-1. PRUNE.
      Choose 6,7: PRUNE.
    Choose 6: path=[2,6], remaining=-1. PRUNE.
    Choose 7: path=[2,7], remaining=-2. PRUNE.
  Choose 3: path=[3], remaining=4.
    Choose 3: path=[3,3], remaining=1.
      Choose 3: remaining=-2. PRUNE.
    Choose 6: PRUNE.
    Choose 7: PRUNE.
  Choose 6: PRUNE.
  Choose 7: path=[7], remaining=0 → RECORD [7]!

Result: [[2,2,3], [7]] ✓`,
        ascii: `Diagram 1 — Decision Tree with Pruning:

  target=7, candidates=[2,3,6,7]

  []  remaining=7
  ├─[2]  r=5
  │  ├─[2,2]  r=3
  │  │  ├─[2,2,2]  r=1
  │  │  │  ├─[2,2,2,2] r=-1 ✗ PRUNE
  │  │  │  └─... all PRUNE
  │  │  └─[2,2,3]  r=0 ✓ RECORD
  │  └─[2,3]  r=2
  │     └─... all PRUNE (no combo of remaining sums to 2)
  ├─[3]  r=4
  │  └─... no valid combination
  ├─[6]  r=1  PRUNE at next level
  └─[7]  r=0 ✓ RECORD

Diagram 2 — Choose/Explore/Unchoose:

  Before recursion:  path=[]
  Choose 2:          path=[2]    ← add
  Recurse deeper:    ... explore subtree
  Unchoose 2:        path=[]     ← remove
  Choose 3:          path=[3]    ← add
  ...

Diagram 3 — Permutations (tracking "used" set):

  [1,2,3]. used={}
  Choose 1: path=[1], used={1}
    Choose 2: path=[1,2], used={1,2}
      Choose 3: path=[1,2,3] ← RECORD. Backtrack.
    Unchoose 2. Choose 3: path=[1,3], used={1,3}
      Choose 2: path=[1,3,2] ← RECORD. Backtrack.
    Unchoose 3.
  Unchoose 1. Choose 2... etc.`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: Exponential (but varies by problem)
  Subsets: O(2^n × n) — 2^n subsets, O(n) to copy each.
  Permutations: O(n! × n) — n! permutations, O(n) to copy each.
  Combination Sum: O(2^(target/min_candidate) × n) in worst case.
  N-Queens: O(n!) — n choices for first row, (n-1) for second, etc.
  
  With effective PRUNING, the actual runtime is much better in practice.

SPACE COMPLEXITY: O(n) for recursion depth
  Recursion stack depth: O(n) (depth of the decision tree).
  Current path storage: O(n).
  Result storage: O(k × n) where k = number of valid solutions.

WHY EXPONENTIAL?
  Backtracking explores all paths in the state space tree. For n elements, the tree has up to 2^n leaves (subsets) or n! leaves (permutations). Pruning reduces this but doesn't change worst-case.

PRACTICAL NOTE:
  n ≤ 15: subsets work fine (2^15 ≈ 32K).
  n ≤ 10: permutations work fine (10! ≈ 3.6M).
  n ≤ 8: N-Queens manageable (8! ≈ 40K after pruning).`,
      },
      {
        name: '6. Solved Easy — Subsets',
        body: `PROBLEM STATEMENT:
Given an integer array nums of unique elements, return all possible subsets (power set). The solution set must not contain duplicate subsets.
Example: nums=[1,2,3] → [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]

WHY THIS PATTERN FITS:
Generate all possible selections — classic backtracking. At each position, we either include or exclude. 2^n total subsets.

PATTERN RECOGNITION PROCESS:
  1. "All possible subsets" = enumerate all 2^n choices ✓
  2. No repeated elements in input ✓
  3. No target constraint → just collect at every node ✓
  → Backtracking — record path at every recursive call (not just leaf).

VISUAL WALKTHROUGH:
  nums=[1,2,3]
  backtrack(0, []):
    record []. Then:
    choose 1: backtrack(1, [1]):
      record [1]. Then:
      choose 2: backtrack(2,[1,2]): record [1,2]. choose 3 → record [1,2,3]. backtrack.
      choose 3: backtrack(3,[1,3]): record [1,3]. End.
    choose 2: backtrack(2,[2]): record [2]. choose 3 → record [2,3]. backtrack.
    choose 3: backtrack(3,[3]): record [3]. End.
  All 8 subsets recorded.`,
        ascii: `Decision tree — subsets of [1,2,3]:

  record []
  ├─1: record [1]
  │   ├─2: record [1,2]
  │   │   └─3: record [1,2,3]
  │   └─3: record [1,3]
  ├─2: record [2]
  │   └─3: record [2,3]
  └─3: record [3]

  Total: 8 subsets = 2^3 ✓`,
      },
      {
        name: '6b. Pseudocode — Subsets',
        body: `DRY RUN: nums=[1,2]
  backtrack(0,[]):
    record [].
    i=0(1): path=[1]. backtrack(1,[1]):
      record [1].
      i=1(2): path=[1,2]. backtrack(2,[1,2]): record [1,2]. return.
      path=[1].
    path=[].
    i=1(2): path=[2]. backtrack(2,[2]): record [2]. return.
    path=[].
  Result: [[],[1],[1,2],[2]] ✓

COMPLEXITY: Time O(2^n × n), Space O(n) recursion depth

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function subsets(nums):
    result = []
    backtrack(0, [], nums, result)
    return result

function backtrack(start, path, nums, result):
    result.append(copy of path)   // record at every node

    for i from start to length(nums)-1:
        path.append(nums[i])              // CHOOSE
        backtrack(i+1, path, nums, result) // EXPLORE (i+1: no reuse)
        path.pop()                         // UNCHOOSE`,
      },
      {
        name: '7. Solved Medium — Permutations',
        body: `PROBLEM STATEMENT:
Given an array nums of distinct integers, return all possible permutations.
Example: nums=[1,2,3] → [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

WHY THIS PATTERN FITS:
All orderings of a set — classic backtracking. Each position can have any unused number. Use a "used" array to track what's been placed.

PATTERN RECOGNITION PROCESS:
  1. "All permutations" ✓
  2. Order matters ✓
  3. No reuse of elements ✓
  → Backtracking with "used" set; start from index 0 each time (unlike combinations where we start from current index).

VISUAL WALKTHROUGH:
  nums=[1,2,3]. At each step, pick any unused number.
  
  path=[1]:
    path=[1,2]: path=[1,2,3] → RECORD. Backtrack.
    path=[1,3]: path=[1,3,2] → RECORD. Backtrack.
  path=[2]:
    path=[2,1]: path=[2,1,3] → RECORD. Backtrack.
    path=[2,3]: path=[2,3,1] → RECORD. Backtrack.
  path=[3]:
    path=[3,1]: path=[3,1,2] → RECORD. Backtrack.
    path=[3,2]: path=[3,2,1] → RECORD. Backtrack.`,
        ascii: `Permutation tree for [1,2,3]:

  Level 1:    1        2        3
            /   \\    /   \\    /   \\
  Level 2: 2    3  1    3  1    2
           |    |  |    |  |    |
  Level 3: 3    2  3    1  2    1
  
  Leaves: [1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]
  Total: 3! = 6 permutations ✓`,
      },
      {
        name: '7b. Pseudocode — Permutations',
        body: `DRY RUN: nums=[1,2]
  backtrack([]): 
    i=0(1): used[0]=true, path=[1].
      backtrack([1]):
        i=0: used[0]=true → skip.
        i=1(2): used[1]=true, path=[1,2]. path.size=2=n → RECORD [1,2]. Backtrack.
    used[0]=false, path=[].
    i=1(2): used[1]=true, path=[2].
      backtrack([2]):
        i=0(1): used[0]=false → use. path=[2,1]. RECORD [2,1]. Backtrack.
  Result: [[1,2],[2,1]] ✓

COMPLEXITY: Time O(n! × n), Space O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function permute(nums):
    result = []
    used = array of false, size n
    backtrack([], used, nums, result)
    return result

function backtrack(path, used, nums, result):
    if length(path) == length(nums):
        result.append(copy of path)
        return

    for i from 0 to length(nums)-1:
        if used[i]: continue   // already in path

        used[i] = true
        path.append(nums[i])               // CHOOSE
        backtrack(path, used, nums, result) // EXPLORE
        path.pop()                          // UNCHOOSE
        used[i] = false`,
      },
      {
        name: '8. Solved Hard — N-Queens',
        body: `PROBLEM STATEMENT:
Place n queens on an n×n chessboard so that no two queens attack each other (no same row, column, or diagonal). Return all distinct solutions.
Example: n=4 → 2 solutions: [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]

WHY THIS PATTERN FITS:
Place queens row by row (one per row, so columns are the choices). For each column, check if it's safe (no conflicts with already-placed queens). If valid, place and recurse. Backtrack if stuck.

PATTERN RECOGNITION PROCESS:
  1. "All valid configurations" ✓
  2. Constraint-based placement ✓
  3. Small n (usually n≤9 in interviews) ✓
  → Backtracking with pruning (check column, diagonal conflicts).

VISUAL WALKTHROUGH (n=4):
  Row 0: try col 0,1,2,3.
  Place at (0,1):
    Row 1: (1,0) attacks (0,1) diagonally? Yes, skip. (1,2) conflicts? No. place at (1,3):
      Row 2: (2,0)? attacks (1,3) diag? (1-0=1, 3-0=3) not equal. col 0 safe? yes. place at (2,0):
        Row 3: (3,2)? col 2 free, diag? (2,0)→(3,2): rows differ 1, cols differ 2 → not diag. (1,3)→(3,2): rows 2, cols 1 → not diag. (0,1)→(3,2): rows 3, cols 1 → not diag. PLACE at (3,2). n=4 queens → RECORD!

  One solution: col placements = [1,3,0,2] → rows have queens at those columns.`,
        ascii: `n=4, one solution:

  . Q . .   ← queen at row 0, col 1
  . . . Q   ← queen at row 1, col 3
  Q . . .   ← queen at row 2, col 0
  . . Q .   ← queen at row 3, col 2

  Safety checks for placing at (row, col):
  1. Column 'col' not used in any previous row
  2. Left diagonal: no queen at (row-i, col-i) for i=1..row
  3. Right diagonal: no queen at (row-i, col+i) for i=1..row
  
  Use sets: cols, leftDiag (row-col), rightDiag (row+col) for O(1) checks.`,
      },
      {
        name: '8b. Pseudocode — N-Queens',
        body: `COMPLEXITY:
  Time: O(n!) — at most n choices in first row, n-1 in second... but pruning reduces it significantly.
  Space: O(n) — recursion depth = n, cols/diag sets = O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function solveNQueens(n):
    result = []
    board = n×n grid of '.'
    backtrack(0, board, set(), set(), set(), result, n)
    return result

function backtrack(row, board, cols, leftDiag, rightDiag, result, n):
    if row == n:
        result.append(formatBoard(board))
        return

    for col from 0 to n-1:
        if col in cols: continue
        if (row-col) in leftDiag: continue    // diagonal check
        if (row+col) in rightDiag: continue   // anti-diagonal check

        board[row][col] = 'Q'
        cols.add(col)
        leftDiag.add(row-col)
        rightDiag.add(row+col)

        backtrack(row+1, board, cols, leftDiag, rightDiag, result, n)

        board[row][col] = '.'
        cols.remove(col)
        leftDiag.remove(row-col)
        rightDiag.remove(row+col)`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Letter Combinations of a Phone Number
Difficulty: Easy
Why this pattern applies: Each digit maps to 2-4 letters. Generate all combinations — one letter per digit. At each level, choose one letter from current digit's set. Backtracking naturally generates all combinations.
Hint: Map digits to letters. Backtrack: at each level, choose a letter from digits[level], recurse to next level, unchoose.

Problem 2 — Binary Watch
Difficulty: Easy
Why this pattern applies: Find all valid times with exactly n LEDs on. Enumerate all subsets of n LEDs. For each subset, check if resulting hour:minute is valid (hour<12, minute<60).
Hint: Use backtracking to choose n bits total from hours(4 bits) and minutes(6 bits). Compute time, validate, and record.

MEDIUM:

Problem 1 — Combination Sum
Difficulty: Medium
Why this pattern applies: Find all combinations summing to target. Elements can be reused. Backtracking with sum constraint as pruning — skip if current sum > target. Recurse starting from current index (allow reuse).
Hint: Sort first. Backtrack starting from current index. Prune if remaining < 0. Record when remaining == 0.

Problem 2 — Palindrome Partitioning
Difficulty: Medium
Why this pattern applies: All ways to split string so every part is a palindrome. Backtrack: at each step, try all substrings starting from current position, include if palindrome, recurse for rest.
Hint: Backtrack from current index. For each ending index j, check if s[i..j] is palindrome (precompute DP). If yes, add to path and recurse from j+1.

HARD:

Problem 1 — Sudoku Solver
Difficulty: Hard
Why this pattern applies: Fill empty cells satisfying row, column, and box constraints. Try 1-9 for each empty cell, check constraints, recurse. Backtrack on dead ends.
Hint: Find next empty cell. Try placing 1-9. If valid (not in row/col/box), place and recurse. If recursion fails, remove (backtrack). Return true when all cells filled.

Problem 2 — Word Search II
Difficulty: Hard
Why this pattern applies: Find all words from a list in a 2D grid. DFS from each cell for each word. Trie optimization: prune if current prefix not in any word. Backtracking marks/unmarks visited cells.
Hint: Build a Trie from words. DFS from each cell, traversing Trie simultaneously. If Trie.isEnd → record word. Mark cell visited during DFS, unmark on backtrack.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — DFS + BACKTRACKING

Pattern Purpose:
  Systematically enumerate all valid candidates (subsets, permutations, configurations) by making choices, exploring, and undoing choices to try alternatives.

Recognition Clues:
  • "Generate all..." / "find all valid..."
  • Subsets, permutations, combinations
  • Constraint satisfaction (N-Queens, Sudoku)
  • Small n with exponential solution space
  • "All ways to partition/split/arrange"

Common Use Cases:
  • Subsets / Power Set
  • Permutations (with/without duplicates)
  • Combination Sum
  • N-Queens
  • Word Search
  • Palindrome Partitioning

Complexity:
  Time:  O(2^n × n) subsets; O(n! × n) permutations — exponential
  Space: O(n) recursion depth + O(n) current path

Key Takeaways:
  1. THREE STEPS: Choose → Explore → Unchoose (undo)
  2. PRUNE EARLY: check validity before recursing, not after
  3. COPY PATH: when recording, always copy the path (not the reference)
  4. SUBSETS vs PERMUTATIONS: subsets pass (i+1) as start; permutations pass 0 with "used" array
  5. DUPLICATES: sort first, then skip arr[i]==arr[i-1] at same recursion level to avoid duplicate results`,
      },
    ],
  },

  // ============================================================
  // 16. TREE TRAVERSALS
  // ============================================================
  pat_tree_traversals: {
    title: 'Tree Traversals',
    why: 'Tree traversals — inorder, preorder, postorder, and level order — are the foundation of all tree-based problem solving. Understanding which traversal gives you what property (inorder = sorted for BST, postorder = process subtrees before parent) is essential.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
Tree traversals define the ORDER in which we visit nodes. The choice of traversal determines what information is available when processing each node, which directly shapes the solution to tree problems.

WHY DOES IT EXIST?
Trees are recursive structures. We can visit the root before, between, or after visiting its children — giving us preorder, inorder, and postorder traversals respectively. Each has unique properties that make certain problems easy.

THE FOUR MAIN TRAVERSALS:
  INORDER (Left → Root → Right):
    For BSTs: visits nodes in SORTED ORDER.
    Use for: kth smallest in BST, validate BST, inorder threading.

  PREORDER (Root → Left → Right):
    Visits root BEFORE its subtrees.
    Use for: serialize/deserialize tree, copy tree, prefix expression.

  POSTORDER (Left → Right → Root):
    Visits subtrees BEFORE root.
    Use for: delete tree, calculate subtree properties (height, size), evaluate expressions.

  LEVEL ORDER (BFS):
    Visits level by level.
    Use for: connect next pointers, zigzag traversal, minimum depth.

REAL-WORLD ANALOGY:
Inorder: Read a book left-to-right — process previous chapter, read current chapter, then continue.
Preorder: Management hierarchy — CEO announces first, then departments follow.
Postorder: Bottom-up review — team members report before their manager summarizes.
Level order: Organizational chart read floor by floor.`,
        ascii: `Tree:       1
           / \\
          2   3
         / \\   \\
        4   5   6

  Inorder   (L→N→R): 4, 2, 5, 1, 3, 6
  Preorder  (N→L→R): 1, 2, 4, 5, 3, 6
  Postorder (L→R→N): 4, 5, 2, 6, 3, 1
  Level Order:      [1], [2,3], [4,5,6]

  Inorder for BST:
       4
      / \\
     2   6
    / \\
   1   3

  Inorder: 1,2,3,4,6 ← SORTED ✓`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `USE INORDER WHEN:
  • BST: need elements in sorted order
  • "Kth smallest element in BST"
  • "Validate BST" (check inorder gives sorted sequence)
  • "Convert BST to sorted doubly linked list"
  • Inorder threading or Morris traversal

USE PREORDER WHEN:
  • "Serialize/Deserialize binary tree"
  • "Copy/Clone a tree"
  • "Path from root to a node"
  • Constructing a tree from traversal
  • "All root-to-leaf paths"

USE POSTORDER WHEN:
  • Need subtree result BEFORE processing the parent
  • "Height of tree", "size of tree"
  • "Delete a tree"
  • "Lowest common ancestor"
  • "Evaluate expression tree"
  • "Diameter of binary tree"

USE LEVEL ORDER WHEN:
  • "Level by level output"
  • "Minimum depth" of tree
  • "Connect next right pointers"
  • "Zigzag level order"
  • "Binary tree right side view"`,
      },
      {
        name: '3. Core Idea',
        body: `RECURSIVE IMPLEMENTATION (natural and clean):

  Inorder:
    inorder(node):
      if node is null: return
      inorder(node.left)
      process(node)
      inorder(node.right)

  Preorder:
    preorder(node):
      if node is null: return
      process(node)
      preorder(node.left)
      preorder(node.right)

  Postorder:
    postorder(node):
      if node is null: return
      postorder(node.left)
      postorder(node.right)
      process(node)

ITERATIVE INORDER (important for interviews):
  Use an explicit stack. The key: keep going LEFT as far as possible. When stuck, process current (top of stack), then go RIGHT.

MORRIS TRAVERSAL (O(1) space inorder):
  Uses the tree structure itself (threading null pointers) to traverse without a stack or recursion. Temporarily modifies tree, then restores. O(n) time, O(1) space.`,
        ascii: `Iterative Inorder — Stack-Based:

  Stack = [], curr = root

  while stack or curr:
    while curr:          // go as left as possible
      stack.push(curr)
      curr = curr.left
    
    curr = stack.pop()   // at leftmost node
    process(curr)        // VISIT
    curr = curr.right    // try going right

  For BST with root=4, left subtree 1-2-3, right=6:
  Push 4,2,1. curr=null.
  Pop 1 → process 1. curr=1.right=null.
  Pop 2 → process 2. curr=2.right=3. Push 3. Pop 3 → process 3.
  Pop 4 → process 4. curr=4.right=6. Push 6. Pop 6.
  Output: 1,2,3,4,6 ✓`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Iterative Postorder
Tree: 1→[2,3], 2→[4,5]

Postorder: 4,5,2,3,1

Using two-stack approach:
Stack1=[1]. Stack2=[].
Pop 1 from stack1 → push to stack2. Push 2,3 to stack1. Stack1=[2,3], Stack2=[1].
Pop 3 from stack1 → push to stack2. 3 has no children. Stack1=[2], Stack2=[1,3].
Pop 2 from stack1 → push to stack2. Push 4,5. Stack1=[4,5], Stack2=[1,3,2].
Pop 5 → push to stack2. Stack1=[4], Stack2=[1,3,2,5].
Pop 4 → push to stack2. Stack2=[1,3,2,5,4].
Reverse stack2: 4,5,2,3,1 ✓

STEP-BY-STEP: Morris Inorder (Threaded)
Tree: 2→[1,3]

Node=2. Node has left subtree (1). Find inorder predecessor of 2: rightmost of left = 1.
1.right is null → thread 1.right=2. Go left: node=1.
Node=1. 1 has no left. VISIT 1. Go right: node=1.right=2 (threaded).
Node=2. Find predecessor again: 1. 1.right=2 (already threaded) → remove thread: 1.right=null. VISIT 2. Go right: node=3.
Node=3. No left. VISIT 3. Go right: null. Done.
Output: 1,2,3 ✓`,
        ascii: `Diagram 1 — Traversal Paths on Same Tree:

      1
     / \\
    2   3
   / \\
  4   5

  INORDER:   4 → 2 → 5 → 1 → 3
             (left subtree, then root, then right)

  PREORDER:  1 → 2 → 4 → 5 → 3
             (root first, then subtrees)

  POSTORDER: 4 → 5 → 2 → 3 → 1
             (subtrees first, root last)

Diagram 2 — Why Postorder for Subtree Height:

  Height of node = 1 + max(height(left), height(right))
  
  We NEED height of children BEFORE computing parent's height.
  → Process children FIRST (postorder).
  
  height(4)=0, height(5)=0 → height(2)=1 → height(3)=0 → height(1)=2

Diagram 3 — Why Inorder for BST:

  BST property: left < root < right
  Inorder visits LEFT first, then ROOT, then RIGHT
  So it naturally visits: smallest → medium → largest
  = SORTED ORDER for any BST!`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n) for all traversals
  Every node is visited exactly once.
  Recursive: O(n). Iterative (stack): O(n). Morris: O(n) — each edge traversed at most twice.

SPACE COMPLEXITY:
  Recursive traversal: O(h) call stack where h = tree height.
    Best case (balanced): O(log n).
    Worst case (skewed): O(n).
  
  Iterative (explicit stack): O(h) — same as recursion.
  
  Level order (BFS queue): O(w) where w = max width.
    Worst case (complete binary tree): O(n/2) = O(n) for the last level.
  
  Morris traversal: O(1) — no extra space (modifies tree temporarily, restores after).

WHEN EACH SPACE COMPLEXITY MATTERS:
  Memory-constrained system with deep trees → Morris traversal (O(1)).
  Wide trees (e.g., n-ary) → iterative with explicit stack (O(h) vs O(n) for BFS).`,
      },
      {
        name: '6. Solved Easy — Binary Tree Inorder Traversal',
        body: `PROBLEM STATEMENT:
Given the root of a binary tree, return the inorder traversal of its nodes' values.
Example: root=[1,null,2,3] → [1,3,2]
(Tree: 1→right→2→left→3)

WHY THIS PATTERN FITS:
Direct application of inorder traversal (Left → Root → Right). Classic problem to test all three implementations: recursive, iterative, and Morris.

PATTERN RECOGNITION PROCESS:
  1. Tree traversal ✓
  2. "Inorder" specified ✓
  → Inorder: recursive or iterative stack-based.

VISUAL WALKTHROUGH:
  Tree: 1 (root), 1.right=2, 2.left=3
  Inorder: left(1)=null → visit 1 → inorder(2):
    left(2)=3: inorder(3): left=null → visit 3 → right=null. Return.
    visit 2 → right(2)=null.
  Output: [1,3,2] ✓`,
        ascii: `  1
   \\
    2
   /
  3

  Inorder (L→N→R):
  1: no left → VISIT 1 → go right to 2
  2: has left 3 → go left to 3
  3: no left → VISIT 3 → no right
  back to 2: VISIT 2 → no right
  Output: [1, 3, 2]`,
      },
      {
        name: '6b. Pseudocode — Inorder (Recursive & Iterative)',
        body: `DRY RUN (iterative): Tree: 1→right→2, 2→left→3
  stack=[], curr=1.
  Push 1. curr=1.left=null. Stack=[1].
  Pop 1 → output [1]. curr=1.right=2.
  Push 2. curr=2.left=3. Push 3. curr=3.left=null. Stack=[2,3].
  Pop 3 → output [1,3]. curr=3.right=null.
  Pop 2 → output [1,3,2]. curr=2.right=null.
  Stack empty, curr=null → DONE. ✓

COMPLEXITY: Time O(n), Space O(h)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE (Recursive):

function inorder(root, result):
    if root is null: return
    inorder(root.left, result)
    result.append(root.val)
    inorder(root.right, result)

PSEUDOCODE (Iterative):

function inorderIterative(root):
    result = []
    stack = []
    curr = root

    while curr is not null OR stack is not empty:
        while curr is not null:
            stack.push(curr)
            curr = curr.left

        curr = stack.pop()
        result.append(curr.val)
        curr = curr.right

    return result`,
      },
      {
        name: '7. Solved Medium — Binary Tree Maximum Path Sum',
        body: `PROBLEM STATEMENT:
A path in a binary tree is a sequence of nodes where each pair is connected. The path sum is the sum of all node values in the path. Return the maximum path sum.
Example: root=[-10,9,20,null,null,15,7] → 42 (path: 15→20→7)

WHY THIS PATTERN FITS:
For each node, the maximum path sum THROUGH that node = node.val + max(0,gain_left) + max(0,gain_right). We need the left and right subtree gains FIRST (postorder). The global maximum is updated at each node.

PATTERN RECOGNITION PROCESS:
  1. Need subtree info before processing node ✓
  2. Return value = max path STARTING from this node (going up) ✓
  3. Update global answer = max path THROUGH this node ✓
  → Postorder DFS.

VISUAL WALKTHROUGH:
  Tree: -10→[9,20], 20→[15,7]
  
  postorder(9): left=null(0), right=null(0). gain=9. globalMax=9. return 9.
  postorder(15): gain=15. globalMax=15. return 15.
  postorder(7): gain=7. globalMax=15. return 7.
  postorder(20): gainLeft=15, gainRight=7. 
    Through-20 = 20+15+7=42. globalMax=42.
    Return 20+max(15,7)=20+15=35 (to use going upward).
  postorder(-10): gainLeft=9, gainRight=35.
    Through-(-10) = -10+9+35=34 < 42. globalMax stays 42.
  Answer: 42 ✓`,
        ascii: `Tree:      -10
           /   \\
          9     20
               /  \\
              15   7

  Postorder computation:
  node 9:  no children. gains L=0,R=0. max_through=9. return 9.
  node 15: gains 0,0. max_through=15. return 15.
  node 7:  gains 0,0. max_through=7.  return 7.
  node 20: gainL=15, gainR=7.
           max_through = 20+15+7 = 42 ← GLOBAL MAX
           return to parent: 20+max(15,7)=35
  node -10: gainL=max(9,0)=9, gainR=max(35,0)=35.
            max_through=-10+9+35=34 (< 42, no update)

  Answer = 42 ✓`,
      },
      {
        name: '7b. Pseudocode — Max Path Sum',
        body: `DRY RUN: root=[2,-1]
  postorder(-1): gains 0,0. max_through=-1. globalMax=-1. return max(-1,0)=0 (but wait — negative gain ignored upward).
  Actually: return max(-1,0)? No — we return the gain (possibly 0 if negative, since we'd ignore that branch).
  postorder(-1): gainL=0,gainR=0. max_through=-1. globalMax=-1. return max(0,-1+0+0)=0? 
  
  Convention: gain from a node = max(0, nodeGain) so parent ignores negative subtrees.
  
  postorder(-1): max_through=-1. globalMax=max(-inf,-1)=-1. return max(0,-1)=0.
  postorder(2): gainL=0(from -1), gainR=0. max_through=2. globalMax=max(-1,2)=2. return 2.
  Answer=2 ✓

COMPLEXITY: Time O(n), Space O(h)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

globalMax = -infinity

function maxPathSum(root):
    globalMax = -infinity
    dfs(root)
    return globalMax

function dfs(node):
    if node is null: return 0

    gainLeft  = max(0, dfs(node.left))   // ignore negative gains
    gainRight = max(0, dfs(node.right))

    // Path through this node
    globalMax = max(globalMax, node.val + gainLeft + gainRight)

    // Return maximum extending path in one direction (for parent's use)
    return node.val + max(gainLeft, gainRight)`,
      },
      {
        name: '8. Solved Hard — Serialize and Deserialize Binary Tree',
        body: `PROBLEM STATEMENT:
Design an algorithm to serialize a binary tree to a string and deserialize it back. There is no constraint on the format.
Example: serialize([1,2,3,null,null,4,5]) → "1,2,null,null,3,4,null,null,5,null,null" (preorder)
         deserialize(that string) → original tree.

WHY THIS PATTERN FITS:
Preorder traversal naturally encodes the tree structure: root first, then left subtree, then right subtree. Deserialization reads the same preorder and reconstructs the tree recursively.

PATTERN RECOGNITION PROCESS:
  1. Need to encode tree structure ✓
  2. Preorder: visit root first → can reconstruct by reading root, then left, then right recursively ✓
  → Preorder DFS for both serialize and deserialize.

VISUAL WALKTHROUGH:
  Tree: 1→[2,3], 3→[4,5]
  
  Preorder serialize: 1, 2, null, null, 3, 4, null, null, 5, null, null
  
  Deserialize "1,2,null,null,3,4,null,null,5,null,null":
  Read 1 → root=1.
  Read 2 → root.left=2.
    Read null → 2.left=null.
    Read null → 2.right=null.
  Read 3 → root.right=3.
    Read 4 → 3.left=4.
      Read null → 4.left=null.
      Read null → 4.right=null.
    Read 5 → 3.right=5.
      Read null → 5.left=null.
      Read null → 5.right=null.
  Tree reconstructed ✓`,
        ascii: `Serialize (Preorder: root,left,right):

    1
   / \\
  2   3
     / \\
    4   5

  Output: "1,2,#,#,3,4,#,#,5,#,#"
  (# = null)

  Deserialize — reading left-to-right:
  "1" → Node(1)
  "2" → Node(1).left = Node(2)
  "#" → Node(2).left = null
  "#" → Node(2).right = null  ← Node(2) complete
  "3" → Node(1).right = Node(3)
  "4" → Node(3).left = Node(4)
  "#","#" → Node(4) complete
  "5" → Node(3).right = Node(5)
  "#","#" → Node(5) complete
  Tree fully reconstructed ✓`,
      },
      {
        name: '8b. Pseudocode — Serialize & Deserialize',
        body: `COMPLEXITY:
  Both: O(n) — visit each node once
  Space: O(n) for output string + O(h) recursion

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function serialize(root):
    if root is null: return "#"
    return root.val + "," + serialize(root.left) + "," + serialize(root.right)

function deserialize(data):
    tokens = data.split(",")
    index = [0]   // use array to pass by reference across recursion
    return buildTree(tokens, index)

function buildTree(tokens, index):
    token = tokens[index[0]]
    index[0]++

    if token == "#":
        return null

    node = new TreeNode(parseInt(token))
    node.left  = buildTree(tokens, index)
    node.right = buildTree(tokens, index)
    return node`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Maximum Depth of Binary Tree
Difficulty: Easy
Why this pattern applies: Height = 1 + max(height(left), height(right)). Need children's heights before parent's — postorder DFS.
Hint: Recursive postorder. Return 0 for null. Return 1 + max(maxDepth(left), maxDepth(right)).

Problem 2 — Same Tree
Difficulty: Easy
Why this pattern applies: Compare two trees simultaneously — preorder or any traversal. At each node, check value equality and recurse on both children.
Hint: Recursive: if both null → true. If one null → false. If values differ → false. Else check left+right subtrees.

MEDIUM:

Problem 1 — Lowest Common Ancestor of Binary Tree
Difficulty: Medium
Why this pattern applies: LCA requires knowing if p or q appear in left or right subtrees — need subtree info before parent decision → postorder.
Hint: Postorder DFS. If node is null/p/q → return node. If both children return non-null → current node is LCA. Return whichever non-null child otherwise.

Problem 2 — Flatten Binary Tree to Linked List
Difficulty: Medium
Why this pattern applies: Flatten in preorder. Postorder approach: flatten left, flatten right, then reconnect — process subtrees first.
Hint: Postorder-like: after flattening left and right, attach right subtree to end of flattened left, then attach former right to root.right.

HARD:

Problem 1 — Binary Tree Cameras
Difficulty: Hard
Why this pattern applies: Place minimum cameras to monitor all nodes. Greedy: leaf nodes should be covered by parents (not themselves). Need children's status before parent's decision → postorder.
Hint: Each node returns one of three states: 0=needs coverage, 1=has camera, 2=covered. Process bottom-up (postorder). If child needs coverage → place camera at parent.

Problem 2 — Recover Binary Search Tree
Difficulty: Hard
Why this pattern applies: Two nodes of BST are swapped. Inorder traversal gives sorted sequence with exactly two swaps. Find the two nodes where order is violated.
Hint: Inorder traversal. Track previous node. When prev.val > curr.val: first violation node = prev, second violation node = curr. At end, swap the values of the two identified nodes.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — TREE TRAVERSALS

Pattern Purpose:
  Visit all nodes of a tree in a specific order (inorder, preorder, postorder, level order) to leverage the structural property that each order provides.

Recognition Clues:
  • Inorder: BST sorted order, kth smallest, validate BST
  • Preorder: serialize/copy tree, root-to-leaf paths
  • Postorder: height/size, LCA, evaluate subtrees before parent
  • Level order: level-by-level output, minimum depth

Common Use Cases:
  • Level Order: Binary Tree Level Order Traversal
  • Inorder: Kth Smallest in BST, Validate BST
  • Postorder: Max Path Sum, Diameter of Tree
  • Preorder: Serialize/Deserialize, All Root-to-Leaf Paths

Complexity:
  Time:  O(n) — all traversals visit each node once
  Space: O(h) recursive/iterative; O(1) Morris; O(w) level order

Key Takeaways:
  1. INORDER = SORTED for BST (left < root < right → ascending visit order)
  2. POSTORDER = "bottom up" — children fully computed before parent; used for subtree problems
  3. PREORDER = "top down" — process root before children; used for construction/copying
  4. ITERATIVE INORDER: explicit stack, go left as far as possible, pop and process, go right
  5. MORRIS TRAVERSAL: O(1) space inorder using threaded pointers (modifies and restores tree)`,
      },
    ],
  },

  // ============================================================
  // 17. BST PATTERNS
  // ============================================================
  pat_bst_patterns: {
    title: 'BST Patterns',
    why: 'BST Patterns cover the unique techniques specific to Binary Search Trees: exploiting sorted order for O(h) search/insert/delete, finding predecessors/successors, and the critical insight that inorder = sorted. These appear in ~30% of tree interview problems.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS A BST?
A Binary Search Tree (BST) is a binary tree where for every node: all values in the LEFT subtree are LESS than the node's value, and all values in the RIGHT subtree are GREATER. This property enables O(h) search, insert, and delete operations (h = height).

WHY BST PATTERNS EXIST:
Regular binary tree problems need full traversal (O(n)). BST problems can exploit the sorted order property to navigate directly to relevant nodes without visiting all nodes. This reduces many O(n) problems to O(h) = O(log n) for balanced BSTs.

KEY BST OPERATIONS:
  SEARCH: Compare target with current node. If equal → found. If less → go left. If greater → go right.
  INSERT: Like search — navigate to the correct null position, insert there.
  DELETE: Three cases:
    1. Leaf → just remove.
    2. One child → replace with child.
    3. Two children → replace value with inorder successor (smallest in right subtree), delete that successor.
  INORDER SUCCESSOR: The smallest node in the right subtree (go right once, then go left as far as possible).
  INORDER PREDECESSOR: The largest node in the left subtree (go left once, then go right as far as possible).

REAL-WORLD ANALOGY:
BST is like a phone book sorted by name. To find "Smith", you open to the middle (M names). If S > M, open to the right half. If S is before the current page, go left. You never read the entire book — you navigate by comparison.`,
        ascii: `BST Property:

        8
       / \\
      3   10
     / \\    \\
    1   6    14
       / \\   /
      4   7  13

  Left of 8: all < 8 ✓  (3,1,6,4,7)
  Right of 8: all > 8 ✓ (10,14,13)

  Search for 6:
  8: 6<8 → go left.
  3: 6>3 → go right.
  6: FOUND! (2 comparisons vs O(n) brute force)

  Inorder: 1,3,4,6,7,8,10,13,14 ← SORTED ✓`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Given a BST" explicitly
  • "Kth smallest/largest element in BST"
  • "Validate BST" (check if a tree satisfies BST property)
  • "Find floor/ceiling/predecessor/successor"
  • "Convert BST to/from sorted array"
  • "Insert/delete in BST"
  • "Inorder traversal gives sorted sequence"

TYPICAL PROBLEM STATEMENTS:
  • "Find the kth smallest element in a BST"
  • "Is this binary tree a valid BST?"
  • "Find the closest value to target in BST"
  • "Convert sorted array to balanced BST"
  • "Find inorder successor in BST"
  • "Delete a node from BST"
  • "Range sum of BST (sum of values in [L,R])"

KEYWORDS:
  BST, sorted, ordered, in-place, inorder, kth smallest,
  validate, floor, ceiling, predecessor, successor, balanced

WHEN NOT TO USE BST-SPECIFIC APPROACHES:
  ✗ Tree is not a BST (use general tree traversal)
  ✗ Need to handle duplicates specially (BSTs usually require unique keys)
  ✗ Need to modify the structure for balancing (use AVL/Red-Black, not typical in interviews)`,
      },
      {
        name: '3. Core Idea',
        body: `EXPLOITING BST PROPERTY:
Every navigation decision uses one comparison to eliminate an entire subtree.
  "Is target < current?" → entire right subtree eliminated.
  "Is target > current?" → entire left subtree eliminated.
This is why BST operations are O(h) instead of O(n).

VALIDATE BST — THE COMMON PITFALL:
  Wrong: just check left.val < root.val AND right.val > root.val.
  This misses: a node in the left subtree that's larger than an ancestor!
  
  Correct: pass a valid range [min, max] for each node.
  Initially: root must be in (-inf, +inf).
  For left child: must be in (min, root.val).
  For right child: must be in (root.val, max).

INORDER ON BST:
  Inorder traversal of a BST produces a SORTED sequence.
  This is used to: check if sorted, find kth smallest, convert to sorted array.

BST RANGE QUERIES:
  To find all nodes with value in [L, R]:
  If node.val < L → skip left subtree (all ≤ node.val < L), go right.
  If node.val > R → skip right subtree (all ≥ node.val > R), go left.
  If L ≤ node.val ≤ R → include node.val, recurse both subtrees.`,
        ascii: `Validate BST — Range Propagation:

        10
       /  \\
      5    15
     / \\    \\
    3   7    18

  Root 10: range (-inf, +inf). 10 in range ✓
  Left 5: range (-inf, 10). 5 in (-inf,10) ✓
    Left 3: range (-inf, 5). 3 ✓
    Right 7: range (5, 10). 7 ✓
  Right 15: range (10, +inf). 15 ✓
    Right 18: range (15, +inf). 18 ✓
  VALID BST ✓

  Invalid BST case:
        10
       /  \\
      5    15
     / \\
    3   12    ← 12 > 10! Wrong position!

  Node 12: range (-inf, 10). 12 NOT in range → INVALID ✗`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Kth Smallest in BST (k=3)
BST: 5→[3,6], 3→[2,4], 6→[null,7]

Inorder traversal visits in sorted order: 2,3,4,5,6,7.
The 3rd element visited is k=3rd smallest.

Iterative inorder, counting:
stack=[], curr=5.
Push 5. curr=3. Push 3. curr=2. Push 2. curr=null.
Pop 2 → count=1, val=2. k=3, continue. curr=null.
Pop 3 → count=2, val=3. k=3, continue. curr=4. Push 4. curr=null.
Pop 4 → count=3, val=4. k=3 → RETURN 4 ✓

STEP-BY-STEP: Range Sum of BST (L=7, R=15)
BST: 10→[5,15], 5→[3,7], 15→[13,18]

range_sum(10, L=7, R=15):
  10 in [7,15] → include 10. Sum so far = 10.
  Go left (5): 5 < 7 → only go RIGHT (left subtree ≤ 5 < 7, skip left).
    Go right (7): 7 in [7,15] → include 7. Sum = 17.
  Go right (15): 15 in [7,15] → include 15. Sum = 32.
    Go left (13): 13 in [7,15] → include 13. Sum = 45.
    Go right (18): 18 > 15 → only go LEFT (but 18 has no left). Sum = 45.
  Answer = 45 ✓ (7+10+13+15=45)`,
        ascii: `Diagram 1 — BST Inorder = Sorted:

  BST:     5
          / \\
         3   7
        / \\
       2   4

  Inorder path: 2 → 3 → 4 → 5 → 7
  Values:       2, 3, 4, 5, 7  ← SORTED ✓

  k=3 → 3rd element in inorder = 4

Diagram 2 — Range Sum Navigation:

  BST:     10
          /  \\
         5    15
        / \\  / \\
       3   7 13 18
  Range: [7, 15]

  At 10: in range ✓ → go both.
  At 5:  < 7 → skip left subtree of 5, go right only.
  At 7:  in range ✓ → include.
  At 15: in range ✓ → go both.
  At 13: in range ✓ → include.
  At 18: > 15 → skip right, go left only (no left child here).

  Sum = 7+10+13+15 = 45

Diagram 3 — Delete Node with Two Children:

  Delete 3 from BST: 5→[3,6], 3→[2,4]
  
  3 has two children. Find inorder successor of 3 = 4 (leftmost of right subtree).
  Replace 3's value with 4. Delete 4 from right subtree.
  Result: 5→[4,6], 4→[2,null]`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY:
  Balanced BST (AVL, Red-Black): height h = O(log n) → all operations O(log n).
  Unbalanced/Skewed BST: height h = O(n) → all operations O(n) in worst case.
  
  Operations:     Balanced     Skewed
  Search:         O(log n)     O(n)
  Insert:         O(log n)     O(n)
  Delete:         O(log n)     O(n)
  Inorder:        O(n)         O(n)   (must visit all)
  Kth smallest:   O(h+k)       O(n)

SPACE COMPLEXITY: O(h) for recursive operations (call stack).
  Balanced: O(log n). Skewed: O(n). Iterative: O(h) explicit stack.

COMPARISON WITH SORTED ARRAY:
  BST: O(log n) search, O(log n) insert/delete.
  Sorted array: O(log n) search, O(n) insert/delete (shift elements).
  BST wins for dynamic datasets (frequent inserts/deletes).`,
      },
      {
        name: '6. Solved Easy — Find Closest Value in BST',
        body: `PROBLEM STATEMENT:
Given a BST and a target value, return the value in the BST that is closest to target.
Example: BST rooted at 10 with subtree, target=12 → 13 (if 13 is closer than 10)

WHY THIS PATTERN FITS:
Navigate the BST like a binary search. At each node, compare current value with target. Update the "closest" seen so far. Go left if target < current, go right if target > current.

PATTERN RECOGNITION PROCESS:
  1. BST navigation ✓
  2. "Closest" value → track running minimum distance ✓
  3. Can prune subtrees using BST property ✓
  → Iterative BST navigation.

VISUAL WALKTHROUGH:
  BST: 10→[5,15], target=12
  
  node=10: |10-12|=2. closest=10.
  12>10 → go right.
  node=15: |15-12|=3. 3>2 → closest stays 10. 12<15 → go left.
  node=13 (if present): |13-12|=1. 1<2 → closest=13. 12<13 → go left. null.
  Answer: 13 ✓`,
        ascii: `  BST:    10
         /  \\
        5    15
            /
           13

  target=12

  At 10: dist=|10-12|=2, closest=10. 12>10 → right
  At 15: dist=|15-12|=3, 3>2 → closest stays 10. 12<15 → left
  At 13: dist=|13-12|=1, 1<2 → closest=13. 12<13 → left → null
  Return closest=13 ✓`,
      },
      {
        name: '6b. Pseudocode — Closest in BST',
        body: `DRY RUN: BST root=10, tree=[10,5,15,null,null,13,18], target=12
  node=10: closest=10, dist=2. 12>10 → right.
  node=15: dist=3 > 2 → no update. 12<15 → left.
  node=13: dist=1 < 2 → closest=13. 12<13 → left → null.
  Return 13 ✓

COMPLEXITY: Time O(h), Space O(1) iterative

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function closestValueInBST(root, target):
    closest = root.val
    node = root

    while node is not null:
        if abs(node.val - target) < abs(closest - target):
            closest = node.val

        if target < node.val:
            node = node.left
        else if target > node.val:
            node = node.right
        else:
            return node.val   // exact match

    return closest`,
      },
      {
        name: '7. Solved Medium — Validate Binary Search Tree',
        body: `PROBLEM STATEMENT:
Given the root of a binary tree, determine if it is a valid BST.
Example: [2,1,3] → true. [5,1,4,null,null,3,6] → false (4's left child 3 < root 5, wrong position).

WHY THIS PATTERN FITS:
Use the range-propagation approach. Each node must fall within a valid (min, max) range determined by its ancestors.

PATTERN RECOGNITION PROCESS:
  1. BST validation ✓
  2. Need ancestor context for each node (the valid range) ✓
  3. NOT just checking immediate parent-child ✓
  → DFS with range propagation (min bound, max bound).

VISUAL WALKTHROUGH:
  Tree: [5,1,4,null,null,3,6]
  root=5: range (-inf,+inf). 5 OK.
  left=1: range (-inf,5). 1 OK.
  right=4: range (5,+inf). 4 NOT in (5,+inf) → INVALID ✗`,
        ascii: `  Tree:   5
         / \\
        1   4
           / \\
          3   6

  Validate with ranges:
  node 5: range (-∞, +∞). 5 in range ✓
  node 1: range (-∞, 5).  1 in range ✓ 
  node 4: range (5, +∞).  4 NOT in (5,+∞) → FALSE ✗

  Trick: 4 is in the right subtree of 5, so ALL nodes there must be > 5.
  4 < 5 violates BST property even though 4 seems fine locally.`,
      },
      {
        name: '7b. Pseudocode — Validate BST',
        body: `DRY RUN: [5,4,6,null,null,3,7]
  node 5: (-inf,+inf) ✓
  node 4: (-inf,5) ✓
  node 6: (5,+inf) ✓
  node 3: (5,6). 3 NOT in (5,6) → FALSE ✗
  (3 is left child of 6, so must be >5 from root. 3<5 → invalid.)

COMPLEXITY: Time O(n), Space O(h)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function isValidBST(root):
    return validate(root, -infinity, +infinity)

function validate(node, minBound, maxBound):
    if node is null: return true

    if node.val <= minBound OR node.val >= maxBound:
        return false

    return validate(node.left, minBound, node.val) AND
           validate(node.right, node.val, maxBound)`,
      },
      {
        name: '8. Solved Hard — Recover Binary Search Tree',
        body: `PROBLEM STATEMENT:
Two nodes of a BST were swapped by mistake. Recover the tree without changing its structure.
Example: BST [1,3,null,null,2] → tree has 3 and 2 swapped. After recovery: [3,1,null,null,2].

WHY THIS PATTERN FITS:
Inorder traversal of a valid BST gives sorted order. If two nodes are swapped, the inorder sequence has exactly two "violations" (places where prev > curr). The nodes involved in these violations are the swapped ones.

PATTERN RECOGNITION PROCESS:
  1. BST with two nodes swapped ✓
  2. Inorder = sorted for BST ✓
  3. Find the two out-of-order elements ✓
  → Inorder traversal, track violations.

VISUAL WALKTHROUGH:
  Swapped BST inorder: 1, 3, 2, 4 (instead of 1,2,3,4)
  
  Compare consecutive pairs:
  prev=1, curr=3: 1<3 ✓ (no violation)
  prev=3, curr=2: 3>2 ✗ FIRST VIOLATION! first=3, second=2.
  prev=2, curr=4: 2<4 ✓
  
  Only one violation → adjacent nodes were swapped → swap first=3 and second=2.
  
  Adjacent swap: just one violation pair. Both nodes are adjacent in inorder.
  Non-adjacent swap: two violations. First node = first violation's prev, Second = last violation's curr.`,
        ascii: `Swapped tree inorder: [1, 3, 2, 4]
Correct inorder:     [1, 2, 3, 4]

  prev=1, curr=3: OK (1<3)
  prev=3, curr=2: VIOLATION #1 → first=3, second=2
  prev=2, curr=4: OK (2<4)
  
  One violation → adjacent swap. Swap first(3) and second(2) values → DONE.

Non-adjacent swap example: [1, 5, 3, 4, 2, 6] (1,2,3,4,5,6 is correct)
  5>3: VIOLATION #1 → first=5, second=3
  4>2: VIOLATION #2 → second updated to 2
  Swap 5 and 2 → [1, 2, 3, 4, 5, 6] ✓`,
      },
      {
        name: '8b. Pseudocode — Recover BST',
        body: `COMPLEXITY:
  Time: O(n) — inorder traversal
  Space: O(h) recursion. Morris: O(1).

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

first = null, second = null, prev = null

function recoverTree(root):
    inorderDFS(root)
    swap values of first and second

function inorderDFS(node):
    if node is null: return
    
    inorderDFS(node.left)
    
    // Check for violation
    if prev is not null AND prev.val > node.val:
        if first is null:
            first = prev       // first violator: the larger one
        second = node          // second violator: always the smaller current
    
    prev = node
    
    inorderDFS(node.right)`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Search in a Binary Search Tree
Difficulty: Easy
Why this pattern applies: Standard BST search. Compare target with current, go left if smaller, right if larger. O(h) time.
Hint: If node.val == target → return node. If target < node.val → search left. Else → search right.

Problem 2 — Convert Sorted Array to Binary Search Tree
Difficulty: Easy
Why this pattern applies: To build a BALANCED BST, always pick the middle element of the sorted range as root. This divides the array in half — like binary search construction.
Hint: Use divide and conquer. mid = (left+right)/2. root=arr[mid]. left subtree from arr[left..mid-1]. right from arr[mid+1..right].

MEDIUM:

Problem 1 — Kth Smallest Element in a BST
Difficulty: Medium
Why this pattern applies: Inorder of BST = sorted. The kth element visited in inorder = kth smallest. Use iterative inorder with a counter.
Hint: Iterative inorder traversal. Decrement k each time a node is visited. When k=0, return current node's value.

Problem 2 — Range Sum of BST
Difficulty: Medium
Why this pattern applies: BST navigation to avoid unnecessary subtrees. If node.val < low → only go right. If node.val > high → only go left. Else add value and go both.
Hint: Recursive/iterative with pruning: if node.val < low, skip left subtree (all ≤ node.val). If node.val > high, skip right. Otherwise include and recurse both.

HARD:

Problem 1 — Serialize and Deserialize BST
Difficulty: Hard (but simpler than general binary tree)
Why this pattern applies: BST has sorted order — preorder serialization is sufficient. During deserialization, BST property tells us where each value belongs without needing null markers.
Hint: Preorder serialize (no null markers needed). Deserialize using a min-heap or sorted-insert approach, exploiting BST property to reconstruct.

Problem 2 — Count of Smaller Numbers After Self
Difficulty: Hard
Why this pattern applies: For each element, count smaller elements to its right. Build a BST from right to left; for each new element, count nodes with smaller values when inserting. Augment BST with size info.
Hint: Insert elements from right to left into a BST. For each insertion, count nodes already in the BST with smaller values (number of left subtree nodes + nodes smaller than current on the search path).`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — BST PATTERNS

Pattern Purpose:
  Exploit BST's sorted-order property for O(h) search/insert/delete, O(1) sorted-sequence access via inorder, and efficient pruning in range queries.

Recognition Clues:
  • "Given a BST" (explicit)
  • "Kth smallest/largest"
  • "Validate BST"
  • "Find closest/floor/ceiling in BST"
  • "Inorder gives sorted sequence"
  • "Range sum / range query"

Common Use Cases:
  • Validate BST (range propagation)
  • Kth Smallest (inorder traversal with counter)
  • Find Closest Value (navigate toward target)
  • Range Sum (prune irrelevant subtrees)
  • Insert/Delete Node
  • Convert Sorted Array to BST

Complexity:
  Time:  O(h) per operation; h=O(log n) balanced, O(n) skewed
  Space: O(h) — recursion stack

Key Takeaways:
  1. INORDER = SORTED: always exploit this for kth smallest/sorted queries
  2. VALIDATE BST: use range (min, max) propagation, NOT just parent-child comparison
  3. SEARCH/NAVIGATE: O(h) — go left if smaller, right if larger, no full traversal needed
  4. RANGE QUERIES: prune left subtree if all values < low, prune right if all values > high
  5. DELETE (2 children): replace with INORDER SUCCESSOR (leftmost node of right subtree), then delete that node`,
      },
    ],
  },

  // ============================================================
  // 18. TRIE PATTERN
  // ============================================================
  pat_trie: {
    title: 'Trie Pattern',
    why: 'A Trie (prefix tree) enables O(L) insert/search where L is word length — far faster than O(L×n) in a list of n words. It is the go-to structure for prefix matching, autocomplete, word search, and wildcard matching.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS A TRIE?
A Trie (prefix tree or retrieval tree) is a tree where each node represents a single character. A path from the root to a marked leaf represents a complete word. Shared prefixes share nodes, making it space-efficient for sets of strings with common prefixes.

WHY DOES IT EXIST?
Searching for a word in a list of n words takes O(n × L) with linear scan. A hash set takes O(L) per query but O(total chars) space and can't do prefix queries efficiently. A Trie gives O(L) per query AND supports prefix matching natively.

WHAT PROBLEM DOES IT SOLVE?
  • Implement autocomplete (all words with a given prefix)
  • Word search in a 2D grid (with Trie for pruning)
  • Implement a dictionary with insert/search/startsWith
  • Longest word with all prefixes present
  • Replace words with their shortest root
  • Palindrome pairs (XOR of lengths)
  • Bitwise XOR problems (use binary Trie)

REAL-WORLD ANALOGY:
Phone keypad dictionary. When you type "APP", the phone immediately shows suggestions: "APPLE", "APPLICATION", "APPOINTMENT". It doesn't search all words — it traverses the Trie to find all words starting with "APP". The Trie is literally how autocomplete works in phones and search engines.`,
        ascii: `Trie for ["apple", "app", "application"]:

  root
   |
   a
   |
   p
   |
   p [isEnd=true for "app"]
  / \\
 l   l
 |   i
 e   c
 [isEnd=true  a
  for "apple"] t
              i
              o
              n [isEnd=true for "application"]

  Shared prefix "app" → single path. Space efficient!

  search("app") → traverse a→p→p → isEnd=true → FOUND
  startsWith("appl") → traverse a→p→p→l → EXISTS → true`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Autocomplete", "search suggestions"
  • "Words with prefix"
  • "Implement a dictionary" with prefix queries
  • Word search in a 2D grid with multiple words (Trie prunes the DFS)
  • "Longest word where all prefixes exist"
  • "Replace words with roots"
  • Large vocabulary with common prefixes
  • Bitwise problems (XOR max) — binary Trie

TYPICAL PROBLEM STATEMENTS:
  • "Implement a Trie with insert, search, and startsWith"
  • "Design Search Autocomplete System"
  • "Word Search II — find all words from a list in a grid"
  • "Replace Words — replace words in sentence with dictionary roots"
  • "Find maximum XOR of two numbers" (binary Trie)
  • "Palindrome Pairs"

KEYWORDS:
  prefix, autocomplete, dictionary, startsWith, word search,
  all words with prefix, root, trie, retrieval, XOR

WHEN NOT TO USE:
  ✗ Only one word to search (use string matching)
  ✗ Exact match only, no prefix queries (hash set is simpler)
  ✗ Very small vocabulary (hash set is fine)
  ✗ No prefix/pattern requirements`,
      },
      {
        name: '3. Core Idea',
        body: `TRIE NODE STRUCTURE:
  TrieNode:
    children: map/array of 26 (or 256 for ASCII) child nodes
    isEnd: boolean — marks end of a valid word
    word: optional — store word at end node (for Word Search II)

INSERT:
  Start at root. For each character in word:
    If children[char] doesn't exist → create new TrieNode.
    Move to children[char].
  After all characters: mark isEnd = true.

SEARCH:
  Start at root. For each character in word:
    If children[char] doesn't exist → return false.
    Move to children[char].
  After all characters: return isEnd (false if just a prefix exists).

STARTS WITH:
  Same as search but return true at the end regardless of isEnd.
  (We only care that the prefix exists.)

BINARY TRIE (for XOR problems):
  Insert numbers bit by bit (from MSB to LSB, e.g., 32 bits).
  To maximize XOR with x: for each bit of x, try to go to the opposite bit in Trie.`,
        ascii: `Insert "cat" and "car" into Trie:

  root
   |
   c
   |
   a
  / \\
 t   r
 *   *  (* = isEnd = true)

  Search "cat": root→c→a→t. isEnd=true → FOUND
  Search "ca":  root→c→a. isEnd=false → NOT a complete word
  startsWith "ca": root→c→a. Exists → true

  After inserting "can":
  root
   |
   c
   |
   a
  /|\\
 t r n
 * * *`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Implement Trie
Words to insert: ["apple", "app", "ap"]

Insert "apple":
  root → a(new) → p(new) → p(new) → l(new) → e(new, isEnd=true)

Insert "app":
  root → a(exists) → p(exists) → p(exists, mark isEnd=true)

Insert "ap":
  root → a(exists) → p(exists, mark isEnd=true)

Now search:
  search("app"): root→a→p→p. isEnd=true → return true.
  search("ap"):  root→a→p. isEnd=true → return true.
  search("apple"): root→a→p→p→l→e. isEnd=true → return true.
  search("application"): root→a→p→p→l then 'i' not in children → false.
  startsWith("appl"): root→a→p→p→l. Exists → true (even though isEnd=false).`,
        ascii: `Trie State After ["apple","app","ap"]:

  root
  └─a
    └─p [isEnd=true]  ← "ap"
      └─p [isEnd=true] ← "app"
        └─l
          └─e [isEnd=true] ← "apple"

Search "app":
  root → a → p → p → isEnd=true → FOUND ✓

Search "application":
  root → a → p → p → l (check for 'i' in l's children) → NOT FOUND ✗

startsWith("appl"):
  root → a → p → p → l → EXISTS → true ✓
  (don't check isEnd for startsWith)

Diagram — Binary Trie (XOR Max):

  Numbers: [3(011), 2(010), 1(001)]
  Trie bit by bit from MSB (bit 2 to 0):
  
  root
  └─0 (MSB=0 for all numbers ≤3)
    ├─0: → 0 (bit 1=0)
    │     └─1: [1 → 001]
    └─1: → 1 (bit 1=1)
          ├─0: [2 → 010]
          └─1: [3 → 011]`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY:
  Insert: O(L) where L = length of word. Visit each character once.
  Search: O(L). Traverse the path for each character.
  startsWith: O(L). Same as search.
  All Word Search II: O(M × 4 × 3^(L-1)) DFS per cell, but Trie prunes dead branches.

SPACE COMPLEXITY:
  O(ALPHABET_SIZE × total_characters). In the worst case (all words share no prefix): O(n × L).
  With shared prefixes: space is proportional to total characters in all words.
  Binary Trie: O(n × bit_length) = O(32n) for 32-bit integers.

TRIE vs HASH SET:
  Hash Set: O(L) insert/search. But can't do prefix queries — need to check all words.
  Trie: O(L) insert/search AND O(L + matches) for all prefix matches.
  Trie wins for prefix-heavy queries.

TRIE vs HASH MAP OF PREFIXES:
  Hash map of all prefixes: O(L²) space per word (store all prefixes).
  Trie: O(L) per word (shared prefix nodes).`,
      },
      {
        name: '6. Solved Easy — Implement Trie (Prefix Tree)',
        body: `PROBLEM STATEMENT:
Implement a Trie with insert(word), search(word), and startsWith(prefix) operations.
Example: insert("apple"). search("apple")→true. search("app")→false. startsWith("app")→true. insert("app"). search("app")→true.

WHY THIS PATTERN FITS:
This IS the Trie pattern. Building the data structure directly.

PATTERN RECOGNITION PROCESS:
  1. String insertion and prefix query ✓
  2. O(L) per operation needed ✓
  → Trie with TrieNode(children, isEnd).

VISUAL WALKTHROUGH:
  insert("apple"): root→a→p→p→l→e(isEnd=true)
  insert("app"): root→a→p→p(isEnd=true) — node already exists, just mark.
  search("apple"): reach e, isEnd=true → true.
  search("app"): reach second p, isEnd=true → true.
  startsWith("app"): reach second p, exists → true (don't check isEnd).`,
        ascii: `Trie after insert("apple") then insert("app"):

  root
  └─'a'
    └─'p'
      └─'p' [isEnd=true ← "app"]
        └─'l'
          └─'e' [isEnd=true ← "apple"]

search("apple") → traverse a→p→p→l→e → isEnd=true → true ✓
search("app")   → traverse a→p→p → isEnd=true → true ✓
search("ap")    → traverse a→p → isEnd=false → false ✓
startsWith("ap")→ traverse a→p → node exists → true ✓`,
      },
      {
        name: '6b. Pseudocode — Trie Implementation',
        body: `DRY RUN: insert("bat"), search("ba")
  insert "bat":
    root → 'b'(new) → 'a'(new) → 't'(new, isEnd=true)
  search "ba":
    root → 'b'(exists) → 'a'(exists) → isEnd=false → return false ✓
  startsWith "ba":
    root → 'b' → 'a' → exists → return true ✓

COMPLEXITY: All operations O(L), Space O(alphabet × totalChars)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

class TrieNode:
    children = map()   // char → TrieNode
    isEnd = false

class Trie:
    constructor():
        this.root = new TrieNode()

    function insert(word):
        node = this.root
        for each char in word:
            if char not in node.children:
                node.children[char] = new TrieNode()
            node = node.children[char]
        node.isEnd = true

    function search(word):
        node = this.root
        for each char in word:
            if char not in node.children: return false
            node = node.children[char]
        return node.isEnd

    function startsWith(prefix):
        node = this.root
        for each char in prefix:
            if char not in node.children: return false
            node = node.children[char]
        return true`,
      },
      {
        name: '7. Solved Medium — Replace Words',
        body: `PROBLEM STATEMENT:
Given a dictionary of roots and a sentence, replace every word in the sentence with the root it starts with. If multiple roots match, use the shortest.
Example: roots=["cat","bat","rat"], sentence="the cattle was rattled by the battery" → "the cat was rat by the bat"

WHY THIS PATTERN FITS:
Insert all roots into a Trie. For each word in the sentence, traverse the Trie. Stop as soon as isEnd=true (we've found the shortest root prefix). Replace the word.

PATTERN RECOGNITION PROCESS:
  1. "Replace with shortest prefix" ✓
  2. Multiple prefixes to check efficiently ✓
  → Build Trie from roots. For each sentence word, find earliest isEnd=true.

VISUAL WALKTHROUGH:
  roots=["cat","bat","rat"]
  Trie: root→c→a→t*, root→b→a→t*, root→r→a→t*

  Word "cattle": traverse c→a→t → isEnd=true → replace with "cat" ✓
  Word "rattled": traverse r→a→t → isEnd=true → replace with "rat" ✓
  Word "battery": traverse b→a→t → isEnd=true → replace with "bat" ✓
  Word "the": 't'→'h' → no 'h' child in root → no root → keep "the"`,
        ascii: `Trie of roots: ["cat","bat","rat"]

  root
  ├─'c' → 'a' → 't' [isEnd=true]
  ├─'b' → 'a' → 't' [isEnd=true]
  └─'r' → 'a' → 't' [isEnd=true]

  Word: "cattle" → c→a→t [isEnd=true] → stop → "cat"
  Word: "battery" → b→a→t [isEnd=true] → stop → "bat"
  Word: "the" → 't' not in root's children → keep "the"

  Key: traverse Trie char by char; if isEnd=true encountered early → use that prefix.`,
      },
      {
        name: '7b. Pseudocode — Replace Words',
        body: `DRY RUN: roots=["a","aa","aaa"], sentence="a aa aaa"
  Trie: a[isEnd=T] → a[isEnd=T] → a[isEnd=T]
  Word "a": traverse 'a' → isEnd=true → replace with "a"
  Word "aa": traverse 'a' → isEnd=true → replace with "a" (shortest root!)
  Word "aaa": same → replace with "a"
  Result: "a a a" ✓ (all replaced by shortest root "a")

COMPLEXITY: Build O(total root chars), query O(L) per word

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function replaceWords(dictionary, sentence):
    trie = new Trie()
    for each root in dictionary:
        trie.insert(root)

    words = sentence.split(" ")
    result = []

    for each word in words:
        node = trie.root
        replaced = false

        for i from 0 to length(word)-1:
            char = word[i]
            if char not in node.children: break   // no root matches
            node = node.children[char]
            if node.isEnd:
                result.append(word[0..i])   // use this prefix as root
                replaced = true
                break

        if not replaced:
            result.append(word)   // keep original

    return result.join(" ")`,
      },
      {
        name: '8. Solved Hard — Word Search II',
        body: `PROBLEM STATEMENT:
Given an m×n board of characters and a list of words, return all words that exist in the board. A word is valid if its letters can be formed by sequentially adjacent cells (horizontal or vertical), with no cell reused.
Example: board=[["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words=["oath","pea","eat","rain"] → ["eat","oath"]

WHY THIS PATTERN FITS:
DFS from each cell, but checking all words simultaneously would be O(words × m × n × 4^L). Trie enables checking ALL words in a SINGLE DFS pass. If current path isn't a prefix of any word in the Trie → immediately prune.

PATTERN RECOGNITION PROCESS:
  1. Grid DFS for word paths ✓
  2. Multiple words to find ✓
  3. Need efficient prefix pruning ✓
  → Build Trie from words. DFS from each cell, traverse Trie simultaneously.

VISUAL WALKTHROUGH:
  Trie built from ["oath","pea","eat","rain"].
  DFS from (1,0)='e': Trie has 'e' → go deeper.
    (1,1)='t': Trie 'e'→'t': "et" is not a word prefix... wait.
    "eat": e→(2,0)='i'? No. e→(0,3)=? DFS explores...
    From (1,0)'e', go to (0,0)'o': "eo" — no such prefix in Trie.
    From (1,0)'e', go to (1,1)'t': wait let me use "eat" path: e(1,0)→a(2,0)... no that's 'i'.
    
  Correct path for "eat": board[1][0]='e'→board[1][1]='t'... hmm.
  Actually "eat" can be: e(1,3)→a(2,3)... 
  e at (0,0)? No that's 'o'. "eat" = e(1,3)→a(1,2)→t(1,1)? e=e, a=a, t=t. Valid adjacency? (1,3)→(1,2)→(1,1). Yes!
  Trie traversal: root→e→a→t [isEnd] → record "eat"!`,
        ascii: `Board:
  o  a  a  n
  e  t  a  e
  i  h  k  r
  i  f  l  v

  "eat" path: e(1,3)→a(1,2)→t(1,1)  ✓ (adjacent cells)
  "oath" path: o(0,0)→a(0,1)→t(1,1)→h(2,1)  ✓

  Trie-guided DFS:
  From each cell, try all 4 directions.
  If next cell's char is NOT in current Trie node's children → PRUNE.
  If current Trie node has isEnd=true → record word.
  
  Without Trie: would re-explore all words for every DFS path.
  With Trie: single DFS pass finds all words simultaneously.`,
      },
      {
        name: '8b. Pseudocode — Word Search II',
        body: `COMPLEXITY:
  Build Trie: O(sum of word lengths)
  DFS: O(M × N × 4 × 3^(L-1)) where L=max word length (4 directions first, then 3 each step since can't go back)
  Practical: much faster due to Trie pruning
  Space: O(sum of word lengths) Trie + O(L) recursion

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function findWords(board, words):
    trie = new Trie()
    for each word in words:
        trie.insert(word)
        // Also store word at end node for easy retrieval

    result = []
    rows, cols = dimensions of board

    for r from 0 to rows-1:
        for c from 0 to cols-1:
            dfs(board, r, c, trie.root, result)

    return result

function dfs(board, r, c, trieNode, result):
    char = board[r][c]
    if char == '#': return              // already visited
    if char not in trieNode.children: return  // not a prefix of any word

    nextNode = trieNode.children[char]
    if nextNode.isEnd:
        result.append(nextNode.word)   // found a word
        nextNode.isEnd = false         // avoid duplicates

    board[r][c] = '#'   // mark visited

    for (dr, dc) in [(0,1),(0,-1),(1,0),(-1,0)]:
        nr, nc = r+dr, c+dc
        if in bounds:
            dfs(board, nr, nc, nextNode, result)

    board[r][c] = char  // restore (backtrack)`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Longest Word in Dictionary
Difficulty: Easy
Why this pattern applies: Find the longest word where every prefix is also in the dictionary. Build a Trie, then DFS/BFS — only advance if parent isEnd=true (parent prefix exists). Track longest such path.
Hint: Insert all words. Traverse Trie: only follow edges where current node isEnd=true. Find the deepest reachable isEnd node.

Problem 2 — Count Words With Given Prefix
Difficulty: Easy
Why this pattern applies: For each query prefix, count words with that prefix. Build Trie, then for each prefix query traverse Trie and count all words in that subtree.
Hint: Insert all words. For a prefix query: traverse to the prefix node. Count all isEnd=true nodes in its subtree (DFS/BFS the subtree).

MEDIUM:

Problem 1 — Design Add and Search Words Data Structure
Difficulty: Medium
Why this pattern applies: Insert words and search with wildcards ('.'. matches any character). Trie search modified: at '.', try all 26 children recursively.
Hint: Standard Trie insert. For search with '.': at each '.', recursively try all existing children. Use backtracking.

Problem 2 — Palindrome Pairs
Difficulty: Medium-Hard
Why this pattern applies: Find all pairs (i,j) where words[i]+words[j] is a palindrome. Insert reversed words into Trie. For each word, search Trie for valid palindrome-forming prefixes/suffixes.
Hint: For each word, check: 1) does any reversed prefix of word exist in Trie (and remaining suffix is palindrome)? 2) does full reverse of word exist? Complex but avoids O(n²×L) brute force.

HARD:

Problem 1 — Maximum XOR of Two Numbers in an Array
Difficulty: Hard
Why this pattern applies: Find pair with maximum XOR. Build a binary Trie (bit by bit from MSB). For each number, greedily pick the opposite bit in Trie to maximize XOR.
Hint: Insert all numbers bit by bit. For each number, traverse Trie choosing the opposite bit when possible. XOR result accumulates bit by bit.

Problem 2 — Stream of Characters
Difficulty: Hard
Why this pattern applies: Given a stream of characters, at each new character check if any word from a list ends at this character. Build a reverse Trie (words reversed). For each new char, traverse the Trie backward.
Hint: Reverse all words and insert into Trie. Maintain a list of active Trie nodes (started at root). For each new char, advance all active nodes, add new root start, check if any reach isEnd.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — TRIE PATTERN

Pattern Purpose:
  Enable O(L) insert/search/prefix-query on a set of strings, with shared-prefix space efficiency and native support for autocomplete and prefix matching.

Recognition Clues:
  • "Words with prefix", "autocomplete"
  • Multiple word searches in a grid
  • "Replace with shortest root"
  • Large vocabulary with prefix queries
  • Wildcard matching ('.' or '?')
  • XOR maximum (binary Trie)

Common Use Cases:
  • Implement Trie (insert/search/startsWith)
  • Word Search II (Trie + DFS)
  • Replace Words (shortest root)
  • Design Autocomplete System
  • Maximum XOR (binary Trie)
  • Palindrome Pairs

Complexity:
  Time:  O(L) per insert/search where L=word length
  Space: O(ALPHABET × total_chars)

Key Takeaways:
  1. TRIE NODE: children map (char→TrieNode) + isEnd boolean
  2. INSERT: create nodes along the path, mark isEnd=true at end
  3. SEARCH: traverse path, return isEnd at last character
  4. STARTS WITH: same as search but return true regardless of isEnd
  5. WORD SEARCH II: store word at Trie leaf for retrieval; set isEnd=false after finding to avoid duplicates
  6. PRUNING POWER: DFS that traverses Trie simultaneously prunes entire branches that don't lead to any word`,
      },
    ],
  },

  // ============================================================
  // 19. UNION FIND
  // ============================================================
  pat_union_find: {
    title: 'Union Find (Disjoint Set Union)',
    why: 'Union Find (DSU) is the optimal data structure for dynamic connectivity problems — checking and merging connected components in near O(1) amortized time. It underpins cycle detection, Kruskal\'s MST, network connectivity, and redundant connection problems.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS UNION FIND?
Union Find (also called Disjoint Set Union, DSU) is a data structure that maintains a partition of a set into disjoint groups (components). It supports two operations: FIND (which component does x belong to?) and UNION (merge the components containing x and y).

WHY DOES IT EXIST?
Connected components in a graph can be maintained dynamically as edges are added. BFS/DFS per query is O(V+E). Union Find answers "are x and y connected?" and "connect x and y" in amortized near-O(1) using path compression and union by rank.

WHAT PROBLEM DOES IT SOLVE?
  • Detect cycle in undirected graph
  • Count connected components
  • Redundant connection (which edge creates a cycle)
  • Network connectivity (are two nodes in the same network?)
  • Number of provinces / friend circles
  • Kruskal's Minimum Spanning Tree
  • Accounts merge
  • Satisfiability (2-SAT components)

REAL-WORLD ANALOGY:
Imagine a social network. Everyone starts as their own group. When two people become friends, their groups merge. To check if two people are in the same "friend group", you find both their "group leaders" and compare. Union Find is this exact mechanism — finding leaders and merging groups.`,
        ascii: `Initial (each is its own component):
  [0] [1] [2] [3] [4]
  parent: [0,1,2,3,4]

  union(0,1): merge groups of 0 and 1.
  parent: [0,0,2,3,4] → 0 is the root of {0,1}

  union(2,3): merge groups of 2 and 3.
  parent: [0,0,2,2,4] → 2 is root of {2,3}

  union(0,2): merge groups of 0 and 2.
  parent: [0,0,0,2,4] → 0 is root of {0,1,2,3}
  
  find(3) = find(parent[3]=2) = find(parent[2]=0) = 0
  find(1) = find(parent[1]=0) = 0
  
  find(3) == find(1) → 3 and 1 are connected ✓`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Connected components" — find, count, or check
  • "Does adding this edge create a cycle?"
  • "Are x and y connected?"
  • "Merge groups / accounts"
  • Dynamic connectivity (edges added over time)
  • Problems about equivalence classes

TYPICAL PROBLEM STATEMENTS:
  • "Find the number of connected components in an undirected graph"
  • "Find the redundant connection that creates a cycle"
  • "Are these two nodes in the same component?"
  • "Accounts Merge — merge accounts with common emails"
  • "Number of Provinces (friend circles)"
  • "Satisfiability of Equality Equations"
  • "Kruskal's MST — greedily add edges if they don't form a cycle"

KEYWORDS:
  connected, component, cycle, union, merge, same group, network,
  disjoint, equivalence, province, friend circle

WHEN NOT TO USE:
  ✗ Directed graph connectivity (use DFS/BFS/Tarjan's for SCCs)
  ✗ Need to UNDO unions (use offline DSU with rollback)
  ✗ Need the actual path, not just connectivity (use BFS/DFS)
  ✗ Edge/vertex removal (DSU doesn't support this directly)`,
      },
      {
        name: '3. Core Idea',
        body: `THE TWO OPERATIONS:

FIND(x): Return the root representative of x's component.
  Naive: follow parent pointers until you reach the root.
  Optimization — PATH COMPRESSION: On the way back, make every node point directly to the root. This flattens the tree for future finds.
  
UNION(x, y): Merge the components of x and y.
  Find root of x (rx) and root of y (ry).
  If rx == ry: already in the same component. If we're detecting cycles, this MEANS a cycle!
  Otherwise: make one root point to the other.
  Optimization — UNION BY RANK (or SIZE): Always attach the smaller tree under the larger one. This keeps trees shallow.

CYCLE DETECTION:
  When adding edge (u, v): if find(u) == find(v) → this edge creates a cycle!
  Otherwise: union(u, v).

WITH PATH COMPRESSION + UNION BY RANK:
  The amortized time per operation is O(α(n)) where α is the inverse Ackermann function.
  In practice, α(n) ≤ 4 for all practical n. Effectively O(1) per operation.`,
        ascii: `Path Compression — before and after:

  Before find(5):         After find(5):
       0                       0
       |                    / | \\ \\
       1                   1  2  3  5
       |
       2
       |
       3
       |
       5

  Without compression: find(5) took 5 hops.
  With compression: future finds from 2,3,5 are O(1).

Union by Rank:

  find(0)=0(rank 1), find(5)=2(rank 2). rank2>rank1.
  Union: parent[0]=2 (attach lower rank under higher rank).
  Rank of 2 stays 2 (rank only increases when equal).`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Redundant Connection
edges = [[1,2],[1,3],[2,3]]
We need to find the edge that creates a cycle.

Initial: parent=[0,1,2,3] (0-indexed with dummy, 1-indexed nodes)

Process edge [1,2]: find(1)=1, find(2)=2. 1≠2 → no cycle. union(1,2). parent[2]=1.
Process edge [1,3]: find(1)=1, find(3)=3. 1≠3 → no cycle. union(1,3). parent[3]=1.
Process edge [2,3]: find(2)=find(parent[2]=1)=1. find(3)=find(parent[3]=1)=1. 1==1 → CYCLE! Return [2,3]. ✓

STEP-BY-STEP: Accounts Merge
accounts=[["John","a@a.com","b@b.com"],["John","c@c.com","b@b.com"],["Mary","d@d.com"]]

Each email is a node. For each account, union the first email with all others.
Account 1: union("a@a.com","b@b.com"). (connected)
Account 2: union("c@c.com","b@b.com"). Now a,b,c are all connected.
Account 3: "d@d.com" stays alone.

Find component: {a,b,c} all have same root → merge into one account "John: a,b,c,sorted".
{d} alone → "Mary: d".`,
        ascii: `Diagram 1 — Cycle Detection:

  Nodes: 1, 2, 3. Add edges one by one.

  After [1,2]:  1─2         (no cycle)
  After [1,3]:  1─2         (no cycle)
                │
                3
  After [2,3]:  1─2         (CYCLE! 2 and 3 already connected)
                │╱
                3
  find(2) = find(3) = 1 → REDUNDANT EDGE [2,3] ✓

Diagram 2 — Components Growing:

  Start:  {0}  {1}  {2}  {3}  {4}

  union(0,1):  {0,1}  {2}  {3}  {4}
  union(2,3):  {0,1}  {2,3}  {4}
  union(1,3):  {0,1,2,3}  {4}    ← components merged!
  
  Components = 2 (after 3 unions from initial 5)

Diagram 3 — Path Compression:

  Before:  0 → 1 → 2 → 3 → 4 (chain, root=4)
  find(0): path 0→1→2→3→4. Compress: 0,1,2,3 all point to 4.
  After:   4 ← 0
           4 ← 1      (flat tree)
           4 ← 2
           4 ← 3`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY:
  Without optimizations: O(n) per find (chain tree worst case).
  With Union by Rank only: O(log n) per operation.
  With Path Compression only: amortized O(log* n) per operation.
  With BOTH: O(α(n)) amortized — essentially O(1) for all practical n.
  
  α(n) = inverse Ackermann function. α(2^65536) ≤ 5. Never exceeds 5 in practice.

SPACE COMPLEXITY: O(n)
  Two arrays: parent[n] and rank[n] (or size[n]).

COMPARED TO BFS/DFS:
  BFS/DFS for one connectivity query: O(V+E).
  Union Find for n queries: O(n × α(n)) ≈ O(n).
  For dynamic edge-addition problems, Union Find dominates.

USE CASES WHERE EACH EXCELS:
  Union Find: dynamic connectivity, cycle detection, MST (Kruskal).
  BFS/DFS: shortest path, all connected components in one pass, directed graph SCCs.`,
      },
      {
        name: '6. Solved Easy — Number of Connected Components',
        body: `PROBLEM STATEMENT:
Given n nodes and a list of edges in an undirected graph, return the number of connected components.
Example: n=5, edges=[[0,1],[1,2],[3,4]] → 2 components: {0,1,2} and {3,4}

WHY THIS PATTERN FITS:
Dynamic connectivity — union nodes connected by edges. Count distinct roots at the end.

PATTERN RECOGNITION PROCESS:
  1. Undirected graph ✓
  2. Count connected components ✓
  3. Dynamic (adding edges) ✓
  → Union Find: count = initial n, decrement by 1 each successful union.

VISUAL WALKTHROUGH:
  n=5. count=5.
  edge [0,1]: find(0)=0, find(1)=1. Different. union(0,1). count=4.
  edge [1,2]: find(1)=0, find(2)=2. Different. union(1,2)→union(0,2). count=3.
  edge [3,4]: find(3)=3, find(4)=4. Different. union(3,4). count=2.
  Answer: 2 ✓`,
        ascii: `  Nodes: 0  1  2  3  4

  After edge[0,1]: {0,1}  {2}  {3}  {4}   count=4
  After edge[1,2]: {0,1,2}  {3}  {4}       count=3
  After edge[3,4]: {0,1,2}  {3,4}           count=2

  parent = [0, 0, 0, 3, 3]  (after path compression)
  Unique roots = {0, 3} → 2 components ✓`,
      },
      {
        name: '6b. Pseudocode — Number of Components',
        body: `DRY RUN: n=4, edges=[[0,1],[0,2],[1,2]]
  count=4. parent=[0,1,2,3].
  edge[0,1]: find(0)=0, find(1)=1. Union. parent[1]=0. count=3.
  edge[0,2]: find(0)=0, find(2)=2. Union. parent[2]=0. count=2.
  edge[1,2]: find(1)=find(parent[1]=0)=0. find(2)=find(parent[2]=0)=0. Same! No union.
  Answer: 2 ✓ ({0,1,2} and {3})

COMPLEXITY: Time O(n + E × α(n)) ≈ O(n+E), Space O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

class UnionFind:
    constructor(n):
        parent = [0..n-1]   // each node is its own root
        rank   = [0..0]     // all ranks start at 0
        count  = n          // initially n components

    function find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])   // path compression
        return parent[x]

    function union(x, y):
        rx = find(x),  ry = find(y)
        if rx == ry: return false   // already connected
        // Union by rank
        if rank[rx] < rank[ry]:  parent[rx] = ry
        elif rank[rx] > rank[ry]: parent[ry] = rx
        else: parent[ry] = rx; rank[rx]++
        count--
        return true

function countComponents(n, edges):
    uf = new UnionFind(n)
    for each [u,v] in edges:
        uf.union(u, v)
    return uf.count`,
      },
      {
        name: '7. Solved Medium — Redundant Connection',
        body: `PROBLEM STATEMENT:
In a tree with n nodes and n edges (one edge is redundant), find the edge that can be removed to restore the tree. Return the last such edge.
Example: edges=[[1,2],[1,3],[2,3]] → [2,3]

WHY THIS PATTERN FITS:
Process edges one by one. When an edge connects two already-connected nodes → it's redundant (forms a cycle). Return that edge.

PATTERN RECOGNITION PROCESS:
  1. Detect which edge creates a cycle ✓
  2. Undirected graph ✓
  → Union Find: the edge where find(u)==find(v) is the redundant one.

VISUAL WALKTHROUGH:
  edges=[[1,2],[1,3],[2,3]]
  
  [1,2]: find(1)=1, find(2)=2. 1≠2 → no cycle. union.
  [1,3]: find(1)=1(or root), find(3)=3. Different → union.
  [2,3]: find(2)=root1, find(3)=root1. SAME → cycle found. Return [2,3] ✓`,
        ascii: `  Edges processed:
  
  [1,2]: 1─2  (union them)
  [1,3]: 1─2  (union 1 and 3)
         │
         3
  [2,3]: 1─2  ← adding [2,3] creates cycle!
         │╲
         3  ← 2 and 3 already connected through 1
  
  find(2) = find(3) = 1 (same component) → REDUNDANT = [2,3] ✓`,
      },
      {
        name: '7b. Pseudocode — Redundant Connection',
        body: `DRY RUN: edges=[[1,2],[2,3],[3,4],[4,1],[1,5]]
  init: parent=[0,1,2,3,4,5]
  [1,2]: union(1,2). parent[2]=1.
  [2,3]: find(2)=1, find(3)=3. union(3,1). parent[3]=1.
  [3,4]: find(3)=1, find(4)=4. union. parent[4]=1.
  [4,1]: find(4)=1, find(1)=1. SAME → redundant. Return [4,1] ✓.
  (We return as soon as we find the cycle-creating edge.)

COMPLEXITY: Time O(E × α(n)) ≈ O(E), Space O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function findRedundantConnection(edges):
    n = length(edges)
    uf = new UnionFind(n + 1)   // nodes are 1-indexed

    for each [u, v] in edges:
        if uf.find(u) == uf.find(v):
            return [u, v]       // this edge creates a cycle
        uf.union(u, v)

    return []   // should not reach here for valid input`,
      },
      {
        name: '8. Solved Hard — Accounts Merge',
        body: `PROBLEM STATEMENT:
Given a list of accounts where each account is [name, email1, email2, ...], merge accounts that share at least one common email. Return the merged accounts sorted.
Example: [["John","a","b"],["John","c","b"],["Mary","d"]] → [["John","a","b","c"],["Mary","d"]]

WHY THIS PATTERN FITS:
Each email is a node. Two emails in the same account should be in the same component. Use Union Find: for each account, union all emails with the first email. Then group by component root.

PATTERN RECOGNITION PROCESS:
  1. Merge groups with shared elements ✓
  2. Transitive connectivity (if A shares with B, and B shares with C → all one group) ✓
  → Union Find: each email is a node, union within same account.

VISUAL WALKTHROUGH:
  Account 1: ["John","a@","b@"] → union("a@","b@"). Map a@→John, b@→John.
  Account 2: ["John","c@","b@"] → union("c@","b@"). c@,b@,a@ now connected.
  Account 3: ["Mary","d@"] → d@ alone.
  
  Groups: {a@,b@,c@} all share root. Grouped as: ["John","a@","b@","c@"] (sorted).
  {d@} alone: ["Mary","d@"].`,
        ascii: `Emails as DSU nodes:

  Account 1: a@─b@    (union a@ and b@)
  Account 2:    b@─c@ (union b@ and c@) → now a@,b@,c@ all connected
  Account 3: d@       (standalone)

  Find(a@) = Find(b@) = Find(c@) = same root
  Find(d@) = d@

  Group by root:
  root1 → [a@, b@, c@] → owner: John → ["John","a@","b@","c@"]
  root2 → [d@] → owner: Mary → ["Mary","d@"]`,
      },
      {
        name: '8b. Pseudocode — Accounts Merge',
        body: `COMPLEXITY:
  Build: O(n × L × α(n)) where L=max emails per account
  Space: O(total unique emails)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function accountsMerge(accounts):
    parent = {}    // email → root email
    owner  = {}    // email → account name

    function find(x):
        if parent[x] != x: parent[x] = find(parent[x])
        return parent[x]

    function union(x, y):
        rx, ry = find(x), find(y)
        if rx != ry: parent[rx] = ry

    // Initialize: each email is its own root
    for each account in accounts:
        name = account[0]
        for each email in account[1:]:
            if email not in parent:
                parent[email] = email
                owner[email]  = name

    // Union all emails in same account with the first email
    for each account in accounts:
        firstEmail = account[1]
        for each email in account[2:]:
            union(firstEmail, email)

    // Group emails by their root
    groups = {}   // root → [emails]
    for each email in parent:
        root = find(email)
        groups[root].append(email)

    // Build result
    result = []
    for each root in groups:
        emails = sorted(groups[root])
        result.append([owner[root]] + emails)
    return result`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Find if Path Exists in Graph
Difficulty: Easy
Why this pattern applies: Check if there's a path from source to destination in undirected graph. Union all edges, then check if find(source)==find(destination).
Hint: Initialize Union Find with n nodes. Union all edges. Return find(source)==find(destination).

Problem 2 — Number of Provinces
Difficulty: Easy
Why this pattern applies: isConnected matrix defines friendships. Count distinct components. Union all connected pairs, then count unique roots.
Hint: For each pair (i,j) where isConnected[i][j]=1: union(i,j). Count distinct find(i) values.

MEDIUM:

Problem 1 — Graph Valid Tree
Difficulty: Medium
Why this pattern applies: Valid tree = connected + no cycles. n nodes, n-1 edges, no cycle = tree. Use Union Find to detect cycle and check connectivity.
Hint: If adding any edge creates a cycle (find(u)==find(v)) → not a tree. At end, if exactly 1 component → valid tree (check uf.count==1).

Problem 2 — Most Stones Removed with Same Row or Column
Difficulty: Medium
Why this pattern applies: Stones in same row or column can be removed together. Model as components: stones sharing a row or column are in the same component. Maximum removals = total stones - number of components.
Hint: Union stones that share a row OR a column. Answer = n - number of components (one stone per component must remain).

HARD:

Problem 1 — Minimum Cost to Connect All Points (Kruskal's MST)
Difficulty: Hard
Why this pattern applies: Find MST using Kruskal's algorithm. Sort edges by cost, greedily add cheapest edge that doesn't form a cycle (Union Find detects this). Stop when n-1 edges added.
Hint: Compute all pairwise Manhattan distances. Sort edges. Use Union Find: add edge if find(u)!=find(v). Stop when all nodes connected (count==1).

Problem 2 — Satisfiability of Equality Equations
Difficulty: Hard (Medium-Hard)
Why this pattern applies: "a==b" and "a!=b" constraints. Union all "==" pairs first. Then check each "!=" pair: if both sides in same component → contradiction → false.
Hint: Pass 1: union all "==" variable pairs. Pass 2: for each "!=" pair, if find(a)==find(b) → unsatisfiable. Return false. If all pass → return true.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — UNION FIND (DSU)

Pattern Purpose:
  Maintain disjoint sets with near-O(1) union and find operations, enabling efficient cycle detection, connected component counting, and dynamic connectivity.

Recognition Clues:
  • "Connected components" — count or check
  • "Cycle detection in undirected graph"
  • "Merge groups with shared elements"
  • "Are x and y in the same component?"
  • Dynamic edge addition

Common Use Cases:
  • Number of Connected Components
  • Redundant Connection (Cycle Detection)
  • Accounts Merge
  • Number of Provinces
  • Kruskal's MST
  • Satisfiability of Equality Equations

Complexity:
  Time:  O(α(n)) ≈ O(1) per operation with both optimizations
  Space: O(n) for parent and rank arrays

Key Takeaways:
  1. TWO OPERATIONS: find(x) → root representative; union(x,y) → merge components
  2. PATH COMPRESSION: during find, point all nodes directly to root (flatten the tree)
  3. UNION BY RANK: always attach smaller-rank tree under larger-rank (keep trees shallow)
  4. CYCLE DETECTION: if find(u)==find(v) when adding edge (u,v) → cycle detected
  5. COMPONENT COUNT: start with n, decrement by 1 for each successful union (when find(u)!=find(v))`,
      },
    ],
  },

  // ============================================================
  // 20. TOPOLOGICAL SORT
  // ============================================================
  pat_topo_sort: {
    title: 'Topological Sort',
    why: 'Topological Sort orders nodes in a directed acyclic graph (DAG) such that for every edge u→v, u comes before v. It is the algorithm behind course scheduling, build systems, task dependency resolution, and deadlock detection.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS TOPOLOGICAL SORT?
Topological Sort produces a LINEAR ordering of nodes in a DAG (directed acyclic graph) such that if there's a directed edge from node A to node B, then A appears BEFORE B in the ordering. It is only possible if the graph has NO CYCLES.

WHY DOES IT EXIST?
Many real-world problems involve dependencies: task A must be done before task B. To find a valid execution order (or detect if no valid order exists due to circular dependencies), we need topological sort.

WHAT PROBLEM DOES IT SOLVE?
  • Course schedule: can you take all courses given prerequisites?
  • Find a valid course order
  • Build systems (compile A before B)
  • Alien dictionary (determine character order from sorted words)
  • Task scheduling with dependencies
  • Detect cycle in a directed graph
  • Sequence reconstruction validation

TWO ALGORITHMS:
  1. KAHN'S ALGORITHM (BFS-based):
     Uses in-degrees. Repeatedly remove nodes with in-degree 0 (no remaining prerequisites).
     Detects cycles: if not all nodes are processed → cycle exists.
  
  2. DFS-BASED:
     Run DFS; when DFS completes for a node (all descendants processed), push to stack.
     Reverse stack = topological order.
     Uses 3 colors: white (unvisited), gray (in-progress), black (done). Gray → gray = cycle.

REAL-WORLD ANALOGY:
Getting dressed in the morning. You can't put on shoes before socks, can't put on a jacket before a shirt. Topological sort finds a valid "getting dressed" order given all the "must wear before" constraints. If there's a circular constraint (A requires B requires A), it's impossible — a cycle in the dependency graph.`,
        ascii: `Course Prerequisites as DAG:

  0 → 1 → 3
  0 → 2 → 3
  2 → 4

  (0 must be taken before 1 and 2; 1,2 before 3; 2 before 4)

  Valid topological orders: [0,1,2,3,4] or [0,2,1,3,4] or [0,2,4,1,3]
  (Many valid orderings may exist for a DAG)

Kahn's Algorithm — In-Degree Table:
  node: 0  1  2  3  4
  indegree: 0  1  1  2  1

  Queue (in-degree=0): [0]
  Pop 0 → output [0]. Reduce neighbors: indegree[1]=0, indegree[2]=0. Queue=[1,2].
  Pop 1 → output [0,1]. Reduce: indegree[3]=1. Queue=[2].
  Pop 2 → output [0,1,2]. Reduce: indegree[3]=0, indegree[4]=0. Queue=[3,4].
  Pop 3 → [0,1,2,3]. Pop 4 → [0,1,2,3,4]. DONE ✓`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Prerequisites" or "dependencies" — must do A before B
  • "Schedule / ordering" of tasks with constraints
  • "Is a valid order possible?" (detect cycle)
  • "Build order" for a set of projects
  • Reconstruct sequence from pairwise comparisons
  • "Alien dictionary" (infer character order)
  • Directed graph + "before/after" relationships

TYPICAL PROBLEM STATEMENTS:
  • "Can you finish all courses given prerequisites?" (cycle detection)
  • "Find a valid course order"
  • "What is the alien language's character order?"
  • "Can you reconstruct the original array from subsequences?"
  • "Find all nodes with no incoming edges in the final answer order"
  • "Build order: find the correct build sequence"

KEYWORDS:
  prerequisites, dependency, before, after, schedule, order,
  directed acyclic graph, DAG, in-degree, cycle detection, ordering

KAHN'S vs DFS:
  Use Kahn's when: you want to detect cycles easily AND want BFS-style processing.
  Use DFS when: you want to check cycle existence via "gray node" detection.`,
      },
      {
        name: '3. Core Idea',
        body: `KAHN'S ALGORITHM (BFS-based):
  1. Compute in-degree for every node (how many edges point TO this node).
  2. Initialize queue with all nodes having in-degree = 0 (no prerequisites).
  3. While queue not empty:
     a. Dequeue node u. Add to topological order.
     b. For each neighbor v of u: decrement in-degree[v].
        If in-degree[v] becomes 0 → enqueue v (all its prerequisites are done).
  4. If topological order contains all n nodes → valid DAG, order found.
     If fewer than n nodes → cycle exists (some nodes have perpetually > 0 in-degree).

DFS-BASED ALGORITHM:
  For each unvisited node:
    Run DFS. When a node's DFS completes (all descendants finished) → push to stack.
  Reverse the stack = topological order.
  
  CYCLE DETECTION: during DFS, if you visit a node currently "in progress" (gray) → cycle!`,
        ascii: `Kahn's Algorithm Visualization:

  Graph: A→C, B→C, B→D, C→E

  Initial in-degrees: A=0, B=0, C=2, D=1, E=1
  Queue: [A, B] (in-degree 0)

  Pop A: order=[A]. C.indegree=2-1=1. Queue=[B]
  Pop B: order=[A,B]. C.indegree=1-1=0 → enqueue! D.indegree=0 → enqueue. Queue=[C,D]
  Pop C: order=[A,B,C]. E.indegree=0 → enqueue. Queue=[D,E]
  Pop D: order=[A,B,C,D]. Queue=[E]
  Pop E: order=[A,B,C,D,E]. Queue=[]

  Result: [A,B,C,D,E] — valid topological order ✓`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Course Schedule II
numCourses=4, prerequisites=[[1,0],[2,0],[3,1],[3,2]]
(1←0 means: to take 1, you must take 0 first)

Build graph: 0→[1,2], 1→[3], 2→[3]
In-degrees: 0:0, 1:1, 2:1, 3:2

Queue (in-degree=0): [0]
Pop 0: order=[0]. Process neighbors 1,2:
  in-degree[1] = 1-1 = 0 → enqueue 1. in-degree[2] = 1-1 = 0 → enqueue 2.
  Queue=[1,2].

Pop 1: order=[0,1]. Neighbor 3:
  in-degree[3] = 2-1 = 1. Not 0. Queue=[2].

Pop 2: order=[0,1,2]. Neighbor 3:
  in-degree[3] = 1-1 = 0 → enqueue 3. Queue=[3].

Pop 3: order=[0,1,2,3]. Queue=[].
All 4 courses processed → return [0,1,2,3] ✓

CYCLE DETECTION:
If prerequisites=[[0,1],[1,0]] (circular):
  Build graph: 0→1, 1→0. In-degrees: 0:1, 1:1.
  Queue is EMPTY (no node with in-degree 0)!
  We process 0 nodes. 0 < numCourses → CYCLE EXISTS → return [].`,
        ascii: `Diagram 1 — Dependency Graph and Kahn's:

  prerequisite [1,0] means edge: 0 → 1

  Graph:   0 → 1 → 3
           └ → 2 → 3

  indegree: 0:0, 1:1, 2:1, 3:2

  Kahn's:
  Step 1: Queue=[0] (only in-degree=0)
  Step 2: Pop 0 → reduce 1,2. Queue=[1,2]
  Step 3: Pop 1 → reduce 3 (3's indegree=1). Pop 2 → reduce 3 (3's indegree=0). Queue=[3]
  Step 4: Pop 3. Queue=[]. Done. Order=[0,1,2,3] ✓

Diagram 2 — Cycle Detection:

  Graph: 0→1→0 (cycle!)
  
  indegree: 0:1, 1:1
  Queue: [] (no node with indegree=0)
  Process 0 nodes (order.length=0 < numCourses=2) → CYCLE DETECTED ✗

Diagram 3 — DFS Approach (3 Colors):

  WHITE=unvisited, GRAY=in-progress, BLACK=complete
  
  DFS(A): A→GRAY
    DFS(C): C→GRAY
      DFS(E): E→GRAY, no neighbors, E→BLACK, push E.
    C→BLACK, push C.
  A→BLACK, push A.
  
  Stack (reversed): [A, C, E]
  Gray→Gray edge encountered = CYCLE!`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(V + E)
  Kahn's: Computing in-degrees: O(E). Processing each node once: O(V). Processing each edge once: O(E). Total: O(V+E).
  DFS-based: Each node and edge visited once: O(V+E).

SPACE COMPLEXITY: O(V + E)
  Graph adjacency list: O(V+E).
  In-degree array: O(V).
  Queue: O(V).
  DFS recursion stack: O(V).

COMPARISON:
  Both algorithms are equivalent in complexity.
  Kahn's: easier to implement, easier cycle detection (check order length vs V).
  DFS: more natural to think about recursively, detect cycle via gray node.

UNIQUE TOPOLOGICAL ORDERING:
  If at every step the queue has exactly ONE node → unique topological ordering.
  If queue ever has more than one node → multiple valid orderings exist.`,
      },
      {
        name: '6. Solved Easy — Course Schedule (Cycle Detection)',
        body: `PROBLEM STATEMENT:
There are numCourses courses to take. Given prerequisites as pairs [a,b] meaning "take b before a", return true if you can finish all courses (no circular dependencies).
Example: numCourses=2, prerequisites=[[1,0]] → true. [[1,0],[0,1]] → false.

WHY THIS PATTERN FITS:
This is exactly cycle detection in a directed graph using topological sort. If Kahn's processes all n nodes → no cycle → return true. If fewer processed → cycle → return false.

PATTERN RECOGNITION PROCESS:
  1. Prerequisites = directed dependencies ✓
  2. "Can finish all" = "no circular dependency" = "no cycle" ✓
  3. DAG check via topological sort ✓
  → Kahn's algorithm, check if order processes all n nodes.

VISUAL WALKTHROUGH:
  numCourses=4, prerequisites=[[1,0],[2,1],[3,2],[1,3]] (cyclic 1→2→3→1)
  
  indegrees: 0:0, 1:2(from 0 and 3), 2:1, 3:1
  Queue=[0]. Pop 0. Reduce 1: indegree[1]=1. Queue=[].
  Queue is empty but 3 courses unprocessed → CYCLE → return false.`,
        ascii: `Acyclic: 0→1→2
  indegrees: 0:0, 1:1, 2:1
  Queue=[0]. Pop 0→reduce 1 (indeg=0). Queue=[1]. Pop 1→reduce 2 (indeg=0). Queue=[2]. Pop 2.
  Processed=3=numCourses → no cycle → return true ✓

Cyclic: 0→1, 1→0
  indegrees: 0:1, 1:1
  Queue=[] (both have indegree>0)
  Processed=0 < 2 → CYCLE → return false ✓`,
      },
      {
        name: '6b. Pseudocode — Course Schedule',
        body: `DRY RUN: numCourses=3, prerequisites=[[1,0],[2,0]]
  Graph: 0→[1,2]. Indegrees: 0:0, 1:1, 2:1.
  Queue=[0]. Pop 0. Reduce 1(indeg=0), 2(indeg=0). Queue=[1,2].
  Pop 1. No outgoing. Pop 2. No outgoing. Queue=[].
  Processed=3=numCourses → return true ✓

COMPLEXITY: Time O(V+E), Space O(V+E)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function canFinish(numCourses, prerequisites):
    graph    = adjacency list of size numCourses
    inDegree = array of zeros, size numCourses

    for each [course, prereq] in prerequisites:
        graph[prereq].append(course)
        inDegree[course]++

    queue = []
    for i from 0 to numCourses-1:
        if inDegree[i] == 0: queue.enqueue(i)

    processed = 0
    while queue is not empty:
        node = queue.dequeue()
        processed++
        for each neighbor in graph[node]:
            inDegree[neighbor]--
            if inDegree[neighbor] == 0:
                queue.enqueue(neighbor)

    return processed == numCourses   // true if no cycle`,
      },
      {
        name: '7. Solved Medium — Course Schedule II (Find Order)',
        body: `PROBLEM STATEMENT:
Return a valid order to take all courses, or an empty array if impossible.
Example: numCourses=4, prerequisites=[[1,0],[2,0],[3,1],[3,2]] → [0,1,2,3] or [0,2,1,3]

WHY THIS PATTERN FITS:
Same as Course Schedule I, but now we collect the processing order from Kahn's algorithm. Each time we dequeue a node, we add it to the result.

PATTERN RECOGNITION PROCESS:
  1. Find ordering of courses ✓
  2. Prerequisites = directed edges ✓
  3. Return valid order or empty if cycle ✓
  → Kahn's algorithm, collect dequeued nodes.

VISUAL WALKTHROUGH: (from section 4 detailed walkthrough)
  prerequisites=[[1,0],[2,0],[3,1],[3,2]]
  Kahn's output: [0,2,1,3] or [0,1,2,3] — both valid.`,
        ascii: `  Graph: 0→1, 0→2, 1→3, 2→3

  In-degree: 0:0, 1:1, 2:1, 3:2

  Kahn's dequeue order:
  [0] → pop 0: reduce 1,2. Add 0 to order.
  [1,2] → pop 1: reduce 3(deg=1). Add 1. pop 2: reduce 3(deg=0). Add 2.
  [3] → pop 3. Add 3.
  Order = [0,1,2,3] ✓ (or [0,2,1,3] depending on queue order)

  If cycle: order.length < numCourses → return []`,
      },
      {
        name: '7b. Pseudocode — Course Schedule II',
        body: `DRY RUN: numCourses=2, prerequisites=[[0,1]] (take 1 before 0)
  Graph: 1→[0]. Indegrees: 0:1, 1:0.
  Queue=[1]. Pop 1. Order=[1]. Reduce 0(indeg=0). Queue=[0].
  Pop 0. Order=[1,0].
  Processed=2=numCourses → return [1,0] ✓

COMPLEXITY: Time O(V+E), Space O(V+E)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function findOrder(numCourses, prerequisites):
    graph    = adjacency list of size numCourses
    inDegree = array of zeros

    for each [course, prereq] in prerequisites:
        graph[prereq].append(course)
        inDegree[course]++

    queue = []
    for i from 0 to numCourses-1:
        if inDegree[i] == 0: queue.enqueue(i)

    order = []
    while queue is not empty:
        node = queue.dequeue()
        order.append(node)            // collect topological order

        for each neighbor in graph[node]:
            inDegree[neighbor]--
            if inDegree[neighbor] == 0:
                queue.enqueue(neighbor)

    if length(order) == numCourses: return order
    else: return []   // cycle detected`,
      },
      {
        name: '8. Solved Hard — Alien Dictionary',
        body: `PROBLEM STATEMENT:
Given a list of words sorted lexicographically in an alien language, deduce the order of characters in the alien alphabet. Return the characters in topological order.
Example: words=["wrt","wrf","er","ett","rftt"] → "wertf"

WHY THIS PATTERN FITS:
Compare adjacent words to extract pairwise character ordering constraints. Each constraint is a directed edge (char A comes before char B). Topological sort finds the valid alphabet order.

PATTERN RECOGNITION PROCESS:
  1. Infer ordering from sorted words ✓
  2. Each constraint is a directed dependency ✓
  3. Find global ordering ✓
  → Extract edges from word comparisons + topological sort.

EXTRACTING EDGES:
  For adjacent words [w1, w2]: find the FIRST position where they differ.
  That position gives: w1[i] → w2[i] (w1[i] comes before w2[i]).
  Edge cases: if w1 is longer than w2 and w2 is a prefix of w1 → INVALID (no valid order).

VISUAL WALKTHROUGH:
  words=["wrt","wrf","er","ett","rftt"]
  
  wrt vs wrf: first diff at pos 2. t→f (t comes before f).
  wrf vs er:  first diff at pos 0. w→e.
  er vs ett:  first diff at pos 1. r→t.
  ett vs rftt: first diff at pos 0. e→r.
  
  Graph edges: t→f, w→e, r→t, e→r.
  Topological order: w→e→r→t→f = "wertf" ✓`,
        ascii: `Word comparisons:

  "wrt" vs "wrf": w=w, r=r, t≠f → t → f
  "wrf" vs "er" : w≠e         → w → e
  "er"  vs "ett": e=e, r≠t    → r → t
  "ett" vs "rftt": e≠r        → e → r

  DAG:
  w → e → r → t → f

  Topological sort: w, e, r, t, f → "wertf" ✓

  Invalid case: ["abc","ab"] (ab is prefix of abc, but comes after)
  This means "abc" < "ab" → impossible → return "".`,
      },
      {
        name: '8b. Pseudocode — Alien Dictionary',
        body: `COMPLEXITY:
  Extract edges: O(total characters across all words)
  Topological sort: O(U + E) where U=unique chars, E=edges from comparisons
  Overall: O(total characters)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function alienOrder(words):
    // Initialize adjacency list and in-degree for all unique chars
    graph    = {char: [] for char in all chars of all words}
    inDegree = {char: 0  for char in all chars of all words}

    // Extract ordering constraints from adjacent word pairs
    for i from 0 to length(words)-2:
        w1, w2 = words[i], words[i+1]
        minLen = min(length(w1), length(w2))

        // Check invalid: w1 longer than w2 and w2 is prefix of w1
        if length(w1) > length(w2) AND w1[0..minLen-1] == w2:
            return ""   // invalid ordering

        for j from 0 to minLen-1:
            if w1[j] != w2[j]:
                graph[w1[j]].append(w2[j])
                inDegree[w2[j]]++
                break   // only first difference matters

    // Kahn's topological sort
    queue = [char for char in inDegree if inDegree[char] == 0]
    result = ""

    while queue is not empty:
        char = queue.dequeue()
        result += char
        for each neighbor in graph[char]:
            inDegree[neighbor]--
            if inDegree[neighbor] == 0:
                queue.enqueue(neighbor)

    if length(result) == length(unique chars): return result
    else: return ""   // cycle`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Minimum Height Trees
Difficulty: Easy-Medium
Why this pattern applies: Find roots of MHTs — nodes that when used as root, minimize tree height. Like reverse topological sort: repeatedly trim leaf nodes (in-degree=1) until 1-2 nodes remain.
Hint: Build adjacency. Repeatedly add all current leaves (degree=1) to queue and remove them. Remaining nodes are centers of MHTs.

Problem 2 — Parallel Courses (Minimum Semesters)
Difficulty: Easy
Why this pattern applies: Courses with prerequisites, find minimum semesters. Each "level" in BFS topological sort = one semester. Answer = number of BFS levels.
Hint: Kahn's BFS topological sort. Count levels (each level = one semester). If cycle → impossible.

MEDIUM:

Problem 1 — Sequence Reconstruction
Difficulty: Medium
Why this pattern applies: Check if a sequence can be uniquely reconstructed from subsequences. Build a DAG from subsequences. Unique topological order = queue size ≤ 1 at all times.
Hint: Extract ordering constraints from each subsequence. Run Kahn's. Check: at every step queue has exactly 1 element AND the element matches the original sequence.

Problem 2 — Sort Items by Groups Respecting Dependencies
Difficulty: Hard
Why this pattern applies: Two-level topological sort — sort within groups AND sort groups w.r.t. each other. Build group-level graph and item-level graph, run topo sort on both.
Hint: Build inter-group and intra-group dependency graphs. Topo sort groups, then topo sort items within each group.

HARD:

Problem 1 — Alien Dictionary
Difficulty: Hard
Why this pattern applies: As described above — extract character ordering from sorted word list, then topological sort to find the alphabet order.
Hint: Compare adjacent words to extract directed edges. Topological sort the character DAG.

Problem 2 — Build a Matrix with Conditions
Difficulty: Hard
Why this pattern applies: Place values 1..k in a matrix such that row/column conditions are satisfied. Two separate topological sorts: one for row ordering, one for column ordering.
Hint: Build row-order DAG from rowConditions. Build col-order DAG from colConditions. Topo sort each. Use row rank and col rank as coordinates for each value.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — TOPOLOGICAL SORT

Pattern Purpose:
  Order nodes in a DAG such that all edges go from "earlier" to "later" nodes — resolving dependency ordering and detecting cycles.

Recognition Clues:
  • Prerequisites / dependencies
  • "Valid order" for tasks
  • "Detect cycle in directed graph"
  • "Alien dictionary" / "infer ordering"
  • Directed graph with "before/after" edges

Common Use Cases:
  • Course Schedule I/II
  • Alien Dictionary
  • Task Ordering with Dependencies
  • Build Order
  • Parallel Courses (levels)
  • Sequence Reconstruction

Complexity:
  Time:  O(V + E) — each vertex and edge processed once
  Space: O(V + E) — graph + in-degree array + queue

Key Takeaways:
  1. KAHN'S ALGORITHM: in-degree table + queue; process in-degree=0 nodes; decrement neighbors
  2. CYCLE DETECTION: if processed nodes < V → cycle exists (some nodes stuck with indegree>0)
  3. UNIQUE ORDERING: queue has exactly 1 element at each step → unique topo order
  4. EXTRACT CONSTRAINTS FIRST: for alien dictionary, compare adjacent words; first difference = ordering edge
  5. DFS APPROACH: push to stack when DFS completes; reverse stack = topo order; gray-to-gray = cycle`,
      },
    ],
  },

  // ============================================================
  // 21. DIJKSTRA
  // ============================================================
  pat_dijkstra: {
    title: 'Dijkstra\'s Algorithm',
    why: 'Dijkstra\'s algorithm finds the shortest path from a source to all other nodes in a weighted graph with non-negative edge weights. It is the foundation of GPS navigation, network routing, and all shortest-path interview problems on weighted graphs.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS DIJKSTRA'S ALGORITHM?
Dijkstra's finds the shortest distance from a source node to all other nodes in a weighted graph with NON-NEGATIVE edge weights. It uses a priority queue (min-heap) to always process the currently closest unvisited node next — a greedy approach.

WHY DOES IT EXIST?
BFS finds shortest paths in unweighted graphs. For weighted graphs, BFS doesn't account for edge costs. Dijkstra's extends BFS with a min-heap, ensuring we always explore the cheapest path first.

WHAT PROBLEM DOES IT SOLVE?
  • Shortest path in weighted graph (single source)
  • Network delay time (minimum time for signal to reach all nodes)
  • Path with minimum cost
  • Cheapest flights within k stops
  • Maze with weighted cells
  • Minimum cost to reach destination

WHAT IT CANNOT SOLVE:
  • Negative edge weights → use Bellman-Ford
  • Negative weight cycles → use Bellman-Ford
  • Shortest path for ALL pairs → use Floyd-Warshall

REAL-WORLD ANALOGY:
GPS Navigation. You're at point A, destination is point Z. Roads have travel times. Dijkstra's always explores the closest unvisited location next. Like ripples spreading on water — the fastest wave reaches each point first. When the wave hits the destination, you have the shortest route.`,
        ascii: `Weighted Graph:

  0 ──(1)── 1 ──(2)── 3
  │          │         │
  (4)        (5)      (1)
  │          │         │
  2 ──(8)── 4 ──(3)── 3

  (numbers on edges = weights)

  Dijkstra from source 0:
  Initial: dist=[0, inf, inf, inf, inf]
  Min-heap: [(0, node0)]

  Pop (0,0): process 0. Relax neighbors:
    dist[1] = 0+1=1. Push (1,1).
    dist[2] = 0+4=4. Push (4,2).
  
  Pop (1,1): process 1. Relax:
    dist[3] = 1+2=3. Push (3,3).
    dist[4] = 1+5=6. Push (6,4).
  
  Pop (3,3): process 3. Already have dist[3]=3 from 0→1→3.
  ... continues.

  Final: dist=[0,1,4,3,6]`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • Weighted graph with non-negative edges
  • "Shortest path" from source to destination (or all nodes)
  • "Minimum cost / time / distance"
  • "Cheapest" path
  • "Minimum effort" (maze with weighted cells)
  • Signal propagation time (broadcast from source)

TYPICAL PROBLEM STATEMENTS:
  • "Find the shortest path from node 0 to node n-1 in a weighted graph"
  • "Network Delay Time: minimum time for all nodes to receive a signal"
  • "Minimum cost to reach the bottom-right of a weighted grid"
  • "Cheapest Flights Within K Stops" (modified Dijkstra or Bellman-Ford)
  • "Path with Maximum Probability" (max product → Dijkstra with max-heap)
  • "Minimum Effort Path in a grid"

KEYWORDS:
  shortest path, minimum cost, minimum distance, weighted graph,
  dijkstra, priority queue, relax, signal, cheapest

DIJKSTRA VARIATIONS:
  Standard: shortest distance to a single target or all nodes.
  k-stops: Bellman-Ford is more appropriate (Dijkstra needs modification).
  Maximum probability: flip to max-heap, initialize source=1.0.
  Modified state: include additional state (e.g., fuel left, stops used).

WHEN NOT TO USE:
  ✗ Negative edges → Bellman-Ford
  ✗ Unweighted graph → BFS (O(V+E) vs O((V+E)log V) for Dijkstra)
  ✗ All-pairs shortest paths → Floyd-Warshall`,
      },
      {
        name: '3. Core Idea',
        body: `INTUITION:
Dijkstra uses a greedy approach: the node with the currently smallest known distance from the source is processed next. When we process a node, we know we've found its shortest path — no future path through another node can be shorter (because all edge weights are non-negative).

THE RELAXATION OPERATION:
  For edge (u, v) with weight w:
  If dist[u] + w < dist[v]:
    dist[v] = dist[u] + w    // "relax" the edge
    push (dist[v], v) to min-heap

THE ALGORITHM:
  Initialize dist[source]=0, dist[all others]=∞.
  Priority queue (min-heap) = [(0, source)].
  visited = set().
  
  While queue not empty:
    (d, u) = pop minimum from queue.
    If u is already visited → skip (we found a shorter path earlier).
    Mark u as visited.
    For each neighbor v of u with edge weight w:
      newDist = d + w
      If newDist < dist[v]:
        dist[v] = newDist
        push (newDist, v) to queue.
  
  Return dist array.

WHY "SKIP IF VISITED"?
  The same node can be in the priority queue multiple times (with different distances). We only process it the FIRST time it's popped (with the shortest distance). Subsequent pops for the same node are outdated → skip.`,
        ascii: `Dijkstra's "Relaxation" Visualization:

  Before relaxation:
  dist[A]=0 ──(3)──► dist[B]=∞
  
  Relax: dist[A]+3=3 < ∞ → dist[B]=3. Push (3,B).
  
  After relaxation:
  dist[A]=0 ──(3)──► dist[B]=3

  Greedy Correctness:
  When we pop (d, u) from min-heap:
  d = dist[u] = shortest possible path to u.
  WHY? Any other path to u goes through some node v with dist[v] ≥ d
  (we process in non-decreasing distance order).
  So d is final for u.`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Network Delay Time
times=[[2,1,1],[2,3,1],[3,4,1]], n=4, k=2
(edge [u,v,w] means: from u to v costs w)
Find minimum time for signal from node k=2 to reach all nodes.

Build graph: 2→[(1,1),(3,1)], 3→[(4,1)]
Initialize: dist={1:inf, 2:0, 3:inf, 4:inf}. Heap=[(0,2)].

Pop (0,2): process 2. Not visited. Mark 2 visited.
  Relax 1: 0+1=1 < inf. dist[1]=1. Push (1,1).
  Relax 3: 0+1=1 < inf. dist[3]=1. Push (1,3).
Heap=[(1,1),(1,3)].

Pop (1,1): process 1. Not visited. Mark 1.
  1 has no outgoing edges. Nothing to relax.
Heap=[(1,3)].

Pop (1,3): process 3. Not visited. Mark 3.
  Relax 4: 1+1=2 < inf. dist[4]=2. Push (2,4).
Heap=[(2,4)].

Pop (2,4): process 4. Mark 4. No outgoing edges.
Heap=[].

dist = {1:1, 2:0, 3:1, 4:2}. max(dist.values()) = 2.
Answer: 2 ✓`,
        ascii: `Diagram 1 — Dijkstra Propagation:

  Network:  2 → 1 (cost 1)
            2 → 3 (cost 1)
            3 → 4 (cost 1)

  Signal from node 2:
  Time 0: node 2 receives signal (source).
  Time 1: nodes 1 and 3 receive signal.
  Time 2: node 4 receives signal.
  Answer = max time = 2.

Diagram 2 — Min-Heap State:

  Initial: heap=[(0,2)]
  After pop (0,2): heap=[(1,1),(1,3)]
  After pop (1,1): heap=[(1,3)]
  After pop (1,3): heap=[(2,4)]
  After pop (2,4): heap=[] → DONE

Diagram 3 — Relaxation Updates:

  dist: [?, 0, ∞, ∞, ∞]  (node 1-indexed, 2=source)
        ↓ process 2
  dist: [?, ∞→1, 0, ∞→1, ∞]  ← relax 1 and 3 from 2
        ↓ process 1 (no outgoing)
  dist: unchanged
        ↓ process 3
  dist: [?, 1, 0, 1, ∞→2]    ← relax 4 from 3
        ↓ process 4
  FINAL: {1:1, 2:0, 3:1, 4:2}`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O((V + E) log V)
  Each edge is relaxed at most once: O(E) relaxations.
  Each relaxation may add to the heap: O(E) push operations.
  Each push/pop is O(log V) (heap size ≤ E, but pop dominated by V distinct nodes).
  Total: O((V + E) log V).

  With a Fibonacci heap: O(V log V + E) — but rarely used in practice.

SPACE COMPLEXITY: O(V + E)
  Graph: O(V + E).
  Distance array: O(V).
  Priority queue: O(E) in worst case.

COMPARISON:
  BFS (unweighted):           O(V + E)
  Dijkstra (non-negative):    O((V+E) log V)
  Bellman-Ford (negative ok): O(V × E)
  Floyd-Warshall (all pairs): O(V³)

WHEN DIJKSTRA IS OPTIMAL:
  Dense graphs (E ≈ V²): O(V² log V) vs BFS O(V²). Dijkstra still reasonable.
  Sparse graphs (E ≈ V): O(V log V). Very fast.`,
      },
      {
        name: '6. Solved Easy — Network Delay Time',
        body: `PROBLEM STATEMENT:
You have n nodes and a list of travel times times[i]=[u,v,w] (edge from u to v with weight w). Signal sent from node k. Return the minimum time for all nodes to receive the signal, or -1 if impossible.
Example: times=[[2,1,1],[2,3,1],[3,4,1]], n=4, k=2 → 2

WHY THIS PATTERN FITS:
Single-source shortest path. Signal propagates along shortest paths. Maximum of all shortest distances = time for last node to receive signal.

PATTERN RECOGNITION PROCESS:
  1. Weighted directed graph ✓
  2. Shortest path from source ✓
  3. Non-negative weights ✓
  → Dijkstra from source k. Answer = max(dist.values()).

VISUAL WALKTHROUGH: (Detailed in section 4)
  Answer = max({1:1,2:0,3:1,4:2}) = 2 ✓`,
        ascii: `  Signal from 2:
  2─(1)─►1  time: 1
  2─(1)─►3─(1)─►4  time: 2

  All 4 nodes receive signal by time 2.
  Answer = max(dist) = 2 ✓

  If node 5 had no path from 2: dist[5]=∞ → return -1.`,
      },
      {
        name: '6b. Pseudocode — Network Delay Time',
        body: `DRY RUN: times=[[1,2,9],[1,3,1],[3,2,2]], n=3, k=1
  Graph: 1→[(2,9),(3,1)], 3→[(2,2)]
  dist={1:0,2:inf,3:inf}. Heap=[(0,1)].
  Pop (0,1): relax 2→0+9=9, relax 3→0+1=1. Heap=[(1,3),(9,2)].
  Pop (1,3): relax 2→1+2=3 < 9. dist[2]=3. Heap=[(3,2),(9,2)].
  Pop (3,2): mark 2. Heap=[(9,2)].
  Pop (9,2): already visited → skip.
  dist={1:0,2:3,3:1}. max=3 ✓

COMPLEXITY: Time O((V+E) log V), Space O(V+E)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function networkDelayTime(times, n, k):
    graph = adjacency list (weighted)
    for each [u, v, w] in times:
        graph[u].append((v, w))

    dist = map {k: 0, all others: infinity}
    minHeap = [(0, k)]   // (distance, node)
    visited = set()

    while minHeap is not empty:
        (d, u) = heappop(minHeap)

        if u in visited: continue
        visited.add(u)

        for each (v, w) in graph[u]:
            newDist = d + w
            if newDist < dist[v]:
                dist[v] = newDist
                heappush(minHeap, (newDist, v))

    if max(dist.values()) == infinity: return -1
    return max(dist.values())`,
      },
      {
        name: '7. Solved Medium — Path with Minimum Effort',
        body: `PROBLEM STATEMENT:
Given a 2D grid heights[r][c], find the path from top-left to bottom-right that minimizes the MAXIMUM absolute difference in heights between consecutive cells.
Example: heights=[[1,2,2],[3,8,2],[5,3,5]] → 2

WHY THIS PATTERN FITS:
Modified Dijkstra where "distance" isn't total path cost but rather the MAXIMUM edge weight encountered along the path. Priority queue prioritizes paths with smallest max-effort.

PATTERN RECOGNITION PROCESS:
  1. Weighted grid ✓
  2. Minimize something along the path ✓
  3. Greedy: always try the path with lowest effort so far ✓
  → Dijkstra with modified "distance" = max effort on path.

VISUAL WALKTHROUGH:
  heights=[[1,2,2],[3,8,2],[5,3,5]]
  
  effort[0][0]=0. Heap=[(0,(0,0))].
  Pop (0,(0,0)): process (0,0).
    Right (0,1): effort=max(0,|1-2|)=1. Push (1,(0,1)).
    Down (1,0): effort=max(0,|1-3|)=2. Push (2,(1,0)).
  Pop (1,(0,1)):
    Right (0,2): effort=max(1,|2-2|)=1. Push (1,(0,2)).
    Down (1,1): effort=max(1,|2-8|)=6. Push (6,(1,1)).
  Pop (1,(0,2)):
    Down (1,2): effort=max(1,|2-2|)=1. Push (1,(1,2)).
  Pop (1,(1,2)):
    Down (2,2): effort=max(1,|2-5|)=3. Push (3,(2,2)).
    Left (1,1): effort=max(1,|2-8|)=6. Push (6,(1,1)).
  Pop (2,(1,0)):
    Down (2,0): effort=max(2,|3-5|)=2. Push (2,(2,0)).
  Pop (2,(2,0)):
    Right (2,1): effort=max(2,|5-3|)=2. Push (2,(2,1)).
  Pop (2,(2,1)):
    Right (2,2): effort=max(2,|3-5|)=2. Push (2,(2,2)).
  Pop (2,(2,2)): REACHED destination! Return 2 ✓`,
        ascii: `  Grid:  1  2  2
                3  8  2
                5  3  5

  Effort = max absolute difference along path.

  Best path: 1→2→2→2→2→5? No.
  Best: (0,0)→(0,1)→(0,2)→(1,2)→(2,2) effort = max(1,0,0,3)=3?
  Better: (0,0)→(1,0)→(2,0)→(2,1)→(2,2) effort=max(2,2,2,2)=2 ✓

  Dijkstra finds this by always processing cell with min current effort.`,
      },
      {
        name: '7b. Pseudocode — Minimum Effort Path',
        body: `DRY RUN: heights=[[1,2],[3,4]]
  effort[0][0]=0. Heap=[(0,(0,0))].
  Pop (0,(0,0)): right(0,1): max(0,1)=1→push(1,(0,1)). down(1,0): max(0,2)=2→push(2,(1,0)).
  Pop (1,(0,1)): down(1,1): max(1,|2-4|)=2→push(2,(1,1)).
  Pop (2,(1,0)): right(1,1): max(2,|3-4|)=2→push(2,(1,1)).
  Pop (2,(1,1)): This is destination (1,1). Return 2 ✓.

COMPLEXITY: Time O(M×N log(M×N)), Space O(M×N)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function minimumEffortPath(heights):
    rows, cols = dimensions
    effort = 2D array of infinity
    effort[0][0] = 0
    minHeap = [(0, 0, 0)]   // (effort, row, col)
    visited = 2D array of false
    directions = [(0,1),(0,-1),(1,0),(-1,0)]

    while minHeap is not empty:
        (e, r, c) = heappop(minHeap)

        if visited[r][c]: continue
        visited[r][c] = true

        if r == rows-1 AND c == cols-1: return e

        for each (dr, dc) in directions:
            nr, nc = r+dr, c+dc
            if in bounds AND not visited[nr][nc]:
                newEffort = max(e, abs(heights[r][c] - heights[nr][nc]))
                if newEffort < effort[nr][nc]:
                    effort[nr][nc] = newEffort
                    heappush(minHeap, (newEffort, nr, nc))

    return effort[rows-1][cols-1]`,
      },
      {
        name: '8. Solved Hard — Cheapest Flights Within K Stops',
        body: `PROBLEM STATEMENT:
Given n cities, flights [from, to, price], source src, destination dst, and at most k stops, return the cheapest price from src to dst, or -1 if impossible.
Example: n=4, flights=[[0,1,100],[1,2,100],[2,3,100],[0,2,500]], src=0, dst=2, k=1 → 200

WHY THIS PATTERN FITS (Modified Dijkstra / Bellman-Ford):
We need shortest path with a CONSTRAINT (at most k stops). Dijkstra alone might not work because optimizing for cost might use more stops. Solution: use state (node, stops_used). Process with priority queue.
Alternatively: Bellman-Ford with k iterations is simpler and guaranteed correct.

PATTERN RECOGNITION PROCESS:
  1. Weighted directed graph ✓
  2. Shortest path with constraint (at most k stops) ✓
  3. Non-negative weights ✓
  → Modified Dijkstra with state (cost, node, stops) OR Bellman-Ford k iterations.

VISUAL WALKTHROUGH:
  n=4, src=0, dst=2, k=1
  Available paths with ≤1 stop:
  0→2 (direct, k=0 stops): price=500.
  0→1→2 (1 stop, k=1): price=200.
  Answer: 200 ✓

  Modified Dijkstra with state (cost, node, stopsUsed):
  Heap=[(0,0,0)]. dist[node][stops]=min cost.
  Pop (0,0,0): From 0: push(100,1,1), push(500,2,1).
  Pop (100,1,1): From 1: 1+1=2 stops > k+1? k=1, so max stops in heap =k+1=2? 
  Actually model: stops = edges used. k stops = k+1 cities = k edges.
  Push (200,2,2). 2 ≤ k+1=2 → valid.
  Pop (200,2,2): node 2 = destination. Return 200 ✓.`,
        ascii: `  Flights: 0→1(100), 1→2(100), 2→3(100), 0→2(500)
  src=0, dst=2, k=1

  With k=1 stops allowed (at most 1 intermediate city):
  Path 0→2:     price=500, stops=0 ✓
  Path 0→1→2:   price=200, stops=1 ✓ ← CHEAPER
  Path 0→1→2→3→2: stops=3 > k=1 ✗

  Answer: 200

  Bellman-Ford k iterations:
  dist array relaxed k+1 times.
  After pass 1 (at most 1 edge): dist[1]=100, dist[2]=500.
  After pass 2 (at most 2 edges): dist[2]=min(500, 100+100)=200.
  Answer: dist[dst]=200 ✓`,
      },
      {
        name: '8b. Pseudocode — Cheapest Flights K Stops',
        body: `COMPLEXITY (Bellman-Ford approach):
  Time: O(k × E), Space O(V)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE (Bellman-Ford with k iterations):

function findCheapestPrice(n, flights, src, dst, k):
    dist = array of infinity, size n
    dist[src] = 0

    // Relax edges k+1 times (k stops = k+1 edges)
    for i from 0 to k:
        temp = copy of dist   // use previous iteration's distances

        for each [u, v, w] in flights:
            if temp[u] != infinity AND temp[u] + w < dist[v]:
                dist[v] = temp[u] + w   // relax using only prev iteration

    if dist[dst] == infinity: return -1
    return dist[dst]

NOTE: Using 'temp' (previous iteration copy) ensures we only count paths
with exactly (i+1) edges in iteration i.
Without temp: Bellman-Ford might use paths with more than k stops.`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Path with Maximum Probability
Difficulty: Easy-Medium
Why this pattern applies: Maximize probability of reaching destination. "Probability" is multiplicative — use Dijkstra with max-heap. dist[v] = max(dist[u] * probability(u,v)).
Hint: Max-heap Dijkstra. dist[src]=1.0, others=0.0. Relax by multiplication. Pop maximum probability first.

Problem 2 — Find the City with the Smallest Number of Neighbors Within Threshold
Difficulty: Easy-Medium
Why this pattern applies: Run Dijkstra from every city. For each city, count reachable cities within distance threshold. Return the city with fewest reachable (ties broken by highest city index).
Hint: Run Dijkstra from each of n cities. Count neighbors with dist ≤ threshold. Find min count (prefer highest index on tie).

MEDIUM:

Problem 1 — Swim in Rising Water
Difficulty: Medium
Why this pattern applies: Grid where each cell has a "water level." Find path from (0,0) to (n-1,n-1) minimizing the MAXIMUM water level encountered. Modified Dijkstra with max-cost metric.
Hint: Dijkstra where dist[r][c] = minimum of (maximum cell value on path from 0,0 to r,c). Heap ordered by max-value-so-far, not sum.

Problem 2 — Shortest Path in a Grid with Obstacles Elimination
Difficulty: Medium-Hard
Why this pattern applies: Shortest path in grid where you can eliminate at most k obstacles. State = (row, col, eliminations_left). BFS/Dijkstra on this 3D state space.
Hint: BFS (all moves cost 1) with state (r, c, k). Use visited[r][c][k] to avoid revisiting same state with same or fewer remaining eliminations.

HARD:

Problem 1 — Minimum Cost to Make at Least One Valid Path in a Grid
Difficulty: Hard
Why this pattern applies: Grid with directed arrows (cost 0 to follow, cost 1 to change). Modified Dijkstra: 0-cost edges when following arrow, 1-cost when changing. Use 0-1 BFS (deque).
Hint: 0-1 BFS: use a deque. If moving in arrow's direction → cost 0, push to front. Else cost 1, push to back. This optimizes Dijkstra for binary-cost graphs.

Problem 2 — Find the Safest Path in a Grid
Difficulty: Hard
Why this pattern applies: Multi-source BFS from all thieves to compute safeness of each cell. Then Dijkstra/binary search to find path maximizing minimum safeness.
Hint: Multi-source BFS from all thieves to get dist_to_thief for each cell. Binary search on minimum safeness + BFS to check reachability. Or modified Dijkstra with max-min objective.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — DIJKSTRA'S ALGORITHM

Pattern Purpose:
  Find shortest paths from a single source to all nodes in a weighted graph with NON-NEGATIVE edge weights using a greedy min-heap approach.

Recognition Clues:
  • Weighted graph with non-negative edges
  • "Minimum cost / distance / time" from source
  • Single-source shortest path
  • Grid/graph with weighted cells or edges

Common Use Cases:
  • Network Delay Time
  • Path with Minimum Effort
  • Shortest Path in Weighted Graph
  • Cheapest Flights (modified)
  • Path with Maximum Probability (max-heap variant)
  • Swim in Rising Water

Complexity:
  Time:  O((V + E) log V) with binary heap
  Space: O(V + E)

Key Takeaways:
  1. MIN-HEAP: always process the node with current smallest distance first (greedy correctness)
  2. SKIP IF VISITED: when popping, check if already visited — skip to avoid stale heap entries
  3. RELAXATION: if dist[u]+w < dist[v]: update dist[v] and push (dist[v],v) to heap
  4. NO NEGATIVE EDGES: Dijkstra requires non-negative weights; use Bellman-Ford for negatives
  5. MODIFIED OBJECTIVE: can change "min sum" to "min max" (effort), "max product" (probability), etc.`,
      },
    ],
  },

  // ============================================================
  // 22. DP — 1D
  // ============================================================
  pat_dp_1d: {
    title: 'DP — 1D',
    why: '1D Dynamic Programming transforms exponential recursive problems into O(n) linear ones by storing previously computed subproblem results in a 1D array. It underlies Fibonacci, climbing stairs, house robber, coin change, and countless other interview problems.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS 1D DYNAMIC PROGRAMMING?
Dynamic Programming solves problems by breaking them into overlapping subproblems and storing results so each subproblem is computed only once. In 1D DP, the subproblems are indexed by a single integer (usually "first i elements" or "problem of size i"), and results are stored in a 1D array.

WHY DOES IT EXIST?
Many problems have exponential naive recursion because subproblems overlap — the same sub-calculation happens again and again. Storing results (memoization) or building from smaller to larger (tabulation) converts O(2^n) recursive calls to O(n) computations.

THE TWO APPROACHES:
  TOP-DOWN (Memoization): Write the recursion naturally, add a cache.
    If already computed → return cached. Else compute, cache, return.
  
  BOTTOM-UP (Tabulation): Build from base cases up, iterating 1..n.
    dp[0] = base case. dp[1] = next case. ... dp[n] = answer.
    Usually preferred in interviews (no recursion stack, cleaner).

WHAT PROBLEM DOES IT SOLVE?
  • Fibonacci / Climbing Stairs (how many ways)
  • House Robber (maximize sum without adjacent)
  • Coin Change (minimum coins to reach amount)
  • Maximum Subarray (Kadane's algorithm)
  • Jump Game (can you reach the end?)
  • Decode Ways (number of decodings)
  • Perfect Squares (min squares summing to n)

REAL-WORLD ANALOGY:
Climbing stairs: to reach step 10, you came from step 9 or step 8. To know how many ways to reach step 10, you need ways(9) + ways(8). DP just stores these values instead of recomputing them. Like keeping notes while solving — don't re-derive something you already know.`,
        ascii: `Fibonacci Without DP (exponential):
  fib(5) calls fib(4) and fib(3).
  fib(4) calls fib(3) again. fib(3) computed TWICE!
  Total unique subproblems: 5. But total calls: 2^5 = 32.

Fibonacci With DP (linear):
  dp = [0, 1, _, _, _, _]
  dp[2] = dp[1]+dp[0] = 1
  dp[3] = dp[2]+dp[1] = 2
  dp[4] = dp[3]+dp[2] = 3
  dp[5] = dp[4]+dp[3] = 5
  Each subproblem computed ONCE. 5 computations total.`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "How many ways to..." (counting)
  • "Maximum/minimum value using/of first i elements"
  • "Can you reach..." (feasibility)
  • Overlapping subproblems (same calculation repeated)
  • Optimal substructure (optimal of n built from optima of smaller)
  • Problem decomposes into "use element i" vs "skip element i"

TYPICAL PROBLEM STATEMENTS:
  • "Number of ways to climb n stairs (1 or 2 steps at a time)"
  • "Maximum amount you can rob from houses without robbing adjacent"
  • "Minimum number of coins to make amount"
  • "Maximum subarray sum"
  • "Can you jump from first to last index?"
  • "Number of ways to decode a digit string"
  • "Minimum perfect squares summing to n"

KEYWORDS:
  ways, minimum, maximum, count, reach, rob, climb, coins, decode,
  subproblem, recurrence, memoization, tabulation

IDENTIFYING THE RECURRENCE RELATION:
  The key step: "How does dp[i] relate to dp[i-1], dp[i-2], etc.?"
  • Climbing stairs: dp[i] = dp[i-1] + dp[i-2] (came from i-1 or i-2)
  • House robber: dp[i] = max(dp[i-1], dp[i-2]+nums[i]) (skip or rob)
  • Coin change: dp[i] = 1 + min(dp[i-coin] for each coin)

WHEN NOT TO USE 1D DP:
  ✗ Need to compare two sequences (use 2D DP)
  ✗ Grid/matrix problems (use 2D DP)
  ✗ Greedy works (e.g., always take the coin that gets closest)`,
      },
      {
        name: '3. Core Idea',
        body: `THE FOUR-STEP DP PROCESS:
  1. DEFINE STATE: What does dp[i] represent?
     e.g., dp[i] = max rob amount from first i houses.
  
  2. RECURRENCE RELATION: How to compute dp[i] from smaller subproblems?
     e.g., dp[i] = max(dp[i-1], dp[i-2] + nums[i])
  
  3. BASE CASES: What are the known initial values?
     e.g., dp[0]=0 (no houses), dp[1]=nums[0] (one house).
  
  4. FILL ORDER: Usually left to right (dp[0], dp[1], ..., dp[n]).

SPACE OPTIMIZATION:
  Many 1D DP problems only look back 1 or 2 steps.
  Instead of array: maintain just prev1 and prev2 variables. O(1) space!
  This is called "rolling array" or "space-optimized DP."

THE CHOICE: SKIP or USE:
  Most 1D DP problems boil down to: "for element i, do we skip it or use it?"
  Skip: dp[i] = dp[i-1] (same as without this element)
  Use: dp[i] = dp[i-k] + f(i) (use this element and best without it)
  Take the max or min of both choices.`,
        ascii: `House Robber DP Table:

  nums = [2, 7, 9, 3, 1]
  
  dp[0] = 2   (can only rob house 0)
  dp[1] = max(dp[0], nums[1]) = max(2,7) = 7   (skip house 0, rob house 1)
  dp[2] = max(dp[1], dp[0]+nums[2]) = max(7, 2+9) = 11
  dp[3] = max(dp[2], dp[1]+nums[3]) = max(11, 7+3) = 11
  dp[4] = max(dp[3], dp[2]+nums[4]) = max(11, 11+1) = 12

  Answer: dp[4] = 12

Space optimization: only need prev2 and prev1:
  prev2=2, prev1=7
  curr = max(7, 2+9)=11. prev2=7, prev1=11.
  curr = max(11,7+3)=11. prev2=11, prev1=11.
  curr = max(11,11+1)=12 → answer=12. O(1) space!`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Coin Change
coins=[1,5,11], amount=15. Find minimum coins.

State: dp[i] = minimum coins needed to make amount i.
Base: dp[0] = 0 (0 coins for amount 0).
Recurrence: dp[i] = 1 + min(dp[i-c] for each coin c where i-c ≥ 0).
Initial: dp[1..15] = infinity.

dp[1]: coins 1→dp[0]+1=1. Min=1.
dp[2]: coin 1→dp[1]+1=2. Min=2.
dp[3]: coin 1→dp[2]+1=3. Min=3.
dp[4]: coin 1→3+1=4. Min=4.
dp[5]: coin 1→4+1=5. coin 5→dp[0]+1=1. Min=1!
dp[6]: coin 1→dp[5]+1=2. coin 5→dp[1]+1=2. Min=2.
dp[10]: coin 1→dp[9]+1=... coin 5→dp[5]+1=2. coin 10? No coin 10. Min=2.
dp[11]: coin 1→dp[10]+1=3. coin 5→dp[6]+1=3. coin 11→dp[0]+1=1. Min=1!
dp[15]: coin 1→dp[14]+1. coin 5→dp[10]+1=3. coin 11→dp[4]+1=5. Min=3!
Answer: dp[15] = 3 (coins: 11+1+1+1+1? No: 5+5+5=15. Min=3 with three 5s.)`,
        ascii: `Diagram 1 — Coin Change DP Table:

  coins=[1,5,11], amount=15
  
  i:   0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15
  dp:  0  1  2  3  4  1  2  3  4  5  2  1  2  3  4  3
                               ↑            ↑           ↑
                           5=1coin      11=1coin    15=3coins(5+5+5)

Diagram 2 — Climbing Stairs Decision Tree vs DP:

  n=4 stairs (1 or 2 steps)
  
  Recursive (exponential):      DP (linear):
  ways(4) = ways(3)+ways(2)    dp[0]=1, dp[1]=1
  ways(3) = ways(2)+ways(1)    dp[2]=dp[1]+dp[0]=2
  ways(2) = ways(1)+ways(0)    dp[3]=dp[2]+dp[1]=3
  ↑ ways(2) computed 3 times!  dp[4]=dp[3]+dp[2]=5

  DP: each value computed once. Answer=5.

Diagram 3 — Recurrence Patterns in 1D DP:

  PATTERN        RECURRENCE
  Fibonacci:     dp[i] = dp[i-1] + dp[i-2]
  Stairs (k):    dp[i] = sum(dp[i-j] for j in 1..k)
  House Robber:  dp[i] = max(dp[i-1], dp[i-2]+nums[i])
  Coin Change:   dp[i] = 1+min(dp[i-c] for c in coins)
  Jump Game:     dp[i] = any(dp[j] and j+nums[j]>=i for j<i)`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n) for most basic 1D DP
  We compute dp[0], dp[1], ..., dp[n] — n+1 values.
  Each computation looks back a constant number of steps → O(1) per step.
  Total: O(n).
  
  Coin Change is O(n × number_of_coins) because each dp[i] checks all coins.
  Jump Game variants may be O(n × max_jump).

SPACE COMPLEXITY:
  Full dp array: O(n).
  Space-optimized (only prev 1-2 values): O(1).

MEMOIZATION (Top-Down) vs TABULATION (Bottom-Up):
  Both compute the same dp values.
  Memoization: only computes subproblems that are actually needed.
  Tabulation: always computes all subproblems bottom-up.
  For full problems (all subproblems needed): tabulation is cleaner.
  For sparse subproblems: memoization can be more efficient.

WITHOUT DP (recursion): O(2^n) for fibonacci-style, O(n^k) for others.
WITH DP: O(n × look-back-range).`,
      },
      {
        name: '6. Solved Easy — Climbing Stairs',
        body: `PROBLEM STATEMENT:
You can climb 1 or 2 steps at a time. How many distinct ways can you climb to the nth step?
Example: n=3 → 3 ways: (1,1,1), (1,2), (2,1).

WHY THIS PATTERN FITS:
To reach step n, you came from step n-1 (took 1 step) or step n-2 (took 2 steps). Total ways = ways(n-1) + ways(n-2). Fibonacci pattern — classic 1D DP.

PATTERN RECOGNITION PROCESS:
  1. "How many ways" ✓
  2. Current state depends on previous states ✓
  3. Overlapping subproblems ✓
  → 1D DP. dp[i] = dp[i-1] + dp[i-2].

VISUAL WALKTHROUGH:
  n=5.
  dp[1]=1, dp[2]=2.
  dp[3]=dp[2]+dp[1]=3.
  dp[4]=dp[3]+dp[2]=5.
  dp[5]=dp[4]+dp[3]=8.
  Answer: 8.`,
        ascii: `  n:    1  2  3  4  5
  dp:   1  2  3  5  8

  dp[i] = dp[i-1] + dp[i-2]  ← Fibonacci sequence!

  Why:
  To reach step 3:
    - From step 2 (ways(2)=2 ways): then take 1 step.
    - From step 1 (ways(1)=1 way): then take 2 steps.
  Total = 2+1 = 3 ✓`,
      },
      {
        name: '6b. Pseudocode — Climbing Stairs',
        body: `DRY RUN: n=4
  dp[1]=1, dp[2]=2.
  dp[3]=2+1=3. dp[4]=3+2=5. Answer=5.
  
  Ways: (1,1,1,1),(1,1,2),(1,2,1),(2,1,1),(2,2). Count=5 ✓

COMPLEXITY: Time O(n), Space O(1) with optimization

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function climbStairs(n):
    if n <= 2: return n

    prev2 = 1   // dp[1]
    prev1 = 2   // dp[2]

    for i from 3 to n:
        curr  = prev1 + prev2   // dp[i] = dp[i-1] + dp[i-2]
        prev2 = prev1
        prev1 = curr

    return prev1`,
      },
      {
        name: '7. Solved Medium — House Robber',
        body: `PROBLEM STATEMENT:
Given an array of non-negative integers representing money in houses, return the maximum amount you can rob without robbing two adjacent houses.
Example: nums=[2,7,9,3,1] → 12 (rob houses 0,2,4: 2+9+1=12)

WHY THIS PATTERN FITS:
For each house, decide: rob it (get nums[i] + best of first i-2 houses) or skip it (take best of first i-1 houses). Optimal substructure + overlapping subproblems → DP.

PATTERN RECOGNITION PROCESS:
  1. Maximize sum with constraint (no adjacent) ✓
  2. dp[i] = best of rob or skip ✓
  3. Overlapping subproblems ✓
  → dp[i] = max(dp[i-1], dp[i-2]+nums[i]).

VISUAL WALKTHROUGH:
  nums=[2,7,9,3,1]
  dp[0]=2. dp[1]=max(2,7)=7. dp[2]=max(7,2+9)=11. dp[3]=max(11,7+3)=11. dp[4]=max(11,11+1)=12.
  Answer: 12.`,
        ascii: `  nums: [2,  7,  9,  3,  1]
  idx:    0   1   2   3   4

  dp[0] = 2      (rob house 0)
  dp[1] = 7      (rob house 1, better than house 0)
  dp[2] = 11     (rob 0+2: 2+9=11 > skip to get 7)
  dp[3] = 11     (rob 1+3: 7+3=10 < 11, so skip)
  dp[4] = 12     (rob 2+4: 11+1=12 > 11)

  Optimal: rob indices 0(2), 2(9), 4(1) = 12 ✓`,
      },
      {
        name: '7b. Pseudocode — House Robber',
        body: `DRY RUN: nums=[1,2,3,1]
  dp[0]=1, dp[1]=max(1,2)=2.
  dp[2]=max(2,1+3)=4.
  dp[3]=max(4,2+1)=4.
  Answer=4 ✓ (rob houses 0 and 2: 1+3=4)

COMPLEXITY: Time O(n), Space O(1) with optimization

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function rob(nums):
    n = length(nums)
    if n == 1: return nums[0]

    prev2 = nums[0]              // dp[i-2]
    prev1 = max(nums[0], nums[1]) // dp[i-1]

    for i from 2 to n-1:
        curr  = max(prev1, prev2 + nums[i])
        prev2 = prev1
        prev1 = curr

    return prev1`,
      },
      {
        name: '8. Solved Hard — Decode Ways',
        body: `PROBLEM STATEMENT:
A string of digits can be decoded as: 1→'A', 2→'B', ..., 26→'Z'. Given a string s, return the number of ways to decode it.
Example: "226" → 3 ([2,2,6],[22,6],[2,26])
Example: "06" → 0 (leading zero is invalid)

WHY THIS PATTERN FITS:
dp[i] = number of ways to decode s[0..i-1]. To compute dp[i]:
  1. If s[i-1] is a valid single digit (1-9): add dp[i-1].
  2. If s[i-2..i-1] forms a valid two-digit number (10-26): add dp[i-2].

PATTERN RECOGNITION PROCESS:
  1. Counting ways ✓
  2. Each decision: decode as 1 char or 2 chars ✓
  3. Current state depends on previous 1-2 states ✓
  → 1D DP. dp[i] = ways to decode first i characters.

VISUAL WALKTHROUGH:
  s="226"
  dp[0]=1 (empty string: 1 way), dp[1]=1 (s[0]='2': 1 way).
  
  i=2 (s[1]='2'):
    Single '2' is valid (1-9) → add dp[1]=1.
    Two-digit s[0..1]='22' is valid (10-26) → add dp[0]=1.
    dp[2] = 2.
  
  i=3 (s[2]='6'):
    Single '6' is valid → add dp[2]=2.
    Two-digit s[1..2]='26' is valid (10-26) → add dp[1]=1.
    dp[3] = 3.
  
  Answer: dp[3] = 3 ✓`,
        ascii: `s = "2  2  6"
      0  1  2   (indices)

  dp[0] = 1   (base: empty prefix)
  dp[1] = 1   ('2' valid single digit)

  dp[2]: s[1]='2'(valid) → +dp[1]=1. s[0..1]='22'(valid,10-26) → +dp[0]=1. dp[2]=2.
  dp[3]: s[2]='6'(valid) → +dp[2]=2. s[1..2]='26'(valid) → +dp[1]=1. dp[3]=3.

  Edge cases:
  "0X": s[i-1]='0' → single '0' is INVALID. Only valid as second digit of 10,20.
  "30": s[i-2..i-1]='30' > 26 → INVALID two-digit.
  "100": s[2]='0' invalid single. s[1..2]='00' invalid two. dp[3]=0 → 0 ways.`,
      },
      {
        name: '8b. Pseudocode — Decode Ways',
        body: `DRY RUN: s="12"
  dp[0]=1, dp[1]=1 (s[0]='1' valid).
  i=2: s[1]='2' valid single → +dp[1]=1. s[0..1]='12' valid (10-26) → +dp[0]=1. dp[2]=2.
  Answer=2: ["1","2"] and ["12"] ✓

  s="30":
  dp[0]=1, dp[1]=1 (s[0]='3' valid).
  i=2: s[1]='0' INVALID single (0 alone). s[0..1]='30' > 26 INVALID. dp[2]=0.
  Answer=0 ✓

COMPLEXITY: Time O(n), Space O(1) with optimization

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function numDecodings(s):
    n = length(s)
    if s[0] == '0': return 0

    prev2 = 1   // dp[0]
    prev1 = 1   // dp[1] (s[0] is valid since we checked above)

    for i from 2 to n:
        curr = 0
        // One-digit decode: s[i-1] is '1'-'9'
        if s[i-1] != '0':
            curr += prev1

        // Two-digit decode: s[i-2..i-1] is 10-26
        twoDigit = parseInt(s[i-2..i-1])
        if 10 <= twoDigit <= 26:
            curr += prev2

        prev2 = prev1
        prev1 = curr

    return prev1`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Fibonacci Number
Difficulty: Easy
Why this pattern applies: Direct Fibonacci — fib(n) = fib(n-1)+fib(n-2). Pure 1D DP with space optimization to O(1).
Hint: Maintain two variables (a, b). Each step: a,b = b, a+b. Return b after n iterations.

Problem 2 — Min Cost Climbing Stairs
Difficulty: Easy
Why this pattern applies: Each stair has a cost. dp[i] = min cost to reach step i. dp[i] = min(dp[i-1]+cost[i-1], dp[i-2]+cost[i-2]). Reach top from last or second-to-last step.
Hint: dp[i] = min(dp[i-1]+cost[i-1], dp[i-2]+cost[i-2]). Base: dp[0]=0, dp[1]=0. Answer: dp[n].

MEDIUM:

Problem 1 — Coin Change
Difficulty: Medium
Why this pattern applies: Minimum coins for amount. dp[i] = 1+min(dp[i-c] for each coin c). Build from amount 0 to target. Classic unbounded knapsack variant.
Hint: Initialize dp[0]=0, dp[1..amount]=∞. For each amount i, try each coin c: if i-c≥0 and dp[i-c]≠∞: dp[i]=min(dp[i], dp[i-c]+1).

Problem 2 — Maximum Product Subarray
Difficulty: Medium
Why this pattern applies: Track both max and min product at each position (because a negative × negative = positive). dp_max[i] and dp_min[i] update simultaneously.
Hint: Maintain maxProd and minProd. For each element: newMax=max(num, maxProd×num, minProd×num). newMin=min(num, maxProd×num, minProd×num). Track global max.

HARD:

Problem 1 — Jump Game II (Minimum Jumps)
Difficulty: Hard (Medium)
Why this pattern applies: dp[i] = minimum jumps to reach index i. dp[i] = 1 + min(dp[j] for j where j+nums[j]≥i). Or use greedy O(n) which is better.
Hint: Greedy is more efficient: track current window and farthest reach. When reaching end of current window, increment jumps.

Problem 2 — Perfect Squares
Difficulty: Hard (Medium)
Why this pattern applies: Minimum perfect squares summing to n. dp[i] = 1+min(dp[i-j²] for all j² ≤ i). BFS approach (levels) also works.
Hint: dp[0]=0. For each i: dp[i]=min(dp[i-j*j]+1 for all j where j*j≤i). Classic unbounded DP.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — DP 1D

Pattern Purpose:
  Transform exponential recursion into linear time by storing subproblem results in a 1D array, with each entry computed from a small number of previous entries.

Recognition Clues:
  • "How many ways..." (counting)
  • "Minimum/maximum using first i elements"
  • Overlapping subproblems
  • "Skip or use" decision at each step
  • Optimal substructure

Common Use Cases:
  • Climbing Stairs / Fibonacci
  • House Robber
  • Coin Change
  • Maximum Subarray (Kadane's)
  • Jump Game
  • Decode Ways
  • Perfect Squares

Complexity:
  Time:  O(n) to O(n×k) depending on look-back range
  Space: O(n) full array, O(1) with rolling variables

Key Takeaways:
  1. FOUR STEPS: Define state → Recurrence → Base cases → Fill order
  2. STATE DEFINITION: "dp[i] = answer for problem of size i (first i elements)"
  3. RECURRENCE: express dp[i] in terms of dp[i-1], dp[i-2], etc.
  4. SPACE OPTIMIZATION: if recurrence looks back ≤ k steps, use k variables instead of full array
  5. TOP-DOWN vs BOTTOM-UP: both are equivalent; bottom-up (tabulation) is usually preferred for cleaner code`,
      },
    ],
  },

  // ============================================================
  // 23. DP — 2D GRID
  // ============================================================
  pat_dp_2d: {
    title: 'DP — 2D Grid',
    why: '2D Grid DP extends 1D DP to problems on matrices. It handles paths through grids, robot navigation, number of paths with obstacles, and edit distance. The 2D table stores subproblem answers for all (i,j) positions.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS 2D GRID DP?
In 2D Grid DP, the state is a pair (i, j) representing "answer for the subproblem involving the first i rows and j columns." The DP table dp[i][j] is filled based on values from dp[i-1][j], dp[i][j-1], or dp[i-1][j-1] — neighbors above, left, or diagonal.

WHY DOES IT EXIST?
Grid problems often have naturally 2D structure: a robot at position (i,j) can move to (i+1,j) or (i,j+1). Without DP, we'd enumerate all paths — exponential. The 2D DP table stores the answer for every subgrid, enabling O(m×n) solutions.

WHAT PROBLEM DOES IT SOLVE?
  • Number of unique paths in a grid (no obstacles)
  • Number of paths with obstacles
  • Minimum path sum in a grid
  • Edit distance between two strings
  • Longest Common Subsequence (dp is 2D on lengths)
  • Maximum rectangle in binary matrix
  • Cherry Pickup (DP on two paths simultaneously)

REAL-WORLD ANALOGY:
Robot navigation: a robot at top-left wants to reach bottom-right, moving only right or down. To count paths to cell (i,j): paths from (i-1,j) + paths from (i,j-1). Build a table from top-left to bottom-right. Each cell stores "how many ways to reach me" — this IS 2D DP.`,
        ascii: `Unique Paths — 3×3 Grid:

  Start: dp[0][j]=1 (only one way to reach any cell in row 0 — go right)
         dp[i][0]=1 (only one way to reach any cell in col 0 — go down)

  dp[i][j] = dp[i-1][j] + dp[i][j-1]  (came from above or from left)

  Grid:
  1  1  1
  1  2  3
  1  3  6

  dp[2][2] = 6 unique paths from top-left to bottom-right ✓

Min Path Sum:
  Grid:   dp table:
  1 3 1   1  4  5
  1 5 1   2  7  6
  4 2 1   6  8  7

  dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])
  Answer: dp[2][2] = 7 (path: 1→3→1→1→1)`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • Grid/matrix with "move right or down" or 4-directional movement
  • "Number of paths" from one corner to another
  • "Minimum cost path" through a grid
  • Comparing two strings character by character (edit distance, LCS)
  • "Maximum rectangle" in binary matrix
  • "Fill a 2D table" where each cell depends on neighbors

TYPICAL PROBLEM STATEMENTS:
  • "Count unique paths from top-left to bottom-right"
  • "Minimum path sum from top-left to bottom-right"
  • "Edit distance between two strings"
  • "Longest common subsequence of two strings"
  • "Triangle: minimum path sum from top to bottom"
  • "Maximal square of 1s in binary matrix"
  • "Dungeon game: minimum initial health to reach bottom-right"

KEYWORDS:
  grid, matrix, paths, top-left, bottom-right, edit distance, LCS,
  minimum path, obstacle, rectangle, triangle, 2D table

WHEN NOT TO USE:
  ✗ Single string or 1D array (use 1D DP)
  ✗ Unweighted shortest path in grid (use BFS)
  ✗ Problem has cyclic dependencies (can't fill DP table in order)`,
      },
      {
        name: '3. Core Idea',
        body: `THE 2D DP TABLE:
  dp[i][j] represents the answer for some subproblem on "the first i rows and j columns."
  
  FILL ORDER: usually top-to-bottom, left-to-right.
  Each cell's value depends only on cells already filled (above and/or left).

COMMON RECURRENCES:
  Unique Paths: dp[i][j] = dp[i-1][j] + dp[i][j-1]
  Min Path Sum: dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])
  Edit Distance:
    if s1[i]==s2[j]: dp[i][j] = dp[i-1][j-1] (no operation needed)
    else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
                          (delete, insert, replace)
  Maximal Square: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) if matrix[i][j]=='1'

SPACE OPTIMIZATION:
  Many 2D DP problems only need the previous ROW.
  Use rolling array: instead of m×n, use 2×n (two rows).
  Further: for "only depends on left and diagonal," a single 1D array works.`,
        ascii: `Edit Distance State Transitions:

  s1 = "horse", s2 = "ros"

  dp[i][j] = edit distance between s1[0..i-1] and s2[0..j-1]

  Base: dp[0][j] = j (insert j chars). dp[i][0] = i (delete i chars).

  Fill:    ""  r  o  s
       ""  0   1  2  3
       h   1   1  2  3
       o   2   2  1  2
       r   3   2  2  2
       s   4   3  3  2
       e   5   4  4  3

  dp[5][3] = 3 (horse→ros needs 3 operations) ✓`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Minimum Path Sum
grid=[[1,3,1],[1,5,1],[4,2,1]]

State: dp[i][j] = min path sum from (0,0) to (i,j), moving only right or down.

Initialize: dp[0][0] = grid[0][0] = 1.
First row (can only come from left):
  dp[0][1] = dp[0][0]+grid[0][1] = 1+3 = 4.
  dp[0][2] = dp[0][1]+grid[0][2] = 4+1 = 5.
First col (can only come from above):
  dp[1][0] = dp[0][0]+grid[1][0] = 1+1 = 2.
  dp[2][0] = dp[1][0]+grid[2][0] = 2+4 = 6.

Fill rest:
  dp[1][1] = grid[1][1]+min(dp[0][1],dp[1][0]) = 5+min(4,2) = 7.
  dp[1][2] = grid[1][2]+min(dp[0][2],dp[1][1]) = 1+min(5,7) = 6.
  dp[2][1] = grid[2][1]+min(dp[1][1],dp[2][0]) = 2+min(7,6) = 8.
  dp[2][2] = grid[2][2]+min(dp[1][2],dp[2][1]) = 1+min(6,8) = 7.

Answer: dp[2][2] = 7 (path: 1→1→1→1→1→1? No: 1→3→1→1→1 = 7 ✓)`,
        ascii: `Diagram 1 — Path Table Filling:

  grid:  1  3  1       dp:   1  4  5
         1  5  1             2  7  6
         4  2  1             6  8  7

  Best path: 1→1→5→1→1? = 9. Or 1→3→1→1→1 = 7 ✓
  dp[i][j] always holds the minimum path sum to reach (i,j).

Diagram 2 — Edit Distance Fill:

  s1="ab", s2="bc"

       ""  b  c
  ""   0   1  2
  a    1   1  2
  b    2   1  2

  dp[2][2]=2: "ab"→"bc" = delete 'a', replace 'a'... actually:
  "ab" → "b" (delete a) → "bc" (replace b with c? No: add c) → wait.
  Ops: delete 'a' → "b", insert 'c' → "bc". 2 ops ✓

Diagram 3 — Maximal Square:

  matrix:  0  1  1
           1  1  1
           1  1  1

  dp[i][j] = side length of largest square with (i,j) as bottom-right corner
  
  dp[1][1]=min(dp[0][0],dp[0][1],dp[1][0])+1 = min(0,1,1)+1=1
  dp[1][2]=min(dp[0][1],dp[0][2],dp[1][1])+1 = min(1,1,1)+1=2
  dp[2][2]=min(dp[1][1],dp[1][2],dp[2][1])+1 = min(1,2,1)+1=2
  Max side=2, Max area=4`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(m × n)
  Fill the dp table row by row, column by column. Each cell: O(1) computation.
  For grid of m rows and n columns: O(m × n).
  Edit distance (strings of length m and n): O(m × n).
  Unique paths: O(m × n).

SPACE COMPLEXITY:
  Full 2D table: O(m × n).
  Space-optimized (single row): O(n) — if recurrence only uses dp[i-1][j] and dp[i][j-1].
  Edit distance: O(min(m,n)) with rolling array optimization.

ROLLING ARRAY TRICK:
  If dp[i][j] only depends on dp[i-1][j] and dp[i][j-1]:
  We only need the current row and previous row.
  Use two 1D arrays, alternating.
  Further for edit distance: even 1 row is sufficient with careful in-place updates.

COMPARISON:
  Unique Paths brute force: O(2^(m+n)) (exponential path counting).
  2D DP: O(m×n). Massive improvement.`,
      },
      {
        name: '6. Solved Easy — Unique Paths',
        body: `PROBLEM STATEMENT:
A robot is at the top-left of an m×n grid and wants to reach the bottom-right. The robot can only move right or down. How many unique paths are there?
Example: m=3, n=7 → 28.

WHY THIS PATTERN FITS:
Classic 2D DP. dp[i][j] = ways to reach (i,j). First row and column = 1 (only one way). For rest: dp[i][j] = dp[i-1][j] + dp[i][j-1].

PATTERN RECOGNITION PROCESS:
  1. Grid with restricted movement ✓
  2. Count paths ✓
  3. dp[i][j] depends on neighbors above and left ✓
  → 2D DP.

VISUAL WALKTHROUGH: (3×3 grid)
  dp =
  1  1  1
  1  2  3
  1  3  6
  dp[2][2] = 6 paths ✓`,
        ascii: `  m=3, n=3 grid (rows × cols):

  dp table filled left-to-right, top-to-bottom:

  1  1  1     ← first row: all 1s (only path: go right)
  1  2  3     ← dp[1][1]=dp[0][1]+dp[1][0]=1+1=2
  1  3  6     ← dp[2][2]=dp[1][2]+dp[2][1]=3+3=6

  Answer: dp[2][2] = 6 ✓`,
      },
      {
        name: '6b. Pseudocode — Unique Paths',
        body: `DRY RUN: m=2, n=3
  dp=[[1,1,1],[1,2,3]]
  dp[1][1]=dp[0][1]+dp[1][0]=1+1=2.
  dp[1][2]=dp[0][2]+dp[1][1]=1+2=3.
  Answer=3 ✓ (RRD, RDR, DRR)

COMPLEXITY: Time O(m×n), Space O(n) with optimization

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function uniquePaths(m, n):
    dp = 1D array of size n, all initialized to 1
    // dp[j] represents current row's path count

    for i from 1 to m-1:   // for each row below first
        for j from 1 to n-1:
            dp[j] += dp[j-1]   // dp[j](current row) = dp[j](prev row) + dp[j-1](same row)
            // dp[j] before update = dp[i-1][j]; dp[j-1] after update = dp[i][j-1]

    return dp[n-1]`,
      },
      {
        name: '7. Solved Medium — Edit Distance',
        body: `PROBLEM STATEMENT:
Given two strings word1 and word2, return the minimum number of operations (insert, delete, replace) to convert word1 to word2.
Example: word1="horse", word2="ros" → 3.
Operations: horse→rorse(replace h→r)→rose(delete r)→ros(delete e) = 3.

WHY THIS PATTERN FITS:
Classic 2D DP on two strings. dp[i][j] = edit distance between word1[0..i-1] and word2[0..j-1]. Each dp[i][j] depends on dp[i-1][j-1], dp[i-1][j], dp[i][j-1].

PATTERN RECOGNITION PROCESS:
  1. Two strings, comparing character by character ✓
  2. Minimum operations ✓
  3. dp[i][j] = edit dist for substrings ✓
  → 2D DP on lengths of the two strings.

VISUAL WALKTHROUGH: (shown in section 3 and 4)
  horse → ros. dp[5][3] = 3 ✓`,
        ascii: `State: dp[i][j] = edit dist between word1[0..i-1] and word2[0..j-1]

  Base: dp[0][j] = j (delete all j chars of word2, or insert j chars)
        dp[i][0] = i (delete all i chars of word1)

  Recurrence:
  if word1[i-1] == word2[j-1]:
    dp[i][j] = dp[i-1][j-1]   (no operation needed)
  else:
    dp[i][j] = 1 + min(
      dp[i-1][j],    // delete from word1
      dp[i][j-1],    // insert into word1
      dp[i-1][j-1]   // replace in word1
    )`,
      },
      {
        name: '7b. Pseudocode — Edit Distance',
        body: `DRY RUN: word1="ab", word2="a"
  dp[0][0]=0, dp[0][1]=1. dp[1][0]=1, dp[2][0]=2.
  dp[1][1]: 'a'=='a' → dp[0][0]=0.
  dp[2][1]: 'b'!='a' → 1+min(dp[1][1]=0, dp[2][0]=2, dp[1][0]=1) = 1.
  Answer=1 (delete 'b' from "ab") ✓

COMPLEXITY: Time O(m×n), Space O(min(m,n))

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function minDistance(word1, word2):
    m, n = length(word1), length(word2)
    dp = 2D array of size (m+1)×(n+1)

    // Base cases
    for i from 0 to m: dp[i][0] = i
    for j from 0 to n: dp[0][j] = j

    // Fill table
    for i from 1 to m:
        for j from 1 to n:
            if word1[i-1] == word2[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(
                    dp[i-1][j],      // delete
                    dp[i][j-1],      // insert
                    dp[i-1][j-1]     // replace
                )

    return dp[m][n]`,
      },
      {
        name: '8. Solved Hard — Dungeon Game',
        body: `PROBLEM STATEMENT:
Given an m×n dungeon grid where each cell has a value (negative=damage, positive=health potion), find the minimum initial health to rescue the princess at bottom-right. The knight starts top-left; can move right or down.
Example: dungeon=[[-2,-3,3],[-5,-10,1],[10,30,-5]] → 7

WHY THIS PATTERN FITS:
BACKWARD DP: instead of forward (min path sum), we work BACKWARD. dp[i][j] = minimum health needed to survive from (i,j) to the end. Why backward? We need to know what health we arrive at each cell with, which depends on what comes after.

PATTERN RECOGNITION PROCESS:
  1. Grid with path constraint ✓
  2. Need "minimum initial value" → backward DP ✓
  3. dp[i][j] depends on dp[i+1][j] and dp[i][j+1] ✓
  → 2D DP filled bottom-right to top-left.

VISUAL WALKTHROUGH:
  dungeon=[[-2,-3,3],[-5,-10,1],[10,30,-5]]
  
  Base: dp[2][2] = max(1, 1-dungeon[2][2]) = max(1,1-(-5)) = 6.
  
  Fill backward:
  dp[2][1] = max(1, dp[2][2]-dungeon[2][1]) = max(1,6-30) = 1.
  dp[2][0] = max(1, dp[2][1]-dungeon[2][0]) = max(1,1-10) = 1.
  dp[1][2] = max(1, dp[2][2]-dungeon[1][2]) = max(1,6-1) = 5.
  dp[1][1] = max(1, min(dp[1][2],dp[2][1])-dungeon[1][1]) = max(1,min(5,1)+10) = 11.
  dp[1][0] = max(1, min(dp[1][1],dp[2][0])-dungeon[1][0]) = max(1,min(11,1)+5) = 6.
  dp[0][2] = max(1, dp[1][2]-dungeon[0][2]) = max(1,5-3) = 2.
  dp[0][1] = max(1, min(dp[0][2],dp[1][1])-dungeon[0][1]) = max(1,min(2,11)+3) = 5.
  dp[0][0] = max(1, min(dp[0][1],dp[1][0])-dungeon[0][0]) = max(1,min(5,6)+2) = 7.
  Answer: dp[0][0] = 7 ✓`,
        ascii: `dungeon:  -2  -3   3
          -5 -10   1
          10  30  -5

  dp (min health needed FROM this cell):
  Filled from bottom-right to top-left:
  
  dp:   7   5   2
        6  11   5
        1   1   6

  dp[i][j] = max(1, min(dp[i+1][j], dp[i][j+1]) - dungeon[i][j])

  Answer: dp[0][0] = 7
  (Knight needs at least 7 HP to survive the entire journey)`,
      },
      {
        name: '8b. Pseudocode — Dungeon Game',
        body: `COMPLEXITY:
  Time: O(m×n), Space: O(m×n) or O(n) with rolling row

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function calculateMinimumHP(dungeon):
    m, n = dimensions
    dp = 2D array (m+1)×(n+1)

    // Sentinels: cells beyond bottom and right boundaries need 1 HP
    for i from 0 to m: dp[i][n] = infinity
    for j from 0 to n: dp[m][j] = infinity
    dp[m][n-1] = 1   // just outside bottom-right, need 1 HP
    dp[m-1][n] = 1   // same for right side

    // Fill backward
    for i from m-1 down to 0:
        for j from n-1 down to 0:
            // Minimum HP needed to proceed right or down
            minHealthOnExit = min(dp[i+1][j], dp[i][j+1])
            // HP needed to enter this cell
            dp[i][j] = max(1, minHealthOnExit - dungeon[i][j])

    return dp[0][0]`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Unique Paths II (with Obstacles)
Difficulty: Easy-Medium
Why this pattern applies: Same as Unique Paths but obstacle cells have 0 paths. dp[i][j]=0 if grid[i][j]=1 (obstacle). Otherwise dp[i][j]=dp[i-1][j]+dp[i][j-1].
Hint: Initialize dp same as Unique Paths but set dp[i][j]=0 wherever obstacle. Don't propagate 1s past obstacles in first row/column.

Problem 2 — Triangle (Minimum Path Sum)
Difficulty: Easy
Why this pattern applies: Triangle from top to bottom, adjacent elements only. dp[i][j] = triangle[i][j] + min(dp[i-1][j-1], dp[i-1][j]). Or work bottom-up.
Hint: Start from second-to-last row, going up. dp[i][j] = triangle[i][j] + min(dp[i+1][j], dp[i+1][j+1]). Answer: dp[0][0].

MEDIUM:

Problem 1 — Maximal Square
Difficulty: Medium
Why this pattern applies: Find largest square of 1s. dp[i][j] = side length of largest square with (i,j) as bottom-right. dp[i][j] = min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])+1 if matrix[i][j]=='1'.
Hint: dp[i][j] bottlenecked by the smallest of three neighbors. Track max dp value seen. Area = max²

Problem 2 — Minimum Path Sum
Difficulty: Medium
Why this pattern applies: dp[i][j] = min sum to reach (i,j). dp[i][j]=grid[i][j]+min(dp[i-1][j],dp[i][j-1]). Direct 2D DP application.
Hint: Same structure as Unique Paths but with min of neighbors (from above and left) plus current cell value.

HARD:

Problem 1 — Dungeon Game
Difficulty: Hard
Why this pattern applies: Backward DP — minimum initial health to survive path. dp[i][j] = minimum health needed when at (i,j) to survive to end.
Hint: Fill from bottom-right. dp[i][j] = max(1, min(dp[i+1][j], dp[i][j+1]) - dungeon[i][j]).

Problem 2 — Cherry Pickup
Difficulty: Hard
Why this pattern applies: Two people pick cherries on grid paths simultaneously. State = (r1, c1, r2) (third dim derived). dp on (step, c1, c2). Both move right/down simultaneously.
Hint: Let t = number of steps taken. c2 = t - r2 (since r2+c2=t for synchronous paths). DP on (t, r1, r2). Transition: try all 4 combinations of moves for both paths.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — DP 2D GRID

Pattern Purpose:
  Solve grid/matrix optimization and counting problems by filling a 2D DP table where each cell represents the answer for the subproblem ending at that position.

Recognition Clues:
  • Grid path problems (right/down movement)
  • Two-string comparison (edit distance, LCS)
  • "Minimum/maximum path sum" in a matrix
  • "Count unique paths" in a grid
  • "Largest square/rectangle" in binary matrix

Common Use Cases:
  • Unique Paths (with/without obstacles)
  • Minimum Path Sum
  • Edit Distance
  • Maximal Square
  • Dungeon Game (backward DP)
  • Longest Common Subsequence

Complexity:
  Time:  O(m × n) — fill m×n table
  Space: O(m × n) full, O(n) rolling row optimization

Key Takeaways:
  1. STATE: dp[i][j] = answer for subproblem on first i×j cells or for strings s1[0..i-1] and s2[0..j-1]
  2. FILL ORDER: top-to-bottom, left-to-right (or bottom-to-top for backward DP like Dungeon Game)
  3. BASE CASES: first row and first column often have trivial cases (0 or 1)
  4. SPACE OPTIMIZATION: if only needing previous row, use O(n) rolling array
  5. BACKWARD DP: when future state determines present cost, fill from the end toward the start`,
      },
    ],
  },

  // ============================================================
  // 24. DP — KNAPSACK VARIANTS
  // ============================================================
  pat_dp_knapsack: {
    title: 'DP — Knapsack Variants',
    why: 'Knapsack DP is the foundation of all "select items to optimize value under a capacity constraint" problems. Mastering 0/1 Knapsack, Unbounded Knapsack, and Subset Sum opens doors to target sum, partition problems, coin change, and rod cutting.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THE KNAPSACK PROBLEM?
You have items with weights and values. A knapsack has limited capacity. Maximize total value without exceeding capacity.

0/1 KNAPSACK: Each item can be used AT MOST ONCE.
UNBOUNDED KNAPSACK: Each item can be used ANY number of times.
SUBSET SUM (special case): Items have weights only (no separate values). Can you make exactly total W?

WHY DOES IT EXIST?
This is a foundational combinatorial optimization problem. DP avoids re-solving the same (items, remaining_capacity) subproblem. The 2D table dp[i][w] = max value using first i items with capacity w.

WHAT PROBLEM DOES IT SOLVE?
  0/1 Knapsack direct problems:
    • Target Sum (+/- to reach a target)
    • Partition Equal Subset Sum (can partition into two equal halves?)
    • Last Stone Weight II
  
  Unbounded Knapsack:
    • Coin Change (minimum coins) — unlimited coin supply
    • Coin Change II (count ways)
    • Rod Cutting
  
  Bounded Knapsack:
    • Each item has a limited count.

REAL-WORLD ANALOGY:
Packing a suitcase for a trip. Each item has a weight and value (utility). Suitcase has max weight capacity. You want to maximize the total utility. You can take or leave each item (0/1 knapsack). Or have multiple identical items to use (unbounded).`,
        ascii: `0/1 Knapsack — dp[i][w] = max value with first i items, capacity w:

  Items: (weight=1,val=1), (weight=3,val=4), (weight=4,val=5)
  Capacity: 7

  dp table:
        w: 0  1  2  3  4  5  6  7
  items 0: 0  0  0  0  0  0  0  0  (no items)
  item  1: 0  1  1  1  1  1  1  1  (use item1 if w≥1)
  item  2: 0  1  1  4  5  5  5  5  (use item2 if w≥3)
  item  3: 0  1  1  4  5  6  6  9  (use item3 if w≥4)

  dp[3][7] = 9 (item2+item3: 4+5=9, weight 3+4=7)`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Select items to maximize value within a capacity"
  • "Can you partition the array into two equal-sum subsets?"
  • "Count subsets with a specific sum"
  • "Minimum/maximum coins to reach an amount" (each coin unlimited → unbounded)
  • "How many ways to reach target sum?"
  • "Target sum with +/- signs"
  • "Rod cutting: maximize profit by cutting into pieces"

TYPICAL PROBLEM STATEMENTS:
  • "Partition Equal Subset Sum: split array into two halves with equal sum"
  • "Target Sum: assign + or - to each number to reach target"
  • "Coin Change: minimum coins (unlimited supply)"
  • "Coin Change II: count ways with unlimited coins"
  • "Last Stone Weight II: minimize difference when smashing all stones"
  • "Bounded Knapsack: each item has limited count"

KEYWORDS:
  capacity, weight, value, select, knapsack, partition, equal sum,
  target sum, subset sum, unlimited, limited

0/1 vs UNBOUNDED DECISION:
  Can each item be used once → 0/1 Knapsack.
    Loop items outer, capacity inner, capacity decreasing (or 2D table).
  Can items be reused → Unbounded Knapsack.
    Loop capacity outer (or inner), process each capacity multiple times with same items.`,
      },
      {
        name: '3. Core Idea',
        body: `0/1 KNAPSACK RECURRENCE:
  dp[i][w] = max(
    dp[i-1][w],                        // don't take item i
    dp[i-1][w - weight[i]] + val[i]    // take item i (if w ≥ weight[i])
  )

  Key: When taking item i, we look at dp[i-1][...] (previous row) — EACH ITEM USED ONCE.

SPACE-OPTIMIZED 0/1 KNAPSACK (1D):
  Use a single dp[w] array. Process capacity from HIGH to LOW.
  Why high to low? Prevents using the same item twice — when we update dp[w], we reference dp[w-weight[i]] which hasn't been updated yet for item i.

UNBOUNDED KNAPSACK RECURRENCE:
  dp[w] = max over all items i: dp[w - weight[i]] + val[i]
  Process capacity from LOW to HIGH.
  Why low to high? Allows using same item multiple times — dp[w-weight[i]] may already include item i (updated in this pass).

SUBSET SUM (boolean version):
  dp[i][w] = can we form sum w using first i elements?
  dp[i][w] = dp[i-1][w] OR dp[i-1][w-nums[i]]
  (don't use num[i], OR use it)`,
        ascii: `1D 0/1 Knapsack (high to low capacity):

  items = [(w=2,v=3), (w=3,v=4), (w=4,v=5)], capacity=5
  dp = [0,0,0,0,0,0]  (size capacity+1)

  Process item 1 (w=2, v=3):
  w=5→dp[5]=max(dp[5],dp[3]+3)=3. w=4→dp[4]=max(0,dp[2]+3)=3.
  w=3→dp[3]=max(0,dp[1]+3)=3. w=2→dp[2]=max(0,dp[0]+3)=3.
  dp = [0,0,3,3,3,3]

  Process item 2 (w=3, v=4):
  w=5→dp[5]=max(3,dp[2]+4)=7. w=4→max(3,dp[1]+4)=4. w=3→max(3,dp[0]+4)=4.
  dp = [0,0,3,4,4,7]

  Process item 3 (w=4, v=5):
  w=5→dp[5]=max(7,dp[1]+5)=7. w=4→max(4,dp[0]+5)=5.
  dp = [0,0,3,4,5,7]
  Answer: dp[5] = 7 (items 1+2: 3+4=7, weight 2+3=5 ≤ 5) ✓`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Partition Equal Subset Sum
nums=[1,5,11,5]. Can we split into two equal subsets?

Total sum = 22. Target for each half = 11.
Problem: can any subset of nums sum to 11? (Boolean subset sum with target=11)

dp[0..11] (can we form sum i?). dp[0]=true, rest=false.

Process 1: for w from 11 to 1:
  dp[1] = dp[1] OR dp[0] = true. (Can form 1 using {1}.)
  dp = [T,T,F,F,F,F,F,F,F,F,F,F]

Process 5: for w from 11 to 5:
  dp[6] = dp[6] OR dp[1] = true. dp[5] = dp[5] OR dp[0] = true.
  dp = [T,T,F,F,F,T,T,F,F,F,F,F]

Process 11: for w from 11 to 11:
  dp[11] = dp[11] OR dp[0] = true! (Subset {11} sums to 11.)
  dp = [T,T,F,F,F,T,T,F,F,F,F,T]

Process 5 (second 5): for w from 11 to 5:
  dp[11] = dp[11] OR dp[6] = true (already true).
  ...
  dp[11] = true → CAN partition ✓

Subsets: {11} and {1,5,5}. Both sum to 11. ✓`,
        ascii: `Diagram 1 — Subset Sum DP (Partition Equal):

  nums=[1,5,11,5], target=11

  dp evolution:
  Start:   [T,F,F,F,F,F,F,F,F,F,F,F]
  After 1: [T,T,F,F,F,F,F,F,F,F,F,F]
  After 5: [T,T,F,F,F,T,T,F,F,F,F,F]
  After 11:[T,T,F,F,F,T,T,F,F,F,F,T] ← dp[11]=T
  After 5: [T,T,F,F,F,T,T,F,F,F,T,T]

  dp[11]=True → partition possible ✓

Diagram 2 — 0/1 vs Unbounded on Coin Change:

  0/1 (each coin once): process capacity HIGH→LOW (prevents reuse)
  Unbounded (reuse ok): process capacity LOW→HIGH (allows reuse)

  coins=[1,2,3], amount=5

  Unbounded (min coins):
  dp=  [0,1,1,1,2,2]  (5 = 2+3 = 2 coins)

  0/1 (each coin once):
  dp=  [0,1,1,1,2,2]  (same for coins[1,2,3], but for coins[3,3] only:)
  Each 3 usable once: dp[6]=2 (3+3). dp[3]=1. But dp[6] in 0/1 = 2 (two 3s, but each unique!)
  Actually for subset: {1→use once, 2→use once, 3→use once}:
  dp[5]=T (1+2+2? No each once: 2+3=5 ✓)`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY:
  0/1 Knapsack: O(n × W) — n items, W capacity.
  Unbounded Knapsack: O(n × W) — same table, different traversal order.
  Subset Sum: O(n × W) — boolean version of 0/1.
  Coin Change: O(W × number_of_coins) = O(n × W).

SPACE COMPLEXITY:
  2D table: O(n × W).
  Space-optimized 1D: O(W). (Only keep the current/previous row.)
  For 0/1 Knapsack 1D: O(W), iterate capacity from W down to weight[i].
  For Unbounded 1D: O(W), iterate capacity from weight[i] up to W.

WHEN IS W TOO LARGE?
  If W (target or capacity) is 10^9, DP is impractical (too much memory/time).
  Use DFS+Memo or branch-and-bound instead.
  Knapsack DP is "pseudo-polynomial" — O(n×W) depends on W's value, not just number of items.`,
      },
      {
        name: '6. Solved Easy — Target Sum',
        body: `PROBLEM STATEMENT:
Given an integer array nums and an integer target, assign '+' or '-' to each num. Count ways to achieve the target sum.
Example: nums=[1,1,1,1,1], target=3 → 5.

WHY THIS PATTERN FITS:
If we assign + to a subset P and - to complement N: sum(P) - sum(N) = target, and sum(P) + sum(N) = total. So sum(P) = (total+target)/2. Count subsets summing to this target. 0/1 knapsack variant.

PATTERN RECOGNITION PROCESS:
  1. Assign + or - to reach target ✓
  2. Equivalent to: count subsets summing to (total+target)/2 ✓
  3. 0/1 knapsack (each number used once) ✓
  → Count-subset-sum version of 0/1 knapsack.

VISUAL WALKTHROUGH:
  nums=[1,1,1,1,1], target=3. total=5. newTarget=(5+3)/2=4.
  Count subsets summing to 4 from {1,1,1,1,1}.
  Answer = C(5,4) = 5 (choose 4 items with + from 5 items).`,
        ascii: `  nums=[1,1,1,1,1], target=3. Need sum(P)=(5+3)/2=4.
  Count subsets of {1,1,1,1,1} summing to 4.
  
  Subsets summing to 4: choose 4 from 5 items.
  There are C(5,4)=5 such subsets → 5 ways ✓

  DP approach (count subsets summing to 4):
  dp[0..4]: dp[0]=1 initially (empty subset sums to 0).
  After each 1: dp[j] += dp[j-1] (from high to low).
  dp[4] after processing all 5 ones = 5 ✓`,
      },
      {
        name: '6b. Pseudocode — Target Sum',
        body: `DRY RUN: nums=[1,1,1], target=1. total=3. newTarget=(3+1)/2=2.
  Count subsets summing to 2.
  dp=[1,0,0]. Process 1: dp[1]+=dp[0]=1. dp=[1,1,0].
  Process 1: dp[2]+=dp[1]=1, dp[1]+=dp[0]=1. dp=[1,2,1].
  Process 1: dp[2]+=dp[1]=2. dp=[1,3,3].
  dp[2]=3 ways: {1+1}=3 ways (choose 2 from 3 items) → answer=3 ✓

COMPLEXITY: Time O(n×W), Space O(W)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function findTargetSumWays(nums, target):
    total = sum(nums)

    // Check if partition is possible
    if (total + target) % 2 != 0: return 0
    if abs(target) > total: return 0

    newTarget = (total + target) / 2

    dp = array of size newTarget+1, initialized to 0
    dp[0] = 1   // one way to make sum 0: empty subset

    for each num in nums:
        for w from newTarget down to num:   // 0/1: high to low
            dp[w] += dp[w - num]

    return dp[newTarget]`,
      },
      {
        name: '7. Solved Medium — Coin Change II (Count Ways)',
        body: `PROBLEM STATEMENT:
Given coins (unlimited supply) and an amount, return the number of combinations of coins that sum to the amount.
Example: coins=[1,2,5], amount=5 → 4 ways ([5],[2,2,1],[2,1,1,1],[1,1,1,1,1])

WHY THIS PATTERN FITS:
Unbounded knapsack (coins reusable). Count combinations (not permutations — order doesn't matter). Process each coin as a group, iterate amount from low to high to allow reuse.

PATTERN RECOGNITION PROCESS:
  1. Unlimited coin supply ✓
  2. Count combinations (not min coins) ✓
  3. Unbounded knapsack ✓
  → Outer loop: coins. Inner loop: amount low→high.

VISUAL WALKTHROUGH:
  coins=[1,2,5], amount=5. dp[0]=1, rest=0.
  
  Process coin 1: for w from 1 to 5: dp[w] += dp[w-1].
  dp=[1,1,1,1,1,1] (one way to make each amount using 1s)
  
  Process coin 2: for w from 2 to 5: dp[w] += dp[w-2].
  dp[2]+=dp[0]=1→2. dp[3]+=dp[1]=1→2. dp[4]+=dp[2]=2→3. dp[5]+=dp[3]=2→3.
  dp=[1,1,2,2,3,3]
  
  Process coin 5: for w from 5 to 5: dp[5]+=dp[0]=1→4.
  dp=[1,1,2,2,3,4]
  
  Answer: dp[5] = 4 ✓`,
        ascii: `  dp after each coin:
  Coin 1: [1,1,1,1,1,1]   (1 way each: all 1s)
  Coin 2: [1,1,2,2,3,3]   (+2s give more combos)
  Coin 5: [1,1,2,2,3,4]   (+one way using single 5)

  4 ways for amount=5:
  [5], [2+2+1], [2+1+1+1], [1+1+1+1+1]`,
      },
      {
        name: '7b. Pseudocode — Coin Change II',
        body: `DRY RUN: coins=[2,3], amount=5
  dp=[1,0,0,0,0,0].
  Coin 2: dp[2]+=dp[0]=1, dp[3]+=dp[1]=0, dp[4]+=dp[2]=1, dp[5]+=dp[3]=0. dp=[1,0,1,0,1,0].
  Coin 3: dp[3]+=dp[0]=1, dp[4]+=dp[1]=0, dp[5]+=dp[2]=1. dp=[1,0,1,1,1,1].
  Answer=dp[5]=1 (only [2+3]=5). ✓

COMPLEXITY: Time O(n×amount), Space O(amount)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function change(amount, coins):
    dp = array of size amount+1, initialized to 0
    dp[0] = 1   // 1 way to make amount 0: use no coins

    for each coin in coins:           // outer: each coin type once
        for w from coin to amount:    // inner: low to high (allow reuse)
            dp[w] += dp[w - coin]

    return dp[amount]`,
      },
      {
        name: '8. Solved Hard — Partition Equal Subset Sum with Last Stone Weight',
        body: `PROBLEM STATEMENT (Last Stone Weight II):
Given stones with weights, smash two stones at a time (|a-b| remains if a≠b). Find the minimum possible weight of the remaining stone.
Example: stones=[2,7,4,1,8,1] → 1.

WHY THIS PATTERN FITS:
This is equivalent to: split stones into two groups to MINIMIZE the absolute difference of their sums. Which is the same as finding a subset with sum closest to totalSum/2 (partition problem). 0/1 knapsack on binary partition.

PATTERN RECOGNITION PROCESS:
  1. Minimize difference between two groups ✓
  2. Equivalent to: find max subset sum ≤ totalSum/2 ✓
  3. 0/1 knapsack (each stone used once) ✓
  → Max subset sum ≤ target, subtract from total.

VISUAL WALKTHROUGH:
  stones=[2,7,4,1,8,1]. total=23. target=23/2=11.
  Find max subset sum ≤ 11.
  
  dp[0..11]: dp[0]=true.
  Process 2: dp[2]=true.
  Process 7: dp[9]=true, dp[7]=true.
  Process 4: dp[13]>11 skip, dp[11]=true(7+4)!, dp[6]=true(2+4), dp[4]=true.
  Process 1: dp[10]=true(9+1), dp[8]=true(7+1), dp[3]=true(2+1), dp[1]=true.
  Process 8: dp[11] already true. dp[9] already. etc.
  Process 1: more combos.
  
  Max true dp[j] ≤ 11 = 11 (sum of one group).
  Other group = 23-11=12. Difference = |12-11| = 1. Answer: 1 ✓.`,
        ascii: `stones=[2,7,4,1,8,1], total=23, target=11

  dp after all stones (boolean - can we make sum j?):
  [T,T,T,T,T,T,T,T,T,T,T,T] ← all sums 0..11 reachable!

  Max reachable j ≤ 11: j=11.
  Group 1 sum = 11. Group 2 sum = 23-11=12.
  |12-11| = 1 ← minimum possible remaining stone weight.

  Subset summing to 11: {7,4}=11 or {2,1,8}=11.
  Other group: {2,1,8,1}=12 or {7,4,1,1}=13... hmm.
  Best: {7,4}=11 and {2,1,8,1}=12 → |12-11|=1 ✓`,
      },
      {
        name: '8b. Pseudocode — Last Stone Weight II',
        body: `COMPLEXITY:
  Time: O(n × total/2) = O(n × total), Space O(total)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function lastStoneWeightII(stones):
    total = sum(stones)
    target = total / 2   // floor division

    dp = array of size target+1, initialized to false
    dp[0] = true

    for each stone in stones:
        for w from target down to stone:   // 0/1: high to low
            dp[w] = dp[w] OR dp[w - stone]

    // Find the largest j ≤ target where dp[j] = true
    for j from target down to 0:
        if dp[j]:
            return total - 2 * j   // |group2 - group1| = total - 2*group1`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Partition Equal Subset Sum
Difficulty: Easy-Medium
Why this pattern applies: Can we split array into two equal-sum subsets? 0/1 knapsack — can any subset sum to totalSum/2?
Hint: If totalSum is odd → false. Otherwise target=totalSum/2. dp[0..target]. Process each num with high-to-low iteration. Return dp[target].

Problem 2 — Number of Subsets with Target Sum
Difficulty: Easy
Why this pattern applies: Count subsets with given sum. Same as Coin Change II but 0/1 (each element once). Process capacity from high to low.
Hint: dp[0]=1. For each num, iterate w from target down to num: dp[w]+=dp[w-num]. Return dp[target].

MEDIUM:

Problem 1 — Coin Change (Minimum Coins)
Difficulty: Medium
Why this pattern applies: Minimum coins to reach amount. Unbounded knapsack (coins reusable). dp[w]=1+min(dp[w-coin] for each coin).
Hint: dp[0]=0, dp[1..amount]=∞. Unbounded: iterate capacity from low to high. For each w, try each coin: dp[w]=min(dp[w], dp[w-coin]+1).

Problem 2 — Ones and Zeroes
Difficulty: Medium
Why this pattern applies: 3D knapsack — capacity is (count of 0s, count of 1s). dp[i][j] = max strings using at most i zeros and j ones. 0/1 knapsack on 2D capacity.
Hint: dp[i][j] = max strings subset with at most i zeros and j ones. For each string with z zeros and o ones: iterate i from max to z, j from max to o. dp[i][j]=max(dp[i][j], dp[i-z][j-o]+1).

HARD:

Problem 1 — Last Stone Weight II
Difficulty: Hard
Why this pattern applies: Minimize |group1 - group2|. Equivalent to max subset sum ≤ totalSum/2 (0/1 knapsack). Answer = total - 2 × maxReachableHalf.
Hint: Boolean 0/1 knapsack with target=totalSum/2. After filling, find largest j ≤ target where dp[j]=true.

Problem 2 — Count of Subsets with Sum Divisible by K
Difficulty: Hard
Why this pattern applies: Count subsets where sum ≡ 0 (mod k). DP on mod values: dp[mod] = count of subsets with this remainder. 0/1 knapsack on remainder values.
Hint: dp[0..k-1] where dp[r] = count of subsets with sum ≡ r (mod k). For each num: for r from k-1 down to 0: dp[(r+num)%k] += dp[r].`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — DP KNAPSACK VARIANTS

Pattern Purpose:
  Select items (with possible constraints on reuse) to optimize value under a capacity/target constraint using a 1D or 2D DP table.

Recognition Clues:
  • "Select items to maximize value within capacity"
  • "Subset summing to target" (count or exist?)
  • "Partition into equal halves"
  • "Minimum coins to reach amount"
  • "Count ways to make amount"

Common Use Cases:
  • 0/1 Knapsack (each item once)
  • Unbounded Knapsack (unlimited reuse)
  • Subset Sum (can we form target?)
  • Partition Equal Subset Sum
  • Target Sum (count subsets)
  • Coin Change / Coin Change II

Complexity:
  Time:  O(n × W) — n items, W capacity
  Space: O(W) — 1D space-optimized

Key Takeaways:
  1. 0/1 KNAPSACK: iterate capacity HIGH→LOW to prevent reusing same item
  2. UNBOUNDED KNAPSACK: iterate capacity LOW→HIGH to allow reuse of same item
  3. SUBSET SUM: boolean version of 0/1 knapsack (dp[w] = true/false)
  4. COUNT WAYS: use addition (dp[w]+=dp[w-item]) instead of max
  5. PARTITION = SUBSET SUM: split into equal halves = find subset summing to totalSum/2`,
      },
    ],
  },

  // ============================================================
  // 25. DP — SUBSEQUENCES (LCS/LIS)
  // ============================================================
  pat_dp_subsequences: {
    title: 'DP — Subsequences (LCS/LIS)',
    why: 'Subsequence DP covers LCS (Longest Common Subsequence), LIS (Longest Increasing Subsequence), and all their variants. These problems appear in diff tools, DNA analysis, stock trading, and are staple interview questions requiring O(n²) or O(n log n) DP.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT ARE SUBSEQUENCE PROBLEMS?
A subsequence is a subset of elements in the original ORDER (but not necessarily contiguous). Subsequence DP finds the longest, minimum, or count of subsequences satisfying a property.

KEY PROBLEMS:
  LCS (Longest Common Subsequence): longest subsequence common to two strings.
    "ABCBDAB" and "BDCABA" → LCS = "BCBA" (length 4).
  
  LIS (Longest Increasing Subsequence): longest strictly increasing subsequence.
    [10, 9, 2, 5, 3, 7, 101, 18] → LIS = [2,3,7,18] (length 4).
  
  OTHERS:
  Longest Palindromic Subsequence
  Minimum Insertions to Make Palindrome
  Distinct Subsequences (count)
  Shortest Common Supersequence
  Delete Operations for Two Strings

REAL-WORLD ANALOGY:
LCS: comparing two documents to find the longest matching sequence (basis of git diff, DNA alignment).
LIS: stock prices — find the longest run of increasing prices to maximize profit window.`,
        ascii: `LCS of "ABCBDAB" and "BDCABA":

  Subsequence: elements IN ORDER but not necessarily contiguous.
  
  "ABCBDAB": possible subsequences include AB, BCBD, ABBA, BCBA...
  
  LCS = "BCBA" (length 4):
  In "ABCBDAB": positions 1,2,3,5 → B,C,B,A (wait, B,C,B not increasing in position)
  Actually: A(0),B(1),C(2),B(3),D(4),A(5),B(6)
  In "BDCABA": B(0),D(1),C(2),A(3),B(4),A(5)
  Common: B(1 in s1, 0 in s2), C(2,2), B(3,4), A(5,5) = "BCBA" length 4.

LIS of [10,9,2,5,3,7,101,18]:
  Increasing subsequences:
  [10,101], [9,101], [2,5,7,101], [2,3,7,101], [2,5,7,18], [2,3,7,18]...
  LIS = [2,3,7,18] or [2,5,7,18] or [2,3,7,101] etc. Length=4.`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Longest subsequence" (any condition: common, increasing, decreasing)
  • "Minimum edits / operations" between two strings
  • "Count distinct subsequences"
  • "Shortest string containing both as subsequences"
  • Sequences that don't need to be contiguous

TYPICAL PROBLEM STATEMENTS:
  • "Longest Common Subsequence of two strings"
  • "Longest Increasing Subsequence of an array"
  • "Longest Palindromic Subsequence"
  • "Distinct Subsequences: how many times does t appear as subsequence of s?"
  • "Delete Operations for Two Strings: minimum deletions to make them equal"
  • "Minimum ASCII Delete Sum"
  • "Shortest Common Supersequence"

KEYWORDS:
  subsequence, common, increasing, decreasing, longest, shortest,
  palindromic, distinct, delete, supersequence, LCS, LIS

LCS vs SUBARRAY:
  Subsequence: doesn't need to be contiguous. LCS uses 2D DP.
  Subarray: must be contiguous. Use sliding window or Kadane's.

WHEN NOT TO USE:
  ✗ Contiguous problem (use sliding window or Kadane's)
  ✗ LIS with O(n log n) required (use patience sort / binary search approach)`,
      },
      {
        name: '3. Core Idea',
        body: `LCS RECURRENCE:
  dp[i][j] = LCS length of s1[0..i-1] and s2[0..j-1].
  
  if s1[i-1] == s2[j-1]:  dp[i][j] = dp[i-1][j-1] + 1  (match, both advance)
  else:                    dp[i][j] = max(dp[i-1][j], dp[i][j-1])  (skip one char from either)

LIS RECURRENCE (O(n²)):
  dp[i] = length of LIS ending at index i.
  dp[i] = 1 + max(dp[j] for j < i where nums[j] < nums[i])
  If no such j: dp[i] = 1.
  Answer: max(dp).

LIS O(n log n) (PATIENCE SORT):
  Maintain a "tails" array where tails[i] = smallest tail element of all LIS of length i+1.
  For each num:
    Binary search for first tail ≥ num. Replace it with num. Or append if larger than all.
  Length of tails = LIS length.

LONGEST PALINDROMIC SUBSEQUENCE:
  LPS(s) = LCS(s, reverse(s)).
  Because palindrome = string that reads same forward and backward.
  Longest palindromic subsequence = longest common subsequence of s and s_reversed.`,
        ascii: `LCS DP Table for "ace" and "abcde":

        ""  a  b  c  d  e
  ""    0   0  0  0  0  0
  a     0   1  1  1  1  1
  c     0   1  1  2  2  2
  e     0   1  1  2  2  3

  dp[3][5] = 3 → LCS = "ace" ✓

LIS DP for [10,9,2,5,3,7,101,18]:
  i:    0   1   2   3   4   5    6   7
  num: 10   9   2   5   3   7  101  18
  dp:   1   1   1   2   2   3    4   4

  dp[5]=3: LIS ending at 7: [2,5,7] or [2,3,7] length 3.
  Max dp = 4 → LIS length = 4 ✓`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: LCS of "AXYT" and "AYZX"

  Fill dp[i][j] = LCS(s1[0..i-1], s2[0..j-1]):

        ""  A  Y  Z  X
  ""     0  0  0  0  0
  A      0  1  1  1  1  (s1[0]=A == s2[0]=A → dp=dp[0][0]+1=1)
  X      0  1  1  1  2  (s1[1]=X == s2[3]=X → dp=dp[1][2]+1=2)
  Y      0  1  2  2  2  (s1[2]=Y == s2[1]=Y → dp=dp[1][0]+1=2)
  T      0  1  2  2  2  (T not in s2 → max of left/above)

  dp[4][4] = 2. LCS = "AY" (length 2).

STEP-BY-STEP: LIS of [3,1,4,1,5,9,2,6]

  dp = [1,1,1,1,1,1,1,1] (each element alone = LIS of length 1)
  
  i=1(1): no j<1 with nums[j]<1. dp[1]=1.
  i=2(4): nums[0]=3<4 → dp[2]=dp[0]+1=2. nums[1]=1<4 → dp[2]=max(2,dp[1]+1)=2.
  i=3(1): no j with nums[j]<1. dp[3]=1.
  i=4(5): 3<5→dp[4]=dp[0]+1=2. 1<5→dp[4]=max(2,2)=2. 4<5→dp[4]=dp[2]+1=3.
  i=5(9): all of 3,1,4,1,5 <9. dp[5]=dp[4]+1=4.
  i=6(2): 1<2→dp[6]=2. 1<2→2.
  i=7(6): 3<6→2. 1<6→2. 4<6→3. 1<6→2. 5<6→4. 2<6→3. dp[7]=4.
  
  Max dp = 4. LIS = [1,4,5,9] or [1,4,5,6] etc. Length=4.`,
        ascii: `LCS Table Visual:

  s1="ace", s2="abcde"

       ""  a  b  c  d  e
  ""    0  0  0  0  0  0
  a     0  1  1  1  1  1   ← a==a: dp[1][1]=dp[0][0]+1=1
  c     0  1  1  2  2  2   ← c==c: dp[2][3]=dp[1][2]+1=2
  e     0  1  1  2  2  3   ← e==e: dp[3][5]=dp[2][4]+1=3

  Answer: 3. LCS = "ace" ✓

LIS Patience Sort Visualization:
  nums=[3,1,4,1,5,9,2,6]
  
  Process 3: tails=[3]
  Process 1: 1<3, replace: tails=[1]
  Process 4: 4>1, append: tails=[1,4]
  Process 1: 1≤1, replace pos0: tails=[1,4]
  Process 5: 5>4, append: tails=[1,4,5]
  Process 9: append: tails=[1,4,5,9]
  Process 2: 2<4, replace pos1: tails=[1,2,5,9]
  Process 6: 6<9, replace pos3: tails=[1,2,5,6]
  LIS length = len(tails) = 4 ✓`,
      },
      {
        name: '5. Complexity Analysis',
        body: `LCS: O(m × n) time, O(m × n) space (or O(min(m,n)) with rolling array).
LIS (O(n²)): O(n²) time, O(n) space.
LIS (O(n log n) patience sort): O(n log n) time, O(n) space.

WHY LIS O(n²) vs O(n log n)?
  For each element, O(n²) checks all previous elements.
  O(n log n) uses binary search on the sorted "tails" array.
  For n=10,000: n²=100M vs n×log(n)≈133K. Massive difference.
  Use O(n log n) in interviews when n is large.

LCS SPACE OPTIMIZATION:
  The LCS table only needs the previous row → O(min(m,n)) space.
  Use a single 1D array, updating carefully.`,
      },
      {
        name: '6. Solved Easy — Longest Common Subsequence',
        body: `PROBLEM STATEMENT:
Given two strings text1 and text2, return the length of their longest common subsequence. Return 0 if none.
Example: text1="abcde", text2="ace" → 3 (LCS="ace").

WHY THIS PATTERN FITS:
Standard 2D LCS DP. dp[i][j] = LCS of text1[0..i-1] and text2[0..j-1]. Fill table using match or skip recurrence.

PATTERN RECOGNITION PROCESS:
  1. Two strings ✓
  2. Longest common subsequence ✓
  → 2D DP with match/skip recurrence.

VISUAL WALKTHROUGH: (shown in section 4)
  dp[5][3] = 3. LCS = "ace" ✓`,
        ascii: `  text1="abcde", text2="ace"

  Match when chars equal: dp[i][j]=dp[i-1][j-1]+1
  Skip when not: dp[i][j]=max(dp[i-1][j], dp[i][j-1])

  Final dp[5][3]=3 → LCS length = 3 ✓`,
      },
      {
        name: '6b. Pseudocode — LCS',
        body: `DRY RUN: text1="ab", text2="ab"
  dp[1][1]: 'a'=='a' → dp[0][0]+1=1.
  dp[1][2]: 'a'!='b' → max(dp[0][2]=0, dp[1][1]=1)=1.
  dp[2][1]: 'b'!='a' → max(dp[1][1]=1, dp[2][0]=0)=1.
  dp[2][2]: 'b'=='b' → dp[1][1]+1=2.
  Answer=2 ✓

COMPLEXITY: Time O(m×n), Space O(m×n) or O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function longestCommonSubsequence(text1, text2):
    m, n = length(text1), length(text2)
    dp = 2D array (m+1)×(n+1), all zeros

    for i from 1 to m:
        for j from 1 to n:
            if text1[i-1] == text2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])

    return dp[m][n]`,
      },
      {
        name: '7. Solved Medium — Longest Increasing Subsequence',
        body: `PROBLEM STATEMENT:
Given an integer array nums, return the length of the longest strictly increasing subsequence.
Example: nums=[10,9,2,5,3,7,101,18] → 4.

WHY THIS PATTERN FITS:
dp[i] = length of LIS ending at index i. To compute, check all j<i where nums[j]<nums[i]. dp[i] = 1 + max(dp[j] for valid j).

PATTERN RECOGNITION PROCESS:
  1. Longest strictly increasing subsequence ✓
  2. dp[i] depends on all previous dp[j] with nums[j]<nums[i] ✓
  → 1D DP (O(n²)) or patience sort (O(n log n)).

VISUAL WALKTHROUGH:
  nums=[10,9,2,5,3,7,101,18]
  dp = [1,1,1,2,2,3,4,4]
  Max = 4. LIS length = 4 ✓`,
        ascii: `  nums: [10,  9,  2,  5,  3,  7, 101, 18]
  dp:   [ 1,  1,  1,  2,  2,  3,   4,  4]

  dp[3]=2: 2<5, so LIS [2,5] = length 2.
  dp[5]=3: 2<3<7 or 2<5<7, so LIS [2,3,7] or [2,5,7] = length 3.
  dp[6]=4: [2,3,7,101] or [2,5,7,101] = length 4.`,
      },
      {
        name: '7b. Pseudocode — LIS',
        body: `DRY RUN: nums=[1,3,2,4]
  dp=[1,1,1,1].
  i=1(3): 1<3→dp[1]=dp[0]+1=2. dp=[1,2,1,1].
  i=2(2): 1<2→dp[2]=dp[0]+1=2. (3 not <2). dp=[1,2,2,1].
  i=3(4): 1<4→dp[3]=2. 3<4→max(2,dp[1]+1=3)=3. 2<4→max(3,dp[2]+1=3)=3. dp=[1,2,2,3].
  Max=3 ✓ (LIS=[1,2,4] or [1,3,4])

COMPLEXITY: Time O(n²), Space O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function lengthOfLIS(nums):
    n = length(nums)
    dp = array of 1s, size n   // each element alone = LIS of length 1

    for i from 1 to n-1:
        for j from 0 to i-1:
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)

    return max(dp)

// O(n log n) version using patience sort:
function lengthOfLIS_fast(nums):
    tails = []
    for each num in nums:
        pos = binarySearch(tails, num)   // first index where tails[pos] >= num
        if pos == length(tails):
            tails.append(num)
        else:
            tails[pos] = num
    return length(tails)`,
      },
      {
        name: '8. Solved Hard — Distinct Subsequences',
        body: `PROBLEM STATEMENT:
Given strings s and t, count the number of distinct subsequences of s that equal t.
Example: s="rabbbit", t="rabbit" → 3.
(Three ways to pick "rabbit" as a subsequence of "rabbbit" — pick different 'b')

WHY THIS PATTERN FITS:
2D DP. dp[i][j] = number of ways t[0..j-1] appears as subsequence of s[0..i-1].
If s[i-1]==t[j-1]: dp[i][j] = dp[i-1][j-1] + dp[i-1][j]
  (use this match, or skip this char of s)
Else: dp[i][j] = dp[i-1][j]  (skip this char of s)

PATTERN RECOGNITION PROCESS:
  1. Count distinct subsequences ✓
  2. Two strings, DP on lengths ✓
  → 2D DP similar to LCS but counting instead of maximizing.

VISUAL WALKTHROUGH:
  s="rabbbit", t="rabbit"
  dp[7][6]. Fill table:
  (sketch key cells)
  dp[i][j] = ways to form t[0..j-1] from s[0..i-1].
  Base: dp[i][0]=1 (empty t is always a subsequence).
  Base: dp[0][j]=0 for j>0 (empty s can't form non-empty t).
  
  Final dp[7][6] = 3 ✓`,
        ascii: `  s="rabbbit", t="rabbit"
  (3 b's in s vs 2 in t → 3 ways to choose which 2 b's to use)

  DP logic:
  When s[i-1]==t[j-1]:
    dp[i][j] = dp[i-1][j-1]  // use this s-char as this t-char
              + dp[i-1][j]   // skip this s-char (use a later one)
  
  When s[i-1]!=t[j-1]:
    dp[i][j] = dp[i-1][j]    // skip this s-char

  At the 3 'b' positions in s vs t's first 'b':
  Each b in s can either be "the b in rabbit" or skipped.
  Combinations = 3 ways to pick 2 b's from 3 = C(3,2) = 3 ✓`,
      },
      {
        name: '8b. Pseudocode — Distinct Subsequences',
        body: `DRY RUN: s="aba", t="ab"
  dp = 2×2 zeros. dp[i][0]=1 for all i.
  dp[1][1]: s[0]='a'==t[0]='a' → dp[0][0]+dp[0][1]=1+0=1.
  dp[1][2]: s[0]='a'!=t[1]='b' → dp[0][2]=0.
  dp[2][1]: s[1]='b'!=t[0]='a' → dp[1][1]=1.
  dp[2][2]: s[1]='b'==t[1]='b' → dp[1][1]+dp[1][2]=1+0=1.
  dp[3][1]: s[2]='a'==t[0]='a' → dp[2][0]+dp[2][1]=1+1=2.
  dp[3][2]: s[2]='a'!=t[1]='b' → dp[2][2]=1.
  Answer=dp[3][2]=1 ✓ (only "aba"→"ab" by using positions 0,1)

COMPLEXITY: Time O(m×n), Space O(m×n) or O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function numDistinct(s, t):
    m, n = length(s), length(t)
    dp = 2D array (m+1)×(n+1)

    for i from 0 to m: dp[i][0] = 1   // empty t: always 1 way
    // dp[0][j>0] = 0 by default (empty s, non-empty t)

    for i from 1 to m:
        for j from 1 to n:
            dp[i][j] = dp[i-1][j]   // skip s[i-1]
            if s[i-1] == t[j-1]:
                dp[i][j] += dp[i-1][j-1]   // also use s[i-1] as t[j-1]

    return dp[m][n]`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Longest Palindromic Subsequence
Difficulty: Easy-Medium
Why this pattern applies: LPS(s) = LCS(s, reverse(s)). Palindrome reads same forward and backward — longest common subsequence with its reverse.
Hint: Compute LCS of s and reversed s. Or use 1D DP directly on s: dp[l][r] = LPS of s[l..r].

Problem 2 — Delete Operations for Two Strings
Difficulty: Easy
Why this pattern applies: Minimum deletions to make two strings equal = len(s1)+len(s2)-2×LCS(s1,s2). Both strings reduced to their LCS by deleting non-common chars.
Hint: Compute LCS. Answer = m + n - 2×LCS.

MEDIUM:

Problem 1 — Minimum ASCII Delete Sum for Two Strings
Difficulty: Medium
Why this pattern applies: Minimize sum of ASCII values of deleted characters. Like LCS but with ASCII weights: dp[i][j] = minimum delete cost to make s1[0..i-1] and s2[0..j-1] equal.
Hint: dp[i][j] similar to LCS recurrence but tracking costs. When chars match: dp[i-1][j-1]. When not: dp[i][j] = min(dp[i-1][j]+ASCII(s1[i-1]), dp[i][j-1]+ASCII(s2[j-1])).

Problem 2 — Uncrossed Lines (= LCS)
Difficulty: Medium
Why this pattern applies: Find maximum matching between two arrays where connecting lines don't cross = LCS. Non-crossing lines = subsequence ordering is maintained.
Hint: Identical to LCS. dp[i][j] = max matches using nums1[0..i-1] and nums2[0..j-1].

HARD:

Problem 1 — Shortest Common Supersequence
Difficulty: Hard
Why this pattern applies: Shortest string containing both s1 and s2 as subsequences = len(s1)+len(s2)-LCS(s1,s2). Then reconstruct by tracing back through LCS table.
Hint: Compute LCS dp table. Traceback: when chars match → include once; when not → include the char from whichever string we're skipping.

Problem 2 — Number of Longest Increasing Subsequences
Difficulty: Hard
Why this pattern applies: Count (not just find) all LIS of maximum length. DP with two arrays: length[i] and count[i]. count[i] = number of LIS of length length[i] ending at i.
Hint: dp length[i] and count[i]. When dp[j]+1==dp[i]: count[i]+=count[j]. When dp[j]+1>dp[i]: dp[i]=dp[j]+1, count[i]=count[j]. Answer: sum of count[i] for all i where dp[i]==maxLength.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — DP SUBSEQUENCES (LCS/LIS)

Pattern Purpose:
  Find the longest, shortest, or count of subsequences satisfying a condition using 2D DP (for two sequences) or 1D DP (for one sequence).

Recognition Clues:
  • "Longest common subsequence"
  • "Longest increasing subsequence"
  • "Count distinct subsequences"
  • "Minimum deletions/insertions" to match strings
  • "Shortest common supersequence"

Common Use Cases:
  • LCS (two strings)
  • LIS (one array, O(n²) or O(n log n))
  • Longest Palindromic Subsequence
  • Distinct Subsequences
  • Delete Operations / Minimum ASCII Delete

Complexity:
  LCS: O(m×n) time, O(m×n) space
  LIS O(n²): O(n²) time, O(n) space
  LIS O(n log n): O(n log n) time, O(n) space

Key Takeaways:
  1. LCS RECURRENCE: match→dp[i-1][j-1]+1; no match→max(dp[i-1][j], dp[i][j-1])
  2. LIS: dp[i] = 1+max(dp[j]) for all j<i with nums[j]<nums[i]. Max over all dp = answer.
  3. LPS = LCS(s, reverse(s)): elegant connection between palindrome and LCS
  4. PATIENCE SORT: O(n log n) LIS via maintaining "tails" array with binary search
  5. COUNTING: replace max with + in recurrence when counting ways (Distinct Subsequences)`,
      },
    ],
  },

  // ============================================================
  // 26. DP — INTERVALS
  // ============================================================
  pat_dp_intervals: {
    title: 'DP — Intervals',
    why: 'Interval DP solves problems where the optimal answer for a range [i,j] depends on optimal answers for sub-ranges. Matrix chain multiplication, burst balloons, stone merging, and palindrome partitioning are classic examples.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS INTERVAL DP?
In Interval DP, the state dp[i][j] represents the optimal answer for the subproblem on the interval (or subarray) from index i to j. The answer for [i,j] is built from answers to smaller intervals.

WHY DOES IT EXIST?
Some problems can't be solved greedily or with standard 1D/2D DP. They require trying every way to "split" an interval at some midpoint k and combining results. The optimal split is found by trying all k and taking the best.

WHAT PROBLEM DOES IT SOLVE?
  • Minimum cost to burst all balloons
  • Minimum number of moves to remove all stones (via merging)
  • Matrix chain multiplication (minimize scalar multiplications)
  • Minimum cost tree from leaf values
  • Palindrome partitioning II (minimum cuts)
  • Strange Printer
  • Remove Boxes

REAL-WORLD ANALOGY:
Matrix chain multiplication: multiply n matrices in the best order. For matrices A×B×C×D, we can evaluate as (AB)(CD), A(BCD), (ABC)D, etc. Each order has a different cost. DP tries all split points k to find the minimum. Like deciding where to put parentheses in an expression to minimize computation.`,
        ascii: `Interval DP structure for dp[i][j]:

  dp[i][j] = optimal answer for interval [i, j]
  
  Recurrence: try every split k in [i, j-1]:
  dp[i][j] = optimal over all k of:
    combine(dp[i][k], dp[k+1][j], cost(i,k,j))

  Fill order: intervals of increasing LENGTH.
  Length 1: dp[i][i] = base case.
  Length 2: dp[i][i+1].
  Length 3: dp[i][i+2].
  ...
  Length n: dp[0][n-1] = ANSWER.

Burst Balloons example [3,1,5,8]:
  dp[i][j] = max coins from bursting all balloons in (i,j) exclusive.
  Boundary balloons [1,3,1,5,8,1] with sentinels 1 at start/end.`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • Problem on a contiguous range/interval that can be split
  • "Remove elements one at a time, with cost depending on neighbors"
  • "Merge adjacent elements, with cost depending on merged range"
  • "Minimum/maximum cost to process an array by repeatedly splitting"
  • Parenthesization problems (matrix chain, expressions)
  • "For each contiguous subarray, try all possible ways to split"

TYPICAL PROBLEM STATEMENTS:
  • "Burst Balloons: maximize coins by bursting in optimal order"
  • "Strange Printer: minimum turns to print a string"
  • "Remove Boxes: maximum points removing boxes in groups"
  • "Minimum Cost to Merge Stones"
  • "Matrix Chain Multiplication"
  • "Minimum Number of Palindrome Partitions"
  • "Optimal Binary Search Tree"

KEYWORDS:
  interval, range, merge, split, burst, remove, parentheses, chain,
  contiguous, all ways to split, midpoint k

FILL ORDER IS CRITICAL:
  Always fill by INCREASING INTERVAL LENGTH.
  dp[i][i] first (length 1), then dp[i][i+1] (length 2), up to dp[0][n-1].
  This ensures when computing dp[i][j], all smaller subintervals are already computed.`,
      },
      {
        name: '3. Core Idea',
        body: `THE TEMPLATE:

  // Fill dp[i][i] base cases
  for i from 0 to n-1: dp[i][i] = base_case(i)

  // Fill by increasing interval length
  for length from 2 to n:
    for i from 0 to n-length:
      j = i + length - 1
      dp[i][j] = infinity (or 0 depending on problem)

      for k from i to j-1:   // try all split points
        dp[i][j] = best(dp[i][j], combine(dp[i][k], dp[k+1][j], extra_cost))

  return dp[0][n-1]

THE BURST BALLOONS INSIGHT (tricky variant):
  "Last balloon to burst in [i,j]" perspective.
  If balloon k is the LAST to burst in range [i,j]:
    dp[i][j] = max over all k of: dp[i][k] + dp[k][j] + nums[i]*nums[k]*nums[j]
  (balloons i and j are boundaries, already burst outside this range)
  This avoids the problem that bursting changes neighbors.`,
        ascii: `Interval DP Fill Order Visualization:

  n=4. Intervals filled by length:

  Length 1 (base):  [0,0] [1,1] [2,2] [3,3]
  Length 2:         [0,1] [1,2] [2,3]
  Length 3:         [0,2] [1,3]
  Length 4 (ans):   [0,3]

  When filling dp[0][3]:
  Try k=0: dp[0][0] + dp[1][3] + cost(0,3)
  Try k=1: dp[0][1] + dp[2][3] + cost(1,3)
  Try k=2: dp[0][2] + dp[3][3] + cost(2,3)
  Take the best.

  All sub-intervals already filled when we reach dp[0][3] ✓`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Burst Balloons
nums=[3,1,5,8]. Add sentinels: [1,3,1,5,8,1] (indices 0-5).
dp[i][j] = max coins from bursting all balloons STRICTLY BETWEEN i and j.
(Balloons at i and j are NOT burst — they're boundaries.)

Length 1 intervals (between adjacent elements):
dp[0][2] = last burst in (0,2) is balloon 1(val=3): 1*3*1=3. (sentinels)
dp[1][3] = last burst in (1,3) is balloon 2(val=1): 3*1*5=15.
dp[2][4] = last burst is 3(val=5): 1*5*8=40.
dp[3][5] = last burst is 4(val=8): 5*8*1=40.

Length 2 intervals:
dp[0][3]: try k=1,2.
  k=1: dp[0][1]+dp[1][3]+1*3*5 = 0+15+15 = 30.
  k=2: dp[0][2]+dp[2][3]+1*1*5 = 3+0+5 = 8.
  dp[0][3]=max(30,8)=30? Wait let me recalc.
  Actually dp[0][3]: last burst in (0,3) is k ∈ {1,2}.
  k=1(val=3): dp[0][1]+dp[1][3]+nums[0]*nums[1]*nums[3] = 0+15+1*3*5=15→30.
  k=2(val=1): dp[0][2]+dp[2][3]+nums[0]*nums[2]*nums[3] = 3+0+1*1*5=8.
  dp[0][3]=30.

Continue for all length-2, then length-3, finally dp[0][5] = answer.`,
        ascii: `Burst Balloons — "Last Balloon" Perspective:

  [1, 3, 1, 5, 8, 1]   (1s are sentinels)
   0  1  2  3  4  5

  dp[i][j] = max coins, burst all strictly BETWEEN i and j.

  Key: "last balloon k to burst in (i,j)" means when k bursts,
  its only neighbors are i and j (all others already burst).
  So coins from bursting k = nums[i]*nums[k]*nums[j].

  dp[0][5] = max coins for entire array = ANSWER.

Fill order (by interval length):
  Length 1: dp[0][2], dp[1][3], dp[2][4], dp[3][5]
  Length 2: dp[0][3], dp[1][4], dp[2][5]
  Length 3: dp[0][4], dp[1][5]
  Length 4: dp[0][5] ← ANSWER`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n³)
  For each interval length L from 2 to n: O(n) starting points.
  For each (i,j) pair: O(n) split points k to try.
  Total: O(n) lengths × O(n) starts × O(n) splits = O(n³).

SPACE COMPLEXITY: O(n²)
  The dp table stores one value per (i,j) pair: O(n²).

COMMON INTERVAL DP COMPLEXITIES:
  Burst Balloons: O(n³) time, O(n²) space.
  Matrix Chain Multiplication: O(n³) time, O(n²) space.
  Merge Stones: O(n³) time, O(n²) space.

CAN WE DO BETTER?
  Some interval DP problems have O(n² log n) or O(n²) solutions with additional insights, but O(n³) is the standard for general interval DP.`,
      },
      {
        name: '6. Solved Easy — Palindromic Substrings Count (DP)',
        body: `PROBLEM STATEMENT:
Count the number of palindromic substrings in a string.
Example: s="abc" → 3 (a,b,c). s="aaa" → 6 (a,a,a,aa,aa,aaa).

WHY THIS PATTERN FITS:
dp[i][j] = is s[i..j] a palindrome? dp[i][j] = true if s[i]==s[j] AND dp[i+1][j-1] is true (or j-i<2). Classic interval DP.

PATTERN RECOGNITION PROCESS:
  1. Check contiguous substrings for palindrome property ✓
  2. dp[i][j] depends on dp[i+1][j-1] ✓
  → Interval DP (fill by increasing length).

VISUAL WALKTHROUGH:
  s="aaa". n=3.
  Length 1: dp[0][0]=dp[1][1]=dp[2][2]=true. Count=3.
  Length 2: dp[0][1]: s[0]='a'==s[1]='a' and j-i=1<2→true. Count=4. dp[1][2]=true. Count=5.
  Length 3: dp[0][2]: s[0]='a'==s[2]='a' and dp[1][1]=true→true. Count=6.
  Answer: 6 ✓`,
        ascii: `s = "aaa"

  dp table (palindrome check):
       0  1  2
  0    T  T  T
  1       T  T
  2          T

  Count of True values = 6 palindromes:
  "a"(0), "a"(1), "a"(2), "aa"(0-1), "aa"(1-2), "aaa"(0-2) ✓`,
      },
      {
        name: '6b. Pseudocode — Count Palindromes',
        body: `DRY RUN: s="abc"
  Length 1: dp[0][0]=dp[1][1]=dp[2][2]=T. Count=3.
  Length 2: dp[0][1]: 'a'!='b' → F. dp[1][2]: 'b'!='c' → F. Count=3.
  Length 3: dp[0][2]: 'a'!='c' → F. Count=3.
  Answer=3 ✓

COMPLEXITY: Time O(n²), Space O(n²)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function countSubstrings(s):
    n = length(s)
    dp = 2D boolean array n×n, all false
    count = 0

    // Fill by increasing length
    for length from 1 to n:
        for i from 0 to n-length:
            j = i + length - 1

            if s[i] == s[j] AND (j-i < 2 OR dp[i+1][j-1]):
                dp[i][j] = true
                count++

    return count`,
      },
      {
        name: '7. Solved Medium — Minimum Cost to Merge Stones',
        body: `PROBLEM STATEMENT:
Given n piles of stones, merge k consecutive piles at a time into one. Cost = sum of merged stones. Find minimum total cost to merge all into one pile. Return -1 if impossible.
Example: stones=[3,2,4,1], k=2 → 20.

WHY THIS PATTERN FITS:
dp[i][j] = minimum cost to reduce stones[i..j] to minimum number of piles (when possible). Interval DP: try all split points that result in valid sub-merge sequences.

PATTERN RECOGNITION PROCESS:
  1. Merge contiguous ranges, accumulating costs ✓
  2. Try all split points ✓
  3. Interval DP ✓

FEASIBILITY CHECK: Merging n piles into 1 with k-merge is only possible if (n-1) % (k-1) == 0.

VISUAL WALKTHROUGH: stones=[3,2,4,1], k=2
  prefix sums: [0,3,5,9,10]
  dp[0][3] = answer.
  
  Merge by length:
  Length 2: dp[0][1]=3+2=5, dp[1][2]=2+4=6, dp[2][3]=4+1=5.
  Length 3: dp[0][2]: merge (0,1)+(2)=5+6+no, or (0)+(1,2)=3+6. Try splits:
    k=2: dp[0][1]+dp[2][2]=5+0=5. prefix[0][2]=3+2+4=9. dp[0][2]=5+9=14.
    Wait this isn't quite right. Let me use the correct recurrence.
  
  dp[i][j] = minimum cost to merge stones[i..j] down to smallest units.
  (too complex to trace inline — key idea shown in pseudocode)`,
        ascii: `stones=[3,2,4,1], k=2

  With k=2: merge 2 at a time.
  
  Optimal: (3+2)=5→[5,4,1]. (5+4)=9→[9,1]. (9+1)=10→[10].
  Total: 5+9+10 = 24? Hmm.
  
  Or: (3+2)=5, (4+1)=5→[5,5]. (5+5)=10→[10].
  Total: 5+5+10 = 20 ✓
  
  Interval DP finds this optimal order.
  dp[0][3]=20 means minimum cost to merge stones[0..3] into 1 pile = 20.`,
      },
      {
        name: '7b. Pseudocode — Merge Stones',
        body: `COMPLEXITY: Time O(n³/k), Space O(n²)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function mergeStones(stones, k):
    n = length(stones)
    if (n - 1) % (k - 1) != 0: return -1   // impossible

    prefix = prefix sum array of stones
    dp = 2D array n×n, all 0s

    // Length goes from k to n (shorter intervals have cost 0 if length < k)
    for length from k to n:
        for i from 0 to n-length:
            j = i + length - 1
            dp[i][j] = infinity

            for m from i to j-1 step (k-1):   // split such that left subproblem can merge
                dp[i][j] = min(dp[i][j], dp[i][m] + dp[m+1][j])

            // If this interval can be merged into exactly 1 pile
            if (length - 1) % (k - 1) == 0:
                dp[i][j] += prefix[j+1] - prefix[i]   // add cost of final merge

    return dp[0][n-1]`,
      },
      {
        name: '8. Solved Hard — Burst Balloons',
        body: `PROBLEM STATEMENT:
Given n balloons with values nums[i], burst one at a time. When you burst balloon i, you get nums[i-1]*nums[i]*nums[i+1] coins (neighbors at burst time). Maximize total coins.
Example: nums=[3,1,5,8] → 167.

WHY THIS PATTERN FITS:
Thinking forward (which to burst next) is hard because bursting changes neighbors. Thinking BACKWARD ("which was last to burst in interval [i,j]?") fixes the neighbor problem — when balloon k is the LAST burst in (i,j), its neighbors ARE i and j.

PATTERN RECOGNITION PROCESS:
  1. Order-dependent problem (bursting changes future costs) ✓
  2. Reverse thinking: "last to burst" fixes the neighbors ✓
  3. Interval DP with "last balloon" pivot ✓
  → dp[i][j] = max coins from bursting all balloons strictly between i and j.

VISUAL WALKTHROUGH (abbreviated):
  nums=[3,1,5,8] + sentinels = [1,3,1,5,8,1].
  
  dp[i][j]: max coins from bursting everything strictly between indices i and j.
  
  Base: length-2 intervals (only one balloon between):
  dp[0][2]=1*3*1=3. dp[1][3]=3*1*5=15. dp[2][4]=1*5*8=40. dp[3][5]=5*8*1=40.
  
  Length-3 intervals:
  dp[0][3]: k=1(val=3): dp[0][1]+dp[1][3]+1*3*5=0+15+15=30.
            k=2(val=1): dp[0][2]+dp[2][3]+1*1*5=3+0+5=8. Max=30.
  dp[1][4]: k=2(val=1): dp[1][2]+dp[2][4]+3*1*8=0+40+24=64.
            k=3(val=5): dp[1][3]+dp[3][4]+3*5*8=15+0+120=135. Max=135.
  dp[2][5]: k=3(val=5): dp[2][3]+dp[3][5]+1*5*1=0+40+5=45.
            k=4(val=8): dp[2][4]+dp[4][5]+1*8*1=40+0+8=48. Max=48.
  
  Length-4 intervals:
  dp[0][4]: k=1,2,3. Try each and take max.
  dp[1][5]: k=2,3,4. Try each.
  
  dp[0][5] (full answer):
  k=1: dp[0][1]+dp[1][5]+1*3*1=0+? 
  k=2: dp[0][2]+dp[2][5]+1*1*1=3+48+1=52.
  k=3: dp[0][3]+dp[3][5]+1*5*1=30+40+5=75.
  k=4: dp[0][4]+dp[4][5]+1*8*1=...
  
  With full computation: dp[0][5]=167 ✓`,
        ascii: `"Last balloon" insight:

  [1 | 3, 1, 5, 8 | 1]   (| marks boundaries)
   sentinel           sentinel

  For dp[0][5], try k=1,2,3,4 as "last burst":
  
  If k=3 (val=5) is last burst in (0,5):
    Left: burst everything in (0,3) → dp[0][3]=30 coins
    Right: burst everything in (3,5) → dp[3][5]=40 coins
    k itself: 1*5*1=5 coins (neighbors are sentinels 1 and 1)
    Total: 30+40+5=75. (Not the maximum, but shows the structure)
  
  Maximum comes from trying all k and combining optimally.
  Answer = 167.`,
      },
      {
        name: '8b. Pseudocode — Burst Balloons',
        body: `COMPLEXITY:
  Time: O(n³) — n² intervals, n split points each
  Space: O(n²) — dp table

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function maxCoins(nums):
    // Add sentinel balloons with value 1 at both ends
    nums = [1] + nums + [1]
    n = length(nums)

    dp = 2D array n×n, all 0s
    // dp[i][j] = max coins from bursting all balloons strictly between i and j

    // Fill by increasing interval length
    for length from 2 to n-1:      // interval length between boundaries
        for i from 0 to n-1-length:
            j = i + length

            for k from i+1 to j-1:  // k is last balloon to burst in (i,j)
                coins = nums[i] * nums[k] * nums[j]
                dp[i][j] = max(dp[i][j], dp[i][k] + dp[k][j] + coins)

    return dp[0][n-1]`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Palindrome Substrings (Interval Check)
Difficulty: Easy
Why this pattern applies: dp[i][j] = is s[i..j] a palindrome? Fill by length. Use to solve Palindrome Partitioning problems.
Hint: s[i]==s[j] AND (j-i < 2 OR dp[i+1][j-1]). Fill length 1, then 2, then 3+.

Problem 2 — Longest Palindromic Substring (Expand Around Center)
Difficulty: Easy
Why this pattern applies: Interval DP or expand-around-center. dp[i][j]=palindrome. Max length dp[i][j] where dp[i][j]=true.
Hint: Either interval DP (fill as above) or O(n) expand-around-center (try each center and expand while palindrome).

MEDIUM:

Problem 1 — Strange Printer
Difficulty: Medium
Why this pattern applies: Minimum turns to print string where each turn prints one repeating character over a range. dp[i][j]=min turns to print s[i..j]. If s[i]==s[k] for some k in (i,j]: dp[i][j]=min(dp[i][j], dp[i][k-1]+dp[k][j]).
Hint: Interval DP. For each interval [i,j]: start with dp[i][j]=dp[i+1][j]+1 (print s[i] alone). Then for each k where s[k]==s[i]: dp[i][j]=min(dp[i][j], dp[i+1][k]+dp[k+1][j]).

Problem 2 — Minimum Cost Tree from Leaf Values
Difficulty: Medium
Why this pattern applies: Build a binary tree from leaf values to minimize sum of all non-leaf nodes. dp[i][j]=min sum for leaves[i..j]. Split at k: dp[i][k]+dp[k+1][j]+max(leaves[i..k])*max(leaves[k+1..j]).
Hint: Interval DP or stack-based O(n) greedy. For DP: for each split k, cost=dp[i][k]+dp[k+1][j]+max(i..k)*max(k+1..j).

HARD:

Problem 1 — Burst Balloons
Difficulty: Hard
Why this pattern applies: As described above. "Last balloon" reversed thinking + interval DP.
Hint: Add sentinels. dp[i][j] = max from bursting between i and j. Try all "last burst" k. O(n³).

Problem 2 — Remove Boxes
Difficulty: Hard
Why this pattern applies: Extended interval DP — state includes "how many boxes same as boxes[i] are attached to the left." dp[i][j][k] = max points removing boxes[i..j] with k extra copies of boxes[i] on the left.
Hint: 3D interval DP. dp[i][j][k] where k = count of boxes equal to boxes[i] appended on the left. Complex recurrence — look up carefully.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — DP INTERVALS

Pattern Purpose:
  Solve optimization problems on contiguous ranges by trying all ways to split the interval at midpoint k, computing answers for sub-intervals first.

Recognition Clues:
  • Problem on a range/interval
  • "Merge/burst/remove elements, cost depends on neighbors"
  • "Try all ways to parenthesize/split"
  • Order of operations matters, so try all orders

Common Use Cases:
  • Burst Balloons
  • Palindrome Substrings
  • Minimum Cost to Merge Stones
  • Strange Printer
  • Matrix Chain Multiplication
  • Minimum Cost Tree from Leaf Values

Complexity:
  Time:  O(n³) — n² intervals × n split points
  Space: O(n²) — dp table

Key Takeaways:
  1. FILL BY LENGTH: fill length-1 intervals first, then length-2, up to length-n
  2. TRY ALL SPLITS: for each (i,j), try all k from i to j-1 as split point
  3. REVERSE THINKING: for "burst balloons" type — think of LAST element to process, not first
  4. SUBINTERVALS READY: filling by length ensures dp[i][k] and dp[k+1][j] are already computed when filling dp[i][j]
  5. SENTINELS: add boundary values (like value-1 balloons) to simplify edge cases`,
      },
    ],
  },

  // ============================================================
  // 27. DP ON TREES
  // ============================================================
  pat_dp_trees: {
    title: 'DP on Trees',
    why: 'DP on Trees solves optimization problems on tree structures where the answer for a node depends on answers from its subtrees. Tree diameter, maximum path sum, binary tree cameras, and tree coloring are all solved with this pattern.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS DP ON TREES?
DP on Trees is postorder DFS where each node computes some value based on results returned by its children. The "state" is attached to each node, and we build solutions bottom-up: leaves first, then their parents, all the way to the root.

WHY DOES IT EXIST?
Tree problems often have optimal substructure: the best answer for a subtree rooted at node v can be computed from the best answers for v's children's subtrees. Without DP (memoization), recomputing subtree properties naively can be O(n²) or worse.

WHAT PROBLEM DOES IT SOLVE?
  • Maximum path sum in a binary tree (path can go through any node)
  • Diameter of a binary tree (longest path between any two nodes)
  • Binary Tree Cameras (minimum cameras to cover all nodes)
  • Maximum independent set on a tree (select nodes, no two adjacent)
  • Tree coloring (minimum colors, DP on subtree states)
  • Count good nodes (nodes ≥ all ancestors on path from root)
  • Sum of distances in tree
  • House Robber III (cannot rob parent and child together)

REAL-WORLD ANALOGY:
Company org chart: CEO → VPs → Managers → Employees. The maximum "value" you can extract from a department depends on what each sub-department can provide. Each manager reports the best outcome from their team upward. The CEO combines all VP reports. This bottom-up aggregation IS DP on Trees.`,
        ascii: `DP on Trees — Bottom-Up Structure:

        A
       / \\
      B   C
     / \\
    D   E

  Process D: return dp(D) = base_case.
  Process E: return dp(E) = base_case.
  Process B: dp(B) = combine(dp(D), dp(E)).
  Process C: return dp(C) = base_case.
  Process A: dp(A) = combine(dp(B), dp(C)) ← ANSWER.

  Key: children are always processed BEFORE their parent.
  This is exactly POSTORDER DFS.

Max Path Sum — What each node returns:
  Return: max gain going DOWN from this node (for parent's use).
  Update: global max with path THROUGH this node (both sides).

  gain(node) = node.val + max(0, gain(left), gain(right))
  through(node) = node.val + max(0,gain(left)) + max(0,gain(right))`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Maximum/minimum over all paths in a tree"
  • "Select/skip nodes with constraints (no two adjacent nodes)"
  • "Subtree property combined with parent"
  • "Count something in each subtree"
  • "Tree camera coverage"
  • The answer for a node depends on its subtrees' answers

TYPICAL PROBLEM STATEMENTS:
  • "Maximum path sum (path may pass through any node)"
  • "Diameter of binary tree (longest path between any two nodes)"
  • "House Robber III: rob trees, no two adjacent nodes"
  • "Count of nodes in the largest subtree that is also a BST"
  • "Binary Tree Cameras: minimum cameras"
  • "Sum of distances in tree"

KEYWORDS:
  subtree, children, parent, bottom-up, path through, maximize/minimize
  over all subtrees, dependent on children, tree DP, rerooting

WHAT EACH NODE SHOULD RETURN:
  The DFS function for tree DP usually returns TWO types of information:
  1. Information for the PARENT to use (e.g., height, max gain downward)
  2. Updates to a GLOBAL variable (e.g., max path sum, diameter)
  Both happen in a single DFS pass.

WHEN NOT TO USE:
  ✗ Graph with cycles (not a tree) — use other DP or graph algorithms
  ✗ Problem only involves the root → leaves (top-down traversal may be simpler)
  ✗ No dependency between parent and child values`,
      },
      {
        name: '3. Core Idea',
        body: `THE POSTORDER DP TEMPLATE:

  globalResult = initial_value

  function dfs(node):
    if node is null: return base_case

    leftResult  = dfs(node.left)   // compute left subtree
    rightResult = dfs(node.right)  // compute right subtree

    // Update global result using this node and both subtrees
    globalResult = update(globalResult, node, leftResult, rightResult)

    // Return value for THIS NODE's parent to use
    return what_parent_needs(node, leftResult, rightResult)

  dfs(root)
  return globalResult

THE RETURN VALUE DESIGN:
  The key design decision is WHAT the DFS function returns.
  It returns what the PARENT needs to compute its own value.
  Examples:
  - Max Path Sum: return max gain going down (one direction only). Parent uses this to extend paths.
  - Diameter: return height of subtree. Parent uses left_height + right_height = path through.
  - House Robber III: return (rob_this_node, skip_this_node) pair. Parent chooses.
  - Cameras: return state (covered, has_camera, needs_camera). Parent reacts.

MULTIPLE RETURN VALUES:
  In Python: return tuple. In Java: return int[] or use global vars. In JS: return object.
  This is common — each node often needs to communicate MULTIPLE pieces of info upward.`,
        ascii: `Diameter of Tree — Height Returns:

        1
       / \\
      2   3
     / \\
    4   5

  dfs(4) = 1 (height). dfs(5) = 1.
  dfs(2): height = 1 + max(1,1) = 2.
           path_through_2 = 1 + 1 = 2 (left + right).
           globalDiameter = max(0, 2) = 2.
  dfs(3) = 1 (height). globalDiameter = max(2, 0) = 2.
  dfs(1): height = 1 + max(2,1) = 3.
           path_through_1 = 2 + 1 = 3 (going through node 1).
           globalDiameter = max(2, 3) = 3. ← ANSWER

House Robber III — Pair Returns:
  dfs(leaf) = (leaf.val, 0)    (rob this: get val; skip this: 0)
  dfs(node):
    (leftRob, leftSkip) = dfs(left)
    (rightRob, rightSkip) = dfs(right)
    rob_this   = node.val + leftSkip + rightSkip
    skip_this  = max(leftRob, leftSkip) + max(rightRob, rightSkip)
    return (rob_this, skip_this)
  Answer = max(dfs(root))`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Binary Tree Maximum Path Sum
Tree: -10→[9,20], 20→[15,7]

globalMax = -infinity

dfs(9):  left=null→0, right=null→0.
  through=9+0+0=9. globalMax=9. return max(0, 9+max(0,0))=9.

dfs(15): return max(0,15)=15. globalMax=max(9,15)=15.
dfs(7):  return max(0,7)=7. globalMax=15.

dfs(20): leftGain=15, rightGain=7.
  through=20+15+7=42. globalMax=max(15,42)=42.
  return 20+max(15,7)=35 (for parent).

dfs(-10): leftGain=max(0,9)=9, rightGain=max(0,35)=35.
  through=-10+9+35=34. globalMax=max(42,34)=42.
  return -10+max(9,35)=25.

Answer: globalMax=42 (path: 15→20→7) ✓

STEP-BY-STEP: Diameter of Binary Tree
Tree: 1→[2,3], 2→[4,5]

dfs(4)=1, dfs(5)=1, dfs(3)=1.
dfs(2): height=2. diameter through 2 = 1+1=2. globalDiam=2.
dfs(1): height=3. diameter through 1 = height(2)+height(3) = 2+1=3. globalDiam=3.
Answer: 3 (path 4→2→1→3 or 5→2→1→3) ✓`,
        ascii: `Diagram 1 — Max Path Sum Computation:

      -10
      /  \\
     9    20
         /  \\
        15   7

  Bottom up:
  9: gain=9. Through=9. Global=9.
  15: gain=15. Global=15.
  7: gain=7.
  20: gain=35. Through=42. Global=42. ← MAX PATH
  -10: through=34 < 42.

Diagram 2 — Diameter (Height Propagation):

      1
     / \\
    2   3
   / \\
  4   5

  height(4)=1, height(5)=1
  height(2)=2, diameter through 2 = 1+1=2
  height(3)=1
  height(1)=3, diameter through 1 = 2+1=3 ← ANSWER

Diagram 3 — House Robber III (Return Pairs):

      3
     / \\
    2   3
     \\   \\
      3   1

  dfs(3-leaf)=(3,0), dfs(1-leaf)=(1,0)
  dfs(2): rob=2+0+0=2, skip=max(3,0)+max(1,0)=4. return (2,4)
  dfs(3-right-child): rob=3+0+0=3, skip=max(1,0)=1. return (3,1)
  dfs(3-root): rob=3+4+1=8? No: rob=root.val+leftSkip+rightSkip=3+4+1=8. skip=max(2,4)+max(3,1)=4+3=7. return (8,7).
  Answer=max(8,7)=8 ✓`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY: O(n)
  Each node is visited exactly once in the DFS. All computations at each node are O(1) (combining children's results). Total: O(n).

SPACE COMPLEXITY: O(h)
  The DFS recursion stack depth equals the tree height h.
  Balanced tree: O(log n).
  Skewed tree: O(n).
  No extra arrays needed — results computed and returned on the DFS stack.

COMPARISON WITH NAIVE APPROACH:
  Naive "compute subtree result from scratch": O(n²) for a skewed tree (each node re-traverses its subtree).
  DP on Trees (bottom-up postorder): O(n) — each node's result used directly by parent, no recomputation.

WHY POSTORDER?
  Inorder (L→N→R): processes root before right subtree — we might need right subtree info before processing root.
  Preorder (N→L→R): processes root before children — children's info not available yet.
  Postorder (L→R→N): children processed first → their results available when processing parent. ✓`,
      },
      {
        name: '6. Solved Easy — Diameter of Binary Tree',
        body: `PROBLEM STATEMENT:
Given the root of a binary tree, return the length of the diameter (the longest path between any two nodes). The path may or may not pass through the root.
Example: root=[1,2,3,4,5] → 3 (path: 4→2→1→3 or 5→2→1→3).

WHY THIS PATTERN FITS:
The diameter through node v = height(left_subtree) + height(right_subtree). Compute height bottom-up (postorder DFS), and update global diameter at each node.

PATTERN RECOGNITION PROCESS:
  1. Longest path between any two nodes ✓
  2. Path through a node = left_height + right_height ✓
  3. Need subtree heights before computing diameter ✓
  → Postorder DFS returning height, updating global diameter.

VISUAL WALKTHROUGH:
  Tree: 1→[2,3], 2→[4,5]
  dfs(4)=1, dfs(5)=1. dfs(2): diameter_through=1+1=2, globalDiam=2, return 2.
  dfs(3)=1. dfs(1): diameter_through=2+1=3. globalDiam=3. Answer: 3 ✓`,
        ascii: `      1          Height  Diameter through
     / \\           ↓           ↓
    2   3          2           2+1=3 ← ANSWER
   / \\
  4   5
  
  height(4)=height(5)=height(3)=1
  height(2) = 1+max(1,1) = 2
  diameter through 2 = height(left)+height(right) = 1+1 = 2
  diameter through 1 = height(2)+height(3)  = 2+1 = 3`,
      },
      {
        name: '6b. Pseudocode — Diameter of Binary Tree',
        body: `DRY RUN: root=[1,2,3,null,null,4,5] (root=1, left=2, right=3, 2's children=null, 3's children=4,5)
  dfs(2): no children. return 1. globalDiam stays 0.
  dfs(4): return 1. dfs(5): return 1. dfs(3): diam=1+1=2. globalDiam=2. return 2.
  dfs(1): diam=1+2=3. globalDiam=3. return 3.
  Answer=3 ✓

COMPLEXITY: Time O(n), Space O(h)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

globalDiameter = 0

function diameterOfBinaryTree(root):
    globalDiameter = 0
    dfs(root)
    return globalDiameter

function dfs(node):
    if node is null: return 0

    leftHeight  = dfs(node.left)
    rightHeight = dfs(node.right)

    // Update diameter: path through this node
    globalDiameter = max(globalDiameter, leftHeight + rightHeight)

    // Return height of this subtree
    return 1 + max(leftHeight, rightHeight)`,
      },
      {
        name: '7. Solved Medium — House Robber III',
        body: `PROBLEM STATEMENT:
The thief wants to rob houses arranged in a binary tree. Cannot rob two directly linked (parent-child) nodes. Return the maximum amount of money that can be robbed.
Example: root=[3,2,3,null,3,null,1] → 7 (rob 3,3,1 at levels 1,3,3).

WHY THIS PATTERN FITS:
For each node, two choices: rob it (can't rob children) or skip it (children can be robbed). Return a pair (rob_this, skip_this) for each subtree. Parent uses children's pairs to compute its own.

PATTERN RECOGNITION PROCESS:
  1. Tree structure with "adjacent nodes" constraint ✓
  2. Selection problem (rob or skip) ✓
  3. Answer for each node depends on children's answers ✓
  → Postorder DFS returning (rob, skip) pair.

VISUAL WALKTHROUGH:
  Tree: 3→[2,3], 2→[null,3], 3→[null,1]
  dfs(3-leaf)=(3,0). dfs(1-leaf)=(1,0).
  dfs(2): rob=2+skip(right 3)=2+0=2... wait.
  
  Let me trace correctly:
  dfs(3-right-subtree-leaf,val=3): (3,0).
  dfs(1-leaf): (1,0).
  dfs(3-right-child,val=3): rob=3+skip(1)=3+0=3. skip=max(1,0)=1. return (3,1).
  dfs(3-left-null-child,val=3): rob=3+skip(null)=3+0+0=3. skip=max(3,0)+max(1,0)... 
  
  Correct trace (tree: 3→[2,3], 2→[null,3], right 3→[null,1]):
  node "3 at pos 3" (val=3, right child=null but text says right child is 3 with child 1):
  dfs(1): (1,0). dfs(3 parent of 1): rob=3+0=3, skip=max(1,0)=1. return (3,1).
  dfs(3 at pos 2): rob=3+0=3, skip=max(3,1)=3. Hmm this gives (3,3).
  Wait let me use: root=[3,2,3,null,3,null,1]
  Level 1: 3. Level 2: 2 (left), 3 (right). Level 3: null,3(right of 2), null,1(right of 3).
  dfs(3 at level 3, no children): (3,0).
  dfs(1 at level 3): (1,0).
  dfs(2): rob=2+0+0=2 (skip both children, left=null, right=3-leaf, skip(right)=0). skip=max(0,0)+max(3,0)=3. return (2,3).
  dfs(3 right): rob=3+0+0=3 (left=null, right=1-leaf, skip(right)=0). skip=max(0,0)+max(1,0)=1. return (3,1).
  dfs(root=3): rob=3+skip(2)+skip(3-right)=3+3+1=7. skip=max(2,3)+max(3,1)=3+3=6. return (7,6).
  Answer=max(7,6)=7 ✓`,
        ascii: `Tree:       3       ← root
           / \\
          2   3
           \\   \\
            3   1

  Bottom-up computation:
  3(leaf)=(3,0)  1(leaf)=(1,0)
  
  2: rob=2+skip(right 3)=2+0=2. skip=max(3,0)=3. → (2,3)
  3(right): rob=3+skip(1)=3+0=3. skip=max(1,0)=1. → (3,1)
  
  root 3: rob=3+skip(2)+skip(3)=3+3+1=7
           skip=max(rob2,skip2)+max(rob3,skip3)=max(2,3)+max(3,1)=3+3=6
  
  Answer = max(7,6) = 7 ✓`,
      },
      {
        name: '7b. Pseudocode — House Robber III',
        body: `DRY RUN: tree=[4,1,null,2,null,3]  (left-leaning chain: 4→1→2→3)
  dfs(3): (3,0).
  dfs(2): rob=2+skip(3)=2+0=2. skip=max(3,0)=3. return (2,3).
  dfs(1): rob=1+skip(2)=1+3=4. skip=max(2,3)=3. return (4,3).
  dfs(4): rob=4+skip(1)=4+3=7. skip=max(4,3)=4. return (7,4).
  Answer=max(7,4)=7 ✓ (rob 4 and 2, skip 1 and 3: 4+2=6? Or rob 4 and 3: 4+3=7 ✓)

COMPLEXITY: Time O(n), Space O(h)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function rob(root):
    (robRoot, skipRoot) = dfs(root)
    return max(robRoot, skipRoot)

function dfs(node):
    if node is null: return (0, 0)

    (leftRob, leftSkip)   = dfs(node.left)
    (rightRob, rightSkip) = dfs(node.right)

    // Rob this node: must skip both children
    rob_this  = node.val + leftSkip + rightSkip

    // Skip this node: children can be robbed or skipped (take best)
    skip_this = max(leftRob, leftSkip) + max(rightRob, rightSkip)

    return (rob_this, skip_this)`,
      },
      {
        name: '8. Solved Hard — Binary Tree Cameras',
        body: `PROBLEM STATEMENT:
Install cameras on tree nodes. A camera at node v covers v, its parent, and its children. Return the minimum number of cameras needed to cover all nodes.
Example: root=[0,0,null,0,0] → 1. root=[0,0,null,0,null,0,null,null,0] → 2.

WHY THIS PATTERN FITS:
Greedy DP on Tree: each node has 3 states:
  0 = UNCOVERED (needs a camera from parent)
  1 = HAS CAMERA
  2 = COVERED (by child camera)
Process bottom-up. Leaf nodes return 0 (uncovered — let parent handle).
If any child is uncovered (state=0), this node MUST have a camera.
If any child has a camera (state=1), this node is covered (state=2).

PATTERN RECOGNITION PROCESS:
  1. Coverage constraint on tree ✓
  2. Each node's state depends on children's states ✓
  3. Greedy: push cameras as high as possible (let leaves be uncovered) ✓
  → Postorder DFS with 3-state return.

VISUAL WALKTHROUGH:
  Tree: [0,0,null,0,0] → root=0, left=0, right=null, left's children=0,0
  Level 3 (leaves at val=0): both return state=0 (uncovered).
  Level 2 (node val=0, children=0,0): child is uncovered → PLACE CAMERA. cameras=1. return state=1.
  Level 1 (root val=0, left=state1, right=null): left has camera → covered. return state=2.
  Root is covered by child camera. Total cameras=1 ✓.`,
        ascii: `States: 0=UNCOVERED, 1=HAS_CAMERA, 2=COVERED

  Tree:   0            ← root
          |
          0            ← will be covered by child camera
         / \\
        0   0          ← leaves return 0 (uncovered)

  dfs(leaf-0)=0 (uncovered)
  dfs(leaf-0)=0
  dfs(parent-0): child returns 0 → must place camera! cameras=1. return 1.
  dfs(root-0): child returns 1 (has camera) → covered! return 2.
  Root is covered. cameras=1 ✓

  Decision tree:
  if any child == 0 (UNCOVERED): place camera → return 1. cameras++
  elif any child == 1 (HAS CAMERA): we are covered → return 2
  else (all children == 2 or null): we are uncovered → return 0 (let parent cover us)
  
  Special case: if root returns 0 → root is uncovered → place camera there too!`,
      },
      {
        name: '8b. Pseudocode — Binary Tree Cameras',
        body: `DRY RUN: single node tree (root only, no children).
  dfs(root): both children null (return 0 each). No child is 0 (null treated as covered=2).
  Wait: null children treated as state=2 (covered, don't need camera).
  No child is 0 → no child is 1 → all children are 2 → root returns 0 (uncovered).
  After DFS: root returned 0 → root is uncovered → cameras++.
  Answer: 1 camera at root ✓ (single node must have its own camera).

COMPLEXITY: Time O(n), Space O(h)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

cameras = 0

function minCameraCover(root):
    cameras = 0
    // If root is uncovered after DFS, add one camera at root
    if dfs(root) == 0:
        cameras++
    return cameras

function dfs(node):
    // Null nodes are considered "covered" (don't need cameras)
    if node is null: return 2

    leftState  = dfs(node.left)
    rightState = dfs(node.right)

    // If any child is UNCOVERED → must place camera here
    if leftState == 0 OR rightState == 0:
        cameras++
        return 1   // HAS_CAMERA

    // If any child HAS a camera → this node is covered
    if leftState == 1 OR rightState == 1:
        return 2   // COVERED

    // All children are covered but don't have cameras → we are uncovered
    return 0   // UNCOVERED (parent must cover us)`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Maximum Depth of Binary Tree
Difficulty: Easy
Why this pattern applies: Postorder DFS returning subtree height. max_depth(node) = 1 + max(depth(left), depth(right)). Classic tree DP.
Hint: return 0 for null. For each node: return 1 + max(dfs(left), dfs(right)).

Problem 2 — Sum of Left Leaves
Difficulty: Easy
Why this pattern applies: Sum only leaf nodes that are left children. Pass a flag to DFS indicating if current node is a left child. If leaf and left child → contribute to sum.
Hint: DFS with isLeft flag. At each call: dfs(node.left, true), dfs(node.right, false). If node is leaf and isLeft → add to sum.

MEDIUM:

Problem 1 — Longest ZigZag Path in Binary Tree
Difficulty: Medium
Why this pattern applies: Each node returns two values: longest zigzag going left and going right from this node. Parent uses the opposite direction's length + 1.
Hint: dfs(node) returns (left_zigzag_length, right_zigzag_length). Parent uses: left_len = right_zigzag_of_left_child + 1, right_len = left_zigzag_of_right_child + 1.

Problem 2 — Count Nodes Equal to Average of Subtree
Difficulty: Medium
Why this pattern applies: Each node's subtree average depends on subtree sum and count. Return (sum, count) pair. At each node, check if val == sum/count.
Hint: dfs(node) returns (subtree_sum, subtree_count). If node.val == subtree_sum/subtree_count: increment global counter.

HARD:

Problem 1 — Binary Tree Maximum Path Sum
Difficulty: Hard
Why this pattern applies: As described — postorder DFS returning max gain downward, updating global max with path through each node.
Hint: dfs(node) returns max(0, node.val + max(dfs(left), dfs(right))). Update globalMax with node.val + max(0,dfs(left)) + max(0,dfs(right)).

Problem 2 — Sum of Distances in Tree
Difficulty: Hard
Why this pattern applies: Two-pass tree DP (rerooting technique). First pass: compute answer for root and subtree sizes. Second pass: recompute answers for all nodes using parent's answer.
Hint: Pass 1 (postorder): compute count[v] (nodes in subtree) and ans[root]. Pass 2 (preorder): ans[child] = ans[parent] - count[child] + (n - count[child]) for each edge direction.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — DP ON TREES

Pattern Purpose:
  Compute optimal values over tree structures by processing nodes bottom-up (postorder DFS), combining children's results to compute each node's value.

Recognition Clues:
  • "Maximum/minimum path or sum in a tree"
  • "Select/skip nodes with adjacent constraints"
  • "Subtree properties combined upward"
  • "Coverage, coloring, or state-based tree problems"

Common Use Cases:
  • Binary Tree Maximum Path Sum
  • Diameter of Binary Tree
  • House Robber III
  • Binary Tree Cameras
  • Longest ZigZag Path
  • Sum of Distances in Tree

Complexity:
  Time:  O(n) — each node visited once in postorder DFS
  Space: O(h) — recursion stack (O(log n) balanced, O(n) skewed)

Key Takeaways:
  1. POSTORDER: process children BEFORE parent — children's results available for parent's computation
  2. RETURN WHAT PARENT NEEDS: design the return value carefully — it's what the parent requires to compute its own state
  3. GLOBAL + LOCAL: maintain a global result (e.g., max path sum) AND return local info (e.g., max gain downward) in one DFS
  4. MULTIPLE RETURN VALUES: return pairs/tuples when two pieces of info needed (rob/skip, states)
  5. NULL IS BASE CASE: null nodes return the identity value (0 for sums, false for coverage, etc.)`,
      },
    ],
  },


  // ============================================================
  // 28. BIT MANIPULATION
  // ============================================================
  pat_bit_manip: {
    title: 'Bit Manipulation',
    why: 'Bit Manipulation is the art of using bitwise operators to solve problems faster and with less memory. It turns O(n) loops into O(1) operations, detects duplicates without extra space, counts set bits, and generates all subsets. These tricks appear in every senior-level and FAANG coding interview.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS BIT MANIPULATION?
Every integer in memory is a sequence of bits (0s and 1s). Bit manipulation directly operates on these bits using bitwise operators — AND (&), OR (|), XOR (^), NOT (~), left shift (<<), and right shift (>>). These are hardware-level operations that execute in a single CPU clock cycle.

WHY DOES IT EXIST?
Many problems that seem to require loops, hash maps, or extra arrays can be solved in O(1) time and O(1) space using bit tricks. Subsets, parity checks, power-of-2 detection, and finding single/missing numbers all collapse into one-liners with bit manipulation.

WHAT PROBLEM DOES IT SOLVE?
  • Find the only non-duplicated number in an array (XOR trick)
  • Count number of 1-bits (popcount / Hamming weight)
  • Check if a number is a power of 2
  • Generate all 2^n subsets of a set
  • Swap two variables without a temp variable
  • Find missing number in [1,n] range
  • Reverse bits of an integer
  • Add two numbers without using + (bit adder)
  • Find two non-repeating numbers in an array

REAL-WORLD ANALOGY:
Think of a light panel with 8 switches. Each switch is one bit — ON (1) or OFF (0). XOR is like a toggle: XOR with 1 flips the switch, XOR with 0 keeps it. AND is like a mask: only show me the switches I care about. OR is like turning on extra switches. These board-level operations apply to every integer in computing.`,
        ascii: `Core Bitwise Operations:

  a = 0110  (6 in decimal)
  b = 1010  (10 in decimal)

  a & b = 0010   AND: bit is 1 only if BOTH are 1
  a | b = 1110   OR:  bit is 1 if EITHER is 1
  a ^ b = 1100   XOR: bit is 1 if bits are DIFFERENT
  ~a    = ...1001 NOT: flip all bits (two's complement)
  a << 1 = 1100  Left shift: multiply by 2
  a >> 1 = 0011  Right shift: divide by 2 (floor)

  KEY XOR PROPERTIES:
  a ^ a = 0     (any number XOR itself = 0)
  a ^ 0 = a     (any number XOR 0 = itself)
  XOR is commutative and associative.
  So: a^b^a = b  (the duplicate cancels out!)`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Find the single number that appears only once (all others appear twice)"
  • "Check if a number is a power of 2"
  • "Count the number of 1-bits"
  • "Generate all subsets" — exponential enumeration via bitmask
  • "Swap without temp", "toggle a bit", "check/set/clear a specific bit"
  • "Find missing number in [1,n]"
  • "Find two non-repeating numbers among duplicates"
  • "Hamming distance between two integers"
  • Problem involves O(1) space and manipulating individual bits

TYPICAL PROBLEM STATEMENTS:
  • "Single Number: every element appears twice except one. Find it." (XOR all)
  • "Number of 1 Bits: count set bits in n" (popcount)
  • "Power of Two: is n a power of 2?" (n & (n-1) == 0)
  • "Sum of Two Integers without using +" (bit adder)
  • "Subsets: generate all 2^n subsets using bitmask"
  • "Missing Number: [0..n] with one missing" (XOR with indices)
  • "Reverse Bits: reverse the 32 bits of an integer"

KEYWORDS:
  bits, XOR, AND, OR, set bit, toggle, count ones, power of two,
  bitmask, subset, bitwise, Hamming, single number, flip

WHEN NOT TO USE:
  ✗ Numbers are not integers or very large floats
  ✗ Problem clearly needs data structures (hash maps, trees)
  ✗ Complex logic that bit tricks don't simplify
  ✗ Code readability is critical and no performance gain`,
      },
      {
        name: '3. Core Idea — The Essential Bit Tricks',
        body: `TRICK 1 — CHECK IF BIT k IS SET:
  (n >> k) & 1 == 1
  Right shift n by k, check last bit.

TRICK 2 — SET BIT k:
  n | (1 << k)
  OR with a mask that has only bit k as 1.

TRICK 3 — CLEAR BIT k:
  n & ~(1 << k)
  AND with a mask that has bit k as 0.

TRICK 4 — TOGGLE BIT k:
  n ^ (1 << k)
  XOR with a mask that has bit k as 1.

TRICK 5 — CHECK POWER OF 2:
  n > 0 AND (n & (n-1)) == 0
  Powers of 2 have exactly one 1-bit. n-1 flips all bits below it.
  n=8(1000), n-1=7(0111). 1000 & 0111 = 0000. ✓

TRICK 6 — COUNT SET BITS (Brian Kernighan):
  count = 0
  while n != 0: n = n & (n-1); count++
  Each step removes the lowest set bit. O(number of set bits).

TRICK 7 — XOR ALL ELEMENTS (Single Number):
  XOR every element. Duplicates cancel (a^a=0). Single remains.
  result = nums[0]^nums[1]^...^nums[n-1]
  All pairs cancel, the single element remains.

TRICK 8 — LOWEST SET BIT:
  n & (-n) or n & (~n + 1)
  Isolates the rightmost 1-bit. Used in Fenwick Trees.

TRICK 9 — BITMASK SUBSETS:
  For a set of n elements, iterate mask from 0 to (1<<n)-1.
  If bit k of mask is set → element k is in the subset.`,
        ascii: `Power of 2 Check:
  n=8:  1000
  n-1=7: 0111
  &:    0000 = 0 → IS power of 2 ✓

  n=6:  0110
  n-1=5: 0101
  &:    0100 ≠ 0 → NOT power of 2 ✓

Brian Kernighan — Remove Lowest Set Bit:
  n=12: 1100
  n-1=11: 1011
  n & (n-1) = 1000  → removed bit at position 2

  n=8: 1000
  n-1=7: 0111
  n & (n-1) = 0000  → 1 bit removed, n becomes 0 (1 set bit counted)

Bitmask Subsets for {A, B, C}:
  mask=000 (0): {} empty set
  mask=001 (1): {A}
  mask=010 (2): {B}
  mask=011 (3): {A,B}
  mask=100 (4): {C}
  mask=101 (5): {A,C}
  mask=110 (6): {B,C}
  mask=111 (7): {A,B,C}
  Total: 2^3=8 subsets`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: XOR to Find Single Number
nums = [4, 1, 2, 1, 2]

XOR all elements:
  result = 4 ^ 1 ^ 2 ^ 1 ^ 2
  = 4 ^ (1^1) ^ (2^2)    (reorder — XOR is commutative)
  = 4 ^ 0 ^ 0
  = 4

Answer: 4 ✓ (appears once; all others appear twice and cancel)

STEP-BY-STEP: Sum Without + (Bit Adder)
a=3(011), b=5(101). Want 3+5=8(1000).

The bit-adder loop:
  Iteration 1:
    carry = (a & b) << 1 = (011 & 101)<<1 = 001<<1 = 010
    a     = a ^ b        = 011 ^ 101       = 110
    (a=6, b=carry=2)
  Iteration 2:
    carry = (6 & 2) << 1 = (110 & 010)<<1 = 010<<1 = 100
    a     = 6 ^ 2        = 110 ^ 010       = 100
    (a=4, b=4)
  Iteration 3:
    carry = (4 & 4) << 1 = 100<<1 = 1000
    a     = 4 ^ 4        = 000
    (a=0, b=8)
  Iteration 4:
    carry = (0 & 8) << 1 = 0
    a     = 0 ^ 8        = 8
    b=0 → STOP.
  Answer: a=8=1000 ✓`,
        ascii: `Diagram 1 — XOR Cancellation:

  nums = [4, 1, 2, 1, 2]

  4 = 100
  1 = 001  ← pair
  2 = 010  ← pair
  1 = 001  ← cancels with first 1
  2 = 010  ← cancels with first 2

  XOR chain: 100 ^ 001 ^ 010 ^ 001 ^ 010
  Pairs cancel: 001^001=000, 010^010=000
  Remaining: 100 = 4 ✓

Diagram 2 — Bit Manipulation Cheat Sheet:

  Operation        | Bit Trick           | Example (n=12=1100)
  ─────────────────────────────────────────────────────────────
  Check bit k      | (n>>k) & 1          | bit2: (12>>2)&1 = 1
  Set bit k        | n | (1<<k)          | set bit0: 12|1=1101=13
  Clear bit k      | n & ~(1<<k)         | clr bit2: 12&~4=1000=8
  Toggle bit k     | n ^ (1<<k)          | tgl bit3: 12^8=0100=4
  Is power of 2    | n>0 && (n&(n-1))==0 | 12: 12&11=8≠0 → No
  Remove low bit   | n & (n-1)           | 12: 12&11=8
  Isolate low bit  | n & (-n)            | 12: 12&(-12)=4

Diagram 3 — Two Non-Repeating Numbers:

  nums=[1,2,1,3,2,5] → non-repeating: {3, 5}
  
  Step 1: XOR all → 3^5 = 011^101 = 110 (bit diff=6)
  Step 2: Find any set bit of 6 → bit1 (value 2)
  Step 3: Divide nums into two groups by bit1:
    Group A (bit1=1): 2,3,2 → XOR=3
    Group B (bit1=0): 1,1,5 → XOR=5
  Answer: [3, 5] ✓`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY:
  Most single bit tricks: O(1) — one or two operations.
  Count set bits (Brian Kernighan): O(number of set bits) ≤ O(32) = O(1) for 32-bit ints.
  Single Number (XOR all): O(n) — one pass through array.
  Generate all subsets (bitmask): O(2^n × n) — 2^n masks, each O(n) to process.
  Sum Without + (bit adder): O(log max_value) — at most 32 iterations.

SPACE COMPLEXITY:
  All single-value bit tricks: O(1) — just integers.
  Bitmask subsets: O(1) extra (subsets stored separately if needed).
  XOR tricks: O(1) — no extra data structures.

WHY BIT OPERATIONS ARE O(1):
  CPU handles a full 32-bit or 64-bit integer in one clock cycle. Whether you AND 4 bits or 64 bits, it takes one instruction. This is fundamentally different from loop-based approaches.

COMPARISON:
  Problem                   Naive        Bit Trick   
  ──────────────────────────────────────────────────
  Single number             O(n) hash    O(n), O(1) space XOR
  Power of 2 check          O(log n)     O(1) one operation
  Count set bits            O(32)        O(k) Brian Kernighan
  Generate subsets          O(2^n)       O(2^n) cleaner code
  ──────────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Single Number',
        body: `PROBLEM STATEMENT:
Given a non-empty array of integers where every element appears twice except for one, find that single element. Must be O(n) time and O(1) space.
Example: nums=[2,2,1] → 1. nums=[4,1,2,1,2] → 4.

WHY THIS PATTERN FITS:
XOR of all elements cancels every pair (a^a=0) and leaves only the single element (a^0=a). One pass, zero extra memory. The O(1) space constraint rules out hash sets — XOR is the only clean solution.

PATTERN RECOGNITION PROCESS:
  1. "Every element appears twice except one" ✓
  2. "O(1) space" — no hash map ✓
  3. XOR: pairs cancel, single survives ✓
  → XOR all elements together.

VISUAL WALKTHROUGH:
  nums = [4, 1, 2, 1, 2]
  XOR: 4^1=5, 5^2=7, 7^1=6, 6^2=4. Answer: 4 ✓`,
        ascii: `  nums = [4, 1, 2, 1, 2]

  4 = 100
      XOR
  1 = 001 → 101
      XOR
  2 = 010 → 111
      XOR
  1 = 001 → 110
      XOR
  2 = 010 → 100 = 4 ← answer ✓

  Why: duplicate 1s cancel (001^001=000)
       duplicate 2s cancel (010^010=000)
       Only 4 (100) remains.`,
      },
      {
        name: '6b. Pseudocode — Single Number',
        body: `DRY RUN: nums=[1]
  result = 1. Only one element. Answer=1 ✓

  nums=[1,0,1]
  result=1^0=1, 1^1=0. Answer=0 ✓

COMPLEXITY: Time O(n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function singleNumber(nums):
    result = 0
    for each num in nums:
        result = result ^ num   // XOR accumulation
    return result
    // All pairs cancel out (a^a=0), single element remains (a^0=a)`,
      },
      {
        name: '7. Solved Medium — Counting Bits',
        body: `PROBLEM STATEMENT:
Given an integer n, return an array ans of length n+1 such that for each i (0 ≤ i ≤ n), ans[i] is the number of 1s in the binary representation of i.
Example: n=5 → [0,1,1,2,1,2]. (0=0b0, 1=0b1, 2=0b10, 3=0b11, 4=0b100, 5=0b101)

WHY THIS PATTERN FITS:
DP + bit trick. For any number i:
  If i is even: its binary is the same as i/2 shifted left (one more 0 added). So bits(i) = bits(i>>1).
  If i is odd: same as i-1 (even) but with last bit set. So bits(i) = bits(i>>1) + 1.
Unified: ans[i] = ans[i>>1] + (i&1).

PATTERN RECOGNITION PROCESS:
  1. Count set bits for a range ✓
  2. i>>1 is related to i (removes last bit) ✓
  3. Recurrence: ans[i] = ans[i>>1] + (i & 1) ✓
  → DP with bit shift trick.

VISUAL WALKTHROUGH:
  n=5. ans=[0,0,0,0,0,0].
  i=1: ans[1]=ans[0]+(1&1)=0+1=1.
  i=2: ans[2]=ans[1]+(2&1)=1+0=1.
  i=3: ans[3]=ans[1]+(3&1)=1+1=2.
  i=4: ans[4]=ans[2]+(4&1)=1+0=1.
  i=5: ans[5]=ans[2]+(5&1)=1+1=2.
  Answer: [0,1,1,2,1,2] ✓`,
        ascii: `Key insight: i >> 1 = i / 2 (floor)
  i and i>>1 differ only in the last bit.

  i=6 (110): i>>1=3 (011). bits(6) = bits(3) + 0 (last bit of 6 is 0)
  i=7 (111): i>>1=3 (011). bits(7) = bits(3) + 1 (last bit of 7 is 1)

  Table:
  i:   0   1   2   3   4   5
  bin: 000 001 010 011 100 101
  ans: 0   1   1   2   1   2

  ans[i] = ans[i >> 1] + (i & 1)
           (bits of i/2) + (last bit of i)`,
      },
      {
        name: '7b. Pseudocode — Counting Bits',
        body: `DRY RUN: n=4
  ans=[0,0,0,0,0]
  i=1: ans[0]+(1&1)=0+1=1 → ans=[0,1,0,0,0]
  i=2: ans[1]+(2&1)=1+0=1 → ans=[0,1,1,0,0]
  i=3: ans[1]+(3&1)=1+1=2 → ans=[0,1,1,2,0]
  i=4: ans[2]+(4&1)=1+0=1 → ans=[0,1,1,2,1] ✓

COMPLEXITY: Time O(n), Space O(n) for output

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function countBits(n):
    ans = array of zeros, size n+1
    for i from 1 to n:
        ans[i] = ans[i >> 1] + (i & 1)
        // i>>1 drops last bit (already computed)
        // (i&1) adds 1 if last bit is set
    return ans`,
      },
      {
        name: '8. Solved Hard — Single Number III (Two Non-Repeating)',
        body: `PROBLEM STATEMENT:
Given an array where every element appears exactly twice except two elements that appear once. Find those two elements. Must be O(n) time and O(1) space.
Example: nums=[1,2,1,3,2,5] → [3,5] (or [5,3]).

WHY THIS PATTERN FITS:
Step 1: XOR all → gives xor = a^b (the two unique numbers XORed).
Step 2: Find any bit that is 1 in xor (that bit differs between a and b).
Step 3: Use that bit to split array into two groups. XOR each group separately → each gives one of the two unique numbers.

PATTERN RECOGNITION PROCESS:
  1. "Two elements appear once, rest appear twice" ✓
  2. XOR all gives a^b ✓
  3. Any set bit of a^b separates a and b into different groups ✓
  → XOR + group split using differentiating bit.

VISUAL WALKTHROUGH:
  nums=[1,2,1,3,2,5]. xor = 1^2^1^3^2^5 = 3^5 = 011^101 = 110 = 6.
  Any set bit of 6: bit1 (value 2).
  Group A (bit1=1): nums with (num&2)!=0 → [2,3,2]. XOR=3.
  Group B (bit1=0): nums with (num&2)==0 → [1,1,5]. XOR=5.
  Answer: [3, 5] ✓`,
        ascii: `Step 1: XOR all → a^b
  [1,2,1,3,2,5] → 3^5=6(110)

Step 2: Find a set bit of 6:
  6 & (-6) = 6 & (two's complement of 6)
  6   = ...0110
  -6  = ...1010
  6&-6= ...0010 = 2 (isolates lowest set bit)

Step 3: Split by bit1 (value 2):
  num & 2 != 0: [2, 3, 2] → XOR = 2^3^2 = 3
  num & 2 == 0: [1, 1, 5] → XOR = 1^1^5 = 5

Answer: [3, 5] ✓

Why split works:
  The differentiating bit is 1 in a and 0 in b (or vice versa).
  So a goes to one group, b to the other.
  Within each group, all duplicates cancel → the unique element remains.`,
      },
      {
        name: '8b. Pseudocode — Two Non-Repeating Numbers',
        body: `DRY RUN: nums=[3,5]
  xor = 3^5 = 6 (110). diff_bit = 6&(-6) = 2.
  Group A (num&2!=0): [3(011)→bit1=1], no 5 (5=101→bit1=0). Group=[3]. XOR=3.
  Group B (num&2==0): [5]. XOR=5.
  Answer: [3,5] ✓

COMPLEXITY: Time O(n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function singleNumberIII(nums):
    // Step 1: XOR all to get a^b
    xorAll = 0
    for each num in nums:
        xorAll ^= num

    // Step 2: Find a bit that differs between a and b
    // Lowest set bit of xorAll
    diffBit = xorAll & (-xorAll)

    // Step 3: Split into two groups and XOR each group
    a = 0
    b = 0
    for each num in nums:
        if num & diffBit != 0:
            a ^= num   // group with that bit set
        else:
            b ^= num   // group with that bit unset

    return [a, b]`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Number of 1 Bits (Hamming Weight)
Difficulty: Easy
Why this pattern applies: Count set bits. Use Brian Kernighan: n &= (n-1) removes the lowest set bit each iteration. Count how many times until n=0.
Hint: Repeat: n = n & (n-1); count++. The number of iterations equals the number of 1-bits.

Problem 2 — Power of Two
Difficulty: Easy
Why this pattern applies: Powers of 2 have exactly one set bit. n & (n-1) removes the lowest set bit. If result is 0, n had exactly one set bit → power of 2.
Hint: return n > 0 and (n & (n-1)) == 0. Handle edge case n=0.

MEDIUM:

Problem 1 — Reverse Bits
Difficulty: Medium (Easy in practice)
Why this pattern applies: Build the reversed 32-bit integer bit by bit. Shift result left by 1, OR in the last bit of n, then shift n right by 1.
Hint: Loop 32 times. Each iteration: result = (result << 1) | (n & 1); n >>= 1.

Problem 2 — Sum of Two Integers (Without + operator)
Difficulty: Medium
Why this pattern applies: Binary addition: sum without carry = XOR. Carry = AND shifted left. Repeat until no carry.
Hint: While b != 0: carry=(a&b)<<1; a=a^b; b=carry. Return a. Handle negative numbers with masking if language requires it.

HARD:

Problem 1 — Maximum XOR of Two Numbers
Difficulty: Hard
Why this pattern applies: Greedy bit-by-bit from MSB. For each bit from 31 to 0: assume we can achieve current bit as 1. Check if any two prefix values XOR to the assumed result using the prefix set.
Hint: Use a prefix trie or prefix set. For each bit position from high to low: assume result bit is 1. Check if prefix_of_a XOR prefix_of_b = assumed using hash set.

Problem 2 — Subsets Generated by Bitmask
Difficulty: Hard (Medium)
Why this pattern applies: Use bitmask from 0 to 2^n-1. For each mask, include element i if bit i is set. Enumerate all 2^n subsets without recursion.
Hint: for mask in range(1<<n): subset=[nums[i] for i in range(n) if mask & (1<<i)]. Total: 2^n subsets.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — BIT MANIPULATION

Pattern Purpose:
  Use hardware-level bitwise operations (AND, OR, XOR, shifts) to achieve O(1) space solutions to problems involving integers, duplicates, set membership, and bit-level properties.

Recognition Clues:
  • "Every element twice except one" → XOR all
  • "Power of two" → n & (n-1) == 0
  • "Count set bits" → Brian Kernighan / n & (n-1)
  • "O(1) space" with duplicates → XOR trick
  • "Generate all subsets" → bitmask 0..2^n-1

Common Use Cases:
  • Single Number (XOR)
  • Counting Bits (DP + bit shift)
  • Number of 1 Bits (Hamming weight)
  • Power of Two (n & (n-1))
  • Sum Without + (bit adder)
  • Two Non-Repeating Numbers (XOR + split)
  • Reverse Bits

Complexity:
  Time:  O(1) for single-integer tricks; O(n) for array scans
  Space: O(1) — no extra data structures

Key Takeaways:
  1. XOR PAIRS CANCEL: a^a=0, a^0=a → XOR all elements; duplicates cancel, single survives
  2. POWER OF 2: n & (n-1) removes lowest set bit; if result=0, exactly one bit was set
  3. BRIAN KERNIGHAN: count set bits by repeatedly doing n = n & (n-1) until n=0
  4. ISOLATE LOWEST BIT: n & (-n) gives only the rightmost 1-bit (used for two non-repeating)
  5. BITMASK SUBSETS: iterate mask from 0 to (1<<n)-1; check each bit to include/exclude elements`,
      },
    ],
  },

  // ============================================================
  // 29. MATH & NUMBER THEORY
  // ============================================================
  pat_math: {
    title: 'Math & Number Theory',
    why: 'Math & Number Theory patterns cover GCD, LCM, primes (Sieve), modular arithmetic, combinatorics, and digit manipulation — all of which appear regularly in interviews. Recognizing when to apply a mathematical shortcut versus writing a loop is a key differentiator.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THIS PATTERN?
This pattern covers problems whose optimal solution requires a mathematical formula, theorem, or number theory concept rather than standard data structure manipulation. The key insight is recognizing that the problem has mathematical structure that shortcuts computation.

WHY DOES IT EXIST?
Many problems that look like simulation challenges are actually solved by a formula in O(1) or O(√n). Trying to brute force them would be too slow. Math-based solutions require recognizing the underlying structure — prime factorization, modular properties, combinatorial identities, digit patterns.

WHAT PROBLEM DOES IT SOLVE?
  GCD / LCM:
    • Find GCD of numbers (Euclidean algorithm)
    • Find LCM using LCM(a,b) = a×b / GCD(a,b)
  
  PRIMES:
    • Check if a number is prime: trial division up to √n
    • Find all primes up to n: Sieve of Eratosthenes O(n log log n)
  
  MODULAR ARITHMETIC:
    • Fast modular exponentiation: a^b mod m in O(log b)
    • Modular inverse: a^(m-2) mod m (when m is prime, Fermat's little theorem)
    • Count combinations modulo prime
  
  COMBINATORICS:
    • nCr (combinations): Pascal's triangle or factorial + modular inverse
    • Catalan numbers: C(n) = C(n-1) × 2(2n-1) / (n+1)
  
  DIGIT PROBLEMS:
    • Reverse a number, check palindrome number
    • Count digits, digit sum, digital root
    • Happy numbers (cycle detection)

REAL-WORLD ANALOGY:
GCD and LCM: finding the smallest calendar slot that works for two repeating events. If event A repeats every 4 days and event B every 6 days, LCM(4,6)=12 → they align every 12 days. No simulation needed — just math.

Prime Sieve: in a security system, finding all prime numbers up to 10 million. The sieve marks multiples as composite in O(n log log n) — far faster than testing each individually.`,
        ascii: `Euclidean GCD Algorithm:
  GCD(48, 18):
  48 = 2×18 + 12 → GCD(48,18) = GCD(18,12)
  18 = 1×12 +  6 → GCD(18,12) = GCD(12,6)
  12 = 2×6  +  0 → GCD(12,6)  = GCD(6,0) = 6
  
  GCD(48,18) = 6. LCM = 48×18/6 = 144.

Sieve of Eratosthenes (find all primes ≤ 20):
  Mark multiples of 2: [2, 3, 5, 7, 9, 11, 13, 15, 17, 19]
  Mark multiples of 3: [2, 3, 5, 7, 11, 13, 17, 19]
  Mark multiples of 5: nothing new up to 20.
  Primes: [2, 3, 5, 7, 11, 13, 17, 19]`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Find GCD / LCM of two or more numbers"
  • "Count prime numbers up to n"
  • "Is this number prime?"
  • "Compute a^b mod m" (large exponent)
  • "Count combinations nCr mod prime"
  • "Find all factors of n"
  • "Is this a perfect square / perfect number?"
  • "Digit manipulation: reverse, palindrome, digit sum"
  • "Happy number" (digit-square cycle)
  • "Count trailing zeros in n!"

TYPICAL PROBLEM STATEMENTS:
  • "Count Primes: how many primes are less than n?"
  • "Ugly Number: numbers with prime factors only 2, 3, 5"
  • "Excel Sheet Column Number" (base-26 encoding)
  • "Reverse an Integer" (overflow detection)
  • "Palindrome Number without string conversion"
  • "Factorial Trailing Zeros: count zeros in n!"
  • "Sqrt(x): integer square root without sqrt()"
  • "Power(x, n): implement x^n efficiently"

KEYWORDS:
  prime, GCD, LCM, factorial, digits, reverse, palindrome number,
  power, modular, combination, sieve, trailing zeros, factors

WHEN NOT TO USE MATH-FIRST:
  ✗ Problem clearly involves data structures (arrays, trees)
  ✗ No clear formula visible and brute force is fast enough
  ✗ Problem is about searching, not number properties`,
      },
      {
        name: '3. Core Algorithms',
        body: `GCD (Euclidean Algorithm): O(log min(a,b))
  gcd(a, b):
    if b == 0: return a
    return gcd(b, a % b)

LCM: O(log min(a,b))
  lcm(a, b) = a * b / gcd(a, b)
  (Careful: compute a/gcd(a,b)*b to avoid overflow)

PRIMALITY CHECK: O(√n)
  isPrime(n):
    if n < 2: return false
    for i from 2 to √n:
      if n % i == 0: return false
    return true
  Why √n? If n has a factor > √n, it also has a factor < √n.

SIEVE OF ERATOSTHENES: O(n log log n)
  sieve(n):
    isPrime = array of true, size n+1
    isPrime[0] = isPrime[1] = false
    for i from 2 to √n:
      if isPrime[i]:
        for j from i*i to n step i:
          isPrime[j] = false
  Why start from i*i? All smaller multiples of i were already marked by smaller primes.

FAST POWER (Binary Exponentiation): O(log b)
  power(base, exp, mod):
    result = 1
    base = base % mod
    while exp > 0:
      if exp is odd: result = result * base % mod
      exp = exp / 2
      base = base * base % mod
    return result

FACTORIAL TRAILING ZEROS: O(log n)
  Count factors of 5 in n! (each pair of 2,5 gives a trailing zero; there are always more 2s than 5s).
  count = 0
  while n >= 5: n /= 5; count += n
  return count`,
        ascii: `Binary Exponentiation: 2^10 mod 1000

  exp=10 (binary: 1010)
  
  exp  | base     | result
  10   | 2        | 1       (exp even: base=2²=4)
  5    | 4        | 4       (exp odd:  result=1×4=4, base=4²=16)
  2    | 16       | 4       (exp even: base=16²=256)
  1    | 256      | 4×256%1000=1024%1000=24  (exp odd)
  0    | 256²     | 24      STOP.

  2^10 = 1024. 1024 % 1000 = 24 ✓

Trailing Zeros in n! (n=25):
  25/5  = 5   → 5 multiples of 5
  25/25 = 1   → 1 multiple of 25 (contributes 2nd factor of 5)
  Total = 6   → 25! ends in 6 zeros ✓`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Sieve of Eratosthenes (n=30)
Find all primes ≤ 30.

Initialize: all numbers 2..30 assumed prime.

i=2: Mark 4,6,8,10,12,14,16,18,20,22,24,26,28,30 as NOT prime.
i=3: Mark 9,12,15,18,21,24,27,30 as NOT prime. (6,12,... already marked)
i=4: 4 is not prime → skip.
i=5: Mark 25 as NOT prime. (10,15,20... already marked). Stop (5²=25≤30, 6²=36>30).

Remaining primes: 2,3,5,7,11,13,17,19,23,29. ✓

STEP-BY-STEP: Reverse Integer
x = 123. Expected output: 321.

Extract digits from right:
  pop = 123 % 10 = 3. x = 123/10 = 12. rev = 0*10+3 = 3.
  pop = 12 % 10 = 2.  x = 12/10 = 1.  rev = 3*10+2 = 32.
  pop = 1 % 10 = 1.   x = 1/10 = 0.   rev = 32*10+1 = 321.
  x = 0 → stop. Return 321 ✓

x = -123 → output: -321. Handle sign separately.
Overflow check: if rev > INT_MAX/10 → would overflow → return 0.`,
        ascii: `Diagram 1 — Sieve of Eratosthenes:

  Start:   2 3 4 5 6 7 8 9 10 11 12 13 14 15 ...30
  
  Cross 2: 2 3 . 5 . 7 . 9 .  11  .  13  .  15 ... (. = composite)
  Cross 3: 2 3 . 5 . 7 . . .  11  .  13  .   .  ... 
  Cross 5: 2 3 . 5 . 7 . . .  11  .  13  .   .  ..25..
  (stop at √30 ≈ 5.5)

  Primes: 2,3,5,7,11,13,17,19,23,29 ✓

Diagram 2 — GCD Euclidean (48,36):

  GCD(48,36): 48 = 1×36+12 → GCD(36,12)
  GCD(36,12): 36 = 3×12+0  → GCD(12,0) = 12
  
  GCD(48,36)=12 ✓

Diagram 3 — Pascal's Triangle (Combinations):

  nCr for small values:
       n=0:  1
       n=1:  1  1
       n=2:  1  2  1
       n=3:  1  3  3  1
       n=4:  1  4  6  4  1
  
  C(4,2)=6: row 4, column 2.
  C(n,r) = C(n-1,r-1) + C(n-1,r)  (Pascal's identity)`,
      },
      {
        name: '5. Complexity Analysis',
        body: `GCD (Euclidean): O(log min(a,b)) time, O(1) space.
  Why log? Each step reduces the larger number by at least half.

PRIMALITY CHECK: O(√n) time, O(1) space.
  Why √n? If no factor found up to √n, none exist > √n either.

SIEVE OF ERATOSTHENES: O(n log log n) time, O(n) space.
  Why log log n? The harmonic series of reciprocals of primes sums to O(log log n).

FAST POWER: O(log b) time, O(1) space.
  Why log b? Each iteration halves the exponent.

FACTORIALS / COMBINATIONS WITH MOD: O(n) preprocessing, O(1) per query.
  Precompute factorial[0..n] and inverse_factorial[0..n].
  nCr = factorial[n] * inv_factorial[r] * inv_factorial[n-r] mod p.

COMPARISON:
  Algorithm         Naive       Optimized   
  ─────────────────────────────────────────
  GCD(a,b)          O(min)      O(log min)
  Primality         O(n)        O(√n)
  All primes ≤ n    O(n√n)      O(n log log n) Sieve
  a^b mod m         O(b)        O(log b)
  ─────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Count Primes',
        body: `PROBLEM STATEMENT:
Return the number of prime numbers strictly less than n.
Example: n=10 → 4 (primes 2,3,5,7).

WHY THIS PATTERN FITS:
Sieve of Eratosthenes: mark composites by crossing out multiples of each prime. Far more efficient than testing each number individually. O(n log log n) vs O(n√n) brute force.

PATTERN RECOGNITION PROCESS:
  1. "Count all primes up to n" ✓
  2. Sieve eliminates composites systematically ✓
  → Sieve of Eratosthenes.

VISUAL WALKTHROUGH:
  n=10. isPrime=[F,F,T,T,T,T,T,T,T,T] (2..9 initially true).
  i=2: mark 4,6,8 composite.
  i=3: mark 9 composite.
  i=4: isPrime[4]=false → skip.
  Count trues from 2 to 9: [2,3,5,7] = 4. Answer: 4 ✓`,
        ascii: `Sieve for n=10:

  Index:    0  1  2  3  4  5  6  7  8  9
  Prime?:   F  F  T  T  T  T  T  T  T  T  (initial)
  
  i=2: mark 4,6,8 false.
  Index:    0  1  2  3  4  5  6  7  8  9
  Prime?:   F  F  T  T  F  T  F  T  F  T
  
  i=3: mark 9 false.
  Index:    0  1  2  3  4  5  6  7  8  9
  Prime?:   F  F  T  T  F  T  F  T  F  F
  
  Count trues: 2,3,5,7 → answer = 4 ✓`,
      },
      {
        name: '6b. Pseudocode — Count Primes',
        body: `DRY RUN: n=6
  isPrime=[F,F,T,T,T,T]. i=2: mark 4 false. isPrime=[F,F,T,T,F,T].
  Count trues from 2..5: 2,3,5 → 3 primes < 6. ✓

COMPLEXITY: Time O(n log log n), Space O(n)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function countPrimes(n):
    if n < 2: return 0
    isPrime = array of true, size n
    isPrime[0] = isPrime[1] = false

    i = 2
    while i * i < n:
        if isPrime[i]:
            j = i * i          // start from i*i (smaller multiples already marked)
            while j < n:
                isPrime[j] = false
                j += i
        i++

    count = 0
    for i from 2 to n-1:
        if isPrime[i]: count++
    return count`,
      },
      {
        name: '7. Solved Medium — Pow(x, n)',
        body: `PROBLEM STATEMENT:
Implement pow(x, n) which calculates x raised to the power n (x^n). n can be negative.
Example: pow(2.0, 10) → 1024.0. pow(2.1, 3) → 9.261. pow(2.0, -2) → 0.25.

WHY THIS PATTERN FITS:
Binary exponentiation (fast power). Instead of multiplying x n times (O(n)), we halve the exponent each step: x^n = x^(n/2) × x^(n/2) if n even; x^(n/2) × x^(n/2) × x if n odd. O(log n).

PATTERN RECOGNITION PROCESS:
  1. Computing a power efficiently ✓
  2. O(n) multiplication is too slow for large n ✓
  3. Binary exponentiation: halve exponent each step ✓
  → Fast power (binary exponentiation).

VISUAL WALKTHROUGH:
  pow(2, 10):
  10 is even: pow(2,10) = pow(2,5) × pow(2,5)
  5 is odd:   pow(2,5)  = pow(2,2) × pow(2,2) × 2
  2 is even:  pow(2,2)  = pow(2,1) × pow(2,1)
  1 is odd:   pow(2,1)  = pow(2,0) × pow(2,0) × 2 = 1×1×2 = 2
  Unwind: pow(2,2)=2×2=4. pow(2,5)=4×4×2=32. pow(2,10)=32×32=1024. ✓`,
        ascii: `pow(2, 10) — Recursion Tree:

  pow(2,10)
  └── pow(2,5) × pow(2,5)
       └── pow(2,2) × pow(2,2) × 2
            └── pow(2,1) × pow(2,1)
                 └── pow(2,0) × pow(2,0) × 2
                      └── 1 (base case)

  Total depth: log₂(10) ≈ 4 levels
  vs naive: 10 multiplications

  Iterative approach (bottom-up):
  exp=10(1010 in binary):
    bit1=0: result unchanged. base=x²
    bit2=1: result=x².       base=x⁴
    bit3=0: result unchanged. base=x⁸
    bit4=1: result=x²×x⁸=x¹⁰
  Final: x^10 ✓`,
      },
      {
        name: '7b. Pseudocode — Fast Power',
        body: `DRY RUN: pow(2, -3)
  n<0 → x=1/2=0.5, n=3.
  n=3(odd): result=0.5. x=0.25. n=1.
  n=1(odd): result=0.5×0.25=0.125. x=0.0625. n=0.
  n=0: stop. Return 0.125 = 1/8 = 2^(-3) ✓

COMPLEXITY: Time O(log |n|), Space O(1) iterative

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function myPow(x, n):
    if n < 0:
        x = 1.0 / x
        n = -n

    result = 1.0
    while n > 0:
        if n is odd:           // last bit is 1
            result *= x
        x *= x                 // square the base
        n = n / 2 (integer)    // shift exponent right

    return result`,
      },
      {
        name: '8. Solved Hard — Super Pow',
        body: `PROBLEM STATEMENT:
Compute a^b mod 1337 where b is a very large number given as an array of digits.
Example: a=2, b=[3] → 8. a=2, b=[1,0] → 1024.

WHY THIS PATTERN FITS:
Two key ideas:
1. a^b mod m = (a^b[0..n-1]) mod m. We process digits of b one by one.
2. a^(10k+r) = (a^10k) × a^r = ((a^k)^10) × a^r (mod m).
   So: superPow(a, b[0..n]) = superPow(a, b[0..n-1])^10 × a^b[n] (all mod m).

PATTERN RECOGNITION PROCESS:
  1. Huge exponent (given as array of digits) ✓
  2. Modular arithmetic needed ✓
  3. Digit-by-digit fast power ✓
  → Recursive modular exponentiation on digits.

VISUAL WALKTHROUGH:
  a=2, b=[1,0] (meaning b=10).
  superPow(2, [1,0]):
    last_digit = 0.
    superPow(2, [1]) = pow(2, 1, 1337) = 2.
    result = pow(2, 0, 1337) × pow(superPow(2,[1]), 10, 1337)
           = 1 × pow(2, 10, 1337)
           = 1 × 1024 = 1024 ✓`,
        ascii: `Key identity:
  a^(d₁d₂...dₙ) = (a^(d₁d₂...dₙ₋₁))^10 × a^dₙ

  Example: a^123 = (a^12)^10 × a^3
                 = ((a^1)^10 × a^2)^10 × a^3

  Recursion:
  superPow(a, [1,2,3]):
    = superPow(a, [1,2])^10 × a^3
    = (superPow(a,[1])^10 × a^2)^10 × a^3
    = (a^10 × a^2)^10 × a^3
    = a^(12×10+3) = a^123 ✓

  All computations done mod 1337.`,
      },
      {
        name: '8b. Pseudocode — Super Pow',
        body: `COMPLEXITY:
  Time: O(n × log 10) = O(n) where n = number of digits in b
  Space: O(n) recursion (or O(1) iterative)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

MOD = 1337

function superPow(a, b):
    if b is empty: return 1
    
    lastDigit = b.removeLast()   // pop last digit
    
    // a^(b*10+lastDigit) = (a^b)^10 * a^lastDigit
    part1 = powMod(superPow(a, b), 10, MOD)
    part2 = powMod(a % MOD, lastDigit, MOD)
    
    return (part1 * part2) % MOD

function powMod(base, exp, mod):
    base = base % mod
    result = 1
    while exp > 0:
        if exp is odd: result = result * base % mod
        base = base * base % mod
        exp = exp / 2
    return result`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Reverse Integer
Difficulty: Easy
Why this pattern applies: Extract digits from right using modulo, build reversed number from left. Key: detect 32-bit integer overflow before appending each digit.
Hint: While x!=0: pop=x%10; x/=10. Check: if rev>INT_MAX/10 or (rev==INT_MAX/10 and pop>7) → overflow. rev=rev*10+pop.

Problem 2 — Happy Number
Difficulty: Easy
Why this pattern applies: Repeatedly replace n with sum of squares of its digits. Either reaches 1 (happy) or enters a cycle. Use a hash set to detect cycle, or use Fast & Slow Pointers (digit-square as next pointer).
Hint: Compute digit-square-sum repeatedly. Use a visited set. If you reach 1 → true. If you revisit a number → false.

MEDIUM:

Problem 1 — Factorial Trailing Zeros
Difficulty: Medium
Why this pattern applies: Trailing zeros = factors of 10 = min(factors of 2, factors of 5) in n!. Since 2s always outnumber 5s, just count factors of 5: sum(floor(n/5^k) for k=1,2,...).
Hint: count=0. While n>=5: n//=5; count+=n. Return count.

Problem 2 — Excel Sheet Column Number
Difficulty: Medium
Why this pattern applies: "A"→1, "B"→2, ..., "Z"→26, "AA"→27. This is a base-26 number system (but without 0 — "A" is 1, not 0). Process left to right: result = result×26 + value(char).
Hint: For each char c: result = result*26 + (ord(c) - ord('A') + 1). Left-to-right, just like decimal conversion.

HARD:

Problem 1 — Integer to English Words
Difficulty: Hard
Why this pattern applies: Divide-and-conquer by powers of 1000. Handle billions, millions, thousands, then units. Requires careful recursion and edge case handling (zero, 'one thousand', etc.).
Hint: Process three digits at a time. Divide n by 1000 recursively. Combine results with "Billion", "Million", "Thousand" suffixes. Handle special cases: teens (11-19), tens, ones.

Problem 2 — Ugly Number II (k-th Ugly Number)
Difficulty: Hard
Why this pattern applies: Ugly numbers have prime factors only {2,3,5}. Generate them in order using three pointers, one for each prime. Minimum of next multiples is the next ugly number.
Hint: dp[1]=1. Three pointers i2,i3,i5 (all start at 1). dp[i]=min(dp[i2]*2, dp[i3]*3, dp[i5]*5). Advance all pointers whose product equals the new minimum (avoid duplicates).`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — MATH & NUMBER THEORY

Pattern Purpose:
  Apply mathematical formulas, number theory algorithms (GCD, Sieve, fast power), and digit tricks to solve integer problems efficiently — often O(1) or O(√n) instead of O(n).

Recognition Clues:
  • "GCD/LCM of two numbers"
  • "Count primes up to n"
  • "Is n prime?" / "prime factors of n"
  • "Compute x^n efficiently"
  • "Digit manipulation: reverse, palindrome, digit sum"
  • "Factorial trailing zeros"
  • "Happy number"

Common Use Cases:
  • Count Primes (Sieve)
  • Pow(x, n) (Binary Exponentiation)
  • GCD / LCM (Euclidean)
  • Reverse Integer / Palindrome Number
  • Factorial Trailing Zeros
  • Ugly Numbers
  • Happy Number

Complexity:
  GCD:   O(log min(a,b))
  Sieve: O(n log log n)
  Pow:   O(log n)
  Primality: O(√n)

Key Takeaways:
  1. GCD: use Euclidean → gcd(a,b)=gcd(b, a%b). LCM=a/gcd×b (avoid overflow).
  2. PRIMALITY: check only up to √n (if no factor found there, none exists above it)
  3. SIEVE: start marking from i×i (smaller multiples already crossed); iterate i up to √n only
  4. FAST POWER: halve exponent each step; if odd add one base multiplication. O(log n).
  5. TRAILING ZEROS: count 5s in n! — sum floor(n/5^k) for k=1,2,...until 5^k > n`,
      },
    ],
  },


  // ============================================================
  // 30. GREEDY PATTERN
  // ============================================================
  pat_greedy: {
    title: 'Greedy Pattern',
    why: 'Greedy is the most powerful single-pass optimization technique. When a locally optimal choice at each step leads to a globally optimal solution, greedy beats DP in both time and simplicity. Mastering when greedy works — and proving it with an exchange argument — is what separates good candidates from great ones.',
    concepts: [
      {
        name: '1. Introduction',
        body: `WHAT IS THE GREEDY PATTERN?
A greedy algorithm makes the locally optimal choice at each step with the hope (and proof) that these local choices lead to a globally optimal solution. It never reconsiders past choices — no backtracking, no looking ahead.

WHY DOES IT EXIST?
Dynamic Programming considers all subproblems and is O(n²) or more. Greedy skips reconsidering — it commits immediately and moves on. When the problem has the "greedy choice property" (local optimum ⊆ global optimum), greedy gives the same answer as DP in O(n log n) or O(n).

WHAT PROBLEM DOES IT SOLVE?
  • Activity Selection / Meeting Rooms (schedule max non-overlapping intervals)
  • Huffman Coding (minimum prefix code)
  • Fractional Knapsack (take items by value-per-weight ratio)
  • Jump Game (can you reach end? minimum jumps?)
  • Gas Station (can you complete the circuit?)
  • Assign Cookies / Task Scheduling
  • Minimum number of platforms / arrows
  • Candy distribution (neighbors with higher ratings get more)
  • Partition Labels (maximize label sizes)

REAL-WORLD ANALOGY:
Change-making in some currencies. If you have coins [25, 10, 5, 1] cents, giving change greedily (always use the largest coin that fits) gives the minimum number of coins. This works because US coins have the "greedy property." But for arbitrary denominations (e.g., [1, 3, 4]) greedy fails — that's when DP is needed.

Another analogy: boarding an airplane. The greedy rule "board by zone, back to front" minimizes boarding time because each choice (fill back rows first) is locally optimal AND globally optimal.`,
        ascii: `Greedy vs DP — When Each Applies:

  GREEDY works when:
    Local optimum = Global optimum (greedy choice property)
    Optimal substructure holds
    Example: Activity selection, Huffman, Fractional Knapsack

  DP needed when:
    Local optimum ≠ Global optimum
    Example: 0/1 Knapsack, Fibonacci, Edit Distance

  Greedy "Exchange Argument" Proof Template:
    Assume a non-greedy solution S is optimal.
    Show you can swap any non-greedy choice in S
    with the greedy choice without making S worse.
    Therefore, the all-greedy solution is also optimal.`,
      },
      {
        name: '2. When to Use (Recognition Guide)',
        body: `COMMON CLUES:
  • "Maximum number of non-overlapping intervals"
  • "Minimum number of jumps / steps / platforms"
  • "Can you reach the end?"
  • "Minimum cost / maximum profit with a simple local rule"
  • "Distribute / assign items optimally" (cookies, tasks, workers)
  • "Sort and pick greedily" — sorting is often the first step
  • "Gas Station" — circular greedy
  • Problems where you process items in sorted order

TYPICAL PROBLEM STATEMENTS:
  • "Jump Game: can you reach the last index?"
  • "Jump Game II: minimum jumps to reach last index"
  • "Gas Station: find starting position to complete the circuit"
  • "Candy: minimum candies satisfying neighbor constraints"
  • "Partition Labels: partition string so each letter appears in at most one part"
  • "Non-overlapping Intervals: minimum intervals to remove to make rest non-overlapping"
  • "Task Scheduler: minimum time to execute all tasks with cooldown"

KEYWORDS:
  maximum, minimum, optimal, locally, always pick the best,
  sort and scan, greedy, schedule, assign, distribute, reach

HOW TO VERIFY GREEDY WORKS:
  Ask: "If I always pick [the earliest end / the lightest / the highest value], does that provably lead to the best overall answer?"
  Try small counter-examples to make sure greedy isn't wrong.
  Use exchange argument: show swapping away from greedy never improves the solution.

WHEN NOT TO USE GREEDY:
  ✗ 0/1 Knapsack (can't take fractions — must use DP)
  ✗ Shortest path with negative weights (use Bellman-Ford)
  ✗ Edit distance, LCS (overlapping subproblems → DP)
  ✗ When the best local choice depends on future decisions`,
      },
      {
        name: '3. Core Idea',
        body: `THE GREEDY RECIPE:
  1. SORT the input (usually by some key — end time, value/weight ratio, size, etc.)
  2. ITERATE through the sorted input
  3. At each step, GREEDILY PICK the best available option
  4. SKIP if it doesn't fit (conflicts with previous choice)
  5. PROVE it works (exchange argument or by contradiction)

THE KEY GREEDY STRATEGIES:

STRATEGY 1 — SORT BY END TIME (Interval Scheduling):
  To maximize non-overlapping intervals: always pick the interval that ENDS EARLIEST.
  Why? Finishing early leaves the most room for future intervals.

STRATEGY 2 — SORT BY RATIO (Fractional Knapsack):
  Always pick the item with the HIGHEST value/weight ratio first.
  Greedy works because fractions are allowed — take as much as fits.

STRATEGY 3 — TRACK REACHABILITY (Jump Game):
  Track the furthest index you can currently reach.
  If you ever exceed your reach before hitting the end → stuck.

STRATEGY 4 — TWO-PASS (Candy Problem):
  Some greedy problems need two passes (left-to-right, then right-to-left)
  to satisfy constraints from both directions.

STRATEGY 5 — CIRCULAR GREEDY (Gas Station):
  If total gas ≥ total cost, a solution always exists.
  Start from the position after any "failure point."`,
        ascii: `Activity Selection — Sort by End Time:

  Intervals: [(1,4),(3,5),(0,6),(5,7),(3,8),(5,9),(6,10),(8,11),(8,12),(2,13),(12,14)]

  Sort by end time:
  (1,4),(3,5),(0,6),(5,7),(3,8),(5,9),(6,10),(8,11),(8,12),(2,13),(12,14)

  Pick greedily (pick if start >= last_end):
  Pick (1,4).   last_end=4.
  Pick (3,5)?   start=3 < 4 → SKIP.
  Pick (0,6)?   start=0 < 4 → SKIP.
  Pick (5,7).   start=5 ≥ 4 → PICK. last_end=7.
  Pick (3,8)?   SKIP (3<7).
  Pick (5,9)?   SKIP (5<7).
  Pick (6,10)?  SKIP (6<7).
  Pick (8,11).  PICK. last_end=11.
  Pick (8,12)?  SKIP.
  Pick (2,13)?  SKIP.
  Pick (12,14). PICK. last_end=14.
  
  Selected: (1,4),(5,7),(8,11),(12,14) → 4 intervals ✓ (maximum)`,
      },
      {
        name: '4. Visual Explanation',
        body: `STEP-BY-STEP: Jump Game II (Minimum Jumps)
nums = [2, 3, 1, 1, 4]. Find minimum jumps to reach last index.

Greedy idea: at each position, look at all positions reachable from your current window. Track the FARTHEST you can reach in one more jump. When you exhaust the current window, you must jump → increment jumps.

  Position:   0    1    2    3    4
  Value:      2    3    1    1    4
  Reachable: 0+2=2 1+3=4 2+1=3 3+1=4 done

  Step 1: current window [0,0]. Can reach up to index 2 (0+2). Farthest=2.
  Step 2: Move right. Exhaust window [0,0]. Take jump 1. New window=[1,2].
    From 1: reach 1+3=4. Farthest=4.
    From 2: reach 2+1=3. Farthest still 4.
  Step 3: Exhaust window [1,2]. Take jump 2. New window=[3,4]. Reached index 4 = end!
  Answer: 2 jumps ✓

STEP-BY-STEP: Gas Station (Circular Greedy)
gas=[1,2,3,4,5], cost=[3,4,5,1,2].
net=[1-3,2-4,3-5,4-1,5-2]=[-2,-2,-2,3,3].

Total gas=15, total cost=15. total_net=0 ≥ 0 → solution exists.

Greedy: iterate, track running sum. If running sum drops below 0, reset start to next station.
  i=0: net=-2. tank=-2 < 0 → reset. start=1, tank=0.
  i=1: net=-2. tank=-2 < 0 → reset. start=2, tank=0.
  i=2: net=-2. tank=-2 < 0 → reset. start=3, tank=0.
  i=3: net=3. tank=3.
  i=4: net=3. tank=6.
  End. Start = 3. Answer: station 3 ✓

Verify: start at 3. gas=4,cost=1→tank=3. gas=5,cost=2→tank=6. gas=1,cost=3→tank=4. gas=2,cost=4→tank=2. gas=3,cost=5→tank=0. Completed! ✓`,
        ascii: `Diagram 1 — Jump Game II (Window Expansion):

  nums = [2, 3, 1, 1, 4]
          0   1   2   3   4

  Jump 0: at index 0. Can reach 0..2.
  ┌────────────┐
  [2, 3, 1, 1, 4]  farthest=2
   ↑

  Jump 1 taken (leaving window [0,0]):
  Window = [1,2]. From here, farthest=max(1+3,2+1)=4.
  ┌─────────────────────────┐
  [2, 3, 1, 1, 4]  farthest=4
      ↑   ↑

  Jump 2 taken (leaving window [1,2]):
  Window starts at index 3. We reached index 4 = END!
  Minimum jumps = 2 ✓

Diagram 2 — Gas Station Net Gain:

  Station:  0    1    2    3    4
  Net:     -2   -2   -2   +3   +3
  
  Running sum from each possible start:
  Start 0: -2,-4,-6 → FAIL (drops < 0)
  Start 3: 3,6,4,2,0 → COMPLETE ✓
  
  Greedy resets start whenever tank < 0.
  Final start = 3.

Diagram 3 — Greedy vs DP Decision:

  Problem: "Max non-overlapping intervals"
  
  Greedy: sort by end, always pick earliest-ending → O(n log n). WORKS ✓
  
  Problem: "0/1 Knapsack: items have integer weights"
  
  Greedy: pick by ratio → FAILS for integer weights.
  DP needed: O(n × W). 
  
  Key question: "Does picking the locally best item now ever prevent 
  a globally better solution?" 
  If NO → greedy. If YES → DP.`,
      },
      {
        name: '5. Complexity Analysis',
        body: `TIME COMPLEXITY:
  Most greedy algorithms: O(n log n) — dominated by the initial sort.
  After sorting, the greedy scan is typically O(n) or O(n log n) with a heap.

  Jump Game (reach end?):             O(n), O(1) space.
  Jump Game II (min jumps):           O(n), O(1) space.
  Activity Selection (max intervals): O(n log n) sort + O(n) scan.
  Gas Station:                        O(n), O(1) space.
  Candy distribution:                 O(n) two-pass, O(n) space.
  Partition Labels:                   O(n), O(1) space (26-char alphabet).
  Task Scheduler:                     O(n log n) or O(n) with counting.

SPACE COMPLEXITY:
  Most greedy algorithms: O(1) extra space (just counters/pointers).
  Two-pass problems (Candy): O(n) for intermediate array.
  Priority queue-based greedy (Task Scheduler): O(n) for the heap.

WHY GREEDY IS PREFERRED OVER DP (when valid):
  DP: fills a table of size O(n²) or O(n×W) — time and space.
  Greedy: one sorted scan — O(n log n) time, O(1) space.
  For interval scheduling: DP approach O(n²) vs Greedy O(n log n).
  For jump game: DP O(n²) vs Greedy O(n).

COMPARISON:
  Problem                     DP Time    Greedy Time   Notes
  ────────────────────────────────────────────────────────────
  Activity Selection          O(n²)      O(n log n)    Greedy wins
  Jump Game II                O(n²)      O(n)          Greedy wins
  Fractional Knapsack         N/A        O(n log n)    Greedy only
  0/1 Knapsack                O(n×W)     WRONG         DP only
  ────────────────────────────────────────────────────────────`,
      },
      {
        name: '6. Solved Easy — Jump Game',
        body: `PROBLEM STATEMENT:
Given an integer array nums where nums[i] is the maximum jump length from index i, return true if you can reach the last index from index 0, starting at index 0.
Example: nums=[2,3,1,1,4] → true. nums=[3,2,1,0,4] → false.

WHY THIS PATTERN FITS:
Greedy: track the farthest index reachable so far. If at any point you're at an index beyond your maximum reach, return false. If the last index is within reach at any point, return true.

PATTERN RECOGNITION PROCESS:
  1. "Can you reach the end?" ✓
  2. No need to enumerate all paths — just track max reach ✓
  3. Local optimal: from each position, extend reach as far as possible ✓
  → Greedy: single scan, track maxReach.

VISUAL WALKTHROUGH:
  nums = [2, 3, 1, 1, 4]
  maxReach = 0.

  i=0: can visit (i=0 ≤ maxReach=0). maxReach = max(0, 0+2) = 2.
  i=1: can visit (1 ≤ 2). maxReach = max(2, 1+3) = 4.
  i=2: can visit (2 ≤ 4). maxReach = max(4, 2+1) = 4.
  i=3: can visit (3 ≤ 4). maxReach = max(4, 3+1) = 4.
  i=4: last index! 4 ≤ 4 → can visit. Return true ✓

  nums = [3, 2, 1, 0, 4]
  i=0: maxReach=3. i=1: maxReach=3. i=2: maxReach=3. i=3: maxReach=3.
  i=4: 4 > maxReach=3 → cannot reach. Return false ✓`,
        ascii: `nums = [2, 3, 1, 1, 4]
         0   1   2   3   4

  Greedy: track how far you can reach.

  At 0: reach up to 0+2=2  ──────►
  At 1: reach up to 1+3=4  ──────────────►
  At 2: reach 2+1=3 (≤4, no update)
  At 3: reach 3+1=4 (= 4, no update)
  At 4: 4 ≤ maxReach=4 → REACHABLE ✓

  Blocked case: [3,2,1,0,4]
  maxReach grows to 3, then stalls.
  Index 4 > maxReach=3 → FALSE ✗`,
      },
      {
        name: '6b. Pseudocode — Jump Game',
        body: `DRY RUN: nums=[1,0,0]
  i=0: 0≤maxReach=0 ✓. maxReach=max(0,0+1)=1.
  i=1: 1≤1 ✓. maxReach=max(1,1+0)=1.
  i=2: 2>1 → return false ✓ (can't go past index 1, stuck at 0-value)

  nums=[0] → i=0, maxReach=0. n-1=0. 0≤0 → return true ✓ (already at end)

COMPLEXITY: Time O(n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function canJump(nums):
    maxReach = 0

    for i from 0 to length(nums)-1:
        if i > maxReach:
            return false         // can't reach index i

        maxReach = max(maxReach, i + nums[i])

        if maxReach >= length(nums) - 1:
            return true          // can reach the last index

    return true`,
      },
      {
        name: '7. Solved Medium — Gas Station',
        body: `PROBLEM STATEMENT:
There are n gas stations in a circle. gas[i] is the amount of gas at station i and cost[i] is the cost to travel from station i to i+1. Given these arrays, return the starting station index from which you can travel the entire circle once. Return -1 if no solution exists.
Example: gas=[1,2,3,4,5], cost=[3,4,5,1,2] → 3.

WHY THIS PATTERN FITS:
Two greedy observations:
1. If total gas ≥ total cost → a valid start always exists.
2. If we fail at station k starting from station s, we cannot start from any station between s and k — they would fail even earlier. So reset the start to k+1.

PATTERN RECOGNITION PROCESS:
  1. Circular path ✓
  2. "Can you complete the circuit?" ✓
  3. Reset start whenever tank goes negative ✓
  → Greedy: one pass, track tank and reset start.

VISUAL WALKTHROUGH:
  gas=[1,2,3,4,5], cost=[3,4,5,1,2]
  net = gas-cost = [-2,-2,-2,3,3]

  total = sum(net) = 0 ≥ 0 → solution exists.

  Greedy scan:
  i=0: tank+=-2=-2 < 0. Reset: start=1, tank=0.
  i=1: tank+=-2=-2 < 0. Reset: start=2, tank=0.
  i=2: tank+=-2=-2 < 0. Reset: start=3, tank=0.
  i=3: tank+=3=3. OK.
  i=4: tank+=3=6. OK.
  End of array. Return start=3 ✓

WHY RESETTING WORKS:
  If tank < 0 at position i, any station from current start to i cannot be a valid start.
  Proof: If station j (start ≤ j ≤ i) were the start, we would have started with 0 tank at j. But we know that starting from current start with 0 tank gave a negative result at i. Starting from j (later in the sequence) means we accumulated LESS gas from start..j, so the result at i would be even worse. Therefore j is also an invalid start.`,
        ascii: `gas  = [1, 2, 3, 4, 5]
cost = [3, 4, 5, 1, 2]
net  = [-2,-2,-2, 3, 3]

Running tank from each candidate start:
Start 0: -2 → reset
Start 1: -2 → reset
Start 2: -2 → reset
Start 3: 3, 6, 4, 2, 0 → COMPLETE ✓

Why start=3 works:
Station 3: gas=4, cost=1. net=+3. tank=3.
Station 4: gas=5, cost=2. net=+3. tank=6.
Station 0: gas=1, cost=3. net=-2. tank=4.
Station 1: gas=2, cost=4. net=-2. tank=2.
Station 2: gas=3, cost=5. net=-2. tank=0. Completed!`,
      },
      {
        name: '7b. Pseudocode — Gas Station',
        body: `DRY RUN: gas=[2,3,4], cost=[3,4,3]
  net=[-1,-1,1]. total=-1 < 0 → return -1 ✓ (no solution)

  gas=[5,1,2,3,4], cost=[4,4,1,5,1]
  net=[1,-3,1,-2,3]. total=0 ≥ 0 → solution exists.
  i=0: tank=1.
  i=1: tank+=-3=-2 < 0 → reset. start=2, tank=0.
  i=2: tank+=1=1.
  i=3: tank+=-2=-1 < 0 → reset. start=4, tank=0.
  i=4: tank+=3=3.
  Return start=4 ✓

COMPLEXITY: Time O(n), Space O(1)

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function canCompleteCircuit(gas, cost):
    totalNet = 0
    tank     = 0
    start    = 0

    for i from 0 to length(gas)-1:
        net     = gas[i] - cost[i]
        tank   += net
        totalNet += net

        if tank < 0:
            start = i + 1     // reset: start after failure point
            tank  = 0         // reset tank

    if totalNet < 0:
        return -1             // impossible: total gas < total cost

    return start`,
      },
      {
        name: '8. Solved Hard — Candy',
        body: `PROBLEM STATEMENT:
There are n children standing in a row. Each child has a rating value. Give candies to each child such that:
1. Each child must have at least one candy.
2. Children with a higher rating than their neighbors must get more candies.
Return the minimum number of candies needed.
Example: ratings=[1,0,2] → 5. ratings=[1,2,2] → 4.

WHY THIS PATTERN FITS:
Two-pass greedy:
Pass 1 (left to right): if ratings[i] > ratings[i-1], child i gets one more candy than child i-1.
Pass 2 (right to left): if ratings[i] > ratings[i+1], child i gets max(current, candies[i+1]+1).
Both constraints are satisfied independently and then combined with max.

PATTERN RECOGNITION PROCESS:
  1. "Neighbors with higher rating get more candy" ✓
  2. Constraint comes from BOTH sides ✓
  3. Two-pass greedy: satisfy left constraint, then right constraint ✓
  → Two-pass greedy.

WHY TWO PASSES?
  A single left-to-right pass only satisfies "higher than left neighbor."
  A single right-to-left pass only satisfies "higher than right neighbor."
  Taking max of both ensures BOTH constraints hold simultaneously.

VISUAL WALKTHROUGH:
  ratings = [1, 2, 87, 87, 87, 2, 1]

  Pass 1 (left → right):
  candy=[1, 2, 3, 1, 1, 1, 1]
  (87>2→3, but 87=87 → reset to 1, 87=87→1, 2<87→1, 1<2→1)

  Pass 2 (right → left):
  i=5: ratings[5]=2 > ratings[6]=1 → candy[5]=max(1,candy[6]+1)=max(1,2)=2.
  i=4: ratings[4]=87 > ratings[5]=2 → candy[4]=max(1,candy[5]+1)=max(1,3)=3.
  i=3: ratings[3]=87 = ratings[4]=87 → no update. candy[3]=1.
  i=2: ratings[2]=87 > ratings[3]=87? No (equal) → no update. candy[2]=3.
  i=1: ratings[1]=2 < ratings[2]=87 → no update. candy[1]=2.
  i=0: ratings[0]=1 < ratings[1]=2 → no update. candy[0]=1.

  candy = [1, 2, 3, 1, 3, 2, 1]
  Total = 1+2+3+1+3+2+1 = 13 ✓`,
        ascii: `ratings = [1, 2, 87, 87, 87, 2, 1]
                  0   1   2    3    4   5  6

  After Pass 1 (left → right):
  candy  = [1,  2,  3,   1,   1,  1,  1]
                   ↑ 87>2  ↑ reset=1 ↑ reset=1

  After Pass 2 (right → left):
  candy  = [1,  2,  3,   1,   3,  2,  1]
                           ↑1  ↑ 87>2, so max(1,2+1)=3
                                    ↑ 2>1, max(1,1+1)=2

  Final candy = [1, 2, 3, 1, 3, 2, 1]. Sum = 13.

  Exchange argument:
  Any fewer candies would violate either the left or right neighbor constraint.
  The two-pass greedy finds the minimum satisfying both simultaneously.`,
      },
      {
        name: '8b. Dry Run & Pseudocode — Candy',
        body: `DRY RUN: ratings=[1,2,2]
  Pass 1: candy=[1,2,1] (1<2→2, 2=2→reset1)
  Pass 2:
    i=1: ratings[1]=2 vs ratings[2]=2 → equal, no update. candy=[1,2,1].
    i=0: ratings[0]=1 vs ratings[1]=2 → 1<2, no update. candy=[1,2,1].
  Total = 1+2+1 = 4 ✓

  DRY RUN: ratings=[1,3,2,2,1]
  Pass 1: candy=[1,2,1,1,1] (3>1→2, 2<3→reset1, 2=2→1, 1<2→1)
  Pass 2:
    i=3: 2>1? No (2>1 yes). candy[3]=max(1,candy[4]+1)=max(1,2)=2.
    i=2: 2=2? No (2>2? No). candy[2]=1.
    Wait: ratings[2]=2, ratings[3]=2 → equal, no update.
    i=1: ratings[1]=3>ratings[2]=2 → candy[1]=max(2,candy[2]+1)=max(2,2)=2.
    i=0: 1<3 → no update.
  candy=[1,2,1,2,1]. Total=7 ✓

COMPLEXITY: Time O(n) — two passes. Space O(n) for candy array.

─────────────────────────────────────
Try Converting Into Code
─────────────────────────────────────
PSEUDOCODE:

function candy(ratings):
    n = length(ratings)
    candies = array of 1s, size n   // everyone starts with 1

    // Pass 1: left to right
    for i from 1 to n-1:
        if ratings[i] > ratings[i-1]:
            candies[i] = candies[i-1] + 1

    // Pass 2: right to left
    for i from n-2 down to 0:
        if ratings[i] > ratings[i+1]:
            candies[i] = max(candies[i], candies[i+1] + 1)

    return sum(candies)`,
      },
      {
        name: '9. Practice Problems',
        body: `EASY:

Problem 1 — Assign Cookies
Difficulty: Easy
Why this pattern applies: Greedily assign the smallest cookie that satisfies each child (sorted by greed factor). Sort both arrays. Two pointers — match smallest sufficient cookie to least greedy child first.
Hint: Sort children (greed) and cookies (size). Use two pointers. If cookies[j] >= children[i], assign it (both advance). Otherwise try the next bigger cookie (j++).

Problem 2 — Lemonade Change
Difficulty: Easy
Why this pattern applies: Greedily give change using the largest bills first to preserve smaller bills for later (need $5 for $10-payers and $15-payers). Track count of $5 and $10 bills.
Hint: If customer pays $5 → collect. $10 → need one $5, collect $10. $20 → prefer $10+$5, else three $5s. If can't make change → false.

MEDIUM:

Problem 1 — Jump Game II (Minimum Jumps)
Difficulty: Medium
Why this pattern applies: Greedy window expansion. Track current jump window [curStart, curEnd]. From within this window, find the farthest reachable index. When window is exhausted, take a jump and expand to [curEnd+1, farthest].
Hint: jumps=0, curEnd=0, farthest=0. For each i: farthest=max(farthest, i+nums[i]). When i==curEnd: jumps++, curEnd=farthest. Stop when curEnd >= n-1.

Problem 2 — Partition Labels
Difficulty: Medium
Why this pattern applies: For each character, find its last occurrence. Walk left to right, expanding the current partition to include all characters' last occurrences. When current index = partition end, record partition size.
Hint: Build lastIndex[char] map. Walk i: end=max(end, lastIndex[s[i]]). When i==end: record (end-start+1), start=end+1.

HARD:

Problem 1 — Task Scheduler
Difficulty: Hard
Why this pattern applies: Greedy with priority queue. Always execute the most frequent available task first (to minimize idle time). Use a max-heap of frequencies and a cooldown queue.
Hint: Count frequencies. Max-heap of counts. Each round: pop up to n+1 tasks (one per slot + cooldown). Re-add tasks with remaining count. Track time with idle slots.

Problem 2 — Non-Overlapping Intervals
Difficulty: Hard (Medium)
Why this pattern applies: Minimum intervals to REMOVE so remaining are non-overlapping = n - maximum non-overlapping intervals. Sort by end time, greedily keep the interval ending earliest. Count removed = total - kept.
Hint: Sort by end time. Track lastEnd. For each interval: if start >= lastEnd → keep it (lastEnd=end). Else → remove it (count++). Return count.`,
      },
      {
        name: '10. Summary Sheet',
        body: `QUICK REVISION — GREEDY PATTERN

Pattern Purpose:
  Make the locally optimal choice at each step. When this leads to a globally optimal solution (provable by exchange argument), greedy gives O(n log n) or O(n) solutions — far better than DP or brute force.

Recognition Clues:
  • "Maximum non-overlapping intervals" → sort by end time
  • "Minimum jumps / can you reach the end?" → track max reach
  • "Complete a circular route" → gas station reset trick
  • "Distribute optimally" → sort and match greedily
  • "Satisfy neighbor constraints" → two-pass greedy

Common Use Cases:
  • Jump Game / Jump Game II
  • Gas Station
  • Candy (two-pass)
  • Partition Labels
  • Non-Overlapping Intervals
  • Task Scheduler
  • Assign Cookies

Complexity:
  Time:  O(n log n) with sort + O(n) scan; O(n) for scan-only problems
  Space: O(1) extra in most cases; O(n) for two-pass problems

Key Takeaways:
  1. SORT FIRST: most greedy problems begin with sorting (by end time, ratio, size, frequency)
  2. EXCHANGE ARGUMENT: to prove greedy is correct — show swapping any choice to greedy never makes the answer worse
  3. TWO-PASS: when constraints come from both directions (Candy), do one left-to-right pass and one right-to-left pass, then combine with max
  4. GAS STATION TRICK: if total gas >= total cost, a solution exists; reset start whenever tank < 0
  5. GREEDY ≠ DP: greedy works only when local optimum = global optimum; when it doesn't, use DP`,
      },
    ],
  },

};
