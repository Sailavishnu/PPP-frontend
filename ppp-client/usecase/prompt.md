Analyze the current content in `frontend/src/data`.

Before modifying anything:

1. Audit every subject.
2. Identify:

   * Existing topics
   * Missing topics
   * Topics needing expansion
   * Misplaced topics
   * Duplicate content
3. Create `frontend/usecase/dataupdate.md` containing:

   * Current Analysis
   * Missing Content
   * Structural Changes
   * Expansion Plan
   * Estimated Growth

After generating the report, begin implementation.

# Global Rules

* Content is for complete beginners and placement preparation.
* Focus on understanding, not memorization.
* Use simple language.
* Prefer visual explanations over text-heavy explanations.
* Use Mermaid and ASCII diagrams wherever useful.
* Use Java only for code examples.
* DAA and DSA Patterns should use pseudocode only.
* No C, C++, Python, JavaScript, or other languages.
* No direct solution dumps.
* No pattern explanations inside DSA.
* No LeetCode solutions.
* Remove Web Development completely.

---

# DSA

Keep DSA focused only on Data Structures.

Topics:

* Arrays
* Strings
* Linked List
* Stack
* Queue
* Hashing
* Trees
* BST
* Heap
* Trie
* Graph

For every Data Structure follow this exact flow:

## 1. Introduction

* What is it?
* Why do we need it?
* Real-world use cases
* When to use it
* When not to use it
* Comparison with similar structures

## 2. Visual Representation

Use Mermaid and ASCII diagrams.

## 3. Operations Overview

Create a table:

| Operation | Time Complexity |
| --------- | --------------- |
| ...       | ...             |

## 4. Operation Deep Dive

For EVERY operation:

### Explain

* Goal
* How it works
* Step-by-step process

### Visualize

Show:

* Initial State
* Intermediate State
* Final State

Use ASCII and Mermaid diagrams.

### Edge Cases

Explain:

* Empty structure
* Single element
* Full structure (if applicable)
* Invalid positions
* Duplicate values

### Examples

Provide multiple examples.

### Complexity

* Time Complexity
* Space Complexity

### Java Code

Provide simple beginner-friendly code only after complete explanation.

Priority:
Concept > Visualization > Examples > Code

Spend most content on operations and understanding.

---

# DAA

Move:

* Recursion
* Divide & Conquer
* Dynamic Programming
* Greedy
* Backtracking
* Branch & Bound

from DSA into DAA.

Topics:

* Brute Force
* Divide & Conquer
* Decrease & Conquer
* Transform & Conquer
* Time-Space Tradeoff
* Greedy
* Dynamic Programming
* Backtracking
* Branch & Bound

For each:

## Concept

## Intuition

## Working

## Visual Explanation

## Advantages

## Limitations

## Applications

## Complexity

Use:

* Diagrams
* Mermaid
* Step-by-step walkthroughs

Do not provide language-specific code.

Provide:

* Algorithm Explanation
* Pseudocode
* Complexity Analysis

---

# DSA Patterns

Create a completely separate subject named:

## DSA Patterns

Purpose:
Teach problem-solving approaches, not data structures.

For every pattern follow:

## Pattern Overview

* What it is
* Why it works
* When to use
* Recognition clues

## Visual Explanation

Use Mermaid and ASCII diagrams.

## Dry Run

Step-by-step walkthrough.

## Related Problems

List relevant LeetCode problems only.
Do not provide solutions.

## Pseudocode

Add a section:

"Try Converting Into Code"

Provide only pseudocode.

Do not provide actual code.

Cover all 30 patterns:

1. Two Pointers
2. Sliding Window
3. Prefix Sum
4. Fast & Slow Pointers
5. Binary Search
6. Binary Search on Answer
7. Merge Intervals
8. Cyclic Sort
9. Linked List In-Place Reversal
10. Monotonic Stack
11. Monotonic Deque
12. Top K Elements (Heap)
13. K-Way Merge
14. BFS (Level Order Traversal)
15. DFS + Backtracking
16. Tree Traversals
17. BST Patterns
18. Trie
19. Union Find
20. Topological Sort
21. Dijkstra
22. DP (1D)
23. DP (2D Grid)
24. DP Knapsack Variants
25. DP Subsequences (LCS/LIS)
26. DP Intervals
27. DP on Trees
28. Bit Manipulation
29. Math & Number Theory
30. Greedy

Goal:
Students should understand when and why a pattern is used before attempting problems.

---

# OOP

Expand significantly.

Include:

* Class & Object
* Constructor & Destructor
* Encapsulation
* Abstraction
* Inheritance
* Polymorphism
* Overloading
* Overriding
* Access Modifiers
* Static Members
* Interfaces
* Abstract Classes
* Association
* Aggregation
* Composition

For each:

* Concept
* Real-world Analogy
* Diagrams
* Java Example
* Comparison Tables
* Interview Questions

---

# SQL / DBMS

Organize into:

* Database Basics
* Keys
* Constraints
* DDL
* DML
* Queries
* Joins
* Set Operations
* Nested Queries
* Views
* Indexes
* Stored Procedures
* Triggers
* Normalization
* Transactions
* ACID
* Concurrency Control
* Locks
* Deadlocks

For each:

* Concept
* Diagrams
* Examples
* Query Examples
* Interview Questions

---

# Operating System

Include:

* OS Basics
* Processes
* Threads
* Scheduling
* Synchronization
* Semaphores
* Deadlocks
* Memory Management
* Paging
* Segmentation
* Virtual Memory
* Disk Scheduling
* File Systems

Use:

* Visuals
* Examples
* Comparisons
* Interview Questions

---

# Computer Networks

Include:

* OSI
* TCP/IP
* TCP vs UDP
* IP Addressing
* Subnetting
* Routing
* DNS
* HTTP/HTTPS
* FTP
* SMTP
* ARP
* DHCP
* Flow Control
* Congestion Control
* Security Basics

Use:

* Visuals
* Packet Flow Diagrams
* Examples
* Interview Questions

---

# Software Engineering

Include:

* SDLC
* Requirement Engineering
* Agile
* Scrum
* Testing
* Risk Management

UML:

* Use Case
* Class
* Sequence
* Activity
* State
* Component
* Deployment

For each UML:

* Purpose
* Symbols
* Diagram
* Example
* Usage

---

# COA

Include:

* Organization vs Architecture
* Instruction Cycle
* CPU Architecture
* Registers
* Memory Hierarchy
* Cache
* Virtual Memory
* Addressing Modes
* Instruction Formats
* Pipelining
* RISC vs CISC
* I/O Organization

Use:

* Diagrams
* Comparisons
* Examples

---

# System Design

Include:

* Scalability
* Availability
* Reliability
* Latency
* Throughput
* Load Balancer
* Caching
* Replication
* Sharding
* Consistent Hashing
* Message Queues
* CDN
* Monolith vs Microservices
* CAP Theorem

For each:

* Concept
* Diagram
* Real-world Example
* Advantages
* Tradeoffs

Final goal: create a beginner-friendly, visual-first, placement-ready learning platform where concepts are deeply explained, operations are thoroughly visualized, and understanding is prioritized over coding.



Additional Requirements

## DSA Enhancements

For every Data Structure, cover **all commonly used operations**, not just basic ones.

### Arrays

* Traversal
* Access
* Search (Linear, Binary)
* Insert (Beginning, Middle, End)
* Delete (Beginning, Middle, End)
* Update
* Resize
* Rotate
* Reverse
* Merge
* Split

### Linked List

* Traversal
* Search
* Insert (Beginning, End, Position)
* Delete (Beginning, End, Position)
* Update
* Reverse
* Detect Cycle
* Find Middle
* Merge Lists
* Split List

### Stack

* Push
* Pop
* Peek/Top
* IsEmpty
* IsFull
* Size
* Clear

### Queue

* Enqueue
* Dequeue
* Front
* Rear
* Circular Queue Operations
* Priority Queue Basics
* Deque Operations

### Hashing

* Insert
* Search
* Delete
* Collision Handling
* Rehashing

### Trees / BST

* Traversals
* Insert
* Delete
* Search
* Height
* Depth
* Successor
* Predecessor
* Balance Check

### Heap

* Insert
* Delete
* Heapify
* Extract Min/Max
* Increase Key
* Decrease Key

### Trie

* Insert
* Search
* Prefix Search
* Delete

### Graph

* Add Vertex
* Remove Vertex
* Add Edge
* Remove Edge
* BFS
* DFS
* Connectivity Check
* Cycle Detection
* Shortest Path Basics

For every operation:

1. Purpose
2. Step-by-step explanation
3. Before/After diagrams
4. Mermaid visualization
5. Edge cases
6. Multiple examples
7. Time complexity
8. Space complexity
9. Java implementation

Priority:

Concept → Visualization → Examples → Complexity → Java Code

Students should fully understand the operation before seeing code.

---

## DAA Enhancements

For every technique:

* Concept
* Intuition
* Working
* Visualization
* Advantages
* Limitations
* Applications
* Complexity

### Mandatory

Solve **2–3 representative problems** for each technique.

For every problem:

* Problem Statement
* Why this technique fits
* Step-by-step walkthrough
* Visual explanation
* Mermaid diagrams where applicable
* Dry run
* Complexity Analysis
* Pseudocode

### Example Mapping

#### Brute Force

* Linear Search
* String Matching
* Selection Sort

#### Divide & Conquer

* Merge Sort
* Quick Sort
* Binary Search

#### Decrease & Conquer

* Binary Search
* Insertion Sort
* Topological Sort (basic idea)

#### Transform & Conquer

* Heap Sort
* AVL/BST Transformations
* Balanced Search Structures

#### Time-Space Tradeoff

* Hash Table Lookup
* Prefix Sum
* Memoization Basics

#### Greedy

* Activity Selection
* Fractional Knapsack
* Huffman Coding

#### Dynamic Programming

* Fibonacci
* 0/1 Knapsack
* Longest Common Subsequence

#### Backtracking

* N Queens
* Sum of Subsets
* Rat in a Maze

#### Branch & Bound

* Travelling Salesman Problem
* 0/1 Knapsack
* Job Assignment Problem

Focus on understanding:

* Why the algorithm works
* How decisions are made
* How complexity changes

Do not jump directly to pseudocode.

Flow:

Problem → Intuition → Visualization → Dry Run → Complexity → Pseudocode
