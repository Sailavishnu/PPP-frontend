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
        code: `void traverse(int[] arr) {
    for (int i = 0; i < arr.length; i++) {
        System.out.println(arr[i]);    // or process arr[i]
    }
}`,
      },

      {
        name: 'Insert at End',
        body: `Place element at index = current size, increment size. O(1) amortized.
Amortized: dynamic arrays occasionally resize (copy all → O(n)), but so rarely that average cost per insert stays O(1).

Edge Case:
  If the underlying array is full and language doesn't auto-resize (C fixed array), insertion at end fails or causes overflow. Always check capacity.`,
        code: `ArrayList<Integer> arr = new ArrayList<>(Arrays.asList(10, 20, 30));
arr.add(40);    // → [10, 20, 30, 40]  O(1)`,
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
        code: `void insertAtStart(ArrayList<Integer> arr, int val) {
    arr.add(0, val);    // Java shifts internally, O(n)
}`,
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
        code: `void insertAt(int[] arr, int size, int idx, int val) {
    for (int i = size; i > idx; i--) {
        arr[i] = arr[i - 1];    // shift right
    }
    arr[idx] = val;
}`,
      },

      {
        name: 'Delete at End',
        body: `Simply decrement size or call pop(). O(1). No shifting required.`,
        code: `ArrayList<Integer> arr = new ArrayList<>(Arrays.asList(10, 20, 30, 40));
arr.remove(arr.size() - 1);    // → [10, 20, 30]  O(1)`,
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
        code: `ArrayList<Integer> arr = new ArrayList<>(Arrays.asList(10, 20, 30, 40));
arr.remove(0);    // O(n) — Java shifts all elements left`,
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
        code: `void deleteAt(int[] arr, int size, int idx) {
    for (int i = idx; i < size - 1; i++) {
        arr[i] = arr[i + 1];    // shift left
    }
    // last slot now stale; decrement size in caller
}`,
      },

      {
        name: 'Search (Linear)',
        body: `Scan every element until target found. O(n) time, O(1) space.
Used when array is unsorted.

Edge Case:
  Target not present → scan entire array and return -1.
  Duplicate values → linear search returns the FIRST occurrence by default.`,
        code: `int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) return i;    // first occurrence
    }
    return -1;    // not found
}`,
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
        code: `int binarySearch(int[] arr, int target) {
    int lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;    // safe mid
        if (arr[mid] == target)      return mid;
        else if (arr[mid] < target)  lo = mid + 1;
        else                         hi = mid - 1;
    }
    return -1;
}`,
      },

      {
        name: 'Replace (Update)',
        body: `Direct index access. O(1). No shifting.
Validation: ensure index is within bounds before updating.`,
        code: `void replace(int[] arr, int idx, int val) {
    if (idx >= 0 && idx < arr.length) {
        arr[idx] = val;
    } else {
        throw new ArrayIndexOutOfBoundsException("Index out of bounds");
    }
}`,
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
          code: `int[] pairSum(int[] arr, int target) {
    Arrays.sort(arr);
    int l = 0, r = arr.length - 1;
    while (l < r) {
        int s = arr[l] + arr[r];
        if (s == target)      return new int[]{arr[l], arr[r]};
        else if (s < target)  l++;
        else                  r--;
    }
    return new int[]{};
}`,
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
        code: `String s = "hello";
for (int i = 0; i < s.length(); i++) {
    System.out.println(s.charAt(i));
}

// or via toCharArray
for (char ch : s.toCharArray()) {
    System.out.println(ch);
}`,
      },

      {
        name: 'Access / Read Character',
        body: `Direct index access. O(1) — same as arrays.

Edge Case:
  Negative indexing in Python: s[-1] gives last character. s[-2] gives second last.
  This is Python-specific — not available in Java/C++.`,
        code: `String s = "interview";
System.out.println(s.charAt(0));               // 'i'
System.out.println(s.charAt(s.length() - 1));  // 'w'
System.out.println(s.charAt(4));               // 'r'`,
      },

      {
        name: 'Replace Character',
        body: `Since strings are immutable in Python/Java, you cannot do s[i] = 'x'.
Convert to list, modify, join back.

Edge Case:
  Replace ALL occurrences vs FIRST occurrence — use different methods.
  s.replace('a', 'b') replaces ALL in Python.
  For first-only: find index, slice, reconstruct.`,
        code: `// Replace character at index i
String replaceChar(String s, int i, char ch) {
    StringBuilder sb = new StringBuilder(s);
    sb.setCharAt(i, ch);
    return sb.toString();
}

// Replace all occurrences
String s = "banana";
System.out.println(s.replace('a', 'o'));    // "bonono"`,
      },

      {
        name: 'Insert into String',
        body: `Strings are immutable → insertion is always O(n) (slicing and concatenation).
Build: new_string = s[:i] + new_char + s[i:]

Edge Case:
  Inserting at index 0 → prepend: new_char + s
  Inserting at index len(s) → append: s + new_char`,
        code: `String insertChar(String s, int i, char ch) {
    return s.substring(0, i) + ch + s.substring(i);
}

String s = "hllo";
System.out.println(insertChar(s, 1, 'e'));    // "hello"`,
      },

      {
        name: 'Delete Character',
        body: `Again O(n) — slice around the character to remove.

Edge Case:
  Deleting the only character → returns empty string "".
  Always handle empty string and single-character cases explicitly.`,
        code: `String deleteChar(String s, int i) {
    return s.substring(0, i) + s.substring(i + 1);
}

String s = "hellxo";
System.out.println(deleteChar(s, 4));    // "hello"`,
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
        code: `String s = "interview prep";
System.out.println(s.indexOf("prep"));    // 10
System.out.println(s.indexOf("xyz"));     // -1

// Manual character search
int findChar(String s, char ch) {
    for (int i = 0; i < s.length(); i++) {
        if (s.charAt(i) == ch) return i;
    }
    return -1;
}`,
      },

      {
        name: 'Reverse a String',
        body: `Two approaches:
  1. Slicing (Python): O(n) time and space.
  2. Two-pointer in-place on char list: O(n) time, O(1) extra space.

Edge Case:
  Empty string and single character — reversing them returns the same string. Handle or just let it pass through.`,
        code: `// Method 1: StringBuilder reverse
String s = "hello";
System.out.println(new StringBuilder(s).reverse());    // "olleh"

// Method 2: Two pointer
String reverseString(String s) {
    char[] arr = s.toCharArray();
    int l = 0, r = arr.length - 1;
    while (l < r) {
        char tmp = arr[l]; arr[l] = arr[r]; arr[r] = tmp;
        l++; r--;
    }
    return new String(arr);
}`,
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
        code: `boolean isPalindrome(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) {
        if (s.charAt(l) != s.charAt(r)) return false;
        l++; r--;
    }
    return true;
}

System.out.println(isPalindrome("racecar"));    // true
System.out.println(isPalindrome("hello"));      // false`,
      },

      {
        name: 'Anagram Check',
        body: `Two strings are anagrams if they have the exact same characters with same frequencies.
Method 1: Sort both and compare → O(n log n).
Method 2: Frequency map comparison → O(n), preferred.

Edge Case:
  Different lengths → immediately not an anagram, skip map building.
  Case sensitivity and spaces: "Listen" and "silent" are anagrams only after lowercasing.`,
        code: `// Using sort
boolean isAnagram(String s1, String s2) {
    if (s1.length() != s2.length()) return false;
    char[] a = s1.toCharArray(); char[] b = s2.toCharArray();
    Arrays.sort(a); Arrays.sort(b);
    return Arrays.equals(a, b);
}

// Manual frequency map
boolean isAnagramManual(String s1, String s2) {
    if (s1.length() != s2.length()) return false;
    int[] freq = new int[26];
    for (char ch : s1.toCharArray()) freq[ch - 'a']++;
    for (char ch : s2.toCharArray()) {
        if (--freq[ch - 'a'] < 0) return false;
    }
    return true;
}`,
      },

      {
        name: 'Frequency Count',
        body: `Count occurrences of each character using a hash map or an array of size 26 (for lowercase letters).
O(n) time, O(1) space (since at most 26 letters).

Edge Case:
  If string contains digits/symbols, use a full hash map instead of size-26 array.
  Unicode strings: use hash map — the 26-array trick only works for ASCII lowercase.`,
        code: `// Using HashMap
Map<Character, Integer> freqCount(String s) {
    Map<Character, Integer> freq = new HashMap<>();
    for (char ch : s.toCharArray()) {
        freq.put(ch, freq.getOrDefault(ch, 0) + 1);
    }
    return freq;
}

// Using array (lowercase ASCII only)
int[] freqArray(String s) {
    int[] count = new int[26];
    for (char ch : s.toCharArray()) count[ch - 'a']++;
    return count;
}`,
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
          code: `int lengthOfLongestSubstring(String s) {
    Set<Character> seen = new HashSet<>();
    int l = 0, maxLen = 0;
    for (int r = 0; r < s.length(); r++) {
        while (seen.contains(s.charAt(r))) {
            seen.remove(s.charAt(l++));
        }
        seen.add(s.charAt(r));
        maxLen = Math.max(maxLen, r - l + 1);
    }
    return maxLen;
}`,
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
        code: `class Node {
    int data;
    Node next;
    Node(int data) { this.data = data; this.next = null; }
}

class DoublyNode {
    int data;
    DoublyNode next, prev;
    DoublyNode(int data) { this.data = data; }
}`,
      },

      {
        name: 'Traversal',
        body: `Start at head. Visit each node by following next pointers until None. O(n).

Edge Case:
  Empty list (head is None) → nothing to traverse. Always check before dereferencing.`,
        code: `void traverse(Node head) {
    Node current = head;
    while (current != null) {
        System.out.println(current.data);
        current = current.next;
    }
}`,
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
        code: `Node insertAtStart(Node head, int val) {
    Node newNode = new Node(val);
    newNode.next = head;
    return newNode;    // new head
}`,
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
        code: `Node insertAtEnd(Node head, int val) {
    Node newNode = new Node(val);
    if (head == null) return newNode;    // list was empty
    Node current = head;
    while (current.next != null) current = current.next;
    current.next = newNode;
    return head;
}`,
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
        code: `void insertAfter(Node head, int k, int val) {
    Node current = head;
    for (int i = 0; i < k; i++) {
        if (current == null) throw new IndexOutOfBoundsException("k out of range");
        current = current.next;
    }
    Node newNode = new Node(val);
    newNode.next = current.next;    // FIRST
    current.next = newNode;         // SECOND
}`,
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
        code: `Node deleteAtStart(Node head) {
    if (head == null) return null;
    return head.next;    // new head
}`,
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
        code: `Node deleteAtEnd(Node head) {
    if (head == null || head.next == null) return null;
    Node current = head;
    while (current.next.next != null) current = current.next;
    current.next = null;
    return head;
}`,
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
        code: `Node deleteAt(Node head, int k) {
    if (k == 0) return head.next;
    Node current = head;
    for (int i = 0; i < k - 1; i++) {
        if (current.next == null) throw new IndexOutOfBoundsException("k out of range");
        current = current.next;
    }
    if (current.next != null) current.next = current.next.next;
    return head;
}`,
      },

      {
        name: 'Search',
        body: `Traverse from head comparing each node's data to target. O(n).
No binary search possible — no random access, no index jumping.

Edge Case:
  Empty list → return -1 immediately.
  Duplicates → returns index of FIRST occurrence.`,
        code: `int search(Node head, int target) {
    Node current = head;
    int index = 0;
    while (current != null) {
        if (current.data == target) return index;
        current = current.next;
        index++;
    }
    return -1;    // not found
}`,
      },

      {
        name: 'Replace (Update) by Position',
        body: `Traverse to position k, update data. O(k).
There is no direct index access — must walk the list.`,
        code: `void replaceAt(Node head, int k, int val) {
    Node current = head;
    for (int i = 0; i < k; i++) {
        if (current == null) throw new IndexOutOfBoundsException("k out of range");
        current = current.next;
    }
    if (current != null) current.data = val;
}`,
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
        code: `Node reverse(Node head) {
    Node prev = null, current = head;
    while (current != null) {
        Node nextNode = current.next;    // save next
        current.next = prev;             // reverse link
        prev = current;                  // move prev
        current = nextNode;              // move current
    }
    return prev;    // new head
}`,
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
        code: `boolean hasCycle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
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
          code: `Node findMiddle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`,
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
        code: `// Using Deque as stack (preferred over Stack class)
Deque<Integer> stack = new ArrayDeque<>();
stack.push(10);    // push 10
stack.push(20);    // push 20
stack.push(30);    // push 30
// top = 30`,
      },

      {
        name: 'Pop (Delete from Top)',
        body: `Remove and return top element. O(1).

Edge Case:
  Stack underflow: popping from empty stack → raises IndexError (Python) or needs manual check.
  Always check: if not stack before calling pop.`,
        code: `if (!stack.isEmpty()) {
    int val = stack.pop();    // removes and returns top → 30
} else {
    throw new RuntimeException("Stack underflow");
}`,
      },

      {
        name: 'Peek / Top',
        body: `View the top element WITHOUT removing it. O(1).

Edge Case:
  Peeking at empty stack → handle with None return or exception.`,
        code: `int peek(Deque<Integer> stack) {
    if (stack.isEmpty()) return -1;
    return stack.peek();    // top element
}`,
      },

      {
        name: 'Search in Stack',
        body: `Stack does NOT support direct search. To search, pop elements one by one, compare, then push back. O(n).
This destroys and recreates the stack — only use when necessary.
Better approach: use an additional stack to temporarily hold popped elements.`,
        code: `int searchStack(Deque<Integer> stack, int target) {
    Deque<Integer> temp = new ArrayDeque<>();
    int found = -1, pos = 0;
    while (!stack.isEmpty()) {
        int val = stack.pop();
        if (val == target) found = pos;
        temp.push(val);
        pos++;
    }
    while (!temp.isEmpty()) stack.push(temp.pop());    // restore
    return found;
}`,
      },

      {
        name: 'Balanced Parentheses',
        body: `Classic stack application. For every closing bracket, check if matching open bracket is on top.

Edge Case:
  String starting with closing bracket → stack is empty at first pop → invalid.
  All open brackets with no closing → stack non-empty at end → invalid.`,
        code: `boolean isBalanced(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char ch : s.toCharArray()) {
        if (ch == '(' || ch == '[' || ch == '{') {
            stack.push(ch);
        } else if (ch == ')' || ch == ']' || ch == '}') {
            if (stack.isEmpty()) return false;
            char top = stack.pop();
            if ((ch == ')' && top != '(') ||
                (ch == ']' && top != '[') ||
                (ch == '}' && top != '{')) return false;
        }
    }
    return stack.isEmpty();
}`,
      },

      {
        name: 'Infix to Postfix',
        body: `Operators are stored in a stack. Operands go directly to output.
When operator arrives: pop stack operators of >= precedence to output first.

Edge Case:
  Parentheses: push '(' on stack. When ')' encountered, pop until '(' — don't output the brackets themselves.`,
        code: `String infixToPostfix(String expr) {
    Map<Character, Integer> prec = Map.of('+',1, '-',1, '*',2, '/',2, '^',3);
    Deque<Character> stack = new ArrayDeque<>();
    StringBuilder output = new StringBuilder();
    for (char ch : expr.toCharArray()) {
        if (Character.isLetterOrDigit(ch)) {
            output.append(ch);
        } else if (ch == '(') {
            stack.push(ch);
        } else if (ch == ')') {
            while (!stack.isEmpty() && stack.peek() != '(')
                output.append(stack.pop());
            stack.pop();    // remove '('
        } else {
            while (!stack.isEmpty() && stack.peek() != '(' &&
                   prec.getOrDefault(stack.peek(),0) >= prec.getOrDefault(ch,0))
                output.append(stack.pop());
            stack.push(ch);
        }
    }
    while (!stack.isEmpty()) output.append(stack.pop());
    return output.toString();
}
// infixToPostfix("a+b*c") → "abc*+"`,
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
        code: `Queue<Integer> queue = new LinkedList<>();
queue.offer(10);    // enqueue → rear
queue.offer(20);
queue.offer(30);`,
      },

      {
        name: 'Dequeue (Delete from Front)',
        body: `Remove and return front element. O(1) with deque or linked list.
Array-based naive: shifting all elements left → O(n). Use circular buffer instead.

Edge Case:
  Empty queue → raises IndexError. Always check before dequeue.`,
        code: `if (!queue.isEmpty()) {
    int val = queue.poll();    // dequeue → front → 10
} else {
    throw new RuntimeException("Queue is empty");
}`,
      },

      {
        name: 'Peek (Front)',
        body: `View front element without removing it. O(1).`,
        code: `int peekQueue(Queue<Integer> queue) {
    if (queue.isEmpty()) return -1;
    return queue.peek();    // front element
}`,
      },

      {
        name: 'Search in Queue',
        body: `No direct access. Dequeue each element, compare, enqueue to temporary queue, then restore. O(n).
Like stack search — searching a queue is expensive; use when unavoidable.`,
        code: `boolean searchQueue(Queue<Integer> queue, int target) {
    Queue<Integer> temp = new LinkedList<>();
    boolean found = false;
    while (!queue.isEmpty()) {
        int val = queue.poll();
        if (val == target) found = true;
        temp.offer(val);
    }
    while (!temp.isEmpty()) queue.offer(temp.poll());    // restore
    return found;
}`,
      },

      {
        name: 'Circular Queue',
        body: `Fixed-size array queue. Instead of shifting, use front and rear pointers with modulo arithmetic.
  rear = (rear + 1) % capacity
  front = (front + 1) % capacity

Edge Case:
  Full: (rear + 1) % capacity == front → queue is full.
  Empty: front == rear.`,
        code: `class CircularQueue {
    int[] q;
    int front, rear, cap;

    CircularQueue(int cap) {
        this.q = new int[cap];
        this.front = this.rear = 0;
        this.cap = cap;
    }

    void enqueue(int val) {
        if ((rear + 1) % cap == front) throw new RuntimeException("Full");
        q[rear] = val;
        rear = (rear + 1) % cap;
    }

    int dequeue() {
        if (front == rear) throw new RuntimeException("Empty");
        int val = q[front];
        front = (front + 1) % cap;
        return val;
    }
}`,
      },

      {
        name: 'Deque (Double Ended Queue)',
        body: `Both insertion and deletion at BOTH ends. O(1) each.
Python's collections.deque is a doubly linked list internally.

Use cases:
  - Sliding window maximum
  - Palindrome check
  - Undo/redo with limited history`,
        code: `Deque<Integer> dq = new ArrayDeque<>();
dq.offerLast(10);     // add rear
dq.offerFirst(5);     // add front
dq.pollLast();        // remove rear
dq.pollFirst();       // remove front`,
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
        code: `// Insert
Map<String, Integer> freq = new HashMap<>();
freq.put("apple", 1);
freq.put("banana", 2);

// Safe insert (count pattern)
freq.put("apple", freq.getOrDefault("apple", 0) + 1);`,
      },

      {
        name: 'Delete from HashMap',
        body: `Remove key-value pair. O(1) average.

Edge Case:
  Deleting a key that does not exist → KeyError in Python. Use pop(key, None) for safe deletion.`,
        code: `Map<String, Integer> freq = new HashMap<>();
freq.put("apple", 3); freq.put("banana", 1);
freq.remove("apple");     // no error if missing in Java
freq.remove("banana");`,
      },

      {
        name: 'Search (Lookup)',
        body: `Check if key exists, or retrieve its value. O(1) average.

Edge Case:
  Accessing a missing key with d[key] → KeyError.
  Use d.get(key) or the 'in' operator for safe access.`,
        code: `Map<String, Integer> freq = new HashMap<>();
freq.put("apple", 3); freq.put("banana", 1);

// Check existence
System.out.println(freq.containsKey("apple"));    // true
System.out.println(freq.containsKey("cat"));      // false

// Safe retrieval
System.out.println(freq.getOrDefault("apple", 0));    // 3
System.out.println(freq.getOrDefault("cat", 0));      // 0`,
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
        code: `Map<Integer, Integer> frequencyMap(int[] arr) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : arr) {
        freq.put(x, freq.getOrDefault(x, 0) + 1);
    }
    return freq;
}
// [1,2,2,3,3,3] → {1:1, 2:2, 3:3}`,
      },

      {
        name: 'HashSet — Membership Check',
        body: `A set stores unique keys with O(1) add, remove, and lookup.
Used for: deduplication, seen-elements tracking, two-sum lookup.

Edge Case:
  Sets are unordered — do not rely on insertion order for iteration (Python 3.7+ dicts maintain order, but sets do not).`,
        code: `Set<Integer> seen = new HashSet<>();
int[] arr = {1, 2, 3, 2, 4, 1};

for (int x : arr) {
    if (seen.contains(x)) {
        System.out.println(x + " is duplicate");
    } else {
        seen.add(x);
    }
}`,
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
          code: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (seen.containsKey(complement))
            return new int[]{seen.get(complement), i};
        seen.put(nums[i], i);
    }
    return new int[]{};
}`,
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
        code: `class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}`,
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
        code: `void inorder(TreeNode root, List<Integer> res) {
    if (root == null) return;
    inorder(root.left, res); res.add(root.val); inorder(root.right, res);
}

void preorder(TreeNode root, List<Integer> res) {
    if (root == null) return;
    res.add(root.val); preorder(root.left, res); preorder(root.right, res);
}

void postorder(TreeNode root, List<Integer> res) {
    if (root == null) return;
    postorder(root.left, res); postorder(root.right, res); res.add(root.val);
}

List<Integer> levelOrder(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    while (!queue.isEmpty()) {
        TreeNode node = queue.poll();
        result.add(node.val);
        if (node.left != null)  queue.offer(node.left);
        if (node.right != null) queue.offer(node.right);
    }
    return result;
}`,
      },

      {
        name: 'Insert into Binary Tree (Level Order)',
        body: `BFS to find first node with a missing child. Insert there. O(n).
This maintains a complete binary tree structure.

Edge Case:
  Empty tree: new node becomes root.`,
        code: `TreeNode insertBT(TreeNode root, int val) {
    TreeNode newNode = new TreeNode(val);
    if (root == null) return newNode;
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    while (!queue.isEmpty()) {
        TreeNode node = queue.poll();
        if (node.left == null)  { node.left  = newNode; return root; }
        else queue.offer(node.left);
        if (node.right == null) { node.right = newNode; return root; }
        else queue.offer(node.right);
    }
    return root;
}`,
      },

      {
        name: 'Search in Binary Tree',
        body: `General binary tree has no ordering → must check all nodes. O(n).
Use any traversal (DFS or BFS) to search.

Edge Case:
  Empty tree → return False immediately.
  Value exists multiple times → returns True at first match.`,
        code: `boolean searchBT(TreeNode root, int target) {
    if (root == null) return false;
    if (root.val == target) return true;
    return searchBT(root.left, target) || searchBT(root.right, target);
}`,
      },

      {
        name: 'Height of Binary Tree',
        body: `Height = 1 + max(height of left subtree, height of right subtree).
Recursive. O(n).

Edge Case:
  Empty tree: height = 0 (or -1 in some definitions). Be consistent in your definition.`,
        code: `int height(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(height(root.left), height(root.right));
}`,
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
        code: `TreeNode bstInsert(TreeNode root, int val) {
    if (root == null) return new TreeNode(val);
    if (val < root.val)      root.left  = bstInsert(root.left, val);
    else if (val > root.val) root.right = bstInsert(root.right, val);
    // val == root.val: duplicate, ignore
    return root;
}`,
      },

      {
        name: 'BST Search',
        body: `Compare target with current node. Go left if smaller, right if larger.
O(h). No need to visit all nodes — prunes half the tree each step in a balanced BST.

Edge Case:
  Empty tree → return False.
  Target equals root → return True immediately.`,
        code: `boolean bstSearch(TreeNode root, int target) {
    if (root == null) return false;
    if (root.val == target) return true;
    if (target < root.val) return bstSearch(root.left, target);
    return bstSearch(root.right, target);
}`,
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
        code: `TreeNode bstDelete(TreeNode root, int val) {
    if (root == null) return null;
    if (val < root.val)      root.left  = bstDelete(root.left, val);
    else if (val > root.val) root.right = bstDelete(root.right, val);
    else {
        if (root.left == null)  return root.right;    // case 1 & 2
        if (root.right == null) return root.left;     // case 2
        // case 3: find inorder successor
        TreeNode successor = root.right;
        while (successor.left != null) successor = successor.left;
        root.val = successor.val;
        root.right = bstDelete(root.right, successor.val);
    }
    return root;
}`,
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
        code: `// Java PriorityQueue is a MIN HEAP by default
PriorityQueue<Integer> heap = new PriorityQueue<>();
heap.offer(5);
heap.offer(2);
heap.offer(8);
heap.offer(1);

System.out.println(heap.peek());   // 1 — minimum
System.out.println(heap.poll());   // 1 — remove minimum

// Max heap: reverse order
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
maxHeap.offer(5);
maxHeap.offer(2);
System.out.println(maxHeap.peek());    // 5 — max element`,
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
        code: `class TrieNode {
    Map<Character, TrieNode> children = new HashMap<>();
    boolean isEnd = false;
}

class Trie {
    TrieNode root = new TrieNode();

    void insert(String word) {
        TrieNode node = root;
        for (char ch : word.toCharArray()) {
            node.children.putIfAbsent(ch, new TrieNode());
            node = node.children.get(ch);
        }
        node.isEnd = true;
    }

    boolean search(String word) {
        TrieNode node = root;
        for (char ch : word.toCharArray()) {
            if (!node.children.containsKey(ch)) return false;
            node = node.children.get(ch);
        }
        return node.isEnd;
    }

    boolean startsWith(String prefix) {
        TrieNode node = root;
        for (char ch : prefix.toCharArray()) {
            if (!node.children.containsKey(ch)) return false;
            node = node.children.get(ch);
        }
        return true;
    }
}`,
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
          code: `TreeNode lcaBST(TreeNode root, TreeNode p, TreeNode q) {
    if (p.val < root.val && q.val < root.val)
        return lcaBST(root.left, p, q);
    if (p.val > root.val && q.val > root.val)
        return lcaBST(root.right, p, q);
    return root;
}`,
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
          code: `boolean isBalanced(TreeNode root) {
    return check(root) != -1;
}

int check(TreeNode node) {
    if (node == null) return 0;
    int left = check(node.left);
    if (left == -1) return -1;
    int right = check(node.right);
    if (right == -1) return -1;
    if (Math.abs(left - right) > 1) return -1;
    return 1 + Math.max(left, right);
}`,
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
        code: `int V = 4;
int[][] matrix = new int[V][V];

void addEdge(int u, int v) {    // undirected
    matrix[u][v] = 1;
    matrix[v][u] = 1;
}

boolean hasEdge(int u, int v) {
    return matrix[u][v] == 1;    // O(1)
}`,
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
        code: `Map<Integer, List<Integer>> adj = new HashMap<>();

void addEdge(int u, int v) {    // undirected
    adj.computeIfAbsent(u, k -> new ArrayList<>()).add(v);
    adj.computeIfAbsent(v, k -> new ArrayList<>()).add(u);
}

void addDirectedEdge(int u, int v) {
    adj.computeIfAbsent(u, k -> new ArrayList<>()).add(v);
}

// Weighted graph — store int[] {neighbor, weight}
Map<Integer, List<int[]>> adjW = new HashMap<>();
void addWeightedEdge(int u, int v, int w) {
    adjW.computeIfAbsent(u, k -> new ArrayList<>()).add(new int[]{v, w});
    adjW.computeIfAbsent(v, k -> new ArrayList<>()).add(new int[]{u, w});
}`,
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
        code: `// Edge list for weighted graph — store as int[][]{u, v, weight}
int[][] edges = {
    {0, 1, 4},    // u=0, v=1, weight=4
    {0, 2, 1},
    {1, 3, 2},
    {2, 3, 5},
};

// Sort by weight (for Kruskal)
Arrays.sort(edges, (a, b) -> a[2] - b[2]);`,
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
          code: `Map<Integer, List<Integer>> buildGraph(int n, int[][] edgeList) {
    Map<Integer, List<Integer>> adj = new HashMap<>();
    for (int[] e : edgeList) {
        adj.computeIfAbsent(e[0], k -> new ArrayList<>()).add(e[1]);
        adj.computeIfAbsent(e[1], k -> new ArrayList<>()).add(e[0]);    // omit for directed
    }
    return adj;
}

int[][] edges = {{0,1},{0,2},{1,3},{2,3}};
Map<Integer, List<Integer>> graph = buildGraph(4, edges);
// graph.get(0) = [1, 2]
// graph.get(1) = [0, 3]`,
          answer: 'Adjacency list built in O(V + E)',
        },
      },
    ],
  },
  
};