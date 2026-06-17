export const DSA_CONTENT = {

  // ============================================================
  // 1. ARRAYS
  // ============================================================
  arrays: {
    title: 'Arrays',
    why: 'Arrays are the most fundamental data structure. Almost every algorithm starts here. Mastering arrays gives you a strong foundation for everything else — strings, sorting, searching, and more.',
    concepts: [
      {
        name: 'What is an Array?',
        body: `An array is a collection of elements stored in a continuous block of memory.
Every element is of the same type and can be accessed instantly using its index (position number).

Real-world analogy:
  Think of a row of lockers in a school hallway.
  Each locker has a number (index), and you can go directly to locker 5 without opening 1, 2, 3, or 4.

Key properties:
  • Fixed size (in most languages)
  • Index starts at 0
  • All elements must be the same data type
  • Random access — any element in O(1) time

When to USE arrays:
  ✓ You know the size in advance
  ✓ You need fast access by position
  ✓ You're storing a sequence of similar items

When NOT to use arrays:
  ✗ You frequently insert/delete in the middle
  ✗ You don't know the size ahead of time (use ArrayList)`,
        ascii: `Index:   0    1    2    3    4
       +----+----+----+----+----+
Array: | 10 | 20 | 30 | 40 | 50 |
       +----+----+----+----+----+
         ↑                   ↑
       first               last
       (index 0)         (index 4)`,
      },
      {
        name: 'How it is stored in memory',
        body: `Arrays are stored as one continuous block in memory.
If an int takes 4 bytes and the array starts at address 1000:

  arr[0] → address 1000
  arr[1] → address 1004
  arr[2] → address 1008
  ...

This is why random access is O(1): the CPU can calculate the address directly.
  Address of arr[i] = base_address + (i × element_size)`,
        ascii: `Memory addresses (int array, 4 bytes each):

 Addr  1000  1004  1008  1012  1016
      +-----+-----+-----+-----+-----+
      |  10 |  20 |  30 |  40 |  50 |
      +-----+-----+-----+-----+-----+
      arr[0] arr[1] arr[2] arr[3] arr[4]

Formula: address(arr[i]) = 1000 + i * 4`,
      },
      {
        name: 'Operation: Traversal',
        body: `Goal: Visit every element in the array one by one, from start to end.

How it works:
  1. Start at index 0
  2. Process the element at the current index
  3. Move to the next index (i++)
  4. Repeat until you pass the last index

Edge cases:
  • Empty array → loop never runs, nothing to print
  • Single element → loop runs once

Time:  O(n) — must visit every element
Space: O(1) — no extra memory needed`,
        ascii: `Array: [10, 20, 30, 40, 50]

Step 1: i=0 → print 10
Step 2: i=1 → print 20
Step 3: i=2 → print 30
Step 4: i=3 → print 40
Step 5: i=4 → print 50
Step 6: i=5 → stop (i >= length)`,
        code: `int[] arr = {10, 20, 30, 40, 50};

// Traverse and print each element
for (int i = 0; i < arr.length; i++) {
    System.out.println(arr[i]);
}

// Enhanced for-loop (same result)
for (int val : arr) {
    System.out.println(val);
}`,
      },
      {
        name: 'Operation: Access by Index',
        body: `Goal: Get or set the value at a specific position.

How it works:
  1. The CPU computes: base_address + index * element_size
  2. Reads/writes directly at that memory address
  3. Done in a single step — no searching needed

Edge cases:
  • Negative index → ArrayIndexOutOfBoundsException
  • Index >= length → ArrayIndexOutOfBoundsException

Example:
  arr = [10, 20, 30, 40, 50]
  arr[2] → 30   (read)
  arr[2] = 99   → array becomes [10, 20, 99, 40, 50]  (write)

Time:  O(1) — direct memory access
Space: O(1)`,
        ascii: `Before: [10, 20, 30, 40, 50]
                       ↑
                    arr[2] = 30

After write arr[2] = 99:
        [10, 20, 99, 40, 50]
                ↑
            updated!`,
        code: `int[] arr = {10, 20, 30, 40, 50};

// Read
int val = arr[2];       // val = 30
System.out.println(val);

// Write / Update
arr[2] = 99;
System.out.println(arr[2]);  // prints 99

// Safe access with bounds check
int index = 10;
if (index >= 0 && index < arr.length) {
    System.out.println(arr[index]);
} else {
    System.out.println("Index out of range!");
}`,
      },
      {
        name: 'Operation: Linear Search',
        body: `Goal: Find whether a value exists in the array and return its index.

How it works:
  1. Start at index 0
  2. Compare current element with the target
  3. If match → return the index
  4. If no match → move to next index
  5. If you reach the end without finding → return -1

Edge cases:
  • Empty array → return -1 immediately
  • Target not in array → return -1
  • Duplicate values → returns the FIRST occurrence

Example:
  arr = [10, 20, 30, 40, 50],  target = 30
  Check 10 → no
  Check 20 → no
  Check 30 → YES! Return index 2

Time:  O(n) worst case (target at end or not found)
       O(1) best case (target at index 0)
Space: O(1)`,
        ascii: `Array: [10, 20, 30, 40, 50]   target = 30

i=0: arr[0]=10  30? NO →
i=1: arr[1]=20  30? NO →
i=2: arr[2]=30  30? YES ✓ return 2`,
        code: `int[] arr = {10, 20, 30, 40, 50};
int target = 30;
int result = -1;

for (int i = 0; i < arr.length; i++) {
    if (arr[i] == target) {
        result = i;
        break; // found — stop searching
    }
}

if (result != -1) {
    System.out.println("Found at index: " + result);
} else {
    System.out.println("Not found");
}`,
      },
      {
        name: 'Operation: Binary Search',
        body: `Goal: Find a target value in a SORTED array much faster than linear search.

IMPORTANT: Array must be sorted before you can use binary search!

How it works:
  1. Set left = 0, right = last index
  2. Find the middle: mid = (left + right) / 2
  3. Compare arr[mid] with target:
     • If arr[mid] == target → found! return mid
     • If arr[mid] < target  → target must be in RIGHT half → left = mid + 1
     • If arr[mid] > target  → target must be in LEFT half  → right = mid - 1
  4. Repeat until found or left > right (not found)

Why it's fast: Each step cuts the remaining search space in HALF.
  1000 elements → at most 10 comparisons (log₂ 1000 ≈ 10)

Edge cases:
  • Empty array → return -1
  • Single element → check it once
  • Target smaller than smallest / larger than largest → return -1

Time:  O(log n)
Space: O(1)`,
        ascii: `Sorted array: [10, 20, 30, 40, 50, 60, 70]  target = 50

Step 1: left=0, right=6, mid=3 → arr[3]=40
        40 < 50, so target is in RIGHT half
        left = 4

Step 2: left=4, right=6, mid=5 → arr[5]=60
        60 > 50, so target is in LEFT half
        right = 4

Step 3: left=4, right=4, mid=4 → arr[4]=50
        50 == 50  ✓  Found at index 4!`,
        code: `int[] arr = {10, 20, 30, 40, 50, 60, 70};
int target = 50;
int left = 0, right = arr.length - 1;
int result = -1;

while (left <= right) {
    int mid = left + (right - left) / 2; // avoids overflow

    if (arr[mid] == target) {
        result = mid;
        break;
    } else if (arr[mid] < target) {
        left = mid + 1;  // go right
    } else {
        right = mid - 1; // go left
    }
}

System.out.println(result != -1 ? "Found at: " + result : "Not found");`,
      },
      {
        name: 'Operation: Insert at Beginning',
        body: `Goal: Add a new value at index 0, shifting everything right.

How it works:
  1. Start from the last element
  2. Shift each element one position to the right
  3. Set arr[0] = new value

Important: Arrays have fixed size. You need a larger array or an ArrayList.
If the array is already full, this operation cannot be done without resizing.

Edge cases:
  • Full array → need to create a new larger array
  • Empty array → just set arr[0]

Example:
  Before: [10, 20, 30, __, __]  (size 5, 3 used)
  Insert 5 at beginning
  After:  [ 5, 10, 20, 30, __]

Time:  O(n) — must shift all n elements
Space: O(1) — in-place`,
        ascii: `Before: [10, 20, 30, __, __]
         ↑
    shift right to make room at index 0

Shift: [10, 20, 30, 30, __]  ← copy arr[2] to arr[3]
       [10, 20, 20, 30, __]  ← copy arr[1] to arr[2]
       [10, 10, 20, 30, __]  ← copy arr[0] to arr[1]

Insert: [ 5, 10, 20, 30, __]  ← set arr[0] = 5`,
        code: `int[] arr = {10, 20, 30, 0, 0}; // extra space at end
int n = 3;    // current number of elements
int newVal = 5;

// Shift all elements right by 1
for (int i = n - 1; i >= 0; i--) {
    arr[i + 1] = arr[i];
}
arr[0] = newVal;
n++;

// Print result
for (int i = 0; i < n; i++) {
    System.out.print(arr[i] + " "); // 5 10 20 30
}`,
      },
      {
        name: 'Operation: Insert at Middle',
        body: `Goal: Add a new value at a specific index, shifting elements right from that position.

How it works:
  1. Shift all elements from the target index onward, one step to the right (start from the end)
  2. Set arr[pos] = new value

Edge cases:
  • pos == 0 → same as Insert at Beginning
  • pos == n → same as Insert at End
  • pos out of bounds → error

Example:
  arr = [10, 20, 30, 40, __], insert 99 at index 2
  Before: [10, 20, 30, 40, __]
  After:  [10, 20, 99, 30, 40]

Time:  O(n) — shifting up to n elements
Space: O(1)`,
        ascii: `Before: [10, 20, 30, 40, __]  insert 99 at index 2

Shift from index 2 rightward:
  arr[4] = arr[3] = 40
  arr[3] = arr[2] = 30

After shift: [10, 20, 30, 30, 40]
Insert:      [10, 20, 99, 30, 40]  ✓`,
        code: `int[] arr = {10, 20, 30, 40, 0}; // extra space
int n = 4;
int pos = 2;
int newVal = 99;

// Shift elements right from pos to end
for (int i = n - 1; i >= pos; i--) {
    arr[i + 1] = arr[i];
}
arr[pos] = newVal;
n++;

for (int i = 0; i < n; i++) {
    System.out.print(arr[i] + " "); // 10 20 99 30 40
}`,
      },
      {
        name: 'Operation: Insert at End',
        body: `Goal: Add a new value after the last element.

How it works:
  1. Check if there is space (n < arr.length)
  2. Set arr[n] = new value
  3. Increment n

This is the CHEAPEST insert — no shifting needed.

Edge cases:
  • Array full (n == arr.length) → cannot insert, need resize

Example:
  arr = [10, 20, 30, __], n = 3
  Insert 40 → arr = [10, 20, 30, 40], n = 4

Time:  O(1) — direct placement
Space: O(1)`,
        ascii: `Before: [10, 20, 30, __]   n=3
                          ↑
                     arr[3] is free

Insert 40:
After:  [10, 20, 30, 40]   n=4`,
        code: `int[] arr = new int[10];
arr[0] = 10; arr[1] = 20; arr[2] = 30;
int n = 3;

// Insert at end
if (n < arr.length) {
    arr[n] = 40;
    n++;
}

for (int i = 0; i < n; i++) {
    System.out.print(arr[i] + " "); // 10 20 30 40
}`,
      },
      {
        name: 'Operation: Delete at Beginning',
        body: `Goal: Remove the first element by shifting everything left.

How it works:
  1. Start from index 1
  2. Copy each element one position to the LEFT
  3. Decrement n (logical size)
  (The last slot still has the old value but we ignore it)

Edge cases:
  • Empty array → nothing to delete
  • Single element → just decrement n

Time:  O(n) — must shift all elements
Space: O(1)`,
        ascii: `Before: [10, 20, 30, 40]   n=4

Delete index 0 (value 10):
  arr[0] = arr[1] = 20
  arr[1] = arr[2] = 30
  arr[2] = arr[3] = 40

After: [20, 30, 40, 40]   n=3
        (last slot ignored)`,
        code: `int[] arr = {10, 20, 30, 40};
int n = 4;

// Shift everything left
for (int i = 0; i < n - 1; i++) {
    arr[i] = arr[i + 1];
}
n--;

for (int i = 0; i < n; i++) {
    System.out.print(arr[i] + " "); // 20 30 40
}`,
      },
      {
        name: 'Operation: Delete at Middle',
        body: `Goal: Remove the element at a specific index, shifting elements left.

How it works:
  1. Starting from the target index, copy each next element one position left
  2. Decrement n

Edge cases:
  • pos == 0 → same as Delete at Beginning
  • pos == n-1 → same as Delete at End
  • Invalid pos → check bounds first

Time:  O(n)
Space: O(1)`,
        ascii: `Before: [10, 20, 30, 40, 50]  delete at index 2 (value 30)

Shift left from index 2:
  arr[2] = arr[3] = 40
  arr[3] = arr[4] = 50

After: [10, 20, 40, 50, 50]  n=4
        (last slot ignored)`,
        code: `int[] arr = {10, 20, 30, 40, 50};
int n = 5;
int pos = 2;

for (int i = pos; i < n - 1; i++) {
    arr[i] = arr[i + 1];
}
n--;

for (int i = 0; i < n; i++) {
    System.out.print(arr[i] + " "); // 10 20 40 50
}`,
      },
      {
        name: 'Operation: Delete at End',
        body: `Goal: Remove the last element.

How it works:
  Simply decrement n. The last value stays in memory but is logically removed.
  No shifting needed — this is the cheapest delete.

Edge cases:
  • Empty array (n == 0) → cannot delete

Time:  O(1)
Space: O(1)`,
        ascii: `Before: [10, 20, 30, 40]   n=4

Delete last: just decrement n

After:  [10, 20, 30, 40]   n=3
                      ↑
              ignored (logically removed)`,
        code: `int[] arr = {10, 20, 30, 40};
int n = 4;

if (n > 0) {
    n--; // logical deletion
}

for (int i = 0; i < n; i++) {
    System.out.print(arr[i] + " "); // 10 20 30
}`,
      },
      {
        name: 'Operation: Update',
        body: `Goal: Change the value at a given index.

How it works:
  1. Validate the index is within bounds
  2. Set arr[index] = new value

Time:  O(1) — direct access
Space: O(1)`,
        ascii: `Before: [10, 20, 30, 40, 50]

Update index 3 to 99:
After:  [10, 20, 30, 99, 50]
                    ↑
               changed!`,
        code: `int[] arr = {10, 20, 30, 40, 50};
int index = 3;
int newVal = 99;

if (index >= 0 && index < arr.length) {
    arr[index] = newVal;
} else {
    System.out.println("Invalid index");
}

System.out.println(arr[3]); // 99`,
      },
      {
        name: 'Operation: Reverse',
        body: `Goal: Reverse the order of elements in the array.

How it works:
  Use two pointers — one at the start, one at the end.
  Swap them and move inward until they meet in the middle.

  1. left = 0, right = n - 1
  2. Swap arr[left] and arr[right]
  3. left++, right--
  4. Stop when left >= right

Edge cases:
  • Empty array → nothing to do
  • Single element → already reversed
  • Even/Odd length → both work the same way

Time:  O(n)
Space: O(1) — in-place`,
        ascii: `Before: [10, 20, 30, 40, 50]
         ↑               ↑
        left            right

Step 1: swap(10,50) → [50, 20, 30, 40, 10]
            ↑           ↑
Step 2: swap(20,40) → [50, 40, 30, 20, 10]
                  ↑↑
Step 3: left>=right, stop

After:  [50, 40, 30, 20, 10]`,
        code: `int[] arr = {10, 20, 30, 40, 50};
int left = 0, right = arr.length - 1;

while (left < right) {
    int temp = arr[left];
    arr[left]  = arr[right];
    arr[right] = temp;
    left++;
    right--;
}

for (int val : arr) {
    System.out.print(val + " "); // 50 40 30 20 10
}`,
      },
      {
        name: 'Operation: Merge Two Arrays',
        body: `Goal: Combine two arrays into one new array containing all elements.

How it works:
  1. Create a new array of size = len(a) + len(b)
  2. Copy all elements of array a into new array
  3. Copy all elements of array b right after

Edge cases:
  • One array is empty → result is the other array

Example:
  a = [1, 2, 3], b = [4, 5, 6]
  merged = [1, 2, 3, 4, 5, 6]

Time:  O(n + m) where n = len(a), m = len(b)
Space: O(n + m) — new array`,
        ascii: `a = [1, 2, 3]
b = [4, 5, 6]

merged = [_, _, _, _, _, _]  (size 6)

Copy a: [1, 2, 3, _, _, _]
Copy b: [1, 2, 3, 4, 5, 6]  ✓`,
        code: `int[] a = {1, 2, 3};
int[] b = {4, 5, 6};
int[] merged = new int[a.length + b.length];

// Copy first array
for (int i = 0; i < a.length; i++) {
    merged[i] = a[i];
}

// Copy second array
for (int i = 0; i < b.length; i++) {
    merged[a.length + i] = b[i];
}

for (int val : merged) {
    System.out.print(val + " "); // 1 2 3 4 5 6
}`,
      },
    ],
    formulas: [
      { label: 'Access by index', formula: 'O(1)' },
      { label: 'Linear Search', formula: 'O(n)' },
      { label: 'Binary Search (sorted)', formula: 'O(log n)' },
      { label: 'Insert/Delete at End', formula: 'O(1)' },
      { label: 'Insert/Delete at Beginning or Middle', formula: 'O(n)' },
      { label: 'Traversal', formula: 'O(n)' },
      { label: 'Reverse (in-place)', formula: 'O(n) time, O(1) space' },
      { label: 'Merge two arrays', formula: 'O(n+m) time, O(n+m) space' },
    ],
    freqTypes: [
      {
        type: 'Find max/min in array',
        approach: 'Traverse once, track the running max/min.',
        example: {
          q: 'Find the maximum value in [3, 1, 7, 2, 9, 4]',
          steps: [
            'Start: max = arr[0] = 3',
            'i=1: arr[1]=1  < max → no change',
            'i=2: arr[2]=7  > max → max = 7',
            'i=3: arr[3]=2  < max → no change',
            'i=4: arr[4]=9  > max → max = 9',
            'i=5: arr[5]=4  < max → no change',
          ],
          answer: 'max = 9',
        },
      },
      {
        type: 'Rotate array by k positions',
        approach: 'Reverse the whole array, then reverse first k, then reverse rest.',
        example: {
          q: 'Rotate [1,2,3,4,5] right by 2',
          steps: [
            'Reverse all:    [5,4,3,2,1]',
            'Reverse first 2: [4,5,3,2,1]',
            'Reverse rest:   [4,5,1,2,3]',
          ],
          answer: '[4, 5, 1, 2, 3]',
        },
      },
    ],
  },

  // ============================================================
  // 2. STRINGS
  // ============================================================
  strings: {
    title: 'Strings',
    why: 'Strings are everywhere — file names, URLs, messages, passwords. Most interview problems involve string manipulation. A string is just a character array under the hood.',
    concepts: [
      {
        name: 'What is a String?',
        body: `A string is a sequence of characters. In Java, String is an immutable object — once created, it cannot be changed.

Key properties:
  • Immutable in Java — every "change" creates a new string
  • Indexed like an array (0-based)
  • Stored in a special String Pool in memory
  • Length accessed via .length()

When to USE Strings:
  ✓ Text processing, pattern matching
  ✓ Parsing input, splitting/joining data
  ✓ Representing identifiers or messages

When NOT to use String for heavy mutation:
  ✗ Building strings in loops → use StringBuilder instead`,
        ascii: `String: "hello"

Index:  0   1   2   3   4
       +---+---+---+---+---+
Chars: | h | e | l | l | o |
       +---+---+---+---+---+

s.charAt(0) = 'h'
s.length()  = 5`,
      },
      {
        name: 'Operation: Traversal',
        body: `Goal: Visit each character one by one.

How it works:
  1. Use a for loop with index from 0 to length-1
  2. Access each character with charAt(i) or s.toCharArray()

Edge cases:
  • Empty string → loop never runs
  • Single character → loop runs once

Time:  O(n)
Space: O(1)`,
        ascii: `s = "hello"

i=0 → 'h'
i=1 → 'e'
i=2 → 'l'
i=3 → 'l'
i=4 → 'o'`,
        code: `String s = "hello";

// Using charAt
for (int i = 0; i < s.length(); i++) {
    System.out.print(s.charAt(i) + " ");
}

// Using toCharArray
for (char c : s.toCharArray()) {
    System.out.print(c + " ");
}`,
      },
      {
        name: 'Operation: Search (contains / indexOf)',
        body: `Goal: Find whether a character or substring exists.

How it works:
  • s.indexOf('x') → returns first index of 'x', or -1 if not found
  • s.contains("abc") → returns true/false
  • Manual linear search: loop through and compare

Edge cases:
  • Empty string → indexOf returns -1
  • Target longer than source → not found

Time:  O(n) for linear search, O(n*m) for naive substring search
Space: O(1)`,
        ascii: `s = "placement"   target = 'e'

i=0: 'p' ≠ 'e'
i=1: 'l' ≠ 'e'
i=2: 'a' ≠ 'e'
i=3: 'c' ≠ 'e'
i=4: 'e' = 'e'  ✓  return 4`,
        code: `String s = "placement";

// Built-in
System.out.println(s.indexOf('e'));       // 4
System.out.println(s.contains("place")); // true

// Manual character search
char target = 'e';
int result = -1;
for (int i = 0; i < s.length(); i++) {
    if (s.charAt(i) == target) {
        result = i;
        break;
    }
}
System.out.println("Found at: " + result); // 4`,
      },
      {
        name: 'Operation: Substring',
        body: `Goal: Extract a portion of the string from index start to end (exclusive).

How it works:
  s.substring(start, end) returns characters from index start up to (but not including) end.
  s.substring(start) returns from start to the end of string.

Edge cases:
  • start == end → empty string
  • start or end out of bounds → StringIndexOutOfBoundsException

Time:  O(n) — copies characters
Space: O(n)`,
        ascii: `s = "helloworld"
         0123456789

s.substring(0, 5) → "hello"   (indices 0,1,2,3,4)
s.substring(5)    → "world"   (indices 5,6,7,8,9)
s.substring(2, 7) → "llowo"`,
        code: `String s = "helloworld";

System.out.println(s.substring(0, 5)); // hello
System.out.println(s.substring(5));    // world
System.out.println(s.substring(2, 7)); // llowo`,
      },
      {
        name: 'Operation: Reverse a String',
        body: `Goal: Reverse the characters of a string.

How it works:
  Strings are immutable in Java, so we convert to char array, use two pointers, then build a new string.

  1. Convert to char array
  2. left = 0, right = n - 1
  3. Swap characters at left and right
  4. left++, right--
  5. Convert back to string

Or use StringBuilder.reverse()

Time:  O(n)
Space: O(n) — new array`,
        ascii: `s = "hello"
char[] = ['h','e','l','l','o']
          ↑               ↑

Swap h ↔ o  → ['o','e','l','l','h']
Swap e ↔ l  → ['o','l','l','e','h']
Middle 'l'  → stays

Result: "olleh"`,
        code: `String s = "hello";

// Method 1: StringBuilder
String reversed = new StringBuilder(s).reverse().toString();
System.out.println(reversed); // olleh

// Method 2: Two pointers on char array
char[] arr = s.toCharArray();
int left = 0, right = arr.length - 1;
while (left < right) {
    char temp = arr[left];
    arr[left]  = arr[right];
    arr[right] = temp;
    left++;
    right--;
}
System.out.println(new String(arr)); // olleh`,
      },
      {
        name: 'Operation: Palindrome Check',
        body: `Goal: Check if a string reads the same forward and backward.

How it works:
  Use two pointers — left starts at 0, right starts at end.
  Compare characters. If any pair doesn't match → not a palindrome.
  If all pairs match → palindrome.

Edge cases:
  • Empty string → palindrome
  • Single character → palindrome
  • Case sensitivity: "Racecar" — handle with toLowerCase()

Time:  O(n)
Space: O(1)`,
        ascii: `s = "racecar"
     r a c e c a r
     ↑           ↑
     r == r  ✓

       a c e c a
       ↑       ↑
       a == a  ✓

         c e c
         ↑   ↑
         c == c  ✓

           e
           ↑ (middle, stop)

Result: palindrome ✓`,
        code: `String s = "racecar";
boolean isPalin = true;
int left = 0, right = s.length() - 1;

while (left < right) {
    if (s.charAt(left) != s.charAt(right)) {
        isPalin = false;
        break;
    }
    left++;
    right--;
}
System.out.println(isPalin ? "Palindrome" : "Not a palindrome");`,
      },
      {
        name: 'Operation: Anagram Check',
        body: `Goal: Check if two strings are anagrams — same characters, same frequency, different order.

How it works:
  1. If lengths differ → not anagram
  2. Create a frequency array of size 26 (for a–z)
  3. Increment count for each char in s1
  4. Decrement count for each char in s2
  5. If all counts are 0 → anagram

Edge cases:
  • Different lengths → immediately false
  • Case sensitivity → normalize with toLowerCase()

Time:  O(n)
Space: O(1) — fixed 26-element array`,
        ascii: `s1 = "listen"
s2 = "silent"

freq array (a-z):
After s1: e=1, i=1, l=1, n=1, s=1, t=1
After s2: e=0, i=0, l=0, n=0, s=0, t=0

All zeros → Anagram ✓`,
        code: `String s1 = "listen";
String s2 = "silent";

if (s1.length() != s2.length()) {
    System.out.println("Not anagram");
} else {
    int[] freq = new int[26];
    for (char c : s1.toCharArray()) freq[c - 'a']++;
    for (char c : s2.toCharArray()) freq[c - 'a']--;

    boolean isAnagram = true;
    for (int count : freq) {
        if (count != 0) { isAnagram = false; break; }
    }
    System.out.println(isAnagram ? "Anagram" : "Not anagram");
}`,
      },
      {
        name: 'Operation: Split and Join',
        body: `Goal: Split a string on a delimiter, or join an array of strings.

How it works:
  • split(delimiter) breaks a string into an array of substrings
  • String.join(delimiter, array) joins them back

Time:  O(n)
Space: O(n)`,
        ascii: `s = "apple,banana,cherry"
s.split(",") → ["apple", "banana", "cherry"]

String.join("-", arr) → "apple-banana-cherry"`,
        code: `String s = "apple,banana,cherry";
String[] parts = s.split(",");

for (String part : parts) {
    System.out.println(part); // apple / banana / cherry
}

String joined = String.join(" | ", parts);
System.out.println(joined); // apple | banana | cherry`,
      },
    ],
    formulas: [
      { label: 'Traversal', formula: 'O(n)' },
      { label: 'indexOf / contains', formula: 'O(n)' },
      { label: 'substring(i, j)', formula: 'O(j-i)' },
      { label: 'Reverse', formula: 'O(n) time, O(n) space' },
      { label: 'Palindrome check', formula: 'O(n) time, O(1) space' },
      { label: 'Anagram check', formula: 'O(n) time, O(1) space' },
    ],
    freqTypes: [
      {
        type: 'Count vowels in a string',
        approach: 'Traverse and check if each char is a, e, i, o, u.',
        example: {
          q: 'Count vowels in "placement"',
          steps: ['Traverse each char', 'Check if it is in {a,e,i,o,u}', 'Increment counter'],
          answer: '3 vowels: a, e, e',
        },
      },
      {
        type: 'Find first non-repeating character',
        approach: 'Build frequency map, then scan for first char with count 1.',
        example: {
          q: 'Find first non-repeating in "aabbcde"',
          steps: ['Count frequency: a=2,b=2,c=1,d=1,e=1', 'Scan from left, return first with freq 1'],
          answer: 'c at index 4',
        },
      },
    ],
  },


  // ============================================================
  // 3. LINKED LIST
  // ============================================================
  linked_list: {
    title: 'Linked List',
    why: 'Unlike arrays, linked lists don\'t need contiguous memory. They excel at insertions and deletions at any position without shifting. The foundation for stacks, queues, and many advanced structures.',
    concepts: [
      {
        name: 'What is a Linked List?',
        body: `A linked list is a sequence of nodes. Each node stores:
  • Data (the value)
  • Pointer/Reference to the NEXT node

There is no index — to reach node 5, you must walk through nodes 1→2→3→4→5.

Types:
  • Singly Linked List: each node points to next only
  • Doubly Linked List: each node points to next AND previous
  • Circular Linked List: last node points back to first

When to USE:
  ✓ Frequent insertions/deletions (especially at front)
  ✓ Size is unknown at compile time
  ✓ You don't need random access

When NOT to use:
  ✗ You need O(1) random access → use array
  ✗ Memory is limited → each node has extra pointer overhead`,
        ascii: `Singly Linked List:

head
 ↓
[10 | •]→[20 | •]→[30 | •]→[40 | null]
  node1     node2     node3     node4

Each box: [data | next pointer]
null = end of list`,
      },
      {
        name: 'Node Structure (Java)',
        body: `In Java, a linked list node is just a class with two fields.`,
        code: `class Node {
    int data;
    Node next;

    Node(int data) {
        this.data = data;
        this.next = null;
    }
}

// Create a simple linked list: 10 → 20 → 30
Node head = new Node(10);
head.next = new Node(20);
head.next.next = new Node(30);`,
      },
      {
        name: 'Operation: Traversal',
        body: `Goal: Visit every node from head to tail.

How it works:
  1. Start with a temporary pointer curr = head
  2. Print curr.data
  3. Move to next: curr = curr.next
  4. Stop when curr == null

Edge cases:
  • Empty list (head == null) → nothing to print

Time:  O(n)
Space: O(1)`,
        ascii: `head → [10]→[20]→[30]→null

curr=head (10) → print 10 → curr=curr.next
curr=(20) → print 20 → curr=curr.next
curr=(30) → print 30 → curr=curr.next
curr=null → stop`,
        code: `Node curr = head;
while (curr != null) {
    System.out.print(curr.data + " ");
    curr = curr.next;
}
// Output: 10 20 30`,
      },
      {
        name: 'Operation: Insert at Beginning',
        body: `Goal: Add a new node as the first node (new head).

How it works:
  1. Create a new node
  2. Set newNode.next = head
  3. Update head = newNode

This is O(1) — no traversal needed!

Edge cases:
  • Empty list → new node becomes the only node

Time:  O(1)
Space: O(1)`,
        ascii: `Before: head→[10]→[20]→[30]→null

newNode = [5]

Step 1: newNode.next = head  →  [5]→[10]→[20]→[30]→null
Step 2: head = newNode

After:  head→[5]→[10]→[20]→[30]→null`,
        code: `Node newNode = new Node(5);
newNode.next = head;
head = newNode;
// List: 5 → 10 → 20 → 30`,
      },
      {
        name: 'Operation: Insert at End',
        body: `Goal: Add a new node after the last node.

How it works:
  1. If list is empty → newNode becomes head
  2. Otherwise, traverse to the last node (curr.next == null)
  3. Set last.next = newNode

Edge cases:
  • Empty list → special case

Time:  O(n) — must traverse to find tail
Space: O(1)`,
        ascii: `Before: head→[10]→[20]→[30]→null

newNode = [40]

Traverse to last: curr → [30] (curr.next == null)
Set [30].next = [40]

After:  head→[10]→[20]→[30]→[40]→null`,
        code: `Node newNode = new Node(40);
if (head == null) {
    head = newNode;
} else {
    Node curr = head;
    while (curr.next != null) {
        curr = curr.next;
    }
    curr.next = newNode;
}`,
      },
      {
        name: 'Operation: Insert at Position',
        body: `Goal: Add a new node at a specific position (0-indexed).

How it works:
  1. If pos == 0 → Insert at Beginning
  2. Traverse to node at position (pos - 1)
  3. newNode.next = curr.next
  4. curr.next = newNode

Edge cases:
  • pos == 0 → insert at front
  • pos >= size → insert at end or error
  • Invalid position → handle gracefully

Time:  O(n)
Space: O(1)`,
        ascii: `List: [10]→[20]→[30]→null   insert 99 at pos 2

Traverse to pos 1: curr = [20]

newNode.next = curr.next = [30]
curr.next    = newNode

After: [10]→[20]→[99]→[30]→null`,
        code: `void insertAtPosition(int pos, int val) {
    Node newNode = new Node(val);
    if (pos == 0) {
        newNode.next = head;
        head = newNode;
        return;
    }
    Node curr = head;
    for (int i = 0; i < pos - 1 && curr != null; i++) {
        curr = curr.next;
    }
    if (curr == null) return; // position out of range
    newNode.next = curr.next;
    curr.next = newNode;
}`,
      },
      {
        name: 'Operation: Delete at Beginning',
        body: `Goal: Remove the first node.

How it works:
  1. Check if list is empty
  2. head = head.next (old head is garbage collected)

Time:  O(1)
Space: O(1)`,
        ascii: `Before: head→[10]→[20]→[30]→null

head = head.next

After:  head→[20]→[30]→null
         ([10] is removed)`,
        code: `if (head != null) {
    head = head.next;
}`,
      },
      {
        name: 'Operation: Delete at End',
        body: `Goal: Remove the last node.

How it works:
  1. If only one node → head = null
  2. Traverse to second-to-last node (curr.next.next == null)
  3. Set curr.next = null

Edge cases:
  • Empty list → nothing to do
  • Single node → head = null

Time:  O(n)
Space: O(1)`,
        ascii: `Before: [10]→[20]→[30]→null

Traverse to [20] (curr.next.next == null)
curr.next = null

After: [10]→[20]→null`,
        code: `if (head == null) return;
if (head.next == null) { head = null; return; }

Node curr = head;
while (curr.next.next != null) {
    curr = curr.next;
}
curr.next = null;`,
      },
      {
        name: 'Operation: Delete by Value',
        body: `Goal: Remove the first node that holds a specific value.

How it works:
  1. If head.data == value → delete at beginning
  2. Traverse — keep a prev pointer
  3. When curr.data == value: prev.next = curr.next

Edge cases:
  • Value not found → no change
  • Duplicate values → only first occurrence removed

Time:  O(n)
Space: O(1)`,
        ascii: `List: [10]→[20]→[30]→[40]→null   delete value 30

prev=[20], curr=[30]
prev.next = curr.next = [40]

After: [10]→[20]→[40]→null`,
        code: `void deleteByValue(int val) {
    if (head == null) return;
    if (head.data == val) { head = head.next; return; }

    Node prev = head, curr = head.next;
    while (curr != null) {
        if (curr.data == val) {
            prev.next = curr.next;
            return;
        }
        prev = curr;
        curr = curr.next;
    }
}`,
      },
      {
        name: 'Operation: Reverse a Linked List',
        body: `Goal: Reverse the direction of all pointers so tail becomes head.

How it works (iterative):
  Use three pointers: prev, curr, next
  1. prev = null, curr = head
  2. While curr != null:
     a. Save next = curr.next
     b. curr.next = prev  (reverse the link)
     c. prev = curr
     d. curr = next
  3. head = prev

Edge cases:
  • Empty list → nothing to do
  • Single node → already reversed

Time:  O(n)
Space: O(1)`,
        ascii: `Before: [1]→[2]→[3]→[4]→null

Step 1: prev=null, curr=[1]
  next=2, [1].next=null, prev=[1], curr=[2]

Step 2: prev=[1], curr=[2]
  next=3, [2].next=[1], prev=[2], curr=[3]

Step 3: prev=[2], curr=[3]
  next=4, [3].next=[2], prev=[3], curr=[4]

Step 4: prev=[3], curr=[4]
  next=null, [4].next=[3], prev=[4], curr=null

head = prev = [4]
After: [4]→[3]→[2]→[1]→null`,
        code: `Node prev = null;
Node curr = head;
while (curr != null) {
    Node next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
}
head = prev;`,
      },
      {
        name: 'Operation: Find Middle Node',
        body: `Goal: Find the middle node of the linked list without counting length.

How it works (Fast & Slow Pointers):
  • slow moves 1 step at a time
  • fast moves 2 steps at a time
  • When fast reaches end, slow is at middle

This is the classic "tortoise and hare" approach.

Edge cases:
  • Even length: middle is second of the two middle nodes
  • Single node → it is the middle

Time:  O(n)
Space: O(1)`,
        ascii: `List: [1]→[2]→[3]→[4]→[5]→null

Start: slow=[1], fast=[1]
Step1: slow=[2], fast=[3]
Step2: slow=[3], fast=[5]
fast.next=null → stop

Middle = slow = [3]  ✓`,
        code: `Node slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
}
// slow is now the middle node
System.out.println("Middle: " + slow.data);`,
      },
      {
        name: 'Operation: Detect Cycle',
        body: `Goal: Check if the linked list has a cycle (a node points back to a previous node).

How it works (Floyd's Cycle Detection):
  • Use slow (1 step) and fast (2 steps) pointers
  • If they ever meet → cycle exists
  • If fast reaches null → no cycle

Why does this work?
  If there's a cycle, fast will eventually "lap" slow inside the loop.

Time:  O(n)
Space: O(1)`,
        ascii: `Cycle list: [1]→[2]→[3]→[4]→[2] (4 points back to 2)

slow: 1→2→3→4→2→3→...
fast: 1→3→2→4→3→2→...

Eventually slow==fast inside cycle → cycle detected!`,
        code: `boolean hasCycle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true; // cycle!
    }
    return false;
}`,
      },
    ],
    formulas: [
      { label: 'Insert at Beginning', formula: 'O(1)' },
      { label: 'Insert at End / Delete at End', formula: 'O(n)' },
      { label: 'Delete at Beginning', formula: 'O(1)' },
      { label: 'Search', formula: 'O(n)' },
      { label: 'Traversal', formula: 'O(n)' },
      { label: 'Reverse', formula: 'O(n) time, O(1) space' },
      { label: 'Find Middle', formula: 'O(n) time, O(1) space' },
    ],
    freqTypes: [
      {
        type: 'Merge two sorted linked lists',
        approach: 'Compare heads of both lists, pick smaller, advance that pointer.',
        example: {
          q: 'Merge [1→3→5] and [2→4→6]',
          steps: ['Compare 1 and 2 → pick 1', 'Compare 3 and 2 → pick 2', 'Compare 3 and 4 → pick 3', 'Continue...'],
          answer: '[1→2→3→4→5→6]',
        },
      },
      {
        type: 'Check if linked list is palindrome',
        approach: 'Find middle, reverse second half, compare both halves.',
        example: {
          q: 'Is [1→2→3→2→1] a palindrome?',
          steps: ['Find middle (3)', 'Reverse second half: [1→2→3]', 'Compare [1→2→3] with [1→2→3] ✓'],
          answer: 'Yes, palindrome',
        },
      },
    ],
  },


  // ============================================================
  // 4. STACK
  // ============================================================
  stack: {
    title: 'Stack',
    why: 'Stacks model real-world "last in, first out" behavior — undo/redo, browser back button, function call management. Essential for parsing expressions, DFS traversal, and balanced bracket problems.',
    concepts: [
      {
        name: 'What is a Stack?',
        body: `A stack is a linear data structure that follows LIFO — Last In, First Out.

Think of a stack of plates:
  • You can only add a plate to the TOP
  • You can only remove a plate from the TOP
  • You cannot access a plate in the middle without removing the ones above

Key properties:
  • Only ONE end (top) is accessible
  • Push = add to top
  • Pop = remove from top
  • Peek = look at top without removing

Real-world uses:
  • Function call stack (how recursion works)
  • Undo/Redo in text editors
  • Browser back navigation
  • Expression evaluation (calculators)
  • Balanced brackets checker`,
        ascii: `Stack state after pushing 10, 20, 30:

        TOP
        ↓
      +----+
      | 30 |  ← top (last in)
      +----+
      | 20 |
      +----+
      | 10 |  ← bottom (first in)
      +----+

Pop removes 30 first (LIFO)`,
      },
      {
        name: 'Operation: Push',
        body: `Goal: Add an element to the top of the stack.

How it works:
  1. Check if stack is full (array-based)
  2. Increment top pointer
  3. Place element at top

Edge cases:
  • Stack Overflow: pushing onto a full fixed-size stack
  • Use Java's Stack or Deque which auto-resize

Time:  O(1)
Space: O(1)`,
        ascii: `Before push(40):
      [30] ← top
      [20]
      [10]

After push(40):
      [40] ← top (new)
      [30]
      [20]
      [10]`,
        code: `import java.util.Stack;

Stack<Integer> stack = new Stack<>();
stack.push(10);
stack.push(20);
stack.push(30);
System.out.println(stack); // [10, 20, 30]`,
      },
      {
        name: 'Operation: Pop',
        body: `Goal: Remove and return the top element.

How it works:
  1. Check if stack is empty (prevent underflow)
  2. Save top element
  3. Decrement top pointer
  4. Return saved element

Edge cases:
  • Stack Underflow: popping from empty stack → throws EmptyStackException

Time:  O(1)
Space: O(1)`,
        ascii: `Before pop():
      [30] ← top
      [20]
      [10]

Returns 30, top moves down:
      [20] ← top
      [10]`,
        code: `Stack<Integer> stack = new Stack<>();
stack.push(10); stack.push(20); stack.push(30);

int val = stack.pop();
System.out.println("Popped: " + val); // 30
System.out.println(stack);            // [10, 20]`,
      },
      {
        name: 'Operation: Peek / Top',
        body: `Goal: View the top element WITHOUT removing it.

Time:  O(1)
Space: O(1)`,
        ascii: `Stack: [30] ← top
               [20]
               [10]

peek() → returns 30 (stack unchanged)`,
        code: `Stack<Integer> stack = new Stack<>();
stack.push(10); stack.push(20); stack.push(30);

System.out.println(stack.peek()); // 30  (stack unchanged)
System.out.println(stack);        // [10, 20, 30]`,
      },
      {
        name: 'Operation: isEmpty / Size / Clear',
        body: `Goal: Utility operations to inspect the stack state.

isEmpty() → returns true if no elements
size()    → returns number of elements
clear()   → removes all elements

Time:  O(1) for isEmpty and size, O(n) for clear`,
        code: `Stack<Integer> stack = new Stack<>();
System.out.println(stack.isEmpty()); // true

stack.push(1); stack.push(2); stack.push(3);
System.out.println(stack.isEmpty()); // false
System.out.println(stack.size());    // 3

stack.clear();
System.out.println(stack.isEmpty()); // true`,
      },
      {
        name: 'Classic Problem: Balanced Brackets',
        body: `Goal: Check if brackets (, [, { are properly closed in the right order.

How it works:
  1. Traverse each character
  2. If opening bracket → push onto stack
  3. If closing bracket:
     a. If stack is empty → not balanced
     b. If top of stack doesn't match → not balanced
     c. Otherwise → pop the top
  4. After traversal: balanced only if stack is empty

Time:  O(n)
Space: O(n)`,
        ascii: `s = "([{}])"

( → push       stack: [(]
[ → push       stack: [(, []
{ → push       stack: [(, [, {]
} → matches {  stack: [(, []
] → matches [  stack: [(]
) → matches (  stack: []

Stack empty at end → BALANCED ✓`,
        code: `boolean isBalanced(String s) {
    Stack<Character> stack = new Stack<>();
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') {
            stack.push(c);
        } else {
            if (stack.isEmpty()) return false;
            char top = stack.pop();
            if (c == ')' && top != '(') return false;
            if (c == ']' && top != '[') return false;
            if (c == '}' && top != '{') return false;
        }
    }
    return stack.isEmpty();
}`,
      },
    ],
    formulas: [
      { label: 'Push', formula: 'O(1)' },
      { label: 'Pop', formula: 'O(1)' },
      { label: 'Peek', formula: 'O(1)' },
      { label: 'isEmpty / Size', formula: 'O(1)' },
      { label: 'Search (not typical)', formula: 'O(n)' },
    ],
    freqTypes: [
      {
        type: 'Evaluate postfix expression',
        approach: 'Push numbers; when operator appears, pop two, apply, push result.',
        example: {
          q: 'Evaluate "3 4 + 2 *"',
          steps: ['Push 3, push 4', 'See + → pop 4 and 3, push 3+4=7', 'Push 2', 'See * → pop 2 and 7, push 7*2=14'],
          answer: '14',
        },
      },
      {
        type: 'Next Greater Element',
        approach: 'Use a monotonic stack. Pop when a greater element is found.',
        example: {
          q: 'Find next greater element for each in [4, 5, 2, 10]',
          steps: ['Push 4', 'See 5 > 4 → pop 4, NGE[4]=5, push 5', 'Push 2', 'See 10 > 2 → NGE[2]=10; 10>5 → NGE[5]=10'],
          answer: '[5, 10, 10, -1]',
        },
      },
    ],
  },


  // ============================================================
  // 5. QUEUE
  // ============================================================
  queue: {
    title: 'Queue',
    why: 'Queues model "first come, first served" — like people in a line. BFS traversal, task scheduling, printer queues, and CPU job management all rely on queues.',
    concepts: [
      {
        name: 'What is a Queue?',
        body: `A queue is a linear data structure following FIFO — First In, First Out.

Think of a ticket counter queue:
  • You join at the REAR
  • You leave from the FRONT
  • Nobody can cut in the middle

Key terms:
  • Enqueue = add to rear
  • Dequeue = remove from front
  • Front = the next element to be served
  • Rear = where new elements are added

Types:
  • Simple Queue: basic FIFO
  • Circular Queue: rear wraps around to front (avoids wasted space)
  • Priority Queue: element with highest priority dequeues first
  • Deque (Double-ended Queue): insert/remove from both ends`,
        ascii: `Queue state: FRONT → [10][20][30][40] ← REAR

Enqueue(50): FRONT → [10][20][30][40][50] ← REAR
Dequeue():   Returns 10, FRONT → [20][30][40][50] ← REAR`,
      },
      {
        name: 'Operation: Enqueue',
        body: `Goal: Add an element to the rear of the queue.

Time:  O(1)
Space: O(1)`,
        ascii: `Before: FRONT→[10][20][30]←REAR

Enqueue(40):
After:  FRONT→[10][20][30][40]←REAR`,
        code: `import java.util.LinkedList;
import java.util.Queue;

Queue<Integer> queue = new LinkedList<>();
queue.offer(10);
queue.offer(20);
queue.offer(30);
System.out.println(queue); // [10, 20, 30]`,
      },
      {
        name: 'Operation: Dequeue',
        body: `Goal: Remove and return the front element.

Edge cases:
  • Empty queue → returns null (poll) or throws exception (remove)

Time:  O(1)
Space: O(1)`,
        ascii: `Before: FRONT→[10][20][30]←REAR

Dequeue():
Returns 10
After:  FRONT→[20][30]←REAR`,
        code: `Queue<Integer> queue = new LinkedList<>();
queue.offer(10); queue.offer(20); queue.offer(30);

int val = queue.poll(); // removes and returns front
System.out.println("Dequeued: " + val); // 10
System.out.println(queue);              // [20, 30]`,
      },
      {
        name: 'Operation: Front / Rear / Size',
        body: `Goal: Inspect queue without modifying it.

  peek()  → returns front element without removing
  size()  → number of elements
  isEmpty() → true if empty

Time:  O(1)`,
        code: `Queue<Integer> queue = new LinkedList<>();
queue.offer(10); queue.offer(20); queue.offer(30);

System.out.println(queue.peek());    // 10 (front)
System.out.println(queue.size());    // 3
System.out.println(queue.isEmpty()); // false`,
      },
      {
        name: 'Circular Queue',
        body: `Problem with simple queue: after many enqueue+dequeue operations, front moves forward and the space behind it is wasted even though the array has capacity.

Circular Queue wraps the rear pointer back to index 0 when it reaches the end.

Formula:
  rear = (rear + 1) % capacity
  front = (front + 1) % capacity

Full condition:  (rear + 1) % capacity == front
Empty condition: front == rear`,
        ascii: `capacity = 5, indices 0..4

After several operations:
  [ _ ][ _ ][30][40][50]
     0    1    2    3    4
               ↑         ↑
             front       rear

Next enqueue wraps to index 0:
  [60][ _ ][30][40][50]
     0    1    2    3    4
     ↑         ↑
   new rear  front

No wasted space!`,
        code: `class CircularQueue {
    int[] arr;
    int front, rear, size, capacity;

    CircularQueue(int cap) {
        capacity = cap;
        arr = new int[capacity];
        front = rear = size = 0;
    }

    boolean isFull()  { return size == capacity; }
    boolean isEmpty() { return size == 0; }

    void enqueue(int val) {
        if (isFull()) { System.out.println("Queue full"); return; }
        arr[rear] = val;
        rear = (rear + 1) % capacity;
        size++;
    }

    int dequeue() {
        if (isEmpty()) return -1;
        int val = arr[front];
        front = (front + 1) % capacity;
        size--;
        return val;
    }
}`,
      },
      {
        name: 'Deque (Double-Ended Queue)',
        body: `A Deque allows insert and remove from BOTH ends — front and rear.

Operations:
  addFirst(x)   → add to front
  addLast(x)    → add to rear
  removeFirst() → remove from front
  removeLast()  → remove from rear
  peekFirst()   → view front
  peekLast()    → view rear

Useful for: Sliding Window Maximum, Palindrome Check, Monotonic Deque problems.

Time:  O(1) for all operations`,
        code: `import java.util.ArrayDeque;
import java.util.Deque;

Deque<Integer> deque = new ArrayDeque<>();
deque.addLast(10);    // rear   → [10]
deque.addLast(20);    // rear   → [10, 20]
deque.addFirst(5);    // front  → [5, 10, 20]

System.out.println(deque.peekFirst()); // 5
System.out.println(deque.peekLast());  // 20

deque.removeFirst(); // removes 5
deque.removeLast();  // removes 20
System.out.println(deque); // [10]`,
      },
    ],
    formulas: [
      { label: 'Enqueue / Dequeue', formula: 'O(1)' },
      { label: 'Peek (front)', formula: 'O(1)' },
      { label: 'isEmpty / size', formula: 'O(1)' },
      { label: 'Circular wraparound index', formula: '(index + 1) % capacity' },
    ],
    freqTypes: [
      {
        type: 'BFS level-order traversal',
        approach: 'Use a queue: enqueue root, then process each node and enqueue its children.',
        example: {
          q: 'Level-order traversal of a binary tree',
          steps: ['Enqueue root', 'While queue not empty: dequeue node, process, enqueue children'],
          answer: 'Nodes visited level by level',
        },
      },
      {
        type: 'Generate binary numbers 1 to N using queue',
        approach: 'Start with "1", for each dequeue add "0" and "1" versions back.',
        example: {
          q: 'Generate 1 to 5 in binary',
          steps: ['Start queue: [1]', 'Dequeue 1, enqueue 10 and 11', 'Dequeue 10, enqueue 100 and 101', 'Continue...'],
          answer: '1, 10, 11, 100, 101',
        },
      },
    ],
  },


  // ============================================================
  // 6. HASHING
  // ============================================================
  hashing: {
    title: 'Hashing',
    why: 'Hashing gives O(1) average-time lookup, insert, and delete — something no other basic structure can achieve. It powers HashMaps, HashSets, caches, and databases.',
    concepts: [
      {
        name: 'What is Hashing?',
        body: `Hashing is a technique that maps a key to a fixed position (index) in an array using a hash function.

hash(key) → index

Instead of searching linearly, you compute WHERE to look directly.

Key components:
  • Hash Function: converts key → index
  • Hash Table: the underlying array
  • Bucket: each slot in the array (may hold multiple items)
  • Load Factor: ratio of elements to table size (n/m)

Real-world uses:
  • Password storage (SHA hashes)
  • HashMap / HashSet in Java
  • Database indexing
  • Caches (key → cached value)
  • Frequency counting in O(n)`,
        ascii: `Keys: "apple", "banana", "cherry"

hash("apple")  → 2
hash("banana") → 5
hash("cherry") → 1

Hash Table (size 7):
Index: 0    1       2       3    4    5        6
      [   ][cherry][apple][   ][   ][banana][   ]`,
      },
      {
        name: 'Hash Function',
        body: `A hash function converts a key into an index.

Good hash function properties:
  • Deterministic: same key always gives same index
  • Uniform: distributes keys evenly
  • Fast: O(1) to compute

Simple hash for integers:
  hash(key) = key % tableSize

Simple hash for strings:
  Sum ASCII values, then % tableSize

Java's built-in:
  Uses Object.hashCode() internally`,
        ascii: `Integer hash:
key = 42, tableSize = 10
hash(42) = 42 % 10 = 2 → index 2

String hash (simplified):
key = "hi"  → 'h'=104, 'i'=105
sum = 209, 209 % 10 = 9 → index 9`,
        code: `// Integer hash
int key = 42, tableSize = 10;
int index = key % tableSize; // 2

// String hash (simple)
String s = "hello";
int sum = 0;
for (char c : s.toCharArray()) sum += c;
int idx = sum % tableSize;`,
      },
      {
        name: 'Collision Handling: Chaining',
        body: `Collision: two different keys hash to the SAME index.

Chaining: each bucket holds a linked list of all keys that map to it.

Pros:
  • Simple to implement
  • Works well even at high load
Cons:
  • Extra memory for linked lists
  • Worst case O(n) if all keys hash to same bucket

Example:
  hash("cat")  = 3
  hash("car")  = 3  (collision!)

Bucket 3: [cat] → [car] → null`,
        ascii: `Hash Table with chaining:

Index 0: []
Index 1: [apple] → null
Index 2: [cat] → [car] → null  (collision handled)
Index 3: [banana] → null
Index 4: []`,
        code: `// Java HashMap uses chaining internally
// Each bucket is a linked list (or tree for large buckets)
import java.util.HashMap;

HashMap<String, Integer> map = new HashMap<>();
map.put("cat", 1);
map.put("car", 2); // may collide internally — Java handles it
System.out.println(map.get("cat")); // 1
System.out.println(map.get("car")); // 2`,
      },
      {
        name: 'Collision Handling: Open Addressing (Linear Probing)',
        body: `Open Addressing: when a collision occurs, find the NEXT empty slot in the table itself.

Linear Probing: check index, index+1, index+2, ... until empty slot found.

Pros:
  • No extra memory for lists
  • Cache-friendly (data in one array)
Cons:
  • Clustering — occupied slots group together
  • Performance degrades at high load factor`,
        ascii: `Insert key "cat" → hash = 2, slot 2 is FULL

Probe: check index 3 → empty!
Place "cat" at index 3

Index: 0    1       2       3      4
      [   ][     ][apple][cat][     ]
                    (full)  (probed)`,
      },
      {
        name: 'Operation: Insert',
        body: `Goal: Add a key-value pair to the hash map.

How it works:
  1. Compute index = hash(key) % size
  2. If bucket empty → store there
  3. If collision → chain or probe

Time:  O(1) average, O(n) worst case
Space: O(1)`,
        code: `HashMap<String, Integer> map = new HashMap<>();
map.put("name", 1);
map.put("age", 25);
map.put("score", 100);
System.out.println(map); // {name=1, age=25, score=100}`,
      },
      {
        name: 'Operation: Search',
        body: `Goal: Find the value for a given key.

How it works:
  1. Compute index = hash(key)
  2. Look up bucket at that index
  3. If chaining: scan the chain for exact key match
  4. Return value or null

Time:  O(1) average
Space: O(1)`,
        code: `HashMap<String, Integer> map = new HashMap<>();
map.put("score", 95);

// Check existence
System.out.println(map.containsKey("score")); // true
System.out.println(map.containsKey("marks")); // false

// Get value
int val = map.getOrDefault("score", 0); // 95
System.out.println(val);`,
      },
      {
        name: 'Operation: Delete',
        body: `Goal: Remove a key-value pair.

Time:  O(1) average
Space: O(1)`,
        code: `HashMap<String, Integer> map = new HashMap<>();
map.put("a", 1); map.put("b", 2); map.put("c", 3);

map.remove("b");
System.out.println(map); // {a=1, c=3}`,
      },
      {
        name: 'Operation: Rehashing',
        body: `Goal: When load factor exceeds threshold (~0.75), resize the table and re-insert all keys.

Why:
  High load factor → more collisions → O(n) operations.
  Java's HashMap auto-rehashes at load factor 0.75.

How it works:
  1. Create a new table of double the size
  2. Recompute hash for every existing key
  3. Insert into new table

Time:  O(n) for rehash (amortized O(1) per insert)`,
        ascii: `Table size = 4, 3 elements → load factor = 3/4 = 0.75 → REHASH!

Old table (size 4):    New table (size 8):
[0]: apple             [0]:
[1]: banana            [1]: apple   ← new index
[2]:                   [2]: cherry  ← new index
[3]: cherry            [3]: banana  ← new index
                       ...`,
      },
    ],
    formulas: [
      { label: 'Insert (average)', formula: 'O(1)' },
      { label: 'Search (average)', formula: 'O(1)' },
      { label: 'Delete (average)', formula: 'O(1)' },
      { label: 'Worst case (all collide)', formula: 'O(n)' },
      { label: 'Load Factor', formula: 'n / m  (elements / table size)' },
    ],
    freqTypes: [
      {
        type: 'Two Sum (unsorted)',
        approach: 'Store each element in a map. For each element x, check if (target - x) already exists.',
        example: {
          q: 'Find pair in [2, 7, 11, 15] with sum = 9',
          steps: ['Check 2: need 7, map empty', 'Put 2 in map', 'Check 7: need 2, map has 2 ✓'],
          answer: 'Indices 0 and 1',
        },
      },
      {
        type: 'Frequency count',
        approach: 'Map each element to its count. O(n) time and space.',
        example: {
          q: 'Count frequencies in [1,2,2,3,3,3]',
          steps: ['1→1, 2→2, 3→3'],
          answer: '{1:1, 2:2, 3:3}',
        },
      },
    ],
  },


  // ============================================================
  // 7. TREES
  // ============================================================
  trees: {
    title: 'Trees',
    why: 'Trees represent hierarchical relationships — file systems, organization charts, HTML DOM. Binary trees are the foundation for BST, Heap, and Trie. Every traversal pattern here reappears in graph problems.',
    concepts: [
      {
        name: 'What is a Tree?',
        body: `A tree is a non-linear data structure with nodes connected by edges.
Unlike linked lists (linear), trees branch outward.

Key terminology:
  • Root: topmost node (no parent)
  • Node: element in the tree
  • Edge: connection between two nodes
  • Parent: node directly above another
  • Child: node directly below another
  • Leaf: node with NO children
  • Subtree: any node and all its descendants
  • Height: longest path from root to a leaf
  • Depth: distance from root to a specific node
  • Level: depth + 1

Binary Tree: each node has AT MOST 2 children (left, right)`,
        ascii: `        [1]          ← root, depth 0
       /   \\
     [2]   [3]         ← depth 1
    /   \\     \\
  [4]   [5]   [6]      ← depth 2 (leaves: 4, 5, 6)

Height = 2
Node [2] has children [4] and [5]
Node [3] has child [6] only`,
      },
      {
        name: 'Tree Node (Java)',
        code: `class TreeNode {
    int val;
    TreeNode left, right;

    TreeNode(int val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

// Build the tree above:
TreeNode root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.right.right = new TreeNode(6);`,
      },
      {
        name: 'Operation: Inorder Traversal (Left → Root → Right)',
        body: `Goal: Visit left subtree, then root, then right subtree.

Result: gives sorted order for a BST.

Time:  O(n) — visits every node
Space: O(h) — recursive call stack (h = height)`,
        ascii: `Tree:
      [4]
     /   \\
   [2]   [6]
   / \\   / \\
  [1][3][5] [7]

Inorder: 1, 2, 3, 4, 5, 6, 7  (sorted!)`,
        code: `void inorder(TreeNode node) {
    if (node == null) return;
    inorder(node.left);       // Left
    System.out.print(node.val + " "); // Root
    inorder(node.right);      // Right
}
// Inorder of BST = sorted output`,
      },
      {
        name: 'Operation: Preorder Traversal (Root → Left → Right)',
        body: `Goal: Visit root first, then left subtree, then right subtree.

Useful for: copying a tree, prefix expressions.

Time:  O(n)   Space: O(h)`,
        ascii: `Tree:
      [1]
     /   \\
   [2]   [3]
   / \\
  [4] [5]

Preorder: 1, 2, 4, 5, 3`,
        code: `void preorder(TreeNode node) {
    if (node == null) return;
    System.out.print(node.val + " "); // Root
    preorder(node.left);              // Left
    preorder(node.right);             // Right
}`,
      },
      {
        name: 'Operation: Postorder Traversal (Left → Right → Root)',
        body: `Goal: Visit left subtree, right subtree, then root.

Useful for: deleting a tree, postfix expressions, evaluating expression trees.

Time:  O(n)   Space: O(h)`,
        ascii: `Tree:
      [1]
     /   \\
   [2]   [3]
   / \\
  [4] [5]

Postorder: 4, 5, 2, 3, 1`,
        code: `void postorder(TreeNode node) {
    if (node == null) return;
    postorder(node.left);              // Left
    postorder(node.right);             // Right
    System.out.print(node.val + " "); // Root
}`,
      },
      {
        name: 'Operation: Level Order Traversal (BFS)',
        body: `Goal: Visit nodes level by level, left to right.

How it works:
  1. Enqueue root
  2. While queue not empty:
     a. Dequeue node, print it
     b. Enqueue left child (if exists)
     c. Enqueue right child (if exists)

Time:  O(n)
Space: O(w) where w is max width of the tree`,
        ascii: `Tree:
      [1]
     /   \\
   [2]   [3]
   / \\
  [4] [5]

Level 0: 1
Level 1: 2, 3
Level 2: 4, 5

Queue process:
Enqueue [1]
Dequeue 1 → enqueue 2, 3
Dequeue 2 → enqueue 4, 5
Dequeue 3 → no children
Dequeue 4 → no children
Dequeue 5 → no children`,
        code: `import java.util.LinkedList;
import java.util.Queue;

void levelOrder(TreeNode root) {
    if (root == null) return;
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);

    while (!queue.isEmpty()) {
        TreeNode node = queue.poll();
        System.out.print(node.val + " ");
        if (node.left  != null) queue.offer(node.left);
        if (node.right != null) queue.offer(node.right);
    }
}`,
      },
      {
        name: 'Operation: Height of Tree',
        body: `Goal: Find the number of edges on the longest path from root to any leaf.

How it works (recursive):
  height(node) = 1 + max(height(left), height(right))
  height(null) = -1  (or 0 if counting nodes)

Time:  O(n) — visits all nodes
Space: O(h)`,
        ascii: `      [1]        height = 2
     /   \\
   [2]   [3]       height = 1
   / \\
  [4] [5]          height = 0 (leaves)

height(1) = 1 + max(height(2), height(3))
           = 1 + max(1, 0) = 2`,
        code: `int height(TreeNode node) {
    if (node == null) return -1;
    return 1 + Math.max(height(node.left), height(node.right));
}

System.out.println(height(root)); // 2`,
      },
      {
        name: 'Operation: Search in Binary Tree',
        body: `Goal: Find whether a value exists anywhere in the tree.

Since it's a general binary tree (not a BST), we check both subtrees.

Time:  O(n)
Space: O(h)`,
        code: `boolean search(TreeNode node, int target) {
    if (node == null) return false;
    if (node.val == target) return true;
    return search(node.left, target) || search(node.right, target);
}`,
      },
    ],
    formulas: [
      { label: 'Traversal (all types)', formula: 'O(n) time, O(h) space' },
      { label: 'Height', formula: 'O(n)' },
      { label: 'Max nodes at level L', formula: '2^L' },
      { label: 'Max nodes in tree of height h', formula: '2^(h+1) - 1' },
      { label: 'Min height for n nodes', formula: 'floor(log₂ n)' },
    ],
    freqTypes: [
      {
        type: 'Check if two trees are identical',
        approach: 'Recursively check: same value at root, then left subtrees match, right subtrees match.',
        example: {
          q: 'Are tree A and tree B identical?',
          steps: ['If both null → true', 'If one null → false', 'If values differ → false', 'Recurse on left and right'],
          answer: 'Boolean result',
        },
      },
      {
        type: 'Count total nodes',
        approach: 'Return 1 + countNodes(left) + countNodes(right).',
        example: {
          q: 'Count nodes in tree with 7 nodes',
          steps: ['Each recursive call returns 1', 'Sum up from leaves to root'],
          answer: '7',
        },
      },
    ],
  },


  // ============================================================
  // 8. BST (Binary Search Tree)
  // ============================================================
  bst: {
    title: 'Binary Search Tree',
    why: 'BST combines the fast search of binary search (O(log n)) with the dynamic insertion/deletion of a linked list. The backbone of ordered maps, auto-complete, and database indexes.',
    concepts: [
      {
        name: 'What is a BST?',
        body: `A Binary Search Tree is a binary tree with an ordering property:

  For every node N:
  • ALL values in the LEFT subtree < N.val
  • ALL values in the RIGHT subtree > N.val

This property holds for EVERY node, not just the root.

This ordering lets us discard half the tree at each step — just like binary search on arrays.

When to USE:
  ✓ Need ordered data with fast insert/delete
  ✓ Need predecessor/successor queries
  ✓ Building sorted sets or maps

When NOT to use:
  ✗ Data is random without ordering needs → use HashSet
  ✗ Worst case: sorted input → BST degenerates to O(n) linked list`,
        ascii: `Valid BST:
         [8]
        /   \\
      [3]   [10]
     /   \\     \\
   [1]   [6]   [14]
        /   \\   /
      [4]  [7] [13]

Left of 8: {1,3,4,6,7} all < 8  ✓
Right of 8: {10,13,14} all > 8  ✓`,
      },
      {
        name: 'Operation: Search',
        body: `Goal: Find if a value exists in the BST.

How it works:
  1. Start at root
  2. If target == node.val → found!
  3. If target < node.val → go LEFT
  4. If target > node.val → go RIGHT
  5. If null → not found

Each step, we eliminate HALF the tree.

Time:  O(log n) average (balanced), O(n) worst (skewed)
Space: O(h)`,
        ascii: `Search for 6 in BST:

         [8]
        /   \\
      [3]   [10]
     /   \\
   [1]   [6]  ← target

Step 1: 6 < 8  → go LEFT to [3]
Step 2: 6 > 3  → go RIGHT to [6]
Step 3: 6 == 6 → FOUND ✓

Only 3 comparisons instead of searching all nodes`,
        code: `TreeNode search(TreeNode node, int target) {
    if (node == null || node.val == target) return node;
    if (target < node.val) return search(node.left, target);
    return search(node.right, target);
}`,
      },
      {
        name: 'Operation: Insert',
        body: `Goal: Add a new value while maintaining BST property.

How it works:
  1. If tree is empty → new node becomes root
  2. If val < node.val → go left
  3. If val > node.val → go right
  4. Insert at the first null position

BST insert ALWAYS adds a new LEAF node.

Time:  O(log n) average, O(n) worst
Space: O(h)`,
        ascii: `Insert 5 into BST:

Before:          After:
    [8]             [8]
   /   \\           /   \\
 [3]   [10]      [3]   [10]
   \\               \\
   [6]             [6]
                  /
                [5]  ← inserted

5 < 8 → left
5 > 3 → right
5 < 6 → left of 6 → null → insert here`,
        code: `TreeNode insert(TreeNode node, int val) {
    if (node == null) return new TreeNode(val);
    if (val < node.val) node.left = insert(node.left, val);
    else if (val > node.val) node.right = insert(node.right, val);
    // equal → ignore (no duplicates in standard BST)
    return node;
}

// Usage:
root = insert(root, 5);`,
      },
      {
        name: 'Operation: Delete',
        body: `Goal: Remove a node while maintaining BST property.

Three cases:
  Case 1: Node is a leaf → just remove it
  Case 2: Node has one child → replace node with its child
  Case 3: Node has two children → replace with inorder successor (smallest in right subtree), then delete successor

Time:  O(log n) average
Space: O(h)`,
        ascii: `Delete node [3] (two children case):

Before:           
    [8]           
   /   \\          
 [3]   [10]  ← delete 3
 / \\               
[1] [6]           
    /             
   [4]            

Inorder successor of 3 = 4 (smallest in right subtree)
Replace 3 with 4, delete 4 from right subtree

After:
    [8]
   /   \\
 [4]   [10]
 / \\
[1] [6]`,
        code: `TreeNode delete(TreeNode node, int val) {
    if (node == null) return null;
    if (val < node.val) {
        node.left = delete(node.left, val);
    } else if (val > node.val) {
        node.right = delete(node.right, val);
    } else {
        // Found the node to delete
        if (node.left == null) return node.right;  // case 1 & 2
        if (node.right == null) return node.left;  // case 2

        // Case 3: two children — find inorder successor
        TreeNode successor = findMin(node.right);
        node.val = successor.val;
        node.right = delete(node.right, successor.val);
    }
    return node;
}

TreeNode findMin(TreeNode node) {
    while (node.left != null) node = node.left;
    return node;
}`,
      },
      {
        name: 'Operation: Find Minimum and Maximum',
        body: `Minimum: leftmost node in BST (keep going left)
Maximum: rightmost node in BST (keep going right)

Time:  O(h)`,
        ascii: `BST:
    [8]
   /   \\
 [3]   [10]
 /       \\
[1]      [14]

Min = [1] (leftmost)
Max = [14] (rightmost)`,
        code: `int findMin(TreeNode root) {
    while (root.left != null) root = root.left;
    return root.val;
}

int findMax(TreeNode root) {
    while (root.right != null) root = root.right;
    return root.val;
}`,
      },
      {
        name: 'Operation: Inorder Successor and Predecessor',
        body: `Inorder Successor: next larger value in BST
Inorder Predecessor: next smaller value in BST

Successor of node N:
  • If N has right subtree → min of right subtree
  • Otherwise → the last ancestor where we went LEFT

Predecessor of node N:
  • If N has left subtree → max of left subtree
  • Otherwise → the last ancestor where we went RIGHT`,
        ascii: `BST Inorder: [1, 3, 4, 6, 7, 8, 10, 13, 14]

Successor of 6  = 7  (min of right subtree of 6)
Successor of 8  = 10 (min of right subtree of 8)
Predecessor of 6 = 4 (max of left subtree of 6)
Predecessor of 8 = 7 (max of left subtree of 8)`,
      },
      {
        name: 'Operation: Check if Valid BST',
        body: `Goal: Verify that a binary tree satisfies BST property at ALL nodes.

Key insight: just checking left < root < right locally is NOT enough.
We must track a valid range [min, max] for each node.

Time:  O(n)
Space: O(h)`,
        ascii: `Invalid BST (looks valid locally but isn't):
       [5]
      /   \\
    [1]   [4]
         /   \\
       [3]   [6]

Node [4] is in right subtree of [5] but 4 < 5 → INVALID!`,
        code: `boolean isValidBST(TreeNode node, long min, long max) {
    if (node == null) return true;
    if (node.val <= min || node.val >= max) return false;
    return isValidBST(node.left, min, node.val)
        && isValidBST(node.right, node.val, max);
}

// Call with:
isValidBST(root, Long.MIN_VALUE, Long.MAX_VALUE);`,
      },
    ],
    formulas: [
      { label: 'Search / Insert / Delete (avg)', formula: 'O(log n)' },
      { label: 'Search / Insert / Delete (worst: skewed)', formula: 'O(n)' },
      { label: 'Inorder traversal of BST', formula: 'Gives sorted output' },
      { label: 'Height (balanced)', formula: 'O(log n)' },
    ],
    freqTypes: [
      {
        type: 'Kth smallest element in BST',
        approach: 'Inorder traversal gives sorted order. Return the kth visited node.',
        example: {
          q: 'Find 3rd smallest in BST with values 1,2,3,4,5',
          steps: ['Inorder gives 1,2,3,4,5', 'Return 3rd = 3'],
          answer: '3',
        },
      },
      {
        type: 'Lowest Common Ancestor (LCA)',
        approach: 'If both values < node → go left. If both > node → go right. Otherwise node is LCA.',
        example: {
          q: 'LCA of 1 and 7 in BST rooted at 6',
          steps: ['1 < 6 and 7 > 6 → split here', 'LCA = 6'],
          answer: 'Node 6',
        },
      },
    ],
  },


  // ============================================================
  // 9. HEAP
  // ============================================================
  heap: {
    title: 'Heap',
    why: 'Heaps give you the minimum or maximum element in O(1) and efficient insert/delete in O(log n). Essential for priority queues, scheduling, and Top K problems.',
    concepts: [
      {
        name: 'What is a Heap?',
        body: `A heap is a complete binary tree that satisfies the heap property:

Max-Heap: parent's value ≥ children's values  (root = maximum)
Min-Heap: parent's value ≤ children's values  (root = minimum)

Complete Binary Tree: all levels are fully filled except possibly the last, which is filled LEFT to RIGHT.

Key insight: Heaps are stored as ARRAYS, not actual trees.
For node at index i:
  • Left child  = 2i + 1
  • Right child = 2i + 2
  • Parent      = (i - 1) / 2

Real-world uses:
  • Priority Queue (Java's PriorityQueue is a min-heap)
  • Dijkstra's shortest path
  • Heap Sort
  • Top K elements
  • CPU task scheduling`,
        ascii: `Max-Heap (as tree):
           [90]
          /    \\
       [80]    [70]
       /  \\    /  \\
     [50][60][30] [20]

Same heap as array:
Index: 0    1    2    3    4    5    6
      [90] [80] [70] [50] [60] [30] [20]

For index 1 (value 80):
  Left child  = 2*1+1 = 3 (value 50)
  Right child = 2*1+2 = 4 (value 60)
  Parent      = (1-1)/2 = 0 (value 90)`,
      },
      {
        name: 'Operation: Insert (with Heapify Up)',
        body: `Goal: Add a new element while maintaining heap property.

How it works:
  1. Add new element at the END of the array
  2. Heapify Up (Bubble Up): compare with parent, swap if violates heap property
  3. Repeat until heap property satisfied or root reached

Time:  O(log n) — at most h swaps
Space: O(1)`,
        ascii: `Max-Heap: [90, 80, 70, 50, 60]
Insert 95:

Step 1: Add at end → [90, 80, 70, 50, 60, 95]
                                              ↑ index 5

Step 2: Compare 95 with parent(index 2)=70 → 95>70, SWAP
        [90, 80, 95, 50, 60, 70]

Step 3: Compare 95 with parent(index 0)=90 → 95>90, SWAP
        [95, 80, 90, 50, 60, 70]

Step 4: At root, stop.`,
        code: `// Java's PriorityQueue (min-heap by default)
import java.util.PriorityQueue;

// Min-Heap
PriorityQueue<Integer> minHeap = new PriorityQueue<>();
minHeap.offer(50); minHeap.offer(30); minHeap.offer(70);
System.out.println(minHeap.peek()); // 30 (min at top)

// Max-Heap (reverse comparator)
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(java.util.Collections.reverseOrder());
maxHeap.offer(50); maxHeap.offer(30); maxHeap.offer(70);
System.out.println(maxHeap.peek()); // 70 (max at top)`,
      },
      {
        name: 'Operation: Extract Min/Max (with Heapify Down)',
        body: `Goal: Remove and return the root (min or max).

How it works:
  1. Save root value (min or max)
  2. Move LAST element to root
  3. Remove last element
  4. Heapify Down (Bubble Down): compare root with children, swap with the larger (max-heap) or smaller (min-heap) child
  5. Repeat until heap property restored

Time:  O(log n)
Space: O(1)`,
        ascii: `Max-Heap: [90, 80, 70, 50, 60]

Step 1: Save 90 (max)
Step 2: Move last (60) to root: [60, 80, 70, 50]

Step 3: Heapify Down:
  Compare 60 with children 80 and 70
  Largest child = 80 → SWAP
  [80, 60, 70, 50]

  Compare 60 with children 50 → 60 > 50, STOP

Result: [80, 60, 70, 50]   Returned: 90`,
        code: `PriorityQueue<Integer> minHeap = new PriorityQueue<>();
minHeap.offer(30); minHeap.offer(10); minHeap.offer(20);

int min = minHeap.poll(); // removes and returns 10
System.out.println("Extracted min: " + min); // 10
System.out.println(minHeap.peek()); // 20 (new min)`,
      },
      {
        name: 'Operation: Heapify (Build Heap)',
        body: `Goal: Convert an unsorted array into a heap efficiently.

Naive approach: insert one by one → O(n log n)
Better: Heapify from the last non-leaf node downward → O(n)

Last non-leaf node is at index: (n/2) - 1

Time:  O(n) — Floyd's algorithm
Space: O(1)`,
        ascii: `Array: [4, 10, 3, 5, 1]

Last non-leaf = index 1 (value 10)

Heapify index 1: children are 5 and 1 → 10>both, no swap
Heapify index 0: children are 10 and 3 → swap 4 and 10
  [10, 4, 3, 5, 1]
  Check 4 against children 5 and 1 → swap 4 and 5
  [10, 5, 3, 4, 1]

Min-Heap result: [1, 4, 3, 5, 10] (after min-heapify)`,
        code: `// Java builds heap internally when using PriorityQueue
import java.util.*;
int[] arr = {4, 10, 3, 5, 1};
PriorityQueue<Integer> heap = new PriorityQueue<>();
for (int x : arr) heap.offer(x);
// Heap is now built: peek() = 1 (min)`,
      },
      {
        name: 'Operation: Decrease Key / Increase Key',
        body: `Goal: Change the priority of an existing element, then restore heap.

Decrease Key (min-heap): value decreases → bubble UP
Increase Key (min-heap): value increases → bubble DOWN

This operation is used in Dijkstra's algorithm.

Time:  O(log n)`,
      },
    ],
    formulas: [
      { label: 'Insert', formula: 'O(log n)' },
      { label: 'Extract Min/Max', formula: 'O(log n)' },
      { label: 'Peek (get min/max)', formula: 'O(1)' },
      { label: 'Build Heap from array', formula: 'O(n)' },
      { label: 'Heap Sort', formula: 'O(n log n)' },
      { label: 'Left child of i', formula: '2i + 1' },
      { label: 'Right child of i', formula: '2i + 2' },
      { label: 'Parent of i', formula: '(i - 1) / 2' },
    ],
    freqTypes: [
      {
        type: 'Find Kth largest element',
        approach: 'Use a min-heap of size K. If new element > heap top, replace it.',
        example: {
          q: 'Kth largest in [3, 2, 1, 5, 6, 4], K=2',
          steps: ['Build min-heap of size 2', 'Add 3→{3}, add 2→{2,3}, add 1→skip, add 5→replace 2→{3,5}, add 6→replace 3→{5,6}, add 4→skip', 'Top of heap = 5'],
          answer: '5',
        },
      },
      {
        type: 'Merge K sorted arrays',
        approach: 'Put first element of each array into min-heap. Extract min, add next from same array.',
        example: {
          q: 'Merge [1,4], [2,5], [3,6]',
          steps: ['Heap: {1,2,3}', 'Extract 1, add 4: {2,3,4}', 'Extract 2, add 5: {3,4,5}', 'Extract 3, add 6: {4,5,6}', 'Extract remaining'],
          answer: '[1,2,3,4,5,6]',
        },
      },
    ],
  },


  // ============================================================
  // 10. TRIE
  // ============================================================
  trie: {
    title: 'Trie',
    why: 'Tries beat HashMaps for prefix-based lookups. Auto-complete in search engines, spell checkers, and IP routing all rely on Tries. Searching a word of length m takes O(m) — independent of dictionary size.',
    concepts: [
      {
        name: 'What is a Trie?',
        body: `A Trie (prefix tree) is a tree where each path from root to a node spells out a string prefix.

Key properties:
  • Root is empty
  • Each node represents one character
  • Paths from root = prefixes of stored strings
  • Nodes can be marked "end of word"
  • Children are an array of 26 (for a–z) or a Map

Why it's powerful:
  • Lookup takes O(m) where m = word length (not n = dictionary size)
  • Perfect for prefix queries: "Find all words starting with 'pro'"
  • Shared prefixes save memory

Real-world uses:
  • Search auto-complete
  • Spell checker
  • IP routing tables
  • DNA sequence matching`,
        ascii: `Words: "cat", "car", "card", "care", "bat"

         [root]
        /      \\
       c         b
       |         |
       a         a
      / \\        |
     t   r       t*
    (*) (*)      (bat)
        |
        d   e
       (*)  (*)
     (card)(care)

* = end of word marker`,
      },
      {
        name: 'Trie Node (Java)',
        code: `class TrieNode {
    TrieNode[] children = new TrieNode[26];
    boolean isEndOfWord = false;
}

class Trie {
    TrieNode root = new TrieNode();
}`,
      },
      {
        name: 'Operation: Insert',
        body: `Goal: Add a word into the Trie.

How it works:
  1. Start at root
  2. For each character in word:
     a. Compute index = char - 'a'
     b. If children[index] is null → create new node
     c. Move to children[index]
  3. Mark last node as isEndOfWord = true

Time:  O(m) where m = word length
Space: O(m) for new nodes`,
        ascii: `Insert "cat" into empty Trie:

root → create 'c' node
c    → create 'a' node
a    → create 't' node
t    → mark isEndOfWord = true

Trie path: root → c → a → t*`,
        code: `void insert(String word) {
    TrieNode curr = root;
    for (char c : word.toCharArray()) {
        int idx = c - 'a';
        if (curr.children[idx] == null) {
            curr.children[idx] = new TrieNode();
        }
        curr = curr.children[idx];
    }
    curr.isEndOfWord = true;
}`,
      },
      {
        name: 'Operation: Search',
        body: `Goal: Check if an exact word exists in the Trie.

How it works:
  1. Start at root
  2. For each character, follow the child
  3. If any child is null → word not found
  4. After last character, check isEndOfWord

Note: "car" and "card" both exist as paths. Only the one with isEndOfWord=true is a valid word.

Time:  O(m)
Space: O(1)`,
        ascii: `Search "car" in Trie containing "car" and "card":

root → c → a → r   (isEndOfWord = true ✓)
                ↓
               d   (isEndOfWord = true — this is "card")

search("car")  → true  (r node has isEndOfWord=true)
search("ca")   → false (a node has isEndOfWord=false)
search("carx") → false (no 'x' child after r)`,
        code: `boolean search(String word) {
    TrieNode curr = root;
    for (char c : word.toCharArray()) {
        int idx = c - 'a';
        if (curr.children[idx] == null) return false;
        curr = curr.children[idx];
    }
    return curr.isEndOfWord;
}`,
      },
      {
        name: 'Operation: Prefix Search (startsWith)',
        body: `Goal: Check if any word in the Trie starts with a given prefix.

How it works:
  Same as search, but we do NOT check isEndOfWord at the end.
  If we can follow all characters of the prefix → it exists.

Time:  O(m)
Space: O(1)`,
        code: `boolean startsWith(String prefix) {
    TrieNode curr = root;
    for (char c : prefix.toCharArray()) {
        int idx = c - 'a';
        if (curr.children[idx] == null) return false;
        curr = curr.children[idx];
    }
    return true; // prefix exists — don't check isEndOfWord
}`,
      },
      {
        name: 'Operation: Delete',
        body: `Goal: Remove a word from the Trie (do not break other words sharing the same prefix).

How it works:
  1. Check if word exists
  2. Unmark isEndOfWord for the last character
  3. If a node has no children AND is not end of another word → it can be deleted (clean up)

This is tricky to implement cleanly — easier to just unmark isEndOfWord.

Time:  O(m)`,
        code: `// Simple version: just unmark the end
boolean delete(String word) {
    TrieNode curr = root;
    for (char c : word.toCharArray()) {
        int idx = c - 'a';
        if (curr.children[idx] == null) return false; // word not found
        curr = curr.children[idx];
    }
    if (!curr.isEndOfWord) return false; // not a complete word
    curr.isEndOfWord = false; // unmark
    return true;
}`,
      },
    ],
    formulas: [
      { label: 'Insert', formula: 'O(m) where m = word length' },
      { label: 'Search', formula: 'O(m)' },
      { label: 'Prefix Search', formula: 'O(m)' },
      { label: 'Space per word', formula: 'O(m × alphabet size)' },
      { label: 'Space for n words of avg length m', formula: 'O(n × m)' },
    ],
    freqTypes: [
      {
        type: 'Auto-complete suggestions',
        approach: 'Insert all words. For a prefix, navigate to that node, then DFS all paths from there.',
        example: {
          q: 'Suggest all words starting with "car" from {cat, car, card, care, bat}',
          steps: ['Navigate to node for "car"', 'DFS from that node collecting complete words'],
          answer: '["car", "card", "care"]',
        },
      },
      {
        type: 'Count words with prefix',
        approach: 'Augment each node with a count. Increment on each insert path.',
        example: {
          q: 'How many words start with "ca"?',
          steps: ['Navigate to "ca" node', 'Return its count (updated during inserts)'],
          answer: '3 (cat, car, card, care → 4 actually)',
        },
      },
    ],
  },


  // ============================================================
  // 11. GRAPHS
  // ============================================================
  graphs: {
    title: 'Graphs',
    why: 'Graphs are the most powerful and general data structure. Social networks, Google Maps, the internet — all are graphs. Mastering graphs means mastering BFS, DFS, shortest path, and cycle detection.',
    concepts: [
      {
        name: 'What is a Graph?',
        body: `A graph is a set of vertices (nodes) connected by edges.

Unlike trees, graphs:
  • Can have cycles
  • Can be disconnected
  • Edges can be directed or undirected
  • Edges can have weights

Key terminology:
  • Vertex (V): a node
  • Edge (E): connection between two vertices
  • Degree: number of edges connected to a vertex
  • Path: sequence of vertices connected by edges
  • Cycle: path that starts and ends at same vertex
  • Connected Graph: every vertex can reach every other

Types:
  • Undirected: edges have no direction (A—B means A↔B)
  • Directed (Digraph): edges have direction (A→B not same as B→A)
  • Weighted: edges have costs/distances
  • DAG (Directed Acyclic Graph): directed, no cycles`,
        ascii: `Undirected Graph:
  1 — 2
  |   |
  3 — 4
  |
  5

Directed Graph:
  1 → 2 → 3
  ↑       |
  4 ← ← ←

Weighted Graph:
  A --(5)-- B
  |         |
 (3)       (2)
  |         |
  C --(4)-- D`,
      },
      {
        name: 'Graph Representations',
        body: `Two main ways to represent a graph:

1. Adjacency Matrix: 2D boolean array
   matrix[i][j] = true if edge from i to j
   Space: O(V²) — even if sparse

2. Adjacency List: array of lists
   list[i] = list of all neighbors of vertex i
   Space: O(V + E) — efficient for sparse graphs

Most interview problems use Adjacency List.`,
        ascii: `Graph: 4 vertices, edges: (0,1)(0,2)(1,3)(2,3)

Adjacency Matrix:
    0  1  2  3
0 [ 0, 1, 1, 0 ]
1 [ 1, 0, 0, 1 ]
2 [ 1, 0, 0, 1 ]
3 [ 0, 1, 1, 0 ]

Adjacency List:
0: [1, 2]
1: [0, 3]
2: [0, 3]
3: [1, 2]`,
        code: `int V = 4;
// Adjacency List (undirected graph)
List<List<Integer>> adj = new ArrayList<>();
for (int i = 0; i < V; i++) adj.add(new ArrayList<>());

// Add edge 0-1 (undirected)
void addEdge(int u, int v) {
    adj.get(u).add(v);
    adj.get(v).add(u); // remove for directed graph
}

addEdge(0, 1); addEdge(0, 2);
addEdge(1, 3); addEdge(2, 3);`,
      },
      {
        name: 'Operation: BFS (Breadth First Search)',
        body: `Goal: Visit all vertices level by level, starting from a source.

How it works:
  1. Enqueue source, mark as visited
  2. While queue not empty:
     a. Dequeue vertex u
     b. Process u
     c. For each unvisited neighbor v: mark visited, enqueue v

Uses:
  • Shortest path in unweighted graph
  • Level-order traversal
  • Finding all reachable nodes

Time:  O(V + E)
Space: O(V)`,
        ascii: `Graph: 0-(1)-(3)
             |
            (2)-(4)

BFS from 0:
Queue: [0]
Process 0 → enqueue neighbors 1, 2: [1, 2]
Process 1 → enqueue 3: [2, 3]
Process 2 → enqueue 4: [3, 4]
Process 3 → no new neighbors: [4]
Process 4 → done

BFS order: 0, 1, 2, 3, 4`,
        code: `void bfs(int start, int V) {
    boolean[] visited = new boolean[V];
    Queue<Integer> queue = new LinkedList<>();

    visited[start] = true;
    queue.offer(start);

    while (!queue.isEmpty()) {
        int u = queue.poll();
        System.out.print(u + " ");

        for (int v : adj.get(u)) {
            if (!visited[v]) {
                visited[v] = true;
                queue.offer(v);
            }
        }
    }
}`,
      },
      {
        name: 'Operation: DFS (Depth First Search)',
        body: `Goal: Explore as deep as possible along each branch before backtracking.

How it works (recursive):
  1. Mark current vertex as visited
  2. Process current vertex
  3. For each unvisited neighbor: recurse

Uses:
  • Cycle detection
  • Topological sort
  • Finding connected components
  • Solving mazes/puzzles

Time:  O(V + E)
Space: O(V) recursion stack`,
        ascii: `Graph: 0-(1)-(3)
             |
            (2)-(4)

DFS from 0:
Visit 0 → go to 1
  Visit 1 → go to 3
    Visit 3 → no new neighbors, backtrack
  Backtrack to 1, no more neighbors
Backtrack to 0 → go to 2
  Visit 2 → go to 4
    Visit 4 → done

DFS order: 0, 1, 3, 2, 4`,
        code: `void dfs(int u, boolean[] visited) {
    visited[u] = true;
    System.out.print(u + " ");

    for (int v : adj.get(u)) {
        if (!visited[v]) {
            dfs(v, visited);
        }
    }
}

// Call:
boolean[] visited = new boolean[V];
dfs(0, visited);`,
      },
      {
        name: 'Operation: Cycle Detection (Undirected)',
        body: `Goal: Detect if an undirected graph contains a cycle.

How it works (BFS/DFS with parent tracking):
  During DFS, if we visit a neighbor that is already visited AND is not the parent → cycle!

Time:  O(V + E)
Space: O(V)`,
        ascii: `Graph: 0-1-2-0 (triangle → cycle!)

DFS from 0, parent=-1:
  Visit 1, parent=0
    Visit 2, parent=1
      Neighbor 0 is visited and not parent → CYCLE!`,
        code: `boolean hasCycleUndirected(int u, int parent, boolean[] visited) {
    visited[u] = true;
    for (int v : adj.get(u)) {
        if (!visited[v]) {
            if (hasCycleUndirected(v, u, visited)) return true;
        } else if (v != parent) {
            return true; // visited neighbor that's not parent = cycle
        }
    }
    return false;
}`,
      },
      {
        name: 'Operation: Shortest Path (BFS — Unweighted)',
        body: `Goal: Find the shortest path (minimum edges) from source to all vertices.

BFS naturally gives shortest path in unweighted graphs because it explores level by level.

How it works:
  Track distance array: dist[v] = min edges from source to v.
  Initialize dist[source] = 0, all others = infinity.
  During BFS: dist[v] = dist[u] + 1 for each neighbor.

Time:  O(V + E)
Space: O(V)`,
        code: `int[] shortestPath(int start, int V) {
    int[] dist = new int[V];
    Arrays.fill(dist, -1);
    dist[start] = 0;

    Queue<Integer> queue = new LinkedList<>();
    queue.offer(start);

    while (!queue.isEmpty()) {
        int u = queue.poll();
        for (int v : adj.get(u)) {
            if (dist[v] == -1) { // not visited
                dist[v] = dist[u] + 1;
                queue.offer(v);
            }
        }
    }
    return dist; // dist[i] = shortest path length from start to i
}`,
      },
      {
        name: 'Operation: Connected Components',
        body: `Goal: Count how many separate connected components exist in the graph.

How it works:
  Run DFS/BFS from each unvisited vertex.
  Each new DFS start = new component.

Time:  O(V + E)`,
        code: `int countComponents(int V) {
    boolean[] visited = new boolean[V];
    int count = 0;
    for (int i = 0; i < V; i++) {
        if (!visited[i]) {
            dfs(i, visited);
            count++; // new component
        }
    }
    return count;
}`,
      },
    ],
    formulas: [
      { label: 'BFS / DFS Time', formula: 'O(V + E)' },
      { label: 'BFS / DFS Space', formula: 'O(V)' },
      { label: 'Adjacency List Space', formula: 'O(V + E)' },
      { label: 'Adjacency Matrix Space', formula: 'O(V²)' },
      { label: 'BFS Shortest Path (unweighted)', formula: 'O(V + E)' },
    ],
    freqTypes: [
      {
        type: 'Number of islands (grid as graph)',
        approach: 'Each cell is a vertex. DFS/BFS from each unvisited land cell, mark all connected. Count DFS calls.',
        example: {
          q: 'Count islands in grid: [[1,1,0],[0,1,0],[0,0,1]]',
          steps: ['DFS from (0,0): marks (0,0),(0,1),(1,1) → island 1', 'DFS from (2,2) → island 2'],
          answer: '2 islands',
        },
      },
      {
        type: 'Detect cycle in directed graph',
        approach: 'DFS with recursion stack. If we revisit a node currently in the stack → cycle.',
        example: {
          q: 'Does graph 0→1→2→0 have a cycle?',
          steps: ['Visit 0 (recStack[0]=true)', 'Visit 1 (recStack[1]=true)', 'Visit 2 (recStack[2]=true)', 'Neighbor 0 is in recStack → CYCLE'],
          answer: 'Yes, cycle detected',
        },
      },
    ],
  },

};
