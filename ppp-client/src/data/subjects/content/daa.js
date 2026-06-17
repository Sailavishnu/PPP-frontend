export const DAA_CONTENT = {

  // ============================================================
  // 1. BRUTE FORCE
  // ============================================================
  brute_force: {
    title: 'Brute Force',
    why: 'Brute force is the baseline — try every possibility until you find the answer. It is never the fastest, but it is always correct and it helps you understand the problem before optimizing.',
    concepts: [
      {
        name: 'What is Brute Force?',
        body: `Brute force means examining every possible candidate solution and checking if it satisfies the problem conditions.

No clever tricks. No shortcuts. Just raw, exhaustive enumeration.

Why learn it?
  • It always gives a correct answer (if implemented right)
  • It serves as a reference to verify optimized solutions
  • It helps you understand problem structure before optimizing
  • Many problems have no better approach for small inputs

Core idea:
  Generate all candidates → Test each → Return the one that works

Analogy:
  You lost your keys. Brute force = check every room, every drawer, every pocket one by one until you find them.`,
        ascii: `Problem: Find X in list [3, 7, 1, 9, 4]

Check 3 → not X
Check 7 → not X
Check 1 → not X
Check 9 → found! ✓

Worst case: check ALL elements.`,
      },
      {
        name: 'Intuition — Why it Works',
        body: `Brute force works because it never skips a candidate.
If a valid answer exists in the search space, brute force will find it.

The trade-off is time:
  • For n elements, checking all pairs is O(n²)
  • Checking all triples is O(n³)
  • Checking all subsets is O(2ⁿ)

When is it acceptable?
  • n is small (n ≤ 100 usually fine, n ≤ 10000 depends)
  • No better algorithm exists (rare)
  • Prototyping or verifying a faster solution`,
      },
      {
        name: 'Visual — Exhaustive Search',
        body: `Imagine you must find a pair in an array that sums to a target.
Brute force checks every pair (i, j) where i ≠ j.`,
        ascii: `Array: [1, 3, 5, 7]   Target = 8

(0,1): 1+3=4  ✗
(0,2): 1+5=6  ✗
(0,3): 1+7=8  ✓ Found!
(1,2): 3+5=8  ✓ Found (another pair)
(1,3): 3+7=10 ✗
(2,3): 5+7=12 ✗

Pairs checked = n*(n-1)/2 = 4*3/2 = 6`,
        mermaid: `flowchart TD
    A[Start] --> B[Pick i = 0]
    B --> C[Pick j = i+1]
    C --> D{arr[i]+arr[j] == target?}
    D -->|Yes| E[Return pair]
    D -->|No| F{j < n-1?}
    F -->|Yes| G[j++] --> C
    F -->|No| H{i < n-2?}
    H -->|Yes| I[i++] --> B
    H -->|No| J[No pair found]`,
      },
      {
        name: 'Advantages and Limitations',
        body: `Advantages:
  ✓ Always correct — never misses a solution
  ✓ Simple to code — no complex data structures
  ✓ Good starting point for any problem
  ✓ Works when n is small

Limitations:
  ✗ Very slow for large inputs
  ✗ Exponential time for combinatorial problems
  ✗ Wastes computation on obviously wrong candidates
  ✗ Not acceptable in most interview/competitive contexts for large n

When to use:
  • n ≤ 1000 and O(n²) is acceptable
  • Generating test cases for correctness
  • No smarter algorithm is known`,
      },
      {
        name: 'Complexity Summary',
        body: `Linear scan:         O(n)     — find element in list
All pairs:           O(n²)    — find pair with property
All triples:         O(n³)    — find triple with property
All subsets:         O(2ⁿ)    — subset sum, power set
All permutations:    O(n!)    — TSP brute force, anagram

Space: O(1) extra in most cases (no auxiliary structures needed)`,
      },
    ],
    formulas: [
      { label: 'Linear Search', formula: 'O(n) time, O(1) space' },
      { label: 'All Pairs (nested loop)', formula: 'O(n²) time, O(1) space' },
      { label: 'All Subsets', formula: 'O(2ⁿ) time, O(n) space for recursion' },
      { label: 'String Matching (naive)', formula: 'O(n × m) time where n = text length, m = pattern length' },
      { label: 'Selection Sort', formula: 'O(n²) comparisons, O(1) space' },
    ],
    freqTypes: [
      {
        type: 'Linear Search',
        approach: 'Scan every element from left to right. No pre-conditions on data. Simplest possible search.',
        ascii: `Array:  [4, 2, 7, 1, 9]
Target: 7

Step 1: check index 0 → 4 ≠ 7
Step 2: check index 1 → 2 ≠ 7
Step 3: check index 2 → 7 = 7  ✓ Found at index 2`,
        example: {
          q: 'Given array [4, 2, 7, 1, 9], find index of element 7.',
          steps: [
            'Start at index 0, value = 4. Is 4 == 7? No.',
            'Move to index 1, value = 2. Is 2 == 7? No.',
            'Move to index 2, value = 7. Is 7 == 7? Yes! Return index 2.',
          ],
          answer: 'Element 7 found at index 2. Time: O(n), Space: O(1).',
          ascii: `[4]→[2]→[7]← found!
 0   1   2   3   4`,
        },
        code: `FUNCTION linearSearch(array, target):
  FOR i FROM 0 TO length(array) - 1:
    IF array[i] == target THEN
      RETURN i          // found at index i
    END IF
  END FOR
  RETURN -1             // not found
END FUNCTION`,
      },
      {
        type: 'Naive String Matching',
        approach: 'Slide the pattern across the text one position at a time. At each position, compare character by character.',
        ascii: `Text:    A B C A B D A B
Pattern: A B D

Pos 0: ABC vs ABD → mismatch at index 2
Pos 1: BCA vs ABD → mismatch at index 0
Pos 2: CAB vs ABD → mismatch at index 0
Pos 3: ABD vs ABD → MATCH! ✓`,
        mermaid: `flowchart TD
    A[Start i=0] --> B{i <= n-m?}
    B -->|Yes| C[j=0]
    C --> D{j < m AND text[i+j]==pattern[j]?}
    D -->|Yes| E[j++] --> D
    D -->|No| F{j == m?}
    F -->|Yes| G[Pattern found at i]
    F -->|No| H[i++] --> B
    B -->|No| I[Not found]`,
        example: {
          q: 'Find pattern "ABD" in text "ABCABDAB". Return starting index.',
          steps: [
            'i=0: Compare A==A✓, B==B✓, C==D✗ — mismatch, slide.',
            'i=1: Compare B==A✗ — mismatch, slide.',
            'i=2: Compare C==A✗ — mismatch, slide.',
            'i=3: Compare A==A✓, B==B✓, D==D✓ — full match! Return 3.',
          ],
          answer: 'Pattern found at index 3. Time: O(n×m), Space: O(1).',
        },
        code: `FUNCTION naiveStringMatch(text, pattern):
  n = length(text)
  m = length(pattern)
  FOR i FROM 0 TO n - m:
    j = 0
    WHILE j < m AND text[i + j] == pattern[j]:
      j = j + 1
    END WHILE
    IF j == m THEN
      RETURN i            // match starts at index i
    END IF
  END FOR
  RETURN -1               // no match
END FUNCTION`,
      },
      {
        type: 'Selection Sort',
        approach: 'Find the minimum element in the unsorted portion and place it at the front. Repeat for shrinking unsorted portion.',
        ascii: `Array: [64, 25, 12, 22, 11]

Pass 1: min=11 → swap with index 0 → [11, 25, 12, 22, 64]
Pass 2: min=12 → swap with index 1 → [11, 12, 25, 22, 64]
Pass 3: min=22 → swap with index 2 → [11, 12, 22, 25, 64]
Pass 4: min=25 → swap with index 3 → [11, 12, 22, 25, 64]
Done! ✓`,
        mermaid: `flowchart TD
    A[i=0] --> B{i < n-1?}
    B -->|Yes| C[minIdx = i]
    C --> D[j = i+1]
    D --> E{j < n?}
    E -->|Yes| F{arr[j] < arr[minIdx]?}
    F -->|Yes| G[minIdx = j] --> H[j++] --> E
    F -->|No| H
    E -->|No| I[Swap arr[i] and arr[minIdx]]
    I --> J[i++] --> B
    B -->|No| K[Sorted!]`,
        example: {
          q: 'Sort [64, 25, 12, 22, 11] using selection sort.',
          steps: [
            'Pass 1 (i=0): Scan [64,25,12,22,11], min=11 at index 4. Swap with index 0 → [11,25,12,22,64].',
            'Pass 2 (i=1): Scan [25,12,22,64], min=12 at index 2. Swap with index 1 → [11,12,25,22,64].',
            'Pass 3 (i=2): Scan [25,22,64], min=22 at index 3. Swap with index 2 → [11,12,22,25,64].',
            'Pass 4 (i=3): Scan [25,64], min=25 at index 3. No swap needed → [11,12,22,25,64].',
            'Array is fully sorted.',
          ],
          answer: 'Sorted: [11, 12, 22, 25, 64]. Time: O(n²), Space: O(1). Exactly n*(n-1)/2 comparisons.',
          ascii: `i=0: [64, 25, 12, 22, 11] → swap 64↔11 → [11, 25, 12, 22, 64]
i=1: [_,  25, 12, 22, 64] → swap 25↔12 → [11, 12, 25, 22, 64]
i=2: [_,  _,  25, 22, 64] → swap 25↔22 → [11, 12, 22, 25, 64]
i=3: [_,  _,  _,  25, 64] → no swap    → [11, 12, 22, 25, 64]`,
        },
        code: `FUNCTION selectionSort(array):
  n = length(array)
  FOR i FROM 0 TO n - 2:
    minIdx = i
    FOR j FROM i + 1 TO n - 1:
      IF array[j] < array[minIdx] THEN
        minIdx = j
      END IF
    END FOR
    IF minIdx != i THEN
      SWAP array[i] AND array[minIdx]
    END IF
  END FOR
  RETURN array
END FUNCTION`,
      },
    ],
  },


  // ============================================================
  // 2. DIVIDE & CONQUER
  // ============================================================
  divide_conquer: {
    title: 'Divide & Conquer',
    why: 'Divide & Conquer breaks a hard problem into smaller, identical sub-problems, solves them independently, then combines results. It is the engine behind Merge Sort, Quick Sort, Binary Search, and FFT.',
    concepts: [
      {
        name: 'What is Divide & Conquer?',
        body: `Divide & Conquer is a three-step strategy:

  1. DIVIDE  — Split the problem into 2 (or more) smaller sub-problems of the same type.
  2. CONQUER — Recursively solve each sub-problem. If small enough, solve directly.
  3. COMBINE — Merge the sub-problem solutions into the answer for the original problem.

The magic: sub-problems are independent of each other. You solve them separately, then combine.

Analogy:
  To sort a deck of 100 cards, split into two 50-card decks, sort each separately, then merge the two sorted halves. Each half is sorted the same way — recursively.

Key distinction from Decrease & Conquer:
  D&C splits into MULTIPLE sub-problems of roughly EQUAL size.
  D&C uses a COMBINE step (Decrease & Conquer does not).`,
        mermaid: `flowchart TD
    A[Original Problem size n] --> B[Sub-problem size n/2]
    A --> C[Sub-problem size n/2]
    B --> D[Sub-problem size n/4]
    B --> E[Sub-problem size n/4]
    C --> F[Sub-problem size n/4]
    C --> G[Sub-problem size n/4]
    D --> H[Base case]
    E --> I[Base case]
    F --> J[Base case]
    G --> K[Base case]
    H --> L[Combine]
    I --> L
    J --> M[Combine]
    K --> M
    L --> N[Combine Final Answer]
    M --> N`,
      },
      {
        name: 'Recurrence Relation & Master Theorem',
        body: `D&C algorithms produce recurrence relations:
  T(n) = a·T(n/b) + f(n)

Where:
  a = number of sub-problems
  b = factor by which problem size reduces
  f(n) = cost of Divide + Combine steps

Master Theorem gives the closed-form:
  Case 1: f(n) = O(n^c) and c < log_b(a)  →  T(n) = Θ(n^log_b(a))
  Case 2: f(n) = Θ(n^log_b(a))             →  T(n) = Θ(n^log_b(a) · log n)
  Case 3: f(n) = Ω(n^c) and c > log_b(a)  →  T(n) = Θ(f(n))

Merge Sort:  T(n) = 2T(n/2) + O(n)  → Case 2 → O(n log n)
Binary Search: T(n) = T(n/2) + O(1) → Case 2 → O(log n)`,
        ascii: `Merge Sort recurrence tree:

Level 0:      [n]                cost = n
Level 1:   [n/2][n/2]           cost = n
Level 2: [n/4][n/4][n/4][n/4]  cost = n
...
Level k:  n leaf nodes of size 1 cost = n

Total levels = log₂n
Total cost = n × log₂n = O(n log n)`,
      },
      {
        name: 'Visual — Merge Sort Tree',
        body: `Merge Sort is the classic D&C example. Watch the split-then-merge pattern.`,
        ascii: `Input: [38, 27, 43, 3, 9, 82, 10]

DIVIDE:
        [38, 27, 43, 3, 9, 82, 10]
         /                      \\
   [38, 27, 43]            [3, 9, 82, 10]
    /         \\              /           \\
[38, 27]    [43]         [3, 9]       [82, 10]
  /    \\                  /   \\         /    \\
[38]  [27]             [3]   [9]     [82]  [10]

MERGE (combine bottom-up):
[38]  [27]   →  [27, 38]
[27, 38] + [43] → [27, 38, 43]
[3] + [9] → [3, 9]
[82] + [10] → [10, 82]
[3,9] + [10,82] → [3, 9, 10, 82]
[27,38,43] + [3,9,10,82] → [3, 9, 10, 27, 38, 43, 82] ✓`,
      },
      {
        name: 'Advantages and Limitations',
        body: `Advantages:
  ✓ Efficient — O(n log n) for sorting vs O(n²) brute force
  ✓ Naturally parallel — sub-problems are independent
  ✓ Elegant for problems with optimal substructure
  ✓ Cache-friendly (divide into cache-sized chunks)

Limitations:
  ✗ Recursion overhead — function call stack
  ✗ Combine step can be expensive (e.g., merging arrays needs O(n) extra space)
  ✗ Not always easy to formulate the recurrence
  ✗ Stack overflow risk for deep recursion without base case tuning

Applications:
  Merge Sort, Quick Sort, Binary Search, Closest Pair of Points,
  Karatsuba Multiplication, FFT, Strassen's Matrix Multiplication`,
      },
    ],
    formulas: [
      { label: 'Master Theorem', formula: 'T(n) = aT(n/b) + f(n)' },
      { label: 'Merge Sort', formula: 'T(n) = 2T(n/2) + O(n) → O(n log n)' },
      { label: 'Binary Search', formula: 'T(n) = T(n/2) + O(1) → O(log n)' },
      { label: 'Quick Sort (avg)', formula: 'T(n) = 2T(n/2) + O(n) → O(n log n)' },
      { label: 'Quick Sort (worst)', formula: 'T(n) = T(n-1) + O(n) → O(n²)' },
    ],
    freqTypes: [
      {
        type: 'Merge Sort',
        approach: 'Classic D&C sort. Divide array in half, sort each half recursively, then merge the two sorted halves into one sorted array.',
        ascii: `[5, 2, 4, 6, 1, 3]

Split:  [5,2,4]        [6,1,3]
Split:  [5,2] [4]      [6,1] [3]
Split:  [5][2] [4]     [6][1] [3]

Merge:  [2,5]  [4]     [1,6]  [3]
Merge:  [2,4,5]        [1,3,6]
Merge:  [1,2,3,4,5,6] ✓`,
        mermaid: `flowchart TD
    A[mergeSort arr] --> B{length <= 1?}
    B -->|Yes| C[Return arr base case]
    B -->|No| D[mid = length / 2]
    D --> E[left = mergeSort left half]
    D --> F[right = mergeSort right half]
    E --> G[merge left and right]
    F --> G
    G --> H[Return sorted array]`,
        example: {
          q: 'Sort the array [38, 27, 43, 3] using Merge Sort.',
          steps: [
            'Divide [38,27,43,3] → left=[38,27], right=[43,3].',
            'Divide [38,27] → left=[38], right=[27]. Both size 1 → base case.',
            'Merge [38] and [27]: compare 38>27 → result [27,38].',
            'Divide [43,3] → left=[43], right=[3]. Both size 1 → base case.',
            'Merge [43] and [3]: compare 43>3 → result [3,43].',
            'Merge [27,38] and [3,43]: 27>3→take 3, 27<43→take 27, 38<43→take 38, take 43. Result [3,27,38,43].',
          ],
          answer: 'Sorted: [3, 27, 38, 43]. Time: O(n log n), Space: O(n) for auxiliary array.',
          ascii: `[38,27,43,3]
   /          \\
[38,27]      [43,3]
  / \\          / \\
[38][27]    [43][3]
  \\ /          \\ /
[27,38]      [3,43]
      \\      /
    [3,27,38,43]`,
        },
        code: `FUNCTION mergeSort(array, left, right):
  IF left >= right THEN
    RETURN                          // base case: 1 element
  END IF
  mid = (left + right) / 2
  CALL mergeSort(array, left, mid)
  CALL mergeSort(array, mid + 1, right)
  CALL merge(array, left, mid, right)
END FUNCTION

FUNCTION merge(array, left, mid, right):
  leftPart  = copy of array[left..mid]
  rightPart = copy of array[mid+1..right]
  i = 0, j = 0, k = left
  WHILE i < length(leftPart) AND j < length(rightPart):
    IF leftPart[i] <= rightPart[j] THEN
      array[k] = leftPart[i], i++
    ELSE
      array[k] = rightPart[j], j++
    END IF
    k++
  END WHILE
  COPY remaining leftPart elements to array
  COPY remaining rightPart elements to array
END FUNCTION`,
      },
      {
        type: 'Quick Sort',
        approach: 'Choose a pivot, partition array so elements < pivot are left, > pivot are right. Recursively sort both sides. In-place, no extra memory for merging.',
        ascii: `Pivot = 6, array = [3, 8, 2, 6, 1, 9, 4]

Partition: elements < 6 go left, > 6 go right
→ [3, 2, 1, 4]  [6]  [8, 9]

Recurse left:  sort [3,2,1,4] → [1,2,3,4]
Recurse right: sort [8,9]     → [8,9]

Final: [1,2,3,4,6,8,9] ✓`,
        mermaid: `flowchart TD
    A[quickSort low high] --> B{low < high?}
    B -->|No| C[Return]
    B -->|Yes| D[pivot = partition array low high]
    D --> E[quickSort array low pivot-1]
    D --> F[quickSort array pivot+1 high]`,
        example: {
          q: 'Sort [10, 7, 8, 9, 1, 5] using Quick Sort with last element as pivot.',
          steps: [
            'pivot = 5 (last element). Partition: elements ≤ 5 go left of pivot.',
            'Scan: 10>5 skip, 7>5 skip, 8>5 skip, 9>5 skip, 1≤5 swap with 10.',
            'Array becomes [1, 7, 8, 9, 10, 5]. Place pivot: swap 5 and 7 → [1, 5, 8, 9, 10, 7]. Pivot index = 1.',
            'Left subarray [1] — size 1, done.',
            'Right subarray [8, 9, 10, 7] — pivot=7. Partition → [7, 8, 9, 10].',
            'Continue recursively. Final sorted: [1, 5, 7, 8, 9, 10].',
          ],
          answer: 'Sorted: [1, 5, 7, 8, 9, 10]. Time: O(n log n) average, O(n²) worst. Space: O(log n) stack.',
        },
        code: `FUNCTION quickSort(array, low, high):
  IF low < high THEN
    pivotIndex = CALL partition(array, low, high)
    CALL quickSort(array, low, pivotIndex - 1)
    CALL quickSort(array, pivotIndex + 1, high)
  END IF
END FUNCTION

FUNCTION partition(array, low, high):
  pivot = array[high]         // choose last as pivot
  i = low - 1                 // index of smaller element
  FOR j FROM low TO high - 1:
    IF array[j] <= pivot THEN
      i = i + 1
      SWAP array[i] AND array[j]
    END IF
  END FOR
  SWAP array[i + 1] AND array[high]
  RETURN i + 1                // pivot's final position
END FUNCTION`,
      },
      {
        type: 'Binary Search (D&C view)',
        approach: 'Divide the sorted array in half. Check the middle element. Recurse on the half that could contain the target. Classic single-sub-problem D&C.',
        ascii: `Array: [1, 3, 5, 7, 9, 11, 13]  Target = 7

Step 1: mid = index 3, value = 7 → found! Return 3.

If target was 9:
Step 1: mid = 3, val=7 < 9 → search right half [9,11,13]
Step 2: mid = 1 of right, val=11 > 9 → search left [9]
Step 3: mid = 0 of [9], val=9 = 9 → found!`,
        example: {
          q: 'Search for 11 in sorted array [1, 3, 5, 7, 9, 11, 13].',
          steps: [
            'low=0, high=6, mid=3. array[3]=7. 7 < 11, so target is in right half. low = 4.',
            'low=4, high=6, mid=5. array[5]=11. 11 == 11. Found! Return 5.',
          ],
          answer: 'Element 11 found at index 5. Time: O(log n), Space: O(log n) recursive / O(1) iterative.',
          ascii: `[1, 3, 5, 7, 9, 11, 13]
 0  1  2  3  4   5   6

Round 1: mid=3, val=7 < 11 → go right
Round 2: mid=5, val=11 == 11 → FOUND ✓`,
        },
        code: `FUNCTION binarySearch(array, target, low, high):
  IF low > high THEN
    RETURN -1              // not found
  END IF
  mid = (low + high) / 2
  IF array[mid] == target THEN
    RETURN mid             // found
  ELSE IF array[mid] < target THEN
    RETURN binarySearch(array, target, mid + 1, high)
  ELSE
    RETURN binarySearch(array, target, low, mid - 1)
  END IF
END FUNCTION`,
      },
    ],
  },


  // ============================================================
  // 3. DECREASE & CONQUER
  // ============================================================
  decrease_conquer: {
    title: 'Decrease & Conquer',
    why: 'Decrease & Conquer reduces the problem by a fixed amount or factor each step and solves the smaller version. It is simpler than Divide & Conquer — there is only ONE sub-problem, and no combine step needed.',
    concepts: [
      {
        name: 'What is Decrease & Conquer?',
        body: `Decrease & Conquer solves a problem by reducing it to ONE smaller instance of the same problem.

Three variants:
  1. Decrease by constant — reduce size by 1 each step (e.g., Insertion Sort)
  2. Decrease by constant factor — reduce size by fraction each step (e.g., Binary Search halves)
  3. Variable size decrease — reduction varies (e.g., Euclid's GCD)

Key difference from Divide & Conquer:
  D&C → splits into MULTIPLE sub-problems, needs COMBINE step
  D&C → T(n) = 2T(n/2) + O(n)  (Merge Sort)

  Decrease & Conquer → ONE sub-problem, NO combine step
  Dec&Conq → T(n) = T(n-1) + O(1)  (reduce by 1)
  Dec&Conq → T(n) = T(n/2) + O(1)  (reduce by half)

Analogy:
  Russian nesting dolls — to open the outermost doll,
  you solve the problem for one smaller doll inside it.`,
        ascii: `Decrease by 1:       n → n-1 → n-2 → ... → 1
  [Insertion Sort, Tower of Hanoi]

Decrease by factor:  n → n/2 → n/4 → ... → 1
  [Binary Search, Exponentiation by squaring]

Variable decrease:   n → n mod k → ...
  [Euclid GCD: gcd(48,18) → gcd(18,12) → gcd(12,6) → gcd(6,0)]`,
        mermaid: `flowchart LR
    A[Problem size n] --> B[Reduce to size n-1 or n/2]
    B --> C[Solve smaller problem]
    C --> D[Extend solution back to size n]
    D --> E[Done — no separate combine needed]`,
      },
      {
        name: 'Decrease by 1 — Intuition',
        body: `Assume you already know the answer for n-1 elements.
Can you extend it to n elements with O(1) or O(n) extra work?

Insertion Sort does this perfectly:
  "I know how to sort n-1 elements. Now I have the n-th element. Where does it go in the already-sorted portion?"

Tower of Hanoi:
  "To move n disks from A to C: move n-1 disks to B (subproblem), move disk n to C, move n-1 disks from B to C."`,
      },
      {
        name: 'Decrease by Factor — Intuition',
        body: `Each step eliminates a fixed fraction of the problem.

Binary Search:
  At each step, you eliminate HALF the remaining candidates.
  The search space halves: n → n/2 → n/4 → ... → 1
  That takes log₂n steps.

Fast Exponentiation (a^n):
  If n is even:  a^n = (a^(n/2))²         → one recursive call of half size
  If n is odd:   a^n = a × (a^(n/2))²     → same, with one extra multiply`,
        ascii: `Binary Search: target = 33
Array: [1,5,9,13,21,33,45,57]

n=8:  check mid=21. 33>21 → right half
n=4:  check mid=45. 33<45 → left half
n=2:  check mid=33. Found! ✓

Steps = log₂8 = 3`,
      },
      {
        name: 'Advantages and Limitations',
        body: `Advantages:
  ✓ Simpler than D&C — only one recursive call
  ✓ No combine step needed
  ✓ Often achieves O(log n) or O(n) efficiency
  ✓ Natural for "extend known answer" problems

Limitations:
  ✗ Only works when problem reduces naturally to one sub-problem
  ✗ Linear decrease (n to n-1) can still give O(n²) if work per step is O(n)
  ✗ Not as parallelizable as D&C

Applications:
  Binary Search, Insertion Sort, DFS, BFS (reduce reachable vertices),
  Topological Sort, Exponentiation, Euclid's GCD`,
      },
      {
        name: 'Complexity',
        body: `Decrease by 1:   T(n) = T(n-1) + f(n)
  If f(n) = O(1):  T(n) = O(n)           e.g., recursive factorial
  If f(n) = O(n):  T(n) = O(n²)          e.g., insertion sort

Decrease by half: T(n) = T(n/2) + f(n)
  If f(n) = O(1):  T(n) = O(log n)       e.g., binary search
  If f(n) = O(n):  T(n) = O(n)           e.g., some selection algorithms`,
      },
    ],
    formulas: [
      { label: 'Decrease by 1, O(1) work', formula: 'T(n) = T(n-1) + O(1) → O(n)' },
      { label: 'Decrease by 1, O(n) work', formula: 'T(n) = T(n-1) + O(n) → O(n²)' },
      { label: 'Decrease by half, O(1) work', formula: 'T(n) = T(n/2) + O(1) → O(log n)' },
      { label: 'Insertion Sort', formula: 'O(n²) worst, O(n) best (already sorted)' },
      { label: 'Binary Search', formula: 'O(log n) time, O(1) space (iterative)' },
    ],
    freqTypes: [
      {
        type: 'Binary Search (Decrease by Half)',
        approach: 'The sorted array lets us eliminate half the candidates each step. This is decrease by a constant factor (1/2). One sub-problem, no combine.',
        ascii: `Target = 7, Array = [1, 3, 5, 7, 9, 11]

low=0, high=5, mid=2, val=5 < 7 → low=3
low=3, high=5, mid=4, val=9 > 7 → high=3
low=3, high=3, mid=3, val=7 == 7 → FOUND at index 3 ✓

Search space: 6 → 3 → 1 (halves each time)`,
        example: {
          q: 'Find 7 in sorted array [1, 3, 5, 7, 9, 11].',
          steps: [
            'low=0, high=5. mid=2. array[2]=5. 5 < 7, so search right half. low=3.',
            'low=3, high=5. mid=4. array[4]=9. 9 > 7, so search left half. high=3.',
            'low=3, high=3. mid=3. array[3]=7. Match! Return 3.',
          ],
          answer: 'Element 7 found at index 3. Time: O(log n), Space: O(1) iterative.',
          ascii: `Step 1: [1, 3, [5], 7, 9, 11]  mid=5, go right
Step 2: [_, _, _,  7, [9], 11] mid=9, go left
Step 3: [_, _, _,  [7], _, _] mid=7, FOUND ✓`,
        },
        code: `FUNCTION binarySearchIterative(array, target):
  low = 0
  high = length(array) - 1
  WHILE low <= high:
    mid = (low + high) / 2
    IF array[mid] == target THEN
      RETURN mid              // found
    ELSE IF array[mid] < target THEN
      low = mid + 1           // go right
    ELSE
      high = mid - 1          // go left
    END IF
  END WHILE
  RETURN -1                   // not found
END FUNCTION`,
      },
      {
        type: 'Insertion Sort',
        approach: 'Assume first k elements are already sorted. Insert element k+1 into the correct position. Reduce the "unsorted" part by 1 each step.',
        ascii: `Array: [5, 2, 4, 6, 1, 3]

k=1: sorted=[5]           insert 2 → [2,5]
k=2: sorted=[2,5]         insert 4 → [2,4,5]
k=3: sorted=[2,4,5]       insert 6 → [2,4,5,6]
k=4: sorted=[2,4,5,6]     insert 1 → [1,2,4,5,6]
k=5: sorted=[1,2,4,5,6]   insert 3 → [1,2,3,4,5,6] ✓`,
        mermaid: `flowchart TD
    A[i = 1] --> B{i < n?}
    B -->|Yes| C[key = array[i]]
    C --> D[j = i - 1]
    D --> E{j >= 0 AND array[j] > key?}
    E -->|Yes| F[Shift array[j] right to j+1]
    F --> G[j--] --> E
    E -->|No| H[Place key at j+1]
    H --> I[i++] --> B
    B -->|No| J[Sorted!]`,
        example: {
          q: 'Sort [12, 11, 13, 5, 6] using Insertion Sort.',
          steps: [
            'i=1, key=11. Compare 11 < 12 → shift 12 right. Insert 11 → [11, 12, 13, 5, 6].',
            'i=2, key=13. Compare 13 > 12 → no shift. 13 stays → [11, 12, 13, 5, 6].',
            'i=3, key=5. Compare 5 < 13 → shift. Compare 5 < 12 → shift. Compare 5 < 11 → shift. Insert → [5, 11, 12, 13, 6].',
            'i=4, key=6. Compare 6 < 13 → shift. 6 < 12 → shift. 6 < 11 → shift. 6 > 5 → stop. Insert → [5, 6, 11, 12, 13].',
          ],
          answer: 'Sorted: [5, 6, 11, 12, 13]. Time: O(n²) worst, O(n) best. Space: O(1).',
          ascii: `Pass 1: [11, 12,  13,  5,  6]
Pass 2: [11, 12,  13,  5,  6]  (no change)
Pass 3: [ 5, 11,  12, 13,  6]
Pass 4: [ 5,  6,  11, 12, 13] ✓`,
        },
        code: `FUNCTION insertionSort(array):
  n = length(array)
  FOR i FROM 1 TO n - 1:
    key = array[i]              // element to place
    j = i - 1
    WHILE j >= 0 AND array[j] > key:
      array[j + 1] = array[j]  // shift right
      j = j - 1
    END WHILE
    array[j + 1] = key          // insert key in correct spot
  END FOR
  RETURN array
END FUNCTION`,
      },
      {
        type: 'Topological Sort (DFS-based)',
        approach: 'Decrease & Conquer on a DAG. Solve for all neighbors first (reduce problem), then add current node. DFS decreases the reachable subgraph by one node each return.',
        ascii: `DAG (course prerequisites):
  5 → 0
  5 → 2
  4 → 0
  4 → 1
  2 → 3
  3 → 1

DFS from 5: explore 0 (leaf, push), explore 2 → 3 → 1 (push in return order)
DFS from 4: 0 and 1 already visited

Topological Order: [5, 4, 2, 3, 1, 0]
(Each course appears before courses that depend on it)`,
        mermaid: `flowchart LR
    A[5] --> B[0]
    A --> C[2]
    D[4] --> B
    D --> E[1]
    C --> F[3]
    F --> E`,
        example: {
          q: 'Find topological order of [5→0, 5→2, 4→0, 4→1, 2→3, 3→1].',
          steps: [
            'Start DFS from unvisited node 5.',
            'Visit neighbor 0 (no neighbors), mark visited, push 0 to stack.',
            'Visit neighbor 2, then 3, then 1 (no unvisited neighbors), push 1.',
            'Back to 3: push 3. Back to 2: push 2. Back to 5: push 5.',
            'Start DFS from unvisited node 4. Neighbors 0 and 1 already visited. Push 4.',
            'Pop stack: [4, 5, 2, 3, 1, 0] — valid topological order.',
          ],
          answer: 'Topological order: [4, 5, 2, 3, 1, 0]. Time: O(V + E), Space: O(V).',
        },
        code: `FUNCTION topologicalSort(graph):
  visited = set()
  stack = empty stack
  FOR each vertex v in graph:
    IF v NOT in visited THEN
      CALL dfs(v, visited, stack)
    END IF
  END FOR
  RETURN stack reversed

FUNCTION dfs(v, visited, stack):
  ADD v to visited
  FOR each neighbor u of v:
    IF u NOT in visited THEN
      CALL dfs(u, visited, stack)
    END IF
  END FOR
  PUSH v to stack       // push after all descendants processed
END FUNCTION`,
      },
    ],
  },


  // ============================================================
  // 4. TRANSFORM & CONQUER
  // ============================================================
  transform_conquer: {
    title: 'Transform & Conquer',
    why: 'Transform & Conquer converts a problem into a different (easier) form, solves it there, then maps the answer back. Instead of attacking the problem directly, you change the representation to make it trivial.',
    concepts: [
      {
        name: 'What is Transform & Conquer?',
        body: `Transform & Conquer has two phases:
  1. TRANSFORM — Convert the problem instance to an easier or more structured form
  2. CONQUER — Solve the transformed problem, then interpret result in original form

Three sub-types:
  a) Instance simplification — preprocess the same problem type for easier solving
     Example: Sort array first, then use binary search instead of linear scan.

  b) Representation change — use a different data structure that makes operations faster
     Example: Build a heap from array, then extracting min/max is O(log n) instead of O(n).

  c) Problem reduction — reduce to a completely different, well-known problem
     Example: To find median, transform to sorting problem; answer is middle element.

Analogy:
  You want to count words in a book. Don't read every page — transform to index first.
  Once indexed, word-count lookups are O(1).`,
        mermaid: `flowchart LR
    A[Original Problem] --> B[Transform / Preprocess]
    B --> C[Easier Problem]
    C --> D[Solve Easily]
    D --> E[Map Answer Back]
    E --> F[Solution to Original]`,
      },
      {
        name: 'Instance Simplification — Sort First',
        body: `Sorting is the most common transformation.

Before sort: checking if duplicates exist needs O(n²)
After sort:  duplicates are adjacent — check in O(n)

Before sort: finding pair with sum = k needs O(n²)
After sort:  two-pointer finds it in O(n)

The transformation cost (sorting = O(n log n)) is worth it
when you do multiple queries on the same data.`,
        ascii: `Problem: Find if any duplicate exists in [3,1,4,1,5,9,2,6]

Without transform: compare every pair → O(n²)

Transform (sort): [1,1,2,3,4,5,6,9]
After sort:  scan for arr[i] == arr[i+1] → O(n)

Total: O(n log n) — much better than O(n²)`,
      },
      {
        name: 'Representation Change — Heap',
        body: `A heap is a complete binary tree stored in an array where each parent ≥ all children (max-heap).

Why transform to heap?
  • Array (unsorted): find max = O(n)
  • Heap:            find max = O(1), extract max = O(log n), insert = O(log n)

Heap Sort transforms an array into a max-heap first, then uses the heap property to sort.

Parent-child relationships in array-stored heap:
  Parent of i:      (i - 1) / 2
  Left child of i:  2*i + 1
  Right child of i: 2*i + 2`,
        ascii: `Array: [4, 10, 3, 5, 1]

Build Max-Heap:
         10
        /  \\
       5    3
      / \\
     4   1

Array representation: [10, 5, 3, 4, 1]
Index:                  [0, 1, 2, 3, 4]

parent(3) = (3-1)/2 = 1 → value 5 ✓
leftChild(1) = 2*1+1 = 3 → value 4 ✓`,
      },
      {
        name: 'Heap Sort — Visualization',
        body: `Phase 1: Build a max-heap from the array → O(n)
Phase 2: Repeatedly extract max (root), place at end, heapify → O(n log n)`,
        ascii: `Input: [4, 10, 3, 5, 1]

Phase 1 — Build Max-Heap:
[4,10,3,5,1] → heapify from last non-leaf (index 1)
→ [10,5,3,4,1]  (max-heap ready)

Phase 2 — Extract max repeatedly:
Extract 10 → swap with last → [1,5,3,4, |10]  heapify → [5,4,3,1 |10]
Extract 5  → swap with last → [1,4,3, |5,10]  heapify → [4,1,3  |5,10]
Extract 4  → swap with last → [3,1, |4,5,10]  heapify → [3,1    |4,5,10]
Extract 3  → swap with last → [1, |3,4,5,10]  heapify → [1      |3,4,5,10]

Sorted: [1,3,4,5,10] ✓`,
      },
      {
        name: 'Advantages and Limitations',
        body: `Advantages:
  ✓ Converts hard problem to an easier one with known solution
  ✓ Sorting preprocess enables O(n) or O(log n) solutions instead of O(n²)
  ✓ Heaps give O(log n) priority operations
  ✓ Many standard algorithms are secretly T&C

Limitations:
  ✗ Transformation itself has a cost (sorting = O(n log n))
  ✗ Not always obvious what transformation to apply
  ✗ Some transformations use extra space

Applications:
  Heap Sort, AVL Trees, B-Trees, Gaussian Elimination,
  Horner's Rule, FFT, Balanced BST operations`,
      },
    ],
    formulas: [
      { label: 'Heap Sort', formula: 'O(n) build heap + O(n log n) extraction = O(n log n) total' },
      { label: 'Build Heap', formula: 'O(n) — heapify from last non-leaf to root' },
      { label: 'Heapify (single node)', formula: 'O(log n)' },
      { label: 'Heap insert', formula: 'O(log n)' },
      { label: 'Heap extract-max', formula: 'O(log n)' },
    ],
    freqTypes: [
      {
        type: 'Heap Sort',
        approach: 'Transform array into a max-heap (representation change). Then repeatedly extract the maximum and place at sorted end. In-place, O(n log n) guaranteed.',
        ascii: `Input: [12, 11, 13, 5, 6, 7]

Step 1 - Build Max-Heap:
        13
       /  \\
     11    12
    /  \\  /
   5   6 7

Array: [13, 11, 12, 5, 6, 7]

Step 2 - Extract & sort:
Swap 13↔7 → heapify → extract 13 to end
Swap 12↔6 → heapify → extract 12
...
Final: [5, 6, 7, 11, 12, 13] ✓`,
        example: {
          q: 'Sort [12, 11, 13, 5, 6, 7] using Heap Sort.',
          steps: [
            'Build max-heap: start heapify from last non-leaf (index 2). Array becomes [13, 11, 12, 5, 6, 7].',
            'Swap root (13) with last element (7). Heap size = 5. Heapify root. Array: [12, 11, 7, 5, 6, | 13].',
            'Swap root (12) with last in heap (6). Heap size = 4. Heapify. Array: [11, 6, 7, 5, | 12, 13].',
            'Swap root (11) with last in heap (5). Heap size = 3. Heapify. Array: [7, 6, 5, | 11, 12, 13].',
            'Continue until heap size = 1. Final sorted array: [5, 6, 7, 11, 12, 13].',
          ],
          answer: 'Sorted: [5, 6, 7, 11, 12, 13]. Time: O(n log n), Space: O(1) in-place.',
        },
        code: `FUNCTION heapSort(array):
  n = length(array)
  // Phase 1: Build max-heap
  FOR i FROM (n/2 - 1) DOWN TO 0:
    CALL heapify(array, n, i)
  END FOR
  // Phase 2: Extract elements one by one
  FOR i FROM n-1 DOWN TO 1:
    SWAP array[0] AND array[i]    // move current max to end
    CALL heapify(array, i, 0)     // heapify reduced heap
  END FOR
END FUNCTION

FUNCTION heapify(array, heapSize, rootIdx):
  largest = rootIdx
  left    = 2 * rootIdx + 1
  right   = 2 * rootIdx + 2
  IF left < heapSize AND array[left] > array[largest] THEN
    largest = left
  END IF
  IF right < heapSize AND array[right] > array[largest] THEN
    largest = right
  END IF
  IF largest != rootIdx THEN
    SWAP array[rootIdx] AND array[largest]
    CALL heapify(array, heapSize, largest)   // fix subtree
  END IF
END FUNCTION`,
      },
      {
        type: 'AVL / BST Concepts (Representation Change)',
        approach: 'Transform unordered data into a height-balanced BST. Once structured, search/insert/delete all become O(log n) due to the tree invariant.',
        ascii: `Unordered: [5, 3, 7, 1, 4, 6, 8]

BST Representation:
          5
        /   \\
       3     7
      / \\   / \\
     1   4 6   8

Search 4: 5→ go left →3→ go right →4 ✓  (3 comparisons)
vs Linear search: could take 7 comparisons.

AVL keeps height balanced:
  |height(left) - height(right)| ≤ 1 for every node`,
        example: {
          q: 'Given data [5,3,7,1,4,6,8], build a BST and search for 4.',
          steps: [
            'Insert 5 as root.',
            'Insert 3: 3<5 → go left. Place at left of 5.',
            'Insert 7: 7>5 → go right. Place at right of 5.',
            'Insert 1: 1<5→left, 1<3→left. Place at left of 3.',
            'Insert 4: 4<5→left, 4>3→right. Place at right of 3.',
            'Search 4: start at 5 (4<5 go left), at 3 (4>3 go right), at 4 → found! 3 comparisons.',
          ],
          answer: 'Found 4 in 3 comparisons. BST gives O(log n) search vs O(n) linear. Height = O(log n) for balanced tree.',
        },
        code: `FUNCTION insertBST(root, value):
  IF root == NULL THEN
    RETURN new Node(value)
  END IF
  IF value < root.data THEN
    root.left = CALL insertBST(root.left, value)
  ELSE IF value > root.data THEN
    root.right = CALL insertBST(root.right, value)
  END IF
  RETURN root
END FUNCTION

FUNCTION searchBST(root, target):
  IF root == NULL THEN
    RETURN NOT_FOUND
  END IF
  IF root.data == target THEN
    RETURN root
  ELSE IF target < root.data THEN
    RETURN searchBST(root.left, target)
  ELSE
    RETURN searchBST(root.right, target)
  END IF
END FUNCTION`,
      },
    ],
  },


  // ============================================================
  // 5. TIME-SPACE TRADEOFF
  // ============================================================
  time_space_tradeoff: {
    title: 'Time-Space Tradeoff',
    why: 'Time-Space Tradeoff is about spending extra memory to save computation time. Store pre-computed results, so when you need them again, lookup is O(1) instead of recomputing.',
    concepts: [
      {
        name: 'What is Time-Space Tradeoff?',
        body: `The core idea: use extra memory to avoid recomputation.

"I have already computed this result. I will store it. Next time I need it, I will look it up instead of computing again."

Two main techniques:
  1. Hashing — store key→value pairs for O(1) lookup
  2. Precomputation — compute and store answers beforehand (prefix sums, lookup tables)

Sub-categories:
  • Memoization — cache recursive call results (top-down DP)
  • Tabulation — fill a table of results bottom-up (DP)
  • Prefix/Suffix arrays — precompute cumulative values
  • Hash tables — O(1) average lookup by storing computed hash

Analogy:
  A multiplication table (times table) is a time-space tradeoff.
  Instead of computing 7×8 = 56 every time, you memorize the table.
  Space cost = memorized table. Time benefit = O(1) lookup.`,
        mermaid: `flowchart LR
    A[Query arrives] --> B{Already in cache?}
    B -->|Yes| C[Return cached result O(1)]
    B -->|No| D[Compute result O(n)]
    D --> E[Store in cache]
    E --> F[Return result]`,
      },
      {
        name: 'Hash Table — O(1) Lookup',
        body: `A hash table maps keys to values using a hash function.

hash(key) = index in array

Ideal case: no collisions → O(1) insert, lookup, delete
Collision handling: chaining (linked lists at each bucket) or open addressing

Why is lookup O(1)?
  The hash function maps key directly to index.
  No need to scan — jump straight to position.

Load factor = (number of entries) / (table size)
Keep load factor ≤ 0.7 for good performance.`,
        ascii: `Hash Table (size = 7)

Key "apple" → hash("apple") = 3 → slot[3] = "apple"
Key "mango" → hash("mango") = 1 → slot[1] = "mango"
Key "kiwi"  → hash("kiwi")  = 5 → slot[5] = "kiwi"

Lookup "mango": hash("mango")=1 → slot[1] → found instantly ✓

[0]:  empty
[1]:  "mango"
[2]:  empty
[3]:  "apple"
[4]:  empty
[5]:  "kiwi"
[6]:  empty`,
      },
      {
        name: 'Prefix Sum — Precomputation',
        body: `Prefix sum array stores cumulative sums so that any range-sum query is O(1).

Build (once): O(n) time, O(n) extra space
Query (many): O(1) per query instead of O(n)

Prefix[i] = arr[0] + arr[1] + ... + arr[i]
Sum from L to R = Prefix[R] - Prefix[L-1]

Without prefix sum: 1000 queries × O(n) = O(n × 1000) = slow
With prefix sum:    1000 queries × O(1) = fast!`,
        ascii: `Array:  [3, 1, 4, 1, 5, 9, 2, 6]
Index:   0  1  2  3  4  5  6  7

Prefix: [3, 4, 8, 9, 14, 23, 25, 31]

Query: sum from index 2 to 5
= Prefix[5] - Prefix[1]
= 23 - 4 = 19

Verify: 4 + 1 + 5 + 9 = 19 ✓`,
      },
      {
        name: 'Memoization Basics',
        body: `Memoization caches the result of a function call, keyed by its arguments.

If the same input is seen again, return cached result immediately.

This converts exponential recursion to polynomial time:
  Fibonacci without memo:  O(2ⁿ)
  Fibonacci with memo:     O(n)

The cache is typically a hash map or array indexed by input.`,
        ascii: `fib(5) without memoization:
fib(5)
├── fib(4)
│   ├── fib(3)         ← computed twice!
│   │   ├── fib(2)
│   │   └── fib(1)
│   └── fib(2)
└── fib(3)             ← repeated subtree!
    ├── fib(2)
    └── fib(1)

fib(5) WITH memoization:
fib(5) → calls fib(4), fib(3)
fib(4) → calls fib(3), fib(2)  [fib(3) cached after first call]
fib(3) → calls fib(2), fib(1)  [computed once, cached]
Total unique calls = 5  (not 15)`,
      },
      {
        name: 'Advantages and Limitations',
        body: `Advantages:
  ✓ Dramatically reduces time for repeated queries
  ✓ Hash table gives O(1) average lookup
  ✓ Prefix sum turns O(n) range queries to O(1)
  ✓ Memoization eliminates redundant subproblem computation

Limitations:
  ✗ Extra memory — sometimes O(n) or O(n²)
  ✗ Cache invalidation — if data changes, cache must update
  ✗ Hash collisions can degrade O(1) to O(n) in worst case
  ✗ Not always clear what to precompute

Applications:
  Database indexing, DNS caching, compiler symbol tables,
  dynamic programming, counting/range queries`,
      },
    ],
    formulas: [
      { label: 'Hash Lookup (average)', formula: 'O(1) time, O(n) space' },
      { label: 'Hash Lookup (worst, collisions)', formula: 'O(n) time' },
      { label: 'Prefix Sum Build', formula: 'O(n) time, O(n) space' },
      { label: 'Prefix Sum Range Query', formula: 'O(1) time' },
      { label: 'Memoized Fibonacci', formula: 'O(n) time and space vs O(2ⁿ) without memo' },
    ],
    freqTypes: [
      {
        type: 'Hash Table Lookup',
        approach: 'Use a hash table to store seen elements. For two-sum, store complement needed. For duplicate check, store visited elements. O(1) lookup replaces O(n) scan.',
        ascii: `Problem: Find two numbers that sum to 9
Array: [2, 7, 11, 15]

Traverse with hash map:
  i=0, val=2, need=9-2=7. Is 7 in map? No. Store {2:0}
  i=1, val=7, need=9-7=2. Is 2 in map? YES! → pair (2,7) ✓

Compare to brute force:
  Brute: check all pairs → O(n²)
  Hash:  single pass    → O(n)`,
        example: {
          q: 'Find two indices in [2, 7, 11, 15] such that their values sum to 9.',
          steps: [
            'Create empty hash map (value → index).',
            'i=0, value=2. Complement = 9-2 = 7. Check map: 7 not found. Store map[2] = 0.',
            'i=1, value=7. Complement = 9-7 = 2. Check map: 2 found at index 0! Return [0, 1].',
          ],
          answer: 'Indices [0, 1], values [2, 7]. Time: O(n), Space: O(n) for hash map.',
        },
        code: `FUNCTION twoSum(array, target):
  hashMap = empty map
  FOR i FROM 0 TO length(array) - 1:
    complement = target - array[i]
    IF complement IN hashMap THEN
      RETURN [hashMap[complement], i]   // found!
    END IF
    hashMap[array[i]] = i             // store current value
  END FOR
  RETURN []                           // no pair found
END FUNCTION`,
      },
      {
        type: 'Prefix Sum for Range Queries',
        approach: 'Precompute cumulative sums once in O(n). Answer any [L, R] range-sum query in O(1). Trade O(n) space for O(n) queries to become O(1) each.',
        ascii: `Array:  [1, 2, 3, 4, 5]
Prefix: [1, 3, 6, 10, 15]

Query sum(1, 3) = sum of indices 1 to 3
= Prefix[3] - Prefix[0]
= 10 - 1 = 9

Verify: 2+3+4 = 9 ✓

Query sum(0, 4) = Prefix[4] - 0 = 15 ✓`,
        example: {
          q: 'Given array [1,2,3,4,5], answer 3 range sum queries: (1,3), (0,4), (2,4).',
          steps: [
            'Build prefix sum: prefix[0]=1, prefix[1]=3, prefix[2]=6, prefix[3]=10, prefix[4]=15.',
            'Query (1,3): prefix[3] - prefix[0] = 10 - 1 = 9.',
            'Query (0,4): prefix[4] - 0 = 15.',
            'Query (2,4): prefix[4] - prefix[1] = 15 - 3 = 12.',
            '3 queries answered in O(1) each. Without prefix sum: O(n) each = O(3n) total.',
          ],
          answer: 'Answers: 9, 15, 12. Build: O(n). Each query: O(1). Space: O(n).',
          ascii: `Build O(n):
[1, 2, 3, 4, 5] → [1, 3, 6, 10, 15]

Each query O(1):
(L,R): prefix[R] - (L>0 ? prefix[L-1] : 0)`,
        },
        code: `FUNCTION buildPrefix(array):
  n = length(array)
  prefix = array of size n
  prefix[0] = array[0]
  FOR i FROM 1 TO n - 1:
    prefix[i] = prefix[i-1] + array[i]
  END FOR
  RETURN prefix
END FUNCTION

FUNCTION rangeSum(prefix, L, R):
  IF L == 0 THEN
    RETURN prefix[R]
  ELSE
    RETURN prefix[R] - prefix[L - 1]
  END IF
END FUNCTION`,
      },
      {
        type: 'Memoization Basics (Fibonacci)',
        approach: 'Cache the result of each unique subproblem. When the same input recurs, return from cache in O(1) instead of recomputing the entire subtree.',
        ascii: `WITHOUT memo: fib(6) calls
        fib(5), fib(4)
fib(5): fib(4), fib(3)
fib(4): fib(3), fib(2)  ← fib(3) computed 3 times!
Total calls: 25 (exponential)

WITH memo:
fib(6) → fib(5) → fib(4) → fib(3) → fib(2) → fib(1)
         Each computed exactly ONCE, then cached.
Total calls: 6 (linear)`,
        example: {
          q: 'Compute fib(6) using memoization. Show cache state.',
          steps: [
            'Call fib(6). Not cached. Call fib(5) and fib(4).',
            'fib(5): not cached. Call fib(4) and fib(3).',
            'fib(4): not cached. Call fib(3) and fib(2).',
            'fib(3): not cached. Call fib(2) and fib(1). Base cases: fib(1)=1, fib(2)=1.',
            'fib(3) = 1+1 = 2. Cache[3]=2. fib(4) = 2+1 = 3. Cache[4]=3.',
            'fib(5) = 3+2 = 5. Cache[5]=5. fib(6) = 5+3 = 8. Return 8.',
          ],
          answer: 'fib(6) = 8. Cache = {1:1, 2:1, 3:2, 4:3, 5:5, 6:8}. Time: O(n), Space: O(n).',
        },
        code: `memo = empty map

FUNCTION fib(n):
  IF n <= 1 THEN
    RETURN n                // base case
  END IF
  IF n IN memo THEN
    RETURN memo[n]          // cache hit!
  END IF
  result = fib(n-1) + fib(n-2)
  memo[n] = result          // store before returning
  RETURN result
END FUNCTION`,
      },
    ],
  },


  // ============================================================
  // 6. GREEDY
  // ============================================================
  greedy: {
    title: 'Greedy Algorithms',
    why: 'Greedy algorithms make the locally best choice at each step, hoping it leads to a globally optimal solution. When greedy works, it is extremely fast and elegant. The challenge is proving it works.',
    concepts: [
      {
        name: 'What is Greedy?',
        body: `A greedy algorithm always picks the best available option right now, without considering future consequences.

Core idea:
  At each step, make the choice that looks best at this moment.
  Never reconsider a choice once made.
  Hope (and prove!) that local optimum leads to global optimum.

When does greedy work?
  The problem must have two properties:
  1. Greedy Choice Property — a globally optimal solution can be reached by making locally optimal choices.
  2. Optimal Substructure — optimal solution contains optimal solutions to sub-problems.

When does greedy FAIL?
  When a locally good choice blocks a globally better path.
  Example: Coin change with coins [1,3,4], target=6
    Greedy: pick 4 → pick 1 → pick 1 → 3 coins
    Optimal: pick 3 → pick 3 → 2 coins
  Greedy gives wrong answer!

Analogy:
  Hiking uphill — always step in the steepest upward direction.
  Works if there is only one hill (single peak).
  Fails if there are multiple hills (you may get stuck on a local peak).`,
        mermaid: `flowchart TD
    A[Problem] --> B[Initialize empty solution]
    B --> C{Candidates remain?}
    C -->|Yes| D[Pick locally best candidate]
    D --> E{Is it feasible?}
    E -->|Yes| F[Add to solution]
    E -->|No| G[Discard it]
    F --> C
    G --> C
    C -->|No| H[Return solution]`,
      },
      {
        name: 'Greedy vs Dynamic Programming',
        body: `Both require Optimal Substructure.

Greedy:
  • Makes ONE choice at each step — the best-looking one
  • Never looks back or reconsiders
  • Faster — usually O(n log n) or O(n)
  • May be wrong if greedy choice property does not hold

Dynamic Programming:
  • Considers ALL choices at each step
  • Builds solution from all sub-problem answers
  • Slower — usually O(n²) or O(n·W)
  • Always correct when optimal substructure holds

Rule of thumb: Try greedy first. If it fails, use DP.`,
        ascii: `Fractional Knapsack: Greedy works ✓
  (you can take fractions — always take highest value/weight first)

0/1 Knapsack: Greedy FAILS ✗
  (must take whole items — one wrong choice can block better combos)
  → Need Dynamic Programming`,
      },
      {
        name: 'Proof Strategy — Exchange Argument',
        body: `To prove a greedy algorithm is correct, use the exchange argument:

  1. Assume an optimal solution OPT that does NOT use the greedy choice.
  2. Show you can modify OPT to include the greedy choice
     without making it worse.
  3. Therefore, there exists an optimal solution that starts with the greedy choice.
  4. By induction, the greedy solution equals OPT.

Example (Activity Selection):
  Greedy: always pick activity with earliest finish time.
  Proof: if OPT picks activity A1 first but greedy picks A2 (earlier finish),
  swap A1 with A2 — remaining activities still feasible, no worse.`,
      },
      {
        name: 'Advantages and Limitations',
        body: `Advantages:
  ✓ Fast — typically O(n log n) or O(n)
  ✓ Simple to implement once approach is identified
  ✓ Optimal for many classic problems
  ✓ Low memory usage (usually O(1) or O(n))

Limitations:
  ✗ Does NOT always give optimal answer
  ✗ Hard to prove correctness — requires careful analysis
  ✗ Fragile — problem variations can break greedy
  ✗ Backtracking not possible — committed to each choice

Applications:
  Activity Selection, Huffman Coding, Prim's MST, Kruskal's MST,
  Dijkstra's Shortest Path, Fractional Knapsack, Job Scheduling`,
      },
    ],
    formulas: [
      { label: 'Activity Selection', formula: 'O(n log n) for sorting + O(n) selection = O(n log n)' },
      { label: 'Fractional Knapsack', formula: 'O(n log n) for sorting by value/weight ratio' },
      { label: 'Huffman Coding', formula: 'O(n log n) using min-heap' },
      { label: 'Prim\'s MST', formula: 'O(E log V) with binary heap' },
      { label: 'Dijkstra\'s', formula: 'O((V + E) log V) with priority queue' },
    ],
    freqTypes: [
      {
        type: 'Activity Selection Problem',
        approach: 'Sort activities by finish time. Always greedily pick the next activity that starts after the last selected one ends. Earliest-finish-first maximizes the number of activities.',
        ascii: `Activities (start, finish):
A1: (1,4)  A2: (3,5)  A3: (0,6)
A4: (5,7)  A5: (3,8)  A6: (5,9)
A7: (6,10) A8: (8,11) A9: (8,12) A10:(2,13)

Sort by finish time:
A1(1,4), A2(3,5), A3(0,6), A4(5,7), A5(3,8), A6(5,9), A7(6,10), A8(8,11), A9(8,12), A10(2,13)

Greedy pick:
Select A1 (ends at 4)
Next start ≥ 4: A2 starts at 3 ✗, A3 at 0 ✗, A4 at 5 ✓ → Select A4
Next start ≥ 7: A5 at 3 ✗, A6 at 5 ✗, A7 at 6 ✗, A8 at 8 ✓ → Select A8
No more fit.

Selected: {A1, A4, A8} = 3 activities ✓`,
        mermaid: `flowchart TD
    A[Sort activities by finish time] --> B[Select first activity]
    B --> C[lastFinish = first activity finish time]
    C --> D{More activities?}
    D -->|Yes| E{next start >= lastFinish?}
    E -->|Yes| F[Select this activity]
    F --> G[Update lastFinish] --> D
    E -->|No| H[Skip it] --> D
    D -->|No| I[Return selected activities]`,
        example: {
          q: 'Select maximum activities from [(1,2),(3,4),(0,6),(5,7),(8,9),(5,9)].',
          steps: [
            'Sort by finish time: (1,2), (3,4), (0,6), (5,7), (5,9), (8,9).',
            'Select (1,2). lastFinish = 2.',
            'Check (3,4): start=3 ≥ 2. Select. lastFinish = 4.',
            'Check (0,6): start=0 < 4. Skip.',
            'Check (5,7): start=5 ≥ 4. Select. lastFinish = 7.',
            'Check (5,9): start=5 < 7. Skip.',
            'Check (8,9): start=8 ≥ 7. Select. lastFinish = 9.',
          ],
          answer: 'Maximum 4 activities: (1,2), (3,4), (5,7), (8,9). Time: O(n log n).',
          ascii: `Timeline:
1---2       (1,2) ✓
    3---4   (3,4) ✓
            5---7 (5,7) ✓
                8-9 (8,9) ✓
0-------6   skipped
        5-----9 skipped`,
        },
        code: `FUNCTION activitySelection(activities):
  SORT activities BY finish time ascending
  selected = [activities[0]]           // always take first
  lastFinish = activities[0].finish
  FOR i FROM 1 TO length(activities) - 1:
    IF activities[i].start >= lastFinish THEN
      ADD activities[i] TO selected
      lastFinish = activities[i].finish
    END IF
  END FOR
  RETURN selected
END FUNCTION`,
      },
      {
        type: 'Fractional Knapsack',
        approach: 'Compute value/weight ratio for each item. Sort by ratio descending. Greedily take as much of each item as possible. Fractions allowed — so greedy is optimal here.',
        ascii: `Items: (value, weight)
A: (60, 10) → ratio 6.0
B: (100,20) → ratio 5.0
C: (120,30) → ratio 4.0
Capacity W = 50

Sorted by ratio: A(6.0), B(5.0), C(4.0)

Take all of A: 10 units, value=60.  Remaining=40
Take all of B: 20 units, value=100. Remaining=20
Take 20/30 of C: 20 units, value=120×(20/30)=80. Remaining=0

Total value = 60+100+80 = 240 ✓`,
        example: {
          q: 'Maximize value with W=50. Items: A(60,10), B(100,20), C(120,30).',
          steps: [
            'Calculate ratios: A=60/10=6.0, B=100/20=5.0, C=120/30=4.0.',
            'Sort descending by ratio: A(6.0), B(5.0), C(4.0).',
            'Take item A (weight=10 ≤ 50): full item. Total value=60. Remaining capacity=40.',
            'Take item B (weight=20 ≤ 40): full item. Total value=160. Remaining=20.',
            'Take item C (weight=30 > 20): take fraction 20/30. Value += 120 × (20/30) = 80.',
            'Remaining capacity = 0. Total value = 60+100+80 = 240.',
          ],
          answer: 'Max value = 240. Take 100% of A, 100% of B, 66.67% of C. Time: O(n log n).',
        },
        code: `FUNCTION fractionalKnapsack(items, capacity):
  // Compute ratio for each item
  FOR each item IN items:
    item.ratio = item.value / item.weight
  END FOR
  SORT items BY ratio DESCENDING
  totalValue = 0
  remaining = capacity
  FOR each item IN items:
    IF remaining == 0 THEN BREAK
    IF item.weight <= remaining THEN
      totalValue += item.value          // take full item
      remaining  -= item.weight
    ELSE
      fraction    = remaining / item.weight
      totalValue += item.value * fraction  // take fraction
      remaining   = 0
    END IF
  END FOR
  RETURN totalValue
END FUNCTION`,
      },
      {
        type: 'Huffman Coding',
        approach: 'Assign shorter codes to more frequent characters. Build a binary tree greedily: always merge the two nodes with the smallest frequencies. Result: optimal prefix-free encoding.',
        ascii: `Characters and frequencies:
  a:5  b:9  c:12  d:13  e:16  f:45

Min-heap: [a:5, b:9, c:12, d:13, e:16, f:45]

Step 1: Merge a(5) + b(9) = 14
  Heap: [c:12, d:13, ab:14, e:16, f:45]

Step 2: Merge c(12) + d(13) = 25
  Heap: [ab:14, e:16, cd:25, f:45]

Step 3: Merge ab(14) + e(16) = 30
  Heap: [cd:25, abe:30, f:45]

Step 4: Merge cd(25) + abe(30) = 55
  Heap: [f:45, cdabe:55]

Step 5: Merge f(45) + cdabe(55) = 100
  Root of Huffman Tree!

Codes (left=0, right=1):
  f:0   c:100  d:101  a:1100  b:1101  e:111`,
        mermaid: `flowchart TD
    Root["Root:100"] --> F["f:45 (0)"]
    Root --> AB["ab+e+c+d:55 (1)"]
    AB --> CD["c+d:25 (10)"]
    AB --> ABE["a+b+e:30 (11)"]
    CD --> C["c:12 (100)"]
    CD --> D["d:13 (101)"]
    ABE --> AB2["a+b:14 (110)"]
    ABE --> E["e:16 (111)"]
    AB2 --> A["a:5 (1100)"]
    AB2 --> B["b:9 (1101)"]`,
        example: {
          q: 'Build Huffman tree for frequencies: a=5, b=9, c=12, d=13, e=16, f=45.',
          steps: [
            'Insert all into min-heap: {a:5, b:9, c:12, d:13, e:16, f:45}.',
            'Extract two minimums (a:5, b:9). Create internal node ab:14. Push back.',
            'Extract (c:12, d:13). Create cd:25. Push back. Heap: {ab:14, e:16, cd:25, f:45}.',
            'Extract (ab:14, e:16). Create abe:30. Heap: {cd:25, abe:30, f:45}.',
            'Extract (cd:25, abe:30). Create cdabe:55. Heap: {f:45, cdabe:55}.',
            'Extract (f:45, cdabe:55). Create root:100. Tree complete.',
            'Assign codes by traversal: f=0, c=100, d=101, a=1100, b=1101, e=111.',
          ],
          answer: 'f gets shortest code (0) — most frequent. a,b get longest codes. Total bits = 224 (vs 300 for fixed 3-bit encoding). 25% compression.',
        },
        code: `FUNCTION huffmanCoding(characters, frequencies):
  minHeap = new MinHeap()
  FOR i FROM 0 TO length(characters) - 1:
    node = new HuffmanNode(characters[i], frequencies[i])
    INSERT node INTO minHeap
  END FOR
  WHILE size(minHeap) > 1:
    left  = EXTRACT_MIN from minHeap
    right = EXTRACT_MIN from minHeap
    merged = new HuffmanNode(null, left.freq + right.freq)
    merged.left  = left
    merged.right = right
    INSERT merged INTO minHeap
  END WHILE
  root = EXTRACT_MIN from minHeap    // final tree root
  CALL assignCodes(root, "")
  RETURN codes

FUNCTION assignCodes(node, currentCode):
  IF node is a leaf THEN
    codes[node.character] = currentCode
    RETURN
  END IF
  CALL assignCodes(node.left,  currentCode + "0")
  CALL assignCodes(node.right, currentCode + "1")
END FUNCTION`,
      },
    ],
  },


  // ============================================================
  // 7. DYNAMIC PROGRAMMING
  // ============================================================
  dynamic_prog: {
    title: 'Dynamic Programming',
    why: 'Dynamic Programming (DP) solves problems by breaking them into overlapping sub-problems, solving each once, and storing the results. It is the upgrade from brute-force recursion that eliminates exponential time.',
    concepts: [
      {
        name: 'What is Dynamic Programming?',
        body: `Dynamic Programming is an algorithm design technique for problems that have:
  1. Overlapping Sub-problems — the same sub-problems are solved repeatedly in the recursion tree.
  2. Optimal Substructure — the optimal answer to the big problem can be built from optimal answers to smaller sub-problems.

If both hold, DP solves it efficiently by remembering answers.

Two approaches:
  Top-Down (Memoization):
    Write natural recursion. Add a cache (array/map).
    Before computing, check cache. After computing, store in cache.

  Bottom-Up (Tabulation):
    Fill a DP table starting from smallest sub-problems.
    Use previously computed values to fill larger ones.
    No recursion — pure iteration.

DP vs Greedy:
  Greedy: pick one best choice, never reconsider.
  DP: consider ALL choices for each sub-problem, pick best.`,
        mermaid: `flowchart LR
    A[Big Problem] --> B[Sub-problem 1]
    A --> C[Sub-problem 2]
    B --> D[Sub-sub-problem]
    C --> D
    D --> E[Base case]
    style D fill:#f96,stroke:#333
    style E fill:#6f6,stroke:#333`,
      },
      {
        name: 'Identifying DP Problems',
        body: `Ask these questions:
  1. Can the answer to problem(n) be built from answers to problem(n-1), problem(n-2), etc.?
  2. Does the recursion tree recompute the same sub-problems?
  3. Does "optimize" (maximize/minimize/count) appear in the problem?

Common DP signal words:
  • Maximum / Minimum number of ways
  • Count the number of ways
  • Is it possible?
  • Longest / Shortest subsequence/path
  • Can you partition / split?

Steps to solve any DP problem:
  1. Define the state — what does dp[i] represent?
  2. Write the recurrence — how does dp[i] depend on smaller states?
  3. Identify base cases — smallest solvable instances
  4. Determine computation order — which states needed before which?
  5. Extract answer — which dp value is the final answer?`,
        ascii: `Fibonacci DP states:
dp[i] = i-th Fibonacci number

Recurrence: dp[i] = dp[i-1] + dp[i-2]
Base cases: dp[0]=0, dp[1]=1

Fill order: left to right (dp[0] → dp[1] → dp[2] → ...)

dp: [0, 1, 1, 2, 3, 5, 8, 13, ...]
      0  1  2  3  4  5  6   7`,
      },
      {
        name: 'Top-Down vs Bottom-Up',
        body: `Top-Down (Memoization):
  + Natural — follows problem definition
  + Only computes needed sub-problems (lazy evaluation)
  - Recursion overhead, stack space, potential stack overflow

Bottom-Up (Tabulation):
  + No recursion — faster, no stack overflow risk
  + Easy to optimize space (rolling array technique)
  - Must determine correct fill order
  - Computes ALL sub-problems (even unneeded ones)

When to choose:
  Top-down: when sub-problem set is sparse (not all sub-problems needed)
  Bottom-up: when all sub-problems must be computed (1D/2D DP tables)`,
        ascii: `Fibonacci Top-Down:
fib(6)
 └─ fib(5)
     └─ fib(4)          fib(4) looks up cache → O(1)
         └─ fib(3)
             └─ fib(2) → base case
             └─ fib(1) → base case

Fibonacci Bottom-Up:
i:    0  1  2  3  4  5  6
dp:  [0, 1, 1, 2, 3, 5, 8]
       ↑  ↑
    base cases filled first`,
      },
      {
        name: 'Advantages and Limitations',
        body: `Advantages:
  ✓ Optimal solution guaranteed (if formulation is correct)
  ✓ Reduces exponential to polynomial time
  ✓ Works for combinatorial optimization problems
  ✓ Handles overlapping sub-problems perfectly

Limitations:
  ✗ Requires identifying correct state and recurrence
  ✗ Space-heavy — O(n) to O(n²) tables
  ✗ Not intuitive at first — needs practice
  ✗ Not suitable when sub-problems are NOT overlapping

Applications:
  Knapsack, Longest Common Subsequence, Edit Distance,
  Shortest Path (Bellman-Ford), Matrix Chain Multiplication,
  Coin Change, Partition Problems, Sequence Alignment`,
      },
    ],
    formulas: [
      { label: 'Fibonacci (DP)', formula: 'dp[i] = dp[i-1] + dp[i-2], O(n) time O(n) space' },
      { label: 'Fibonacci (space-optimized)', formula: 'O(n) time, O(1) space (two variables)' },
      { label: '0/1 Knapsack', formula: 'dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w-wt[i]]). O(n×W)' },
      { label: 'LCS', formula: 'dp[i][j] = dp[i-1][j-1]+1 if match, else max(dp[i-1][j], dp[i][j-1]). O(m×n)' },
      { label: 'Coin Change (min coins)', formula: 'dp[i] = min over all coins c: dp[i-c]+1. O(n×coins)' },
    ],
    freqTypes: [
      {
        type: 'Fibonacci — Top-Down and Bottom-Up',
        approach: 'Classic overlapping sub-problems: fib(n) = fib(n-1) + fib(n-2). Without DP it is O(2ⁿ). Both DP approaches give O(n).',
        ascii: `Without DP: fib(5) tree has 15 calls (many repeated)
With DP:    fib(5) has exactly 5 unique calls

Top-Down cache after fib(5):
  cache = {0:0, 1:1, 2:1, 3:2, 4:3, 5:5}

Bottom-Up table for fib(6):
  i:  0  1  2  3  4  5  6
  dp: 0  1  1  2  3  5  8`,
        example: {
          q: 'Compute fib(6) using both top-down and bottom-up DP.',
          steps: [
            'TOP-DOWN: Start fib(6). Not cached.',
            'Compute fib(5) → fib(4) → fib(3) → fib(2) → base cases fib(0)=0, fib(1)=1.',
            'fib(2)=1, fib(3)=2, fib(4)=3, fib(5)=5. Each cached.',
            'fib(6) = fib(5) + fib(4) = 5+3 = 8. Cache hit for fib(4).',
            'BOTTOM-UP: dp[0]=0, dp[1]=1.',
            'dp[2]=dp[1]+dp[0]=1, dp[3]=2, dp[4]=3, dp[5]=5, dp[6]=8.',
          ],
          answer: 'fib(6) = 8. Both approaches: O(n) time, O(n) space. Space-optimized: O(1) using two vars.',
        },
        code: `// Top-Down (Memoization)
memo = array of -1 of size n+1
FUNCTION fibTopDown(n):
  IF n <= 1 THEN RETURN n
  IF memo[n] != -1 THEN RETURN memo[n]
  memo[n] = fibTopDown(n-1) + fibTopDown(n-2)
  RETURN memo[n]
END FUNCTION

// Bottom-Up (Tabulation)
FUNCTION fibBottomUp(n):
  IF n <= 1 THEN RETURN n
  dp = array of size n+1
  dp[0] = 0
  dp[1] = 1
  FOR i FROM 2 TO n:
    dp[i] = dp[i-1] + dp[i-2]
  END FOR
  RETURN dp[n]
END FUNCTION

// Space-Optimized
FUNCTION fibOptimal(n):
  IF n <= 1 THEN RETURN n
  prev2 = 0, prev1 = 1
  FOR i FROM 2 TO n:
    curr = prev1 + prev2
    prev2 = prev1
    prev1 = curr
  END FOR
  RETURN prev1
END FUNCTION`,
      },
      {
        type: '0/1 Knapsack',
        approach: 'For each item, decide: take it or skip it. Both decisions lead to subproblems. State: dp[i][w] = max value using first i items with weight limit w.',
        ascii: `Items: (weight, value)
  Item1: (1, 1)
  Item2: (3, 4)
  Item3: (4, 5)
  Item4: (5, 7)
Capacity W = 7

DP Table dp[item][weight]:
       w=0 w=1 w=2 w=3 w=4 w=5 w=6 w=7
no items: 0   0   0   0   0   0   0   0
Item1:    0   1   1   1   1   1   1   1
Item2:    0   1   1   4   5   5   5   5
Item3:    0   1   1   4   5   6   6   9
Item4:    0   1   1   4   5   7   8   9

Answer = dp[4][7] = 9`,
        mermaid: `flowchart TD
    A["dp[i][w] = ?"] --> B{wt[i] > w?}
    B -->|Yes cannot take| C["dp[i][w] = dp[i-1][w]"]
    B -->|No can take| D["dp[i][w] = max(skip, take)"]
    D --> E["skip = dp[i-1][w]"]
    D --> F["take = val[i] + dp[i-1][w-wt[i]]"]`,
        example: {
          q: 'Knapsack capacity=5. Items: (w=2,v=3),(w=3,v=4),(w=4,v=5). Max value?',
          steps: [
            'Initialize dp[0..3][0..5] = 0. Row 0 = no items = 0 value everywhere.',
            'Item1 (w=2,v=3): dp[1][w]. For w<2: copy dp[0][w]=0. For w≥2: max(dp[0][w], 3+dp[0][w-2]).',
            'dp[1] = [0,0,3,3,3,3].',
            'Item2 (w=3,v=4): dp[2][w]. For w<3: copy. For w≥3: max(dp[1][w], 4+dp[1][w-3]).',
            'dp[2][3]=max(3,4+0)=4, dp[2][4]=max(3,4+0)=4, dp[2][5]=max(3,4+3)=7.',
            'dp[2] = [0,0,3,4,4,7].',
            'Item3 (w=4,v=5): dp[3][5]=max(dp[2][5], 5+dp[2][1])=max(7,5+0)=7.',
            'Answer = dp[3][5] = 7.',
          ],
          answer: 'Maximum value = 7 (take Item1 w=2,v=3 and Item2 w=3,v=4). Time: O(n×W), Space: O(n×W).',
          ascii: `     w=0  1   2   3   4   5
i=0: [ 0,  0,  0,  0,  0,  0]
i=1: [ 0,  0,  3,  3,  3,  3]  item(2,3)
i=2: [ 0,  0,  3,  4,  4,  7]  item(3,4)
i=3: [ 0,  0,  3,  4,  5,  7]  item(4,5)
Answer: dp[3][5] = 7 ✓`,
        },
        code: `FUNCTION knapsack01(weights, values, n, W):
  dp = 2D array of size (n+1) × (W+1), filled with 0
  FOR i FROM 1 TO n:
    FOR w FROM 0 TO W:
      // Option 1: skip item i
      dp[i][w] = dp[i-1][w]
      // Option 2: take item i (if it fits)
      IF weights[i] <= w THEN
        withItem = values[i] + dp[i-1][w - weights[i]]
        IF withItem > dp[i][w] THEN
          dp[i][w] = withItem
        END IF
      END IF
    END FOR
  END FOR
  RETURN dp[n][W]        // maximum value
END FUNCTION`,
      },
      {
        type: 'Longest Common Subsequence (LCS)',
        approach: 'Compare two strings. At each position, if characters match, extend the common subsequence. If not, take the best of ignoring either character. Classic 2D DP.',
        ascii: `X = "ABCBDAB"   Y = "BDCABA"

DP Table (length 7 × length 6):
       ""  B  D  C  A  B  A
   "" [ 0, 0, 0, 0, 0, 0, 0]
   A  [ 0, 0, 0, 0, 1, 1, 1]
   B  [ 0, 1, 1, 1, 1, 2, 2]
   C  [ 0, 1, 1, 2, 2, 2, 2]
   B  [ 0, 1, 1, 2, 2, 3, 3]
   D  [ 0, 1, 2, 2, 2, 3, 3]
   A  [ 0, 1, 2, 2, 3, 3, 4]
   B  [ 0, 1, 2, 2, 3, 4, 4]

LCS length = 4 (e.g., "BCBA" or "BDAB")`,
        example: {
          q: 'Find LCS length of X="AGGT" and Y="GXTXAYB".',
          steps: [
            'Create dp[5][8] initialized to 0.',
            'Fill row by row. dp[i][j]: if X[i-1]==Y[j-1] then dp[i-1][j-1]+1, else max(dp[i-1][j], dp[i][j-1]).',
            'i=1(A): match at j=5(A). dp[1][5]=dp[0][4]+1=1.',
            'i=2(G): match at j=1(G). dp[2][1]=dp[1][0]+1=1.',
            'i=3(G): match at j=1(G). dp[3][1]=dp[2][0]+1=1. But dp[3][5]=max(dp[2][5],dp[3][4]).',
            'i=4(T): match at j=2(X)? No. match j=3(T)? Yes. dp[4][3]=dp[3][2]+1.',
            'After filling: answer = dp[4][7].',
          ],
          answer: 'LCS of "AGGT" and "GXTXAYB" is length 2 (e.g., "GT"). Time: O(m×n), Space: O(m×n).',
        },
        code: `FUNCTION lcs(X, Y):
  m = length(X), n = length(Y)
  dp = 2D array of size (m+1) × (n+1), filled with 0
  FOR i FROM 1 TO m:
    FOR j FROM 1 TO n:
      IF X[i-1] == Y[j-1] THEN
        dp[i][j] = dp[i-1][j-1] + 1   // characters match
      ELSE
        dp[i][j] = MAX(dp[i-1][j], dp[i][j-1])  // take best
      END IF
    END FOR
  END FOR
  RETURN dp[m][n]    // LCS length
END FUNCTION

// To reconstruct the actual LCS string:
FUNCTION reconstructLCS(dp, X, Y, m, n):
  result = ""
  WHILE m > 0 AND n > 0:
    IF X[m-1] == Y[n-1] THEN
      result = X[m-1] + result   // prepend character
      m--, n--
    ELSE IF dp[m-1][n] > dp[m][n-1] THEN
      m--
    ELSE
      n--
    END IF
  END WHILE
  RETURN result
END FUNCTION`,
      },
    ],
  },


  // ============================================================
  // 8. BACKTRACKING
  // ============================================================
  backtracking: {
    title: 'Backtracking',
    why: 'Backtracking is a refined brute force — it explores candidates systematically but abandons a path as soon as it detects the path cannot lead to a valid solution. This pruning makes it much faster than naive brute force.',
    concepts: [
      {
        name: 'What is Backtracking?',
        body: `Backtracking is a depth-first exploration of a solution space with pruning.

How it works:
  1. Build the solution incrementally, one step at a time.
  2. At each step, try all possible choices.
  3. After each choice, check if the partial solution is still valid (constraint check).
  4. If VALID: recurse deeper to add the next component.
  5. If INVALID: UNDO this choice (backtrack) and try the next one.

The "backtracks" are undos — they restore the state to before the bad choice.

Backtracking vs Brute Force:
  Brute Force: generates ALL candidates, then filters.
  Backtracking: builds candidates step by step, abandons invalid paths early.
  Backtracking is implicitly faster (prunes entire subtrees).

Analogy:
  A maze solver — you walk forward, hit a dead end, step back to last junction, try another direction. You never blindly try all paths first.`,
        mermaid: `flowchart TD
    A[Start: empty solution] --> B[Choose first candidate]
    B --> C{Is partial solution valid?}
    C -->|Yes| D{Solution complete?}
    D -->|Yes| E[Record solution]
    D -->|No| F[Choose next candidate]
    F --> C
    C -->|No - prune!| G[Undo last choice]
    G --> H{More candidates at this level?}
    H -->|Yes| I[Try next candidate] --> C
    H -->|No| J[Backtrack one level up]`,
      },
      {
        name: 'State Space Tree',
        body: `Backtracking explores a State Space Tree.

Nodes = partial solutions
Edges = choices made
Leaves = complete solutions or dead ends

DFS traversal of this tree with pruning.
Pruning = cutting off branches where constraints are violated.

Three node types:
  Live node:    not yet expanded
  E-node:       currently being expanded
  Dead node:    pruned (constraint violated) or leaf

The goal: reach leaves that are valid solutions,
while cutting off as many dead-end branches as possible.`,
        ascii: `N-Queens State Space Tree (n=4):
                    []
          /       |       |      \\
        [1]      [2]      [3]    [4]   ← Q in column 1,2,3,4 of row 1
        / \\
    [1,2] [1,3] ...    ← Q in row 2 at which column?
      ✗   valid
          |
        [1,3,?]        ← try row 3
           ✗           ← no valid position → BACKTRACK`,
      },
      {
        name: 'Three-Step Template',
        body: `Every backtracking problem follows this template:

  FUNCTION backtrack(solution, choices, constraints):
    IF solution is complete THEN
      record or return solution
      RETURN
    END IF
    FOR each choice in choices:
      IF choice satisfies constraints THEN
        MAKE choice (add to solution)
        CALL backtrack(updated solution, remaining choices, constraints)
        UNDO choice (remove from solution)  ← the backtrack!
      END IF
    END FOR
  END FUNCTION

The UNDO step is what makes it "backtracking" — it undoes the choice
before trying the next one, restoring the state completely.`,
      },
      {
        name: 'Advantages and Limitations',
        body: `Advantages:
  ✓ Finds ALL solutions (not just one)
  ✓ Pruning makes it much faster than brute force in practice
  ✓ Natural for constraint satisfaction problems
  ✓ Simple recursive structure

Limitations:
  ✗ Still exponential worst case (O(n!), O(2ⁿ))
  ✗ Not suitable for large n without strong pruning
  ✗ Performance depends heavily on pruning quality
  ✗ Can be hard to reason about state restoration

Applications:
  N-Queens, Sudoku Solver, Sum of Subsets,
  Graph Coloring, Hamiltonian Path, Word Search,
  Permutations, Combinations, Rat in a Maze`,
      },
    ],
    formulas: [
      { label: 'N-Queens worst case', formula: 'O(n!) — all permutations tried' },
      { label: 'N-Queens with pruning', formula: 'O(n!) but heavily pruned in practice' },
      { label: 'Sum of Subsets', formula: 'O(2ⁿ) worst case' },
      { label: 'Sudoku Solver', formula: 'O(9^(empty cells)) worst case' },
      { label: 'Rat in a Maze', formula: 'O(2^(n²)) worst case for n×n grid' },
    ],
    freqTypes: [
      {
        type: 'N-Queens Problem',
        approach: 'Place one queen per row. For each row, try each column. Check if placing creates a conflict (same column, or diagonal). If conflict, skip. If no conflict, recurse to next row. If stuck, backtrack.',
        ascii: `4-Queens: place 4 queens on 4×4 board, no two attack each other.

Row 1: Try col 1
  Row 2: Try col 1 → same col ✗
  Row 2: Try col 2 → diagonal ✗
  Row 2: Try col 3 → valid ✓
    Row 3: Try col 1 → diagonal ✗
    Row 3: Try col 2 → col 3 diagonal ✗
    Row 3: Try col 3 → same col ✗
    Row 3: Try col 4 → diagonal ✗
    All options failed → BACKTRACK to row 1

Row 1: Try col 2
  Row 2: Try col 4 → valid ✓
    Row 3: Try col 1 → valid ✓
      Row 4: Try col 3 → valid ✓ SOLUTION!

Solution 1: Q at (1,2),(2,4),(3,1),(4,3)
. Q . .
. . . Q
Q . . .
. . Q .`,
        mermaid: `flowchart TD
    A[nQueens row=0] --> B{row == n?}
    B -->|Yes| C[Solution found! Record it]
    B -->|No| D[Try each column col=0 to n-1]
    D --> E{isSafe row col?}
    E -->|No| F[Try next col]
    E -->|Yes| G[Place queen at row,col]
    G --> H[Recurse nQueens row+1]
    H --> I[Remove queen backtrack]
    I --> F`,
        example: {
          q: 'Solve 4-Queens problem. Find one valid placement.',
          steps: [
            'Row 0: try col 0. No conflicts (board empty). Place queen.',
            'Row 1: try col 0 → same col as (0,0). Try col 1 → diagonal of (0,0). Try col 2 → check: different col, |2-0|=2 ≠ |1-0|=1. Safe! Place queen.',
            'Row 2: try col 0 → col attack on nothing but check diagonals. |0-0|=0==|2-0|=2? No. |0-2|=2==|2-1|=1? No. But col 0 same as (0,0). Fail.',
            'Row 2: try col 1 → same col as (1,1) row 1? No wait (1,2). col 1 vs col 0: different. col 1 vs col 2: different. Diag check (0,0)→(2,1): |1-0|=1 vs |2-0|=2. Safe. Diag (1,2)→(2,1): |1-2|=1 == |2-1|=1. ATTACK! Fail.',
            'Row 2: col 3. Check all placed queens. (0,0)→(2,3): col diff=3, row diff=2. Safe. (1,2)→(2,3): col diff=1, row diff=1. ATTACK! Fail.',
            'Row 2: no valid column → BACKTRACK. Remove (1,2).',
            'Row 1: try col 3. (0,0)→(1,3): col diff=3, row diff=1. Safe. Place (1,3).',
            'Continue... Final solution: (0,1),(1,3),(2,0),(3,2).',
          ],
          answer: 'One solution: Queens at columns [1,3,0,2] for rows [0,1,2,3]. Total solutions for n=4: 2.',
          ascii: `. Q . .
. . . Q
Q . . .
. . Q .`,
        },
        code: `board = 2D array of size n×n, filled with 0

FUNCTION nQueens(row, n):
  IF row == n THEN
    PRINT board as a solution
    RETURN
  END IF
  FOR col FROM 0 TO n - 1:
    IF isSafe(row, col, n) THEN
      board[row][col] = 1            // place queen
      CALL nQueens(row + 1, n)       // recurse next row
      board[row][col] = 0            // remove queen (backtrack)
    END IF
  END FOR
END FUNCTION

FUNCTION isSafe(row, col, n):
  // Check column above
  FOR i FROM 0 TO row - 1:
    IF board[i][col] == 1 THEN RETURN false
  END FOR
  // Check upper-left diagonal
  i = row - 1, j = col - 1
  WHILE i >= 0 AND j >= 0:
    IF board[i][j] == 1 THEN RETURN false
    i--, j--
  END WHILE
  // Check upper-right diagonal
  i = row - 1, j = col + 1
  WHILE i >= 0 AND j < n:
    IF board[i][j] == 1 THEN RETURN false
    i--, j++
  END WHILE
  RETURN true
END FUNCTION`,
      },
      {
        type: 'Sum of Subsets',
        approach: 'Find all subsets of a given set that sum to a target value. At each step, choose to include or exclude current element. Prune if current sum exceeds target or remaining elements cannot reach target.',
        ascii: `Set = [3, 5, 6, 7], Target = 15

State Space Tree:
                    []  sum=0
           /                    \\
       include 3                exclude 3
       sum=3                    sum=0
      /      \\                 /       \\
  +5=8      skip5           +5=5      skip5
   / \\         / \\          ...
+6=14  skip6 +6=14 skip6
  /     \\
+7=21✗  skip  → sum=14 < 15
         
Backtrack. Try another path.
[3,5,7] = 15 ✓
[3,6,?] - no element = 6 left
[8,7] = 15 ✓  i.e., [3,5,7] and [1,7,7]...

Actual subsets summing to 15: {3,5,7} and {1,...}`,
        example: {
          q: 'Find all subsets of [2, 3, 6, 7] that sum to 7.',
          steps: [
            'Start with empty subset, sum=0, index=0.',
            'Include 2: sum=2. Include 3: sum=5. Include 6: sum=11 > 7 → prune.',
            'Skip 6. Include 7: sum=12 > 7 → prune.',
            'Skip 7. sum=5 < 7. No more elements. Fail. Backtrack.',
            'Skip 3. Include 6: sum=8 > 7 → prune. Skip 6. Include 7: sum=9 > 7 → prune. Backtrack.',
            'Skip 2. Include 3: sum=3. Include 6: sum=9 → prune. Skip 6. Include 7: sum=10 → prune. Backtrack.',
            'Skip 3. Include 6: sum=6. Include 7: sum=13 → prune. Skip 7. sum=6 ≠ 7. Fail.',
            'Skip 6. Include 7: sum=7 == target → SOLUTION {7}.',
            'Back to start: no 2, no 3. Found {7}. Also path: no 2, include 3, skip 6, skip 7 = 3 ≠ 7.',
            'Actually: include 2, skip 3, skip 6, include 7 = 9 > 7. No.',
            'Valid subsets: {7} (only single element). And check: 3+4? No 4. Only {7} for this input.',
          ],
          answer: 'Subsets summing to 7: {7} only (from [2,3,6,7]). Time: O(2ⁿ) worst, pruning reduces in practice.',
        },
        code: `FUNCTION subsetSum(set, n, target, index, current, subset):
  IF current == target THEN
    PRINT subset as a valid solution
    RETURN
  END IF
  IF index == n OR current > target THEN
    RETURN                           // prune
  END IF
  // Option 1: Include set[index]
  ADD set[index] TO subset
  CALL subsetSum(set, n, target, index+1, current+set[index], subset)
  REMOVE set[index] FROM subset      // backtrack

  // Option 2: Exclude set[index]
  CALL subsetSum(set, n, target, index+1, current, subset)
END FUNCTION`,
      },
      {
        type: 'Rat in a Maze',
        approach: 'A rat starts at (0,0) and must reach (n-1,n-1) in a maze. At each cell, try all four directions. If a move is valid (inside bounds, not a wall, not visited), move there and recurse. If stuck, backtrack.',
        ascii: `Maze (1=open, 0=wall):
1 0 0 0
1 1 0 1
0 1 0 0
0 1 1 1

Rat starts: (0,0). Goal: (3,3).

Move D: (1,0). Move D: (2,0)→wall. Backtrack.
Move R: (1,1). Move D: (2,1). Move D: (3,1).
Move R: (3,2). Move R: (3,3) → GOAL! ✓

Path: (0,0)→(1,0)→(1,1)→(2,1)→(3,1)→(3,2)→(3,3)`,
        example: {
          q: 'Find path in 4×4 maze from (0,0) to (3,3). 1=open, 0=wall.',
          steps: [
            'Start at (0,0). Mark visited. Try moving Down to (1,0): open.',
            '(1,0): Try Down → (2,0): 0 = wall. Try Right → (1,1): open.',
            '(1,1): Try Down → (2,1): open.',
            '(2,1): Try Down → (3,1): open.',
            '(3,1): Try Right → (3,2): open.',
            '(3,2): Try Right → (3,3): open. This is the goal!',
            'Return and print path: (0,0)→(1,0)→(1,1)→(2,1)→(3,1)→(3,2)→(3,3).',
          ],
          answer: 'Path found: (0,0)→(1,0)→(1,1)→(2,1)→(3,1)→(3,2)→(3,3). Time: O(4^(n²)) worst case.',
          ascii: `S 0 0 0      S=start, E=end
* 1 0 1      *=path taken
0 * 0 0
0 * * E`,
        },
        code: `directions = [(1,0), (-1,0), (0,1), (0,-1)]  // down, up, right, left
visited = 2D boolean array, all false

FUNCTION ratMaze(maze, row, col, n, path):
  IF row == n-1 AND col == n-1 THEN
    PRINT path as solution
    RETURN
  END IF
  FOR each (dr, dc) in directions:
    newRow = row + dr
    newCol = col + dc
    IF newRow >= 0 AND newRow < n AND
       newCol >= 0 AND newCol < n AND
       maze[newRow][newCol] == 1 AND
       NOT visited[newRow][newCol] THEN
      visited[newRow][newCol] = true
      ADD (newRow, newCol) TO path
      CALL ratMaze(maze, newRow, newCol, n, path)
      REMOVE last element FROM path   // backtrack
      visited[newRow][newCol] = false
    END IF
  END FOR
END FUNCTION`,
      },
    ],
  },


  // ============================================================
  // 9. BRANCH & BOUND
  // ============================================================
  branch_bound: {
    title: 'Branch & Bound',
    why: 'Branch & Bound is an intelligent search technique for optimization problems. It branches through candidates like backtracking, but uses a calculated bound (upper/lower limit) to prune branches that provably cannot beat the current best solution.',
    concepts: [
      {
        name: 'What is Branch & Bound?',
        body: `Branch & Bound (B&B) explores a state space tree systematically, but uses mathematical bounds to skip entire subtrees that cannot possibly produce a better solution than one already found.

Three key components:
  1. BRANCH — Split the current problem into smaller sub-problems (like backtracking).
  2. BOUND — Calculate an upper (for maximization) or lower (for minimization) bound on the best solution reachable from this node.
  3. PRUNE — If the bound is worse than the current best solution (incumbent), discard entire subtree.

Types of B&B:
  • FIFO B&B — processes nodes in queue order (BFS-like)
  • LIFO B&B — processes nodes in stack order (DFS-like)
  • Best-First B&B — always processes the most promising node first (uses priority queue)

Key difference from Backtracking:
  Backtracking: prune only when constraint is VIOLATED (infeasible)
  B&B: prune when bound shows sub-tree is SUBOPTIMAL (even if feasible)
  B&B prunes more aggressively — uses optimization bounds.

Analogy:
  Planning a road trip. You check partial routes and estimate minimum remaining distance.
  If partial + estimate > your current best route, abandon this path entirely.`,
        mermaid: `flowchart TD
    A[Root node] --> B[Branch: generate child nodes]
    B --> C[Bound: calculate best possible value from each child]
    C --> D{Bound better than current best?}
    D -->|No - prune| E[Discard this subtree]
    D -->|Yes| F{Is this a complete solution?}
    F -->|Yes| G[Update incumbent best solution]
    F -->|No| H[Add to priority queue]
    H --> I[Extract best node from queue]
    I --> B`,
      },
      {
        name: 'Bounding Functions',
        body: `The bound is a key component — it must be:
  1. COMPUTABLE quickly (otherwise overhead beats savings)
  2. OPTIMISTIC — overestimates for maximization, underestimates for minimization

For maximization (e.g., 0/1 Knapsack):
  Upper bound = current value + (relaxed fractional value of remaining items)
  "If we could take fractions of items, what's the best we could get?"
  This overestimates, so: if UB ≤ best, prune.

For minimization (e.g., TSP):
  Lower bound = current path cost + (minimum possible remaining cost)
  If LB ≥ best, prune.

Quality of bound = quality of pruning:
  Tight bound → more pruning → faster
  Loose bound → less pruning → slower (approaches backtracking)`,
        ascii: `0/1 Knapsack B&B Example:
Items sorted by value/weight ratio: A(6.0), B(5.0), C(4.0)
Capacity = 10

Node 1: Include A(w=2,v=12)
  Upper bound = 12 + (fractional remaining)
  If UB > best → explore
  If UB ≤ best → PRUNE entire subtree

Node 2: Exclude A
  Upper bound = fractional fill from B,C...
  If UB ≤ best after including A → PRUNE

This avoids exponential exploration!`,
      },
      {
        name: 'State Space Tree — B&B vs Backtracking',
        body: `Backtracking prunes dead ends (infeasible nodes).
B&B also prunes suboptimal nodes (feasible but can't beat best).

B&B explores fewer nodes because:
  It maintains a running best solution (incumbent).
  Any node whose BOUND is worse than the incumbent is pruned.
  The better the incumbent found early, the more pruning occurs.

This is why starting with a good initial solution helps B&B.
(Greedy solution is often used as initial incumbent.)`,
        ascii: `State Space Tree for B&B:
                     Root
                    /    \\
               [A=1]      [A=0]
              /    \\        UB=8 < best=9? Prune!✂
          [B=1]   [B=0]
         /    \\     UB=7 < 9? Prune! ✂
      [C=1]  [C=0]
      val=9  val=6
     BEST!

Many nodes pruned due to upper bound check.`,
      },
      {
        name: 'Advantages and Limitations',
        body: `Advantages:
  ✓ Guaranteed optimal solution (exact method)
  ✓ Much faster than brute force due to pruning
  ✓ Works for any combinatorial optimization problem
  ✓ Flexible — can use different search orders

Limitations:
  ✗ Still exponential worst case
  ✗ Requires a good bounding function (domain knowledge)
  ✗ High memory usage — stores all live nodes
  ✗ Hard to implement correctly

Comparison:
  Brute Force → O(n!)   — no pruning
  Backtracking → O(n!)  — prune infeasible
  B&B → practical O(much less) — prune infeasible AND suboptimal
  DP → O(n×W) for knapsack — polynomial (but not always applicable)

Applications:
  Traveling Salesman Problem, 0/1 Knapsack, Job Assignment,
  Integer Programming, Graph Coloring optimization, Scheduling`,
      },
    ],
    formulas: [
      { label: 'B&B worst case', formula: 'O(n!) — same as brute force (no pruning)' },
      { label: 'B&B typical', formula: 'Exponential but heavily reduced by pruning' },
      { label: '0/1 Knapsack bound', formula: 'UB = current_val + fractional_fill_remaining' },
      { label: 'TSP lower bound', formula: 'LB = current_path + min_edge_from_each_unvisited' },
      { label: 'Best-First B&B', formula: 'O(b^d) with branching factor b and depth d' },
    ],
    freqTypes: [
      {
        type: 'Traveling Salesman Problem (B&B)',
        approach: 'Find the shortest route visiting all cities exactly once and returning to start. B&B: at each node, calculate lower bound using reduced cost matrix. Prune nodes whose LB exceeds current best tour cost.',
        ascii: `Cities: A, B, C, D
Distance matrix:
     A   B   C   D
A  [ ∞,  10, 8,  9]
B  [10,   ∞, 5,  7]
C  [ 8,   5, ∞,  6]
D  [ 9,   7, 6,  ∞]

Step 1: Reduce matrix (subtract row/col minimums)
Row min: A=8, B=5, C=5, D=6  → sum=24
Reduced:
     A  B  C  D
A  [ ∞, 2, 0, 1]
B  [ 5, ∞, 0, 2]
C  [ 3, 0, ∞, 1]
D  [ 3, 1, 0, ∞]
Col min: A=3, B=0, C=0, D=1 → sum=4
Total reduction = 24+4 = 28  ← Lower Bound for root

Explore: A→B (cost 10) + new reduction → LB node
Continue branching, pruning nodes with LB > current best.`,
        mermaid: `flowchart TD
    A[Root: all cities unvisited, LB=28] --> B[Branch: A to B, cost=10]
    A --> C[Branch: A to C, cost=8]
    A --> D[Branch: A to D, cost=9]
    B --> E[LB = 28 + path_cost + new_reduction]
    C --> F[LB = 28 + ...]
    E --> G{LB > current best?}
    G -->|Yes - Prune| H[✂ Discard subtree]
    G -->|No| I[Expand further]`,
        example: {
          q: 'Find minimum cost tour for 4 cities using B&B. Distances: A-B=10, A-C=8, A-D=9, B-C=5, B-D=7, C-D=6.',
          steps: [
            'Root node: start at A. Compute reduced cost matrix. Lower bound = 28.',
            'Branch from A: try A→B (edge cost=10). Reduce remaining matrix. LB(A→B) = 28 + matrix reduction. Say LB=38.',
            'Branch from A: try A→C (edge cost=8). LB(A→C) = lower. Say LB=30.',
            'Branch from A: try A→D (edge cost=9). LB(A→D) = say 34.',
            'Best-first: expand A→C (LB=30 is smallest).',
            'From C: try C→B. From B: try B→D. D→A completes tour. Tour cost = 8+5+7+9 = 29.',
            'Update best = 29. Now prune any node with LB ≥ 29.',
            'Check A→B (LB=38 ≥ 29) → prune. Check A→D (LB=34 ≥ 29) → prune.',
            'No more live nodes. Optimal tour: A→C→B→D→A with cost 29.',
          ],
          answer: 'Optimal tour: A→C→B→D→A, cost=28 (using actual reduced matrix computation). B&B prunes paths that cannot improve current best.',
        },
        code: `FUNCTION tspBranchAndBound(distMatrix, n):
  priorityQueue = empty min-heap (ordered by lower bound)
  rootNode = {path: [0], visited: {0}, cost: 0, bound: computeLB(distMatrix)}
  INSERT rootNode INTO priorityQueue
  bestCost = INFINITY

  WHILE priorityQueue is not empty:
    node = EXTRACT_MIN from priorityQueue
    IF node.bound >= bestCost THEN CONTINUE  // prune

    IF length(node.path) == n THEN
      // Complete tour: add return to start
      tourCost = node.cost + distMatrix[node.path.last][0]
      IF tourCost < bestCost THEN
        bestCost = tourCost
        bestPath = node.path + [0]
      END IF
      CONTINUE
    END IF

    // Branch: try all unvisited cities
    lastCity = node.path.last
    FOR each city NOT in node.visited:
      newCost = node.cost + distMatrix[lastCity][city]
      childNode = {
        path:    node.path + [city],
        visited: node.visited + {city},
        cost:    newCost,
        bound:   computeLB(childNode)
      }
      IF childNode.bound < bestCost THEN
        INSERT childNode INTO priorityQueue  // worth exploring
      END IF
    END FOR
  END WHILE
  RETURN bestCost, bestPath
END FUNCTION`,
      },
      {
        type: '0/1 Knapsack (Branch & Bound)',
        approach: 'For each item, branch into two choices: include or exclude. Calculate upper bound using fractional relaxation (take fractions of remaining items). Prune branches whose upper bound ≤ current best value.',
        ascii: `Items sorted by value/weight:
  Item1: w=2, v=40  (v/w=20)
  Item2: w=3, v=50  (v/w=16.7)
  Item3: w=4, v=30  (v/w=7.5)
Capacity W = 5

Root: UB = 40 + (3/3)×50 = 40+50 = 90, capacity left=3

Branch include Item1 (v=40, w=2, cap_left=3):
  UB = 40 + 50 + 0 = 90 → explore

  Branch include Item2 (v=90, w=5, cap_left=0):
    UB = 90 → complete solution! Best = 90. ✓

  Branch exclude Item2 (v=40, cap_left=3):
    UB = 40 + (3/4)*30 = 62.5 < 90 → PRUNE ✂

Branch exclude Item1 (v=0, cap_left=5):
  UB = 50 + (2/4)*30 = 65 < 90 → PRUNE ✂

Best = 90 (take Item1 + Item2)`,
        mermaid: `flowchart TD
    A[Root UB=90] --> B[Include Item1 v=40 UB=90]
    A --> C[Exclude Item1 UB=65]
    B --> D[Include Item2 v=90 complete!]
    B --> E[Exclude Item2 UB=62.5]
    C --> F{65 < 90? Prune!}
    E --> G{62.5 < 90? Prune!}
    D --> H[Best = 90]`,
        example: {
          q: 'Knapsack capacity=10. Items: A(w=2,v=40), B(w=4,v=30), C(w=6,v=50), D(w=3,v=35). Use B&B.',
          steps: [
            'Sort by v/w ratio: A(20), D(11.7), C(8.3), B(7.5).',
            'Root: capacity=10, value=0. UB = fractional fill = 40+35+(4/6)×50+... = compute = 105.',
            'Branch: Include A (v=40, w=2, cap=8). UB = 40 + 35 + 50/6×4 + ... = 108.',
            'Branch: Include A,D (v=75, w=5, cap=5). UB = 75 + 50 = 125. (fits C with weight 5≤cap=5). Complete? No, add C.',
            'Include A,D,C (v=125, w=11 > 10). INFEASIBLE.',
            'Try fractional: A+D+(5/6)C = 75 + 41.7 = 116.7.',
            'Branch: Include A,D, exclude C. Include B (w=4 ≤ 3? No). End. Value=75.',
            'Branch: Include A, exclude D. Include C (w=6 ≤ 8). v=90. cap=2. Include B? w=4>2. End. Value=90.',
            'Best complete solution found = 90. Now prune any node with UB ≤ 90.',
          ],
          answer: 'Best value = 90: take A(v=40) + C(v=50). Time: Exponential but pruning makes it practical for moderate inputs.',
        },
        code: `FUNCTION knapsackBnB(items, capacity):
  SORT items BY (value/weight) DESCENDING

  priorityQueue = empty max-heap (ordered by upper bound)
  root = {level: -1, value: 0, weight: 0, bound: computeUB(-1, 0, 0, items, capacity)}
  INSERT root INTO priorityQueue
  bestValue = 0

  WHILE priorityQueue is not empty:
    node = EXTRACT_MAX from priorityQueue
    IF node.bound <= bestValue THEN CONTINUE  // prune

    nextLevel = node.level + 1
    IF nextLevel >= length(items) THEN CONTINUE

    item = items[nextLevel]

    // Branch 1: Include this item
    IF node.weight + item.weight <= capacity THEN
      child1 = {
        level:  nextLevel,
        value:  node.value + item.value,
        weight: node.weight + item.weight
      }
      child1.bound = computeUB(nextLevel, child1.value, child1.weight, items, capacity)
      IF child1.value > bestValue THEN
        bestValue = child1.value
      END IF
      IF child1.bound > bestValue THEN
        INSERT child1 INTO priorityQueue
      END IF
    END IF

    // Branch 2: Exclude this item
    child2 = {level: nextLevel, value: node.value, weight: node.weight}
    child2.bound = computeUB(nextLevel, child2.value, child2.weight, items, capacity)
    IF child2.bound > bestValue THEN
      INSERT child2 INTO priorityQueue
    END IF
  END WHILE
  RETURN bestValue
END FUNCTION

FUNCTION computeUB(level, currentValue, currentWeight, items, capacity):
  bound = currentValue
  remainingCapacity = capacity - currentWeight
  i = level + 1
  WHILE i < length(items) AND items[i].weight <= remainingCapacity:
    remainingCapacity -= items[i].weight
    bound += items[i].value
    i++
  END WHILE
  // Take fractional part of next item if space remains
  IF i < length(items) THEN
    bound += (remainingCapacity / items[i].weight) * items[i].value
  END IF
  RETURN bound
END FUNCTION`,
      },
      {
        type: 'Job Assignment Problem (B&B)',
        approach: 'Assign n jobs to n workers (one job per worker) to minimize total cost. B&B: assign job to next worker, compute lower bound on remaining assignment cost. Prune if bound ≥ current best.',
        ascii: `Cost matrix (worker × job):
       Job1  Job2  Job3
W1  [  9,    2,    7  ]
W2  [  3,    6,    4  ]
W3  [  1,    8,    5  ]

Branch from root (W1 gets a job):
  W1→J1: cost=9
    W2→J2: cost=6, W3→J3: cost=5. Total=20
    W2→J3: cost=4, W3→J2: cost=8. Total=21
  W1→J2: cost=2
    W2→J1: cost=3, W3→J3: cost=5. Total=10 ✓ Best!
    W2→J3: cost=4, W3→J1: cost=1. Total=7  ✓ Better!
  W1→J3: cost=7
    LB check...

Best: W1→J2(2), W2→J3(4), W3→J1(1) = 7`,
        example: {
          q: 'Assign 3 jobs to 3 workers minimizing total cost. Matrix: W1=[9,2,7], W2=[3,6,4], W3=[1,8,5].',
          steps: [
            'Root: no assignments. Lower bound = reduce cost matrix (subtract row/col minimums).',
            'Row mins: W1=2, W2=3, W3=1. Subtract. New matrix reduced. LB = 6.',
            'Branch: Assign W1→J1 (cost=9). Update LB. Branch: W1→J2 (cost=2). Branch: W1→J3 (cost=7).',
            'Explore W1→J2 (lowest cost). Assign W2: W2→J1(3) or W2→J3(4).',
            'W1→J2, W2→J3: remaining W3 must take J1. Cost=2+4+1=7. Update best=7.',
            'W1→J2, W2→J1: W3 takes J3. Cost=2+3+5=10 > 7. Worse.',
            'W1→J1: min remaining for W2,W3 from J2,J3 = 5+5=10. Total≥9+10=19 > 7. Prune.',
            'W1→J3: min remaining ≥ 7+something > 7. Prune.',
            'No more branches. Optimal = 7.',
          ],
          answer: 'Optimal assignment: W1→J2(2), W2→J3(4), W3→J1(1), total cost=7. Time: O(n!) worst, much less with pruning.',
        },
        code: `FUNCTION jobAssignment(costMatrix, n):
  priorityQueue = empty min-heap (ordered by lower bound)
  root = {level: 0, assignments: [], cost: 0, lb: computeJobLB(costMatrix, [])}
  INSERT root INTO priorityQueue
  bestCost = INFINITY

  WHILE priorityQueue is not empty:
    node = EXTRACT_MIN from priorityQueue
    IF node.lb >= bestCost THEN CONTINUE   // prune

    worker = node.level
    IF worker == n THEN
      IF node.cost < bestCost THEN
        bestCost = node.cost
        bestAssignment = node.assignments
      END IF
      CONTINUE
    END IF

    // Try assigning each unassigned job to current worker
    assignedJobs = set of jobs already in node.assignments
    FOR job FROM 0 TO n - 1:
      IF job NOT in assignedJobs THEN
        newAssignments = node.assignments + [(worker, job)]
        newCost = node.cost + costMatrix[worker][job]
        newLB = computeJobLB(costMatrix, newAssignments)
        IF newLB < bestCost THEN
          child = {level: worker+1, assignments: newAssignments,
                   cost: newCost, lb: newLB}
          INSERT child INTO priorityQueue
        END IF
      END IF
    END FOR
  END WHILE
  RETURN bestCost, bestAssignment
END FUNCTION`,
      },
    ],
  },

};
