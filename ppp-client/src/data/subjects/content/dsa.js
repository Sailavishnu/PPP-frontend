export const DSA_CONTENT = {
  arrays: {
    title: 'Arrays',
    why: 'Arrays are the most fundamental data structure — contiguous memory, O(1) access. Almost every interview problem involves an array directly or indirectly.',

    concepts: [
      {
        name: 'What is an Array?',
        body: `An array is a contiguous block of memory storing elements of the same type.
Index is 0-based. Address of any element is computed as:
  address = base_address + (index × element_size)
This is why access is O(1) — no traversal needed, direct formula.

Fixed-size arrays: size fixed at declaration.
Dynamic arrays (Python list, Java ArrayList, C++ vector): auto-resize by allocating a larger block and copying all elements.

Edge Case:
  Accessing index outside [0, n-1] throws IndexError / ArrayIndexOutOfBoundsException.
  Always validate bounds in production code.`,
        ascii: `Index:  [0]  [1]  [2]  [3]  [4]
Value:  [10] [20] [30] [40] [50]
Addr:  100  104  108  112  116   (each int = 4 bytes)

arr[3] → base + 3×4 = 100 + 12 = 112  ✓`,
      },

      {
        name: 'Traversal',
        body: `Visit every element exactly once. O(n) time, O(1) space.
Used as a base for search, sum, print, copy, and transform operations.`,
        code: `def traverse(arr):
    for i in range(len(arr)):
        print(arr[i])          # or process arr[i]`,
      },

      {
        name: 'Insert at End',
        body: `Place element at index = current size, increment size. O(1) amortized.
Amortized: dynamic arrays occasionally resize (copy all → O(n)), but so rarely that average cost per insert stays O(1).

Edge Case:
  If the underlying array is full and language doesn't auto-resize (C fixed array), insertion at end fails or causes overflow. Always check capacity.`,
        code: `arr = [10, 20, 30]
arr.append(40)    # → [10, 20, 30, 40]  O(1)`,
      },

      {
        name: 'Insert at Start',
        body: `All existing elements must shift one position to the right to make room at index 0. O(n).

Edge Case:
  If array has 1 million elements, 1 million shifts happen for a single insert-at-start.
  If frequent inserts at start are needed, prefer a Linked List or Deque.`,
        ascii: `Insert 99 at index 0:
Before: [10][20][30][40][50]
Shift:      [10][20][30][40][50]   ← everyone moves right
After:  [99][10][20][30][40][50]`,
        code: `def insert_at_start(arr, val):
    arr.insert(0, val)    # Python handles shift internally, O(n)`,
      },

      {
        name: 'Insert at Middle (index i)',
        body: `Shift all elements from index i to end rightward by one, then place value. O(n).
The further left the insertion index, the more shifts needed.

Edge Case:
  Inserting at index = length is the same as insert at end → O(1).
  Inserting at index > length is invalid — out of bounds.`,
        ascii: `Insert 99 at index 2:
Before: [10][20][30][40][50]
Step1:  [10][20][  ][30][40][50]   ← shift right from idx 2
Step2:  [10][20][99][30][40][50]   ← place value`,
        code: `def insert_at(arr, idx, val):
    arr.append(None)                      # expand
    for i in range(len(arr)-1, idx, -1):
        arr[i] = arr[i-1]                 # shift right
    arr[idx] = val`,
      },

      {
        name: 'Delete at End',
        body: `Simply decrement size or call pop(). O(1). No shifting required.`,
        code: `arr = [10, 20, 30, 40]
arr.pop()    # → [10, 20, 30]  O(1)`,
      },

      {
        name: 'Delete at Start',
        body: `All elements shift left by one to fill the gap. O(n).

Edge Case:
  Deleting from an empty array throws an error. Always check length > 0 first.`,
        ascii: `Delete index 0:
Before: [10][20][30][40][50]
Shift:  [20][30][40][50][  ]   ← everyone shifts left
After:  [20][30][40][50]`,
        code: `arr = [10, 20, 30, 40]
arr.pop(0)    # O(n) — Python shifts all elements left`,
      },

      {
        name: 'Delete at Middle (index i)',
        body: `Shift all elements after index i leftward by one. O(n).

Edge Case:
  Deleting last element → same as delete at end → O(1).
  After deletion, size decreases. Stale last slot should be cleared (important in low-level languages to avoid memory leaks).`,
        ascii: `Delete index 2 (value 30):
Before: [10][20][30][40][50]
Shift:  [10][20][40][50][  ]   ← shift left from idx 3
After:  [10][20][40][50]`,
        code: `def delete_at(arr, idx):
    for i in range(idx, len(arr)-1):
        arr[i] = arr[i+1]      # shift left
    arr.pop()                  # remove last slot`,
      },

      {
        name: 'Search (Linear)',
        body: `Scan every element until target found. O(n) time, O(1) space.
Used when array is unsorted.

Edge Case:
  Target not present → scan entire array and return -1.
  Duplicate values → linear search returns the FIRST occurrence by default.`,
        code: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i       # first occurrence
    return -1              # not found`,
      },

      {
        name: 'Search (Binary — Sorted Arrays Only)',
        body: `Repeatedly halve the search space. Compare mid element:
  If arr[mid] == target → found.
  If arr[mid] < target  → search right half.
  If arr[mid] > target  → search left half.
O(log n) time, O(1) space (iterative).

Edge Case:
  ONLY valid on sorted arrays. Applying binary search on unsorted data gives wrong results silently.
  Integer overflow when computing mid: use mid = lo + (hi - lo) // 2, not (lo + hi) // 2.`,
        ascii: `Array: [1][3][5][7][9][11][13], target=7
Step1: lo=0, hi=6, mid=3 → arr[3]=7 → Found at index 3  ✓

Array: [1][3][5][7][9][11][13], target=6
Step1: lo=0, hi=6, mid=3 → arr[3]=7 > 6 → hi=2
Step2: lo=0, hi=2, mid=1 → arr[1]=3 < 6 → lo=2
Step3: lo=2, hi=2, mid=2 → arr[2]=5 < 6 → lo=3
lo > hi → Not found`,
        code: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2      # safe mid
        if arr[mid] == target:   return mid
        elif arr[mid] < target:  lo = mid + 1
        else:                    hi = mid - 1
    return -1`,
      },

      {
        name: 'Replace (Update)',
        body: `Direct index access. O(1). No shifting.
Validation: ensure index is within bounds before updating.`,
        code: `def replace(arr, idx, val):
    if 0 <= idx < len(arr):
        arr[idx] = val
    else:
        raise IndexError("Index out of bounds")`,
      },
    ],

    formulas: [
      { label: 'Access by index',             formula: 'O(1)' },
      { label: 'Insert / Delete at end',       formula: 'O(1) amortized' },
      { label: 'Insert / Delete at start/mid', formula: 'O(n)' },
      { label: 'Linear search',                formula: 'O(n)' },
      { label: 'Binary search (sorted)',        formula: 'O(log n)' },
      { label: 'Replace by index',              formula: 'O(1)' },
      { label: 'Space',                         formula: 'O(n)' },
    ],

    freqTypes: [
      {
        type: 'Two Pointer — Pair Sum',
        approach: 'Sort array. L at start, R at end. Move inward based on sum comparison. O(n).',
        example: {
          q: 'Find pair summing to 14 in [1, 4, 6, 8, 10].',
          steps: [
            'Sort → [1,4,6,8,10]. L=0(1), R=4(10).',
            'Sum=11 < 14 → L++. L=1(4).',
            'Sum=14 == 14 → Found (4, 10).',
          ],
          code: `def pair_sum(arr, target):
    arr.sort()
    l, r = 0, len(arr) - 1
    while l < r:
        s = arr[l] + arr[r]
        if s == target: return (arr[l], arr[r])
        elif s < target: l += 1
        else: r -= 1
    return None`,
          answer: '(4, 10)',
        },
      },
      {
        type: "Kadane's — Maximum Subarray Sum",
        approach: 'At each index, decide: extend current subarray or start fresh. O(n).',
        example: {
          q: 'Max subarray sum in [-2, 1, -3, 4, -1, 2, 1, -5, 4].',
          steps: [
            'current=−2, max=−2.',
            'max(1, −2+1=−1)=1. current=1, max=1.',
            'max(−3, 1−3=−2)=−2. current=−2, max=1.',
            'max(4, −2+4=2)=4. current=4, max=4.',
            '... continue. Final max = 6 (subarray [4,−1,2,1]).',
          ],
          answer: '6',
        },
      },
    ],
  },


  // ============================================================
  // 2. STRINGS
  // ============================================================
  strings: {
    title: 'Strings',
    why: 'Strings are arrays of characters with extra immutability constraints in most languages. String manipulation appears in almost every interview — from basic reversals to complex pattern matching.',

    concepts: [
      {
        name: 'What is a String?',
        body: `A string is a sequence of characters stored contiguously in memory.
In Python and Java, strings are IMMUTABLE — you cannot modify a character in place.
Every "modification" creates a new string. This has performance implications.

Mutable alternatives:
  Python → list of chars, then ''.join()
  Java   → StringBuilder
  C++    → std::string (mutable)

Edge Case:
  Concatenating strings in a loop in Java/Python is O(n²) because each concat creates a new string.
  Always use StringBuilder / list.join() for repeated concatenation.`,
        ascii: `String: "HELLO"
Index:  [0][1][2][3][4]
Char:   [H][E][L][L][O]

s[0] = 'H',  s[4] = 'O'
len("HELLO") = 5`,
      },

      {
        name: 'Traversal',
        body: `Visit each character one by one. O(n).`,
        code: `s = "hello"
for i in range(len(s)):
    print(s[i])

# or directly
for ch in s:
    print(ch)`,
      },

      {
        name: 'Access / Read Character',
        body: `Direct index access. O(1) — same as arrays.

Edge Case:
  Negative indexing in Python: s[-1] gives last character. s[-2] gives second last.
  This is Python-specific — not available in Java/C++.`,
        code: `s = "interview"
print(s[0])    # 'i'
print(s[-1])   # 'w'  (Python only)
print(s[4])    # 'r'`,
      },

      {
        name: 'Replace Character',
        body: `Since strings are immutable in Python/Java, you cannot do s[i] = 'x'.
Convert to list, modify, join back.

Edge Case:
  Replace ALL occurrences vs FIRST occurrence — use different methods.
  s.replace('a', 'b') replaces ALL in Python.
  For first-only: find index, slice, reconstruct.`,
        code: `# Python — replace character at index i
def replace_char(s, i, ch):
    lst = list(s)
    lst[i] = ch
    return ''.join(lst)

# Replace all occurrences
s = "banana"
print(s.replace('a', 'o'))   # "bonono"`,
      },

      {
        name: 'Insert into String',
        body: `Strings are immutable → insertion is always O(n) (slicing and concatenation).
Build: new_string = s[:i] + new_char + s[i:]

Edge Case:
  Inserting at index 0 → prepend: new_char + s
  Inserting at index len(s) → append: s + new_char`,
        code: `def insert_char(s, i, ch):
    return s[:i] + ch + s[i:]

s = "hllo"
print(insert_char(s, 1, 'e'))   # "hello"`,
      },

      {
        name: 'Delete Character',
        body: `Again O(n) — slice around the character to remove.

Edge Case:
  Deleting the only character → returns empty string "".
  Always handle empty string and single-character cases explicitly.`,
        code: `def delete_char(s, i):
    return s[:i] + s[i+1:]

s = "hellxo"
print(delete_char(s, 4))   # "hello"`,
      },

      {
        name: 'Search in String',
        body: `Linear scan: O(n). Returns index of first match or -1.
Python built-in s.find(sub) or s.index(sub).

Substring search (naive): O(n×m) where n=len(text), m=len(pattern).
KMP algorithm: O(n+m) — covered in DAA.

Edge Case:
  Searching empty string in any string → always returns 0 (Python behavior).
  Case sensitivity: "Hello".find("hello") returns -1. Use .lower() first.`,
        code: `s = "interview prep"
print(s.find("prep"))     # 10
print(s.find("xyz"))      # -1

# Manual character search
def find_char(s, ch):
    for i in range(len(s)):
        if s[i] == ch:
            return i
    return -1`,
      },

      {
        name: 'Reverse a String',
        body: `Two approaches:
  1. Slicing (Python): O(n) time and space.
  2. Two-pointer in-place on char list: O(n) time, O(1) extra space.

Edge Case:
  Empty string and single character — reversing them returns the same string. Handle or just let it pass through.`,
        code: `# Method 1: Python slicing
s = "hello"
print(s[::-1])    # "olleh"

# Method 2: Two pointer (in-place on list)
def reverse_string(s):
    lst = list(s)
    l, r = 0, len(lst) - 1
    while l < r:
        lst[l], lst[r] = lst[r], lst[l]
        l += 1
        r -= 1
    return ''.join(lst)`,
      },

      {
        name: 'Palindrome Check',
        body: `A string reads the same forwards and backwards.
Compare characters from both ends moving inward. O(n) time, O(1) space.

Edge Case:
  Empty string → palindrome (vacuously true).
  Single character → always palindrome.
  Case matters: "Racecar" is NOT a palindrome unless lowercased first.
  Spaces matter: "race car" is NOT a palindrome unless spaces removed.`,
        code: `def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        if s[l] != s[r]:
            return False
        l += 1
        r -= 1
    return True

print(is_palindrome("racecar"))   # True
print(is_palindrome("hello"))     # False`,
      },

      {
        name: 'Anagram Check',
        body: `Two strings are anagrams if they have the exact same characters with same frequencies.
Method 1: Sort both and compare → O(n log n).
Method 2: Frequency map comparison → O(n), preferred.

Edge Case:
  Different lengths → immediately not an anagram, skip map building.
  Case sensitivity and spaces: "Listen" and "silent" are anagrams only after lowercasing.`,
        code: `from collections import Counter

def is_anagram(s1, s2):
    if len(s1) != len(s2): return False
    return Counter(s1) == Counter(s2)

# Manual frequency map (no imports)
def is_anagram_manual(s1, s2):
    if len(s1) != len(s2): return False
    freq = {}
    for ch in s1:
        freq[ch] = freq.get(ch, 0) + 1
    for ch in s2:
        if ch not in freq or freq[ch] == 0:
            return False
        freq[ch] -= 1
    return True`,
      },

      {
        name: 'Frequency Count',
        body: `Count occurrences of each character using a hash map or an array of size 26 (for lowercase letters).
O(n) time, O(1) space (since at most 26 letters).

Edge Case:
  If string contains digits/symbols, use a full hash map instead of size-26 array.
  Unicode strings: use hash map — the 26-array trick only works for ASCII lowercase.`,
        code: `def freq_count(s):
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    return freq

# Using array (lowercase ASCII only)
def freq_array(s):
    count = [0] * 26
    for ch in s:
        count[ord(ch) - ord('a')] += 1
    return count`,
      },
    ],

    formulas: [
      { label: 'Access character by index', formula: 'O(1)' },
      { label: 'Traversal',                 formula: 'O(n)' },
      { label: 'Search (linear)',            formula: 'O(n)' },
      { label: 'Substring search (naive)',   formula: 'O(n×m)' },
      { label: 'Insert / Delete / Replace', formula: 'O(n) — due to immutability' },
      { label: 'Reverse',                   formula: 'O(n)' },
      { label: 'Palindrome check',          formula: 'O(n) time, O(1) space' },
      { label: 'Anagram check',             formula: 'O(n) with freq map' },
    ],

    freqTypes: [
      {
        type: 'Longest Substring Without Repeating Characters',
        approach: 'Sliding window + set. Expand right, shrink left when duplicate found. O(n).',
        example: {
          q: 'Find length of longest substring without repeating chars in "abcabcbb".',
          steps: [
            'Expand: a,b,c → window "abc", len=3.',
            'Next char a: already in set → shrink from left until a removed.',
            'Remove a, add new a → window "bca", len=3.',
            'Continue... max=3.',
          ],
          code: `def length_of_longest_substring(s):
    seen = set()
    l = max_len = 0
    for r in range(len(s)):
        while s[r] in seen:
            seen.remove(s[l])
            l += 1
        seen.add(s[r])
        max_len = max(max_len, r - l + 1)
    return max_len`,
          answer: '3 ("abc")',
        },
      },
      {
        type: 'Valid Parentheses',
        approach: 'Stack. Push open brackets. On close bracket, check if top of stack matches. O(n).',
        example: {
          q: 'Is "{[()]}" valid?',
          steps: [
            '{ → push. Stack: [{]',
            '[ → push. Stack: [{, []',
            '( → push. Stack: [{, [, (]',
            ') → pop ( → matches. Stack: [{, []',
            '] → pop [ → matches. Stack: [{]',
            '} → pop { → matches. Stack: []',
            'Stack empty → Valid.',
          ],
          answer: 'True',
        },
      },
    ],
  },


  // ============================================================
  // 3. LINKED LIST
  // ============================================================
  linked_list: {
    title: 'Linked List',
    why: 'Linked lists solve the O(n) insert/delete problem of arrays by using non-contiguous memory and pointers. Every node knows only its neighbor. Understanding pointers here is essential for Trees and Graphs.',

    concepts: [
      {
        name: 'What is a Linked List?',
        body: `A linked list is a chain of nodes. Each node stores:
  - data: the value
  - next: pointer to the next node (None/null for last node)

Unlike arrays, memory is NOT contiguous. Nodes can be anywhere in memory.
This means:
  - No random access (no index formula) → must traverse → O(n) access
  - Insertions and deletions don't need shifting → O(1) if position known

Three types:
  Singly   : each node has one pointer (next)
  Doubly   : each node has two pointers (next + prev)
  Circular : last node's next points back to head`,
        ascii: `Singly Linked List:
HEAD → [10|•] → [20|•] → [30|•] → [40|NULL]

Doubly Linked List:
HEAD → [NULL|10|•] ↔ [•|20|•] ↔ [•|30|•] ↔ [•|40|NULL]`,
        code: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None     # for singly

class DoublyNode:
    def __init__(self, data):
        self.data = data
        self.next = None
        self.prev = None`,
      },

      {
        name: 'Traversal',
        body: `Start at head. Visit each node by following next pointers until None. O(n).

Edge Case:
  Empty list (head is None) → nothing to traverse. Always check before dereferencing.`,
        code: `def traverse(head):
    current = head
    while current is not None:
        print(current.data)
        current = current.next`,
      },

      {
        name: 'Insert at Start (Head)',
        body: `Create new node. Point its next to current head. Update head to new node. O(1).
No traversal needed — this is the key advantage over arrays.

Edge Case:
  Empty list: new node becomes head with next = None. Same code handles this naturally.`,
        ascii: `Insert 5 at start:
Before: HEAD → [10] → [20] → [30] → NULL
Step1:  new_node(5), new_node.next = HEAD (10)
After:  HEAD → [5] → [10] → [20] → [30] → NULL`,
        code: `def insert_at_start(head, val):
    new_node = Node(val)
    new_node.next = head
    return new_node          # new head`,
      },

      {
        name: 'Insert at End (Tail)',
        body: `Traverse to the last node (where next is None), then attach new node. O(n).
Optimization: maintain a tail pointer to make this O(1) — common in production implementations.

Edge Case:
  Empty list: new node becomes head directly.`,
        ascii: `Insert 50 at end:
Before: HEAD → [10] → [20] → [30] → NULL
Traverse to [30] (last node)
After:  HEAD → [10] → [20] → [30] → [50] → NULL`,
        code: `def insert_at_end(head, val):
    new_node = Node(val)
    if head is None:
        return new_node              # list was empty
    current = head
    while current.next is not None:
        current = current.next       # walk to last
    current.next = new_node
    return head`,
      },

      {
        name: 'Insert at Middle (after position k)',
        body: `Traverse to position k. Set new node's next to current.next. Set current.next to new node. O(k).
Order matters: set new_node.next BEFORE updating current.next — otherwise you lose the rest of the list.

Edge Case:
  k = 0 → same as insert at start.
  k >= length → insert at end or throw error.`,
        ascii: `Insert 99 after index 1 in [10→20→30]:
Step1: traverse to node[1] = 20
Step2: new_node(99).next = node[1].next  (which is 30)
Step3: node[1].next = new_node(99)
Result: [10] → [20] → [99] → [30] → NULL`,
        code: `def insert_after(head, k, val):
    current = head
    for _ in range(k):
        if current is None:
            raise IndexError("k out of range")
        current = current.next
    new_node = Node(val)
    new_node.next = current.next   # FIRST
    current.next = new_node        # SECOND`,
      },

      {
        name: 'Delete at Start (Head)',
        body: `Move head to head.next. Old head is now unreferenced → garbage collected. O(1).

Edge Case:
  Empty list → raise error or return None.
  Single node list → head becomes None after deletion.`,
        ascii: `Before: HEAD → [10] → [20] → [30] → NULL
Delete head: HEAD moves to [20]
After:  HEAD → [20] → [30] → NULL
[10] is now garbage collected`,
        code: `def delete_at_start(head):
    if head is None:
        return None
    return head.next     # new head`,
      },

      {
        name: 'Delete at End (Tail)',
        body: `Traverse to second-last node (where next.next is None). Set its next to None. O(n).

Edge Case:
  Single node list: head.next is None → deleting it makes list empty → return None.
  Two-node list: second-last is head itself.`,
        ascii: `Before: HEAD → [10] → [20] → [30] → NULL
Traverse to [20] (second-last, because 20.next.next is None)
Set [20].next = NULL
After:  HEAD → [10] → [20] → NULL`,
        code: `def delete_at_end(head):
    if head is None or head.next is None:
        return None                        # empty or single node
    current = head
    while current.next.next is not None:
        current = current.next
    current.next = None
    return head`,
      },

      {
        name: 'Delete at Middle (position k)',
        body: `Traverse to node at position k-1 (the one before target). Set its next to skip over target. O(k).

Edge Case:
  k = 0 → same as delete at start.
  k = length - 1 → same as delete at end.
  k out of range → handle with None check.`,
        ascii: `Delete index 2 from [10→20→30→40]:
Traverse to index 1 (node 20)
node[1].next = node[1].next.next  (skip over 30)
Result: [10] → [20] → [40] → NULL`,
        code: `def delete_at(head, k):
    if k == 0:
        return head.next
    current = head
    for _ in range(k - 1):
        if current.next is None:
            raise IndexError("k out of range")
        current = current.next
    if current.next:
        current.next = current.next.next
    return head`,
      },

      {
        name: 'Search',
        body: `Traverse from head comparing each node's data to target. O(n).
No binary search possible — no random access, no index jumping.

Edge Case:
  Empty list → return -1 immediately.
  Duplicates → returns index of FIRST occurrence.`,
        code: `def search(head, target):
    current = head
    index = 0
    while current:
        if current.data == target:
            return index
        current = current.next
        index += 1
    return -1     # not found`,
      },

      {
        name: 'Replace (Update) by Position',
        body: `Traverse to position k, update data. O(k).
There is no direct index access — must walk the list.`,
        code: `def replace_at(head, k, val):
    current = head
    for _ in range(k):
        if current is None:
            raise IndexError("k out of range")
        current = current.next
    if current:
        current.data = val`,
      },

      {
        name: 'Reverse a Linked List',
        body: `Iteratively reverse by changing each node's next to point to the previous node.
Use three pointers: prev, current, next_node.

Edge Case:
  Empty list or single node → nothing to reverse, return head as-is.`,
        ascii: `Before: [1] → [2] → [3] → [4] → NULL
After:  [4] → [3] → [2] → [1] → NULL

Step by step:
prev=NULL, curr=[1]
  iteration1: next=[2], [1].next=NULL, prev=[1], curr=[2]
  iteration2: next=[3], [2].next=[1],  prev=[2], curr=[3]
  iteration3: next=[4], [3].next=[2],  prev=[3], curr=[4]
  iteration4: next=NULL,[4].next=[3],  prev=[4], curr=NULL
  Done. prev=[4] is new HEAD`,
        code: `def reverse(head):
    prev = None
    current = head
    while current:
        next_node = current.next    # save next
        current.next = prev         # reverse link
        prev = current              # move prev
        current = next_node         # move current
    return prev                     # new head`,
      },

      {
        name: 'Detect Cycle (Floyd\'s Algorithm)',
        body: `Use two pointers: slow (moves 1 step), fast (moves 2 steps).
If they meet, a cycle exists. If fast reaches None, no cycle.

Why it works: in a cycle, fast gains 1 step per iteration on slow. They must eventually meet.

Edge Case:
  Empty list or single node → fast immediately hits None → no cycle.
  Cycle at the very first node (head.next = head) → detected in first few iterations.`,
        ascii: `List with cycle:
[1] → [2] → [3] → [4] → [5]
                    ↑         |
                    └─────────┘  (5 points back to 3)

slow: 1,2,3,4,5,3,4...
fast: 1,3,5,4,3,5,4...
They meet at node 4 → cycle detected`,
        code: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False`,
      },
    ],

    formulas: [
      { label: 'Access by position',           formula: 'O(n) — must traverse' },
      { label: 'Insert / Delete at head',       formula: 'O(1)' },
      { label: 'Insert / Delete at tail',       formula: 'O(n) without tail pointer, O(1) with' },
      { label: 'Insert / Delete at middle',     formula: 'O(n) to reach position, O(1) to modify' },
      { label: 'Search',                        formula: 'O(n)' },
      { label: 'Reverse',                       formula: 'O(n) time, O(1) space' },
      { label: 'Cycle detection (Floyd)',       formula: 'O(n) time, O(1) space' },
      { label: 'Space',                         formula: 'O(n)' },
    ],

    freqTypes: [
      {
        type: 'Find Middle Node',
        approach: 'Slow/fast pointer. Fast moves 2x speed. When fast reaches end, slow is at middle.',
        example: {
          q: 'Find middle of [1→2→3→4→5].',
          steps: [
            'slow=1, fast=1.',
            'slow=2, fast=3.',
            'slow=3, fast=5.',
            'fast.next is None → stop. Middle = 3.',
          ],
          code: `def find_middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
          answer: 'Node with value 3',
        },
      },
      {
        type: 'Merge Two Sorted Linked Lists',
        approach: 'Compare heads of both lists. Append smaller to result. Advance that pointer. O(n+m).',
        example: {
          q: 'Merge [1→3→5] and [2→4→6].',
          steps: [
            '1<2 → take 1. l1 advances.',
            '3>2 → take 2. l2 advances.',
            '3<4 → take 3. l1 advances.',
            '5>4 → take 4. l2 advances.',
            '5<6 → take 5. l1 exhausted.',
            'Append remaining l2 [6].',
          ],
          answer: '[1→2→3→4→5→6]',
        },
      },
    ],
  },


  // ============================================================
  // 4. STACK
  // ============================================================
  stack: {
    title: 'Stack',
    why: 'Stack enforces LIFO — Last In First Out. It models function call behavior, undo operations, expression parsing, and backtracking. Understanding the stack is understanding recursion.',

    concepts: [
      {
        name: 'What is a Stack?',
        body: `A stack is a linear data structure where insertion and removal happen only at one end — the TOP.
LIFO: Last element pushed is the first to be popped.

Real-world analogy: a stack of plates — you add and remove only from the top.

Implemented using:
  - Array (fixed or dynamic)
  - Linked List (head acts as top)`,
        ascii: `PUSH 30:        POP:
        │    │         │    │
        │ 30 │ ← TOP   │ 20 │ ← TOP  (30 removed)
        │ 20 │         │ 10 │
        │ 10 │         │    │
        └────┘         └────┘`,
      },

      {
        name: 'Push (Insert at Top)',
        body: `Add element to the top of stack. O(1).
Array implementation: place at index = size, increment size.
Linked list implementation: insert at head.

Edge Case:
  Stack overflow: pushing to a fixed-size full stack. Always check if stack is full before pushing.
  Python lists auto-resize so overflow is not a concern there.`,
        code: `# Using Python list as stack
stack = []
stack.append(10)   # push 10
stack.append(20)   # push 20
stack.append(30)   # push 30
# stack = [10, 20, 30]  ← 30 is top`,
      },

      {
        name: 'Pop (Delete from Top)',
        body: `Remove and return top element. O(1).

Edge Case:
  Stack underflow: popping from empty stack → raises IndexError (Python) or needs manual check.
  Always check: if not stack before calling pop.`,
        code: `if stack:
    val = stack.pop()   # removes and returns top → 30
else:
    raise Exception("Stack underflow")`,
      },

      {
        name: 'Peek / Top',
        body: `View the top element WITHOUT removing it. O(1).

Edge Case:
  Peeking at empty stack → handle with None return or exception.`,
        code: `def peek(stack):
    if not stack:
        return None
    return stack[-1]    # last element = top`,
      },

      {
        name: 'Search in Stack',
        body: `Stack does NOT support direct search. To search, pop elements one by one, compare, then push back. O(n).
This destroys and recreates the stack — only use when necessary.
Better approach: use an additional stack to temporarily hold popped elements.`,
        code: `def search_stack(stack, target):
    temp = []
    found = -1
    pos = 0
    while stack:
        val = stack.pop()
        if val == target:
            found = pos
        temp.append(val)
        pos += 1
    while temp:              # restore
        stack.append(temp.pop())
    return found`,
      },

      {
        name: 'Balanced Parentheses',
        body: `Classic stack application. For every closing bracket, check if matching open bracket is on top.

Edge Case:
  String starting with closing bracket → stack is empty at first pop → invalid.
  All open brackets with no closing → stack non-empty at end → invalid.`,
        code: `def is_balanced(s):
    stack = []
    match = {')': '(', ']': '[', '}': '{'}
    for ch in s:
        if ch in '([{':
            stack.append(ch)
        elif ch in ')]}':
            if not stack or stack[-1] != match[ch]:
                return False
            stack.pop()
    return len(stack) == 0`,
      },

      {
        name: 'Infix to Postfix',
        body: `Operators are stored in a stack. Operands go directly to output.
When operator arrives: pop stack operators of >= precedence to output first.

Edge Case:
  Parentheses: push '(' on stack. When ')' encountered, pop until '(' — don't output the brackets themselves.`,
        code: `def infix_to_postfix(expr):
    precedence = {'+':1, '-':1, '*':2, '/':2, '^':3}
    stack, output = [], []
    for ch in expr:
        if ch.isalnum():
            output.append(ch)
        elif ch == '(':
            stack.append(ch)
        elif ch == ')':
            while stack and stack[-1] != '(':
                output.append(stack.pop())
            stack.pop()     # remove '('
        else:
            while stack and stack[-1] != '(' and precedence.get(stack[-1],0) >= precedence.get(ch,0):
                output.append(stack.pop())
            stack.append(ch)
    while stack:
        output.append(stack.pop())
    return ''.join(output)

# infix_to_postfix("a+b*c") → "abc*+"`,
      },
    ],

    formulas: [
      { label: 'Push',   formula: 'O(1)' },
      { label: 'Pop',    formula: 'O(1)' },
      { label: 'Peek',   formula: 'O(1)' },
      { label: 'Search', formula: 'O(n)' },
      { label: 'Space',  formula: 'O(n)' },
    ],

    freqTypes: [
      {
        type: 'Next Greater Element',
        approach: 'Monotonic stack. For each element, pop all smaller elements from stack — current element is their next greater. O(n).',
        example: {
          q: 'Find next greater element for each in [4, 5, 2, 10, 8].',
          steps: [
            'Push 4.',
            '5 > 4 → pop 4, NGE[4]=5. Push 5.',
            '2 < 5 → push 2.',
            '10 > 2 → pop 2, NGE[2]=10. 10 > 5 → pop 5, NGE[5]=10. Push 10.',
            '8 < 10 → push 8.',
            'End: remaining [10, 8] have NGE = -1.',
          ],
          answer: '[5, 10, 10, -1, -1]',
        },
      },
    ],
  },


  // ============================================================
  // 5. QUEUE
  // ============================================================
  queue: {
    title: 'Queue',
    why: 'Queue enforces FIFO — First In First Out. It models real-world waiting lines, BFS traversal, CPU scheduling, and asynchronous task processing.',

    concepts: [
      {
        name: 'What is a Queue?',
        body: `A queue is a linear structure where:
  - Insertion (enqueue) happens at REAR
  - Deletion (dequeue) happens at FRONT

FIFO: First element added is the first removed.

Implementations:
  - Array-based (circular array for efficiency)
  - Linked List (enqueue at tail, dequeue from head)
  - Python: collections.deque (O(1) for both ends)`,
        ascii: `ENQUEUE 40:                    DEQUEUE:
FRONT                  REAR   FRONT                 REAR
  [10] → [20] → [30] → [40]    [20] → [30] → [40]
  10 exits at front             10 removed`,
      },

      {
        name: 'Enqueue (Insert at Rear)',
        body: `Add element to the rear. O(1) with linked list or deque.

Edge Case:
  Fixed-size array queue: if rear reaches end but front is not at 0, a naive implementation wastes space.
  Circular queue solves this — rear wraps around using modulo.`,
        code: `from collections import deque
queue = deque()
queue.append(10)    # enqueue → rear
queue.append(20)
queue.append(30)
# queue: deque([10, 20, 30])`,
      },

      {
        name: 'Dequeue (Delete from Front)',
        body: `Remove and return front element. O(1) with deque or linked list.
Array-based naive: shifting all elements left → O(n). Use circular buffer instead.

Edge Case:
  Empty queue → raises IndexError. Always check before dequeue.`,
        code: `if queue:
    val = queue.popleft()    # dequeue → front → 10
else:
    raise Exception("Queue is empty")`,
      },

      {
        name: 'Peek (Front)',
        body: `View front element without removing it. O(1).`,
        code: `def peek(queue):
    if not queue:
        return None
    return queue[0]     # front element`,
      },

      {
        name: 'Search in Queue',
        body: `No direct access. Dequeue each element, compare, enqueue to temporary queue, then restore. O(n).
Like stack search — searching a queue is expensive; use when unavoidable.`,
        code: `def search_queue(queue, target):
    temp = deque()
    found = False
    while queue:
        val = queue.popleft()
        if val == target:
            found = True
        temp.append(val)
    while temp:             # restore
        queue.append(temp.popleft())
    return found`,
      },

      {
        name: 'Circular Queue',
        body: `Fixed-size array queue. Instead of shifting, use front and rear pointers with modulo arithmetic.
  rear = (rear + 1) % capacity
  front = (front + 1) % capacity

Edge Case:
  Full: (rear + 1) % capacity == front → queue is full.
  Empty: front == rear.`,
        code: `class CircularQueue:
    def __init__(self, cap):
        self.q = [None] * cap
        self.front = self.rear = 0
        self.cap = cap

    def enqueue(self, val):
        if (self.rear + 1) % self.cap == self.front:
            raise Exception("Full")
        self.q[self.rear] = val
        self.rear = (self.rear + 1) % self.cap

    def dequeue(self):
        if self.front == self.rear:
            raise Exception("Empty")
        val = self.q[self.front]
        self.front = (self.front + 1) % self.cap
        return val`,
      },

      {
        name: 'Deque (Double Ended Queue)',
        body: `Both insertion and deletion at BOTH ends. O(1) each.
Python's collections.deque is a doubly linked list internally.

Use cases:
  - Sliding window maximum
  - Palindrome check
  - Undo/redo with limited history`,
        code: `from collections import deque
dq = deque()
dq.append(10)        # add rear
dq.appendleft(5)     # add front
dq.pop()             # remove rear
dq.popleft()         # remove front`,
      },
    ],

    formulas: [
      { label: 'Enqueue',                  formula: 'O(1)' },
      { label: 'Dequeue',                  formula: 'O(1) with deque/linked list' },
      { label: 'Peek',                     formula: 'O(1)' },
      { label: 'Search',                   formula: 'O(n)' },
      { label: 'Space',                    formula: 'O(n)' },
    ],

    freqTypes: [
      {
        type: 'Sliding Window Maximum',
        approach: 'Monotonic deque stores indices. Remove indices outside window from front. Remove smaller elements from rear. Front always holds current window max. O(n).',
        example: {
          q: 'Find max in every window of size 3 in [1,3,-1,-3,5,3,6,7].',
          steps: [
            'Window [1,3,-1]: deque=[1(idx1), -1(idx2)] → max=3.',
            'Window [3,-1,-3]: deque=[1(idx1)] front valid → max=3.',
            'Window [-1,-3,5]: 5 largest, clear deque → max=5.',
            '...Result: [3,3,5,5,6,7].',
          ],
          answer: '[3, 3, 5, 5, 6, 7]',
        },
      },
    ],
  },


  // ============================================================
  // 6. HASHING
  // ============================================================
  hashing: {
    title: 'Hashing',
    why: 'Hashing gives O(1) average-case insert, delete, and search. It converts any key to an index. Used in frequency counting, deduplication, caching, and lookup optimization.',

    concepts: [
      {
        name: 'What is Hashing?',
        body: `Hashing maps a key to an index using a hash function:
  index = hash(key) % table_size

The resulting data structure is a Hash Table / Hash Map.

Key structures:
  HashMap  : stores key → value pairs
  HashSet  : stores only keys (no values, for membership testing)

Average time for all operations: O(1).
Worst case: O(n) if all keys collide to same bucket.`,
        ascii: `Keys: "apple", "banana", "cat"
hash("apple")  % 7 = 3  → bucket 3
hash("banana") % 7 = 1  → bucket 1
hash("cat")    % 7 = 5  → bucket 5

Table:
[0] → empty
[1] → banana
[2] → empty
[3] → apple
[4] → empty
[5] → cat
[6] → empty`,
      },

      {
        name: 'Insert into HashMap',
        body: `Assign value to key. O(1) average.
Python dict / Java HashMap / C++ unordered_map.

Edge Case:
  Inserting duplicate key → OVERWRITES existing value. Not an error.
  If you want to count, use: freq[key] = freq.get(key, 0) + 1.`,
        code: `# Insert
freq = {}
freq['apple'] = 1
freq['banana'] = 2

# Safe insert (don't overwrite)
freq['apple'] = freq.get('apple', 0) + 1   # count pattern`,
      },

      {
        name: 'Delete from HashMap',
        body: `Remove key-value pair. O(1) average.

Edge Case:
  Deleting a key that does not exist → KeyError in Python. Use pop(key, None) for safe deletion.`,
        code: `freq = {'apple': 3, 'banana': 1}
del freq['apple']            # KeyError if not present
freq.pop('banana', None)     # safe — returns None if missing`,
      },

      {
        name: 'Search (Lookup)',
        body: `Check if key exists, or retrieve its value. O(1) average.

Edge Case:
  Accessing a missing key with d[key] → KeyError.
  Use d.get(key) or the 'in' operator for safe access.`,
        code: `freq = {'apple': 3, 'banana': 1}

# Check existence
print('apple' in freq)         # True
print('cat' in freq)           # False

# Safe retrieval
print(freq.get('apple', 0))    # 3
print(freq.get('cat', 0))      # 0 (default)`,
      },

      {
        name: 'Collision Handling',
        body: `Collision: two keys hash to the same bucket.
Two main strategies:

1. Chaining: each bucket holds a linked list of all colliding keys.
   Worst case: all keys in one bucket → O(n) per operation.

2. Open Addressing (Linear Probing): if slot occupied, try next slot (or quadratic/double-hash probe).
   Requires careful deletion handling.

Python's dict uses open addressing with pseudo-random probing.

Edge Case:
  High load factor (items/buckets > 0.7) causes many collisions. Hash tables resize (rehash) when load factor exceeded.`,
        ascii: `Chaining at bucket 3:
[3] → [apple|•] → [apricot|•] → NULL
(both "apple" and "apricot" hashed to 3)`,
      },

      {
        name: 'Frequency Map Pattern',
        body: `Count occurrences of each element. Most common use of hashing in interviews.
O(n) to build. O(1) per query.`,
        code: `def frequency_map(arr):
    freq = {}
    for x in arr:
        freq[x] = freq.get(x, 0) + 1
    return freq

# [1,2,2,3,3,3] → {1:1, 2:2, 3:3}`,
      },

      {
        name: 'HashSet — Membership Check',
        body: `A set stores unique keys with O(1) add, remove, and lookup.
Used for: deduplication, seen-elements tracking, two-sum lookup.

Edge Case:
  Sets are unordered — do not rely on insertion order for iteration (Python 3.7+ dicts maintain order, but sets do not).`,
        code: `seen = set()
arr = [1, 2, 3, 2, 4, 1]

for x in arr:
    if x in seen:
        print(f"{x} is duplicate")
    else:
        seen.add(x)`,
      },
    ],

    formulas: [
      { label: 'Insert',          formula: 'O(1) average, O(n) worst' },
      { label: 'Delete',          formula: 'O(1) average, O(n) worst' },
      { label: 'Search / Lookup', formula: 'O(1) average, O(n) worst' },
      { label: 'Space',           formula: 'O(n)' },
    ],

    freqTypes: [
      {
        type: 'Two Sum',
        approach: 'Store each element in a hashmap as you scan. For each element x, check if target-x already exists. O(n).',
        example: {
          q: 'Find two indices in [2,7,11,15] that sum to 9.',
          steps: [
            'i=0, x=2. Need 7. Map is empty → store {2:0}.',
            'i=1, x=7. Need 2. 2 in map → return [map[2], 1] = [0,1].',
          ],
          code: `def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        complement = target - x
        if complement in seen:
            return [seen[complement], i]
        seen[x] = i`,
          answer: '[0, 1]',
        },
      },
    ],
  },


  // ============================================================
  // 7. TREES
  // ============================================================
  trees: {
    title: 'Trees',
    why: 'Trees are hierarchical structures — the most important DSA topic. BSTs power databases, heaps power priority queues, tries power autocomplete. Nearly all hard interview problems involve trees.',

    concepts: [
      {
        name: 'What is a Tree?',
        body: `A tree is a connected, acyclic graph with:
  - One ROOT node (no parent)
  - Every other node has exactly one parent
  - Nodes with no children are LEAF nodes

Key terms:
  Height   : longest path from root to any leaf
  Depth    : distance of a node from root
  Degree   : number of children a node has
  Subtree  : any node and all its descendants`,
        ascii: `         [1]          ← root (depth 0)
        /   \\
      [2]   [3]         ← depth 1
      / \\     \\
    [4] [5]  [6]        ← depth 2, leaves

Height = 2 (root to deepest leaf)
Node [2] has degree 2 (children: 4, 5)`,
        code: `class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None`,
      },

      {
        name: 'Binary Tree Traversals',
        body: `Four standard traversals. All are O(n) time, O(h) space (h = height, due to recursion stack).

Inorder   (L → Root → R) : gives sorted order for BST
Preorder  (Root → L → R) : used to copy/serialize a tree
Postorder (L → R → Root) : used to delete a tree, evaluate expression trees
Level Order (BFS)         : level by level using a queue

Edge Case:
  Empty tree (root is None) → return empty list. Always check before recursing.
  Single node tree → that one node is both root and leaf. All traversals return [val].`,
        ascii: `Tree:
       [1]
      /   \\
    [2]   [3]
    / \\
  [4] [5]

Inorder:    4, 2, 5, 1, 3
Preorder:   1, 2, 4, 5, 3
Postorder:  4, 5, 2, 3, 1
Level Order:1, 2, 3, 4, 5`,
        code: `def inorder(root):
    if root is None: return []
    return inorder(root.left) + [root.val] + inorder(root.right)

def preorder(root):
    if root is None: return []
    return [root.val] + preorder(root.left) + preorder(root.right)

def postorder(root):
    if root is None: return []
    return postorder(root.left) + postorder(root.right) + [root.val]

from collections import deque
def level_order(root):
    if not root: return []
    result, queue = [], deque([root])
    while queue:
        node = queue.popleft()
        result.append(node.val)
        if node.left:  queue.append(node.left)
        if node.right: queue.append(node.right)
    return result`,
      },

      {
        name: 'Insert into Binary Tree (Level Order)',
        body: `BFS to find first node with a missing child. Insert there. O(n).
This maintains a complete binary tree structure.

Edge Case:
  Empty tree: new node becomes root.`,
        code: `def insert_bt(root, val):
    new_node = TreeNode(val)
    if not root: return new_node
    queue = deque([root])
    while queue:
        node = queue.popleft()
        if not node.left:
            node.left = new_node; return root
        else: queue.append(node.left)
        if not node.right:
            node.right = new_node; return root
        else: queue.append(node.right)`,
      },

      {
        name: 'Search in Binary Tree',
        body: `General binary tree has no ordering → must check all nodes. O(n).
Use any traversal (DFS or BFS) to search.

Edge Case:
  Empty tree → return False immediately.
  Value exists multiple times → returns True at first match.`,
        code: `def search_bt(root, target):
    if root is None: return False
    if root.val == target: return True
    return search_bt(root.left, target) or search_bt(root.right, target)`,
      },

      {
        name: 'Height of Binary Tree',
        body: `Height = 1 + max(height of left subtree, height of right subtree).
Recursive. O(n).

Edge Case:
  Empty tree: height = 0 (or -1 in some definitions). Be consistent in your definition.`,
        code: `def height(root):
    if root is None: return 0
    return 1 + max(height(root.left), height(root.right))`,
      },

      {
        name: 'Binary Search Tree (BST)',
        body: `BST property:
  For every node N:
    All nodes in left subtree  < N.val
    All nodes in right subtree > N.val

This makes search, insert, delete all O(h) where h = height.
Balanced BST (AVL/Red-Black) → h = O(log n) → operations O(log n).
Skewed BST (inserting sorted data) → h = O(n) → worst case O(n).

Edge Case:
  Inserting sorted data [1,2,3,4,5] creates a right-skewed tree (essentially a linked list) → all BST benefits lost.`,
        ascii: `Valid BST:
       [5]
      /   \\
    [3]   [7]
    / \\   / \\
  [1][4][6] [9]

Invalid BST:
       [5]
      /   \\
    [3]   [7]
           \\
           [4]   ← 4 < 5, should be in left subtree. VIOLATION.`,
      },

      {
        name: 'BST Insert',
        body: `Compare value with current node. Go left if smaller, right if larger. Insert when None found.
O(h): O(log n) balanced, O(n) worst.

Edge Case:
  Inserting a duplicate: standard BST typically ignores or rejects duplicates.
  Some implementations allow duplicates in the right subtree — define your rule clearly.`,
        code: `def bst_insert(root, val):
    if root is None:
        return TreeNode(val)
    if val < root.val:
        root.left = bst_insert(root.left, val)
    elif val > root.val:
        root.right = bst_insert(root.right, val)
    # val == root.val: duplicate, ignore
    return root`,
      },

      {
        name: 'BST Search',
        body: `Compare target with current node. Go left if smaller, right if larger.
O(h). No need to visit all nodes — prunes half the tree each step in a balanced BST.

Edge Case:
  Empty tree → return False.
  Target equals root → return True immediately.`,
        code: `def bst_search(root, target):
    if root is None: return False
    if root.val == target: return True
    if target < root.val:
        return bst_search(root.left, target)
    else:
        return bst_search(root.right, target)`,
      },

      {
        name: 'BST Delete',
        body: `Three cases:
  Case 1: Node is a leaf → just remove it.
  Case 2: Node has one child → replace node with that child.
  Case 3: Node has two children → replace with INORDER SUCCESSOR (smallest in right subtree), then delete the successor.

Edge Case:
  Deleting root with two children → find inorder successor, copy its value to root, delete successor.
  Always find the inorder successor in the RIGHT subtree (go right once, then left as far as possible).`,
        ascii: `Delete 5 from BST:
       [5]                  [6]
      /   \\                /   \\
    [3]   [7]    →       [3]   [7]
           /               
          [6]   ← inorder successor of 5 is 6`,
        code: `def bst_delete(root, val):
    if root is None: return None
    if val < root.val:
        root.left = bst_delete(root.left, val)
    elif val > root.val:
        root.right = bst_delete(root.right, val)
    else:
        if not root.left: return root.right   # case 1 & 2
        if not root.right: return root.left   # case 2
        # case 3: find inorder successor
        successor = root.right
        while successor.left:
            successor = successor.left
        root.val = successor.val              # copy successor value
        root.right = bst_delete(root.right, successor.val)
    return root`,
      },

      {
        name: 'Heap (Min Heap & Max Heap)',
        body: `A heap is a COMPLETE binary tree satisfying the heap property:
  Min Heap: every parent ≤ its children. Root = minimum element.
  Max Heap: every parent ≥ its children. Root = maximum element.

Stored as an array — no explicit pointers needed:
  Parent of i  = (i-1) // 2
  Left child   = 2*i + 1
  Right child  = 2*i + 2

Operations:
  Insert: add at end, bubble up (sift up). O(log n)
  Delete min/max: remove root, bring last element to root, bubble down (sift down). O(log n)
  Peek min/max: O(1) — just read arr[0]
  Build heap from array: O(n) — using heapify

Edge Case:
  Inserting into empty heap: new element is both root and leaf.
  Heap is NOT fully sorted — only root is guaranteed to be min/max.
  Heap sort uses a heap but the final array is sorted.`,
        ascii: `Min Heap:
         [1]
        /   \\
      [3]   [2]
      / \\   /
    [7][5][4]

Array:  [1, 3, 2, 7, 5, 4]
index:   0  1  2  3  4  5

Parent of index 3 (7) = (3-1)//2 = 1 → arr[1] = 3  ✓`,
        code: `import heapq
# Python heapq is a MIN HEAP

heap = []
heapq.heappush(heap, 5)
heapq.heappush(heap, 2)
heapq.heappush(heap, 8)
heapq.heappush(heap, 1)

print(heap[0])              # 1 — minimum
print(heapq.heappop(heap))  # 1 — remove minimum

# Max heap: negate values
max_heap = []
heapq.heappush(max_heap, -5)
heapq.heappush(max_heap, -2)
print(-max_heap[0])          # 5 — max element`,
      },

      {
        name: 'Trie (Prefix Tree)',
        body: `A Trie is a tree where each node represents one character.
Used for: prefix search, autocomplete, spell check, dictionary implementation.

Each node has:
  - children: dict/array of child nodes (one per character)
  - is_end: boolean marking if a complete word ends here

Insert: O(m) — m = word length
Search: O(m)
Prefix search: O(m)

Edge Case:
  Two words sharing a prefix (e.g., "car" and "card"): "car" has is_end=True at r-node, "card" continues to d-node with is_end=True.
  Searching "car" returns True even though "card" exists — is_end handles this.`,
        ascii: `Words inserted: "cat", "car", "card"
Root
└── c
    └── a
        ├── t (is_end=True)  ← "cat"
        └── r (is_end=True)  ← "car"
            └── d (is_end=True) ← "card"`,
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                return False
            node = node.children[ch]
        return node.is_end

    def starts_with(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return False
            node = node.children[ch]
        return True`,
      },
    ],

    formulas: [
      { label: 'Binary Tree traversal',         formula: 'O(n) time, O(h) space' },
      { label: 'BST search/insert/delete',       formula: 'O(log n) balanced, O(n) skewed' },
      { label: 'Heap insert',                    formula: 'O(log n)' },
      { label: 'Heap delete (root)',             formula: 'O(log n)' },
      { label: 'Heap peek (min/max)',            formula: 'O(1)' },
      { label: 'Build heap from array',          formula: 'O(n)' },
      { label: 'Trie insert / search',           formula: 'O(m) — m = word length' },
    ],

    freqTypes: [
      {
        type: 'Lowest Common Ancestor (LCA) in BST',
        approach: 'Use BST property. If both nodes < root → LCA in left. If both > root → LCA in right. Else root is LCA.',
        example: {
          q: 'Find LCA of nodes 2 and 8 in BST with root 6.',
          steps: [
            '2 < 6 and 8 > 6 → they are on different sides.',
            'Root 6 is the LCA.',
          ],
          code: `def lca_bst(root, p, q):
    if p.val < root.val and q.val < root.val:
        return lca_bst(root.left, p, q)
    if p.val > root.val and q.val > root.val:
        return lca_bst(root.right, p, q)
    return root`,
          answer: 'Node 6',
        },
      },
      {
        type: 'Check if Binary Tree is Balanced',
        approach: 'At each node, get heights of left and right subtrees. If difference > 1, not balanced. O(n).',
        example: {
          q: 'Is this tree balanced? Root=1, left subtree height=3, right subtree height=1.',
          steps: [
            'Difference = |3-1| = 2 > 1.',
            'Not balanced.',
          ],
          code: `def is_balanced(root):
    def check(node):
        if not node: return 0
        left = check(node.left)
        if left == -1: return -1
        right = check(node.right)
        if right == -1: return -1
        if abs(left - right) > 1: return -1
        return 1 + max(left, right)
    return check(root) != -1`,
          answer: 'False',
        },
      },
    ],
  },


  // ============================================================
  // 8. GRAPHS (Representation Only — Traversal in DAA)
  // ============================================================
  graphs: {
    title: 'Graphs — Representation',
    why: 'Graphs model networks, maps, dependencies, social connections — anything with relationships between entities. Graph representation determines the efficiency of every algorithm built on top.',

    concepts: [
      {
        name: 'What is a Graph?',
        body: `A graph G = (V, E) where:
  V = set of vertices (nodes)
  E = set of edges (connections between nodes)

Types:
  Directed   : edges have direction (A → B ≠ B → A)
  Undirected : edges have no direction (A — B same as B — A)
  Weighted   : edges have a cost/distance
  Unweighted : all edges equal

Degree:
  Undirected: degree of node = number of edges connected to it
  Directed  : in-degree = edges coming in, out-degree = edges going out`,
        ascii: `Undirected:          Directed:
   1 — 2               1 → 2
   |   |               ↑   |
   3 — 4               3 ← 4`,
      },

      {
        name: 'Adjacency Matrix',
        body: `A 2D array of size V×V. matrix[i][j] = 1 if edge from i to j, else 0.
For weighted graph: matrix[i][j] = weight.

Space: O(V²) — expensive for sparse graphs.

Pros:
  O(1) edge existence check
  Good for dense graphs

Cons:
  O(V²) space always — wasteful for sparse graphs
  Iterating neighbors of a node → O(V) even if only 1 neighbor exists

Edge Case:
  Self-loop: matrix[i][i] = 1.
  Undirected: matrix is symmetric — matrix[i][j] = matrix[j][i].`,
        ascii: `Graph: 0-1, 0-2, 1-2, 2-3

     0  1  2  3
  0 [0][1][1][0]
  1 [1][0][1][0]
  2 [1][1][0][1]
  3 [0][0][1][0]`,
        code: `V = 4
matrix = [[0]*V for _ in range(V)]

def add_edge(u, v):               # undirected
    matrix[u][v] = 1
    matrix[v][u] = 1

def has_edge(u, v):
    return matrix[u][v] == 1      # O(1)`,
      },

      {
        name: 'Adjacency List',
        body: `An array of lists. adj[i] contains all neighbors of node i.
Space: O(V + E) — efficient for sparse graphs.

Pros:
  Space proportional to actual edges
  Iterating neighbors of a node → O(degree) only

Cons:
  Edge existence check → O(degree) — must scan the list

This is the PREFERRED representation for most graph algorithms (BFS, DFS, Dijkstra).

Edge Case:
  Isolated node (no edges): adj[i] = empty list. The node still exists in the array.
  Duplicate edges: adding same edge twice creates duplicate entries. Check before adding if needed.`,
        ascii: `Graph: 0-1, 0-2, 1-2, 2-3

adj[0]: [1, 2]
adj[1]: [0, 2]
adj[2]: [0, 1, 3]
adj[3]: [2]`,
        code: `from collections import defaultdict

adj = defaultdict(list)

def add_edge(u, v):              # undirected
    adj[u].append(v)
    adj[v].append(u)

def add_directed_edge(u, v):     # directed
    adj[u].append(v)

# Weighted graph
adj_w = defaultdict(list)
def add_weighted_edge(u, v, w):
    adj_w[u].append((v, w))
    adj_w[v].append((u, w))`,
      },

      {
        name: 'Adjacency List vs Matrix — When to Use',
        body: `Use Adjacency Matrix when:
  - Graph is DENSE (many edges, close to V² edges)
  - Need O(1) edge existence queries frequently
  - V is small (e.g., V ≤ 1000)

Use Adjacency List when:
  - Graph is SPARSE (few edges relative to V²)
  - Running BFS / DFS / Dijkstra — need to iterate neighbors
  - V is large (e.g., V = 100,000)

Most interview problems use Adjacency List.`,
        ascii: `Dense graph (V=4, 6 edges of 6 possible):
  Matrix wastes little space → OK

Sparse graph (V=1000, 1200 edges of ~500,000 possible):
  Matrix: 1,000,000 cells, mostly 0 → wasteful
  List  : only 1200 entries → efficient`,
      },

      {
        name: 'Edge List Representation',
        body: `Simply store all edges as a list of (u, v) pairs or (u, v, weight) for weighted.
Space: O(E).

Used specifically by Kruskal's MST algorithm (which sorts all edges by weight).
Not useful for BFS/DFS (can't efficiently find neighbors of a specific node).`,
        code: `# Edge list for weighted graph
edges = [
    (0, 1, 4),    # u=0, v=1, weight=4
    (0, 2, 1),
    (1, 3, 2),
    (2, 3, 5),
]

# Sort by weight (for Kruskal)
edges.sort(key=lambda x: x[2])`,
      },
    ],

    formulas: [
      { label: 'Adjacency Matrix space',        formula: 'O(V²)' },
      { label: 'Adjacency List space',          formula: 'O(V + E)' },
      { label: 'Matrix: edge check',            formula: 'O(1)' },
      { label: 'List: edge check',              formula: 'O(degree)' },
      { label: 'Matrix: iterate neighbors',     formula: 'O(V)' },
      { label: 'List: iterate neighbors',       formula: 'O(degree)' },
    ],

    freqTypes: [
      {
        type: 'Build Graph from Edge List Input',
        approach: 'Read edges, build adjacency list. Standard for most graph interview problems.',
        example: {
          q: 'Build a graph with 4 nodes and edges: (0,1), (0,2), (1,3), (2,3).',
          code: `from collections import defaultdict

def build_graph(n, edge_list):
    adj = defaultdict(list)
    for u, v in edge_list:
        adj[u].append(v)
        adj[v].append(u)    # omit for directed
    return adj

edges = [(0,1),(0,2),(1,3),(2,3)]
graph = build_graph(4, edges)
# graph[0] = [1, 2]
# graph[1] = [0, 3]
# graph[2] = [0, 3]
# graph[3] = [1, 2]`,
          answer: 'Adjacency list built in O(V + E)',
        },
      },
    ],
  },


  // ============================================================
  // DBMS TOPICS
  // ============================================================

  // ============================================================
  // 1. DBMS vs RDBMS
  // ============================================================
};
