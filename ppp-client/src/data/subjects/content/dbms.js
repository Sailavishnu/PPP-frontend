export const DBMS_CONTENT = {
  dbms_vs_rdbms: {
    title: 'DBMS vs RDBMS',
    why: 'First question in almost every DBMS interview. You must know the difference clearly and give examples.',

    concepts: [
      {
        name: 'What is a DBMS?',
        body: `A Database Management System (DBMS) is software that manages, stores, and retrieves data.
It provides an interface between users and the database.

Examples: MS Access, XML-based databases, file systems managed by software.

Key features:
  - Data storage and retrieval
  - Data security and access control
  - Backup and recovery
  - Concurrent access management

Does NOT necessarily enforce relationships between tables.
Does NOT require a strict schema in all cases.`,
      },
      {
        name: 'What is an RDBMS?',
        body: `A Relational DBMS stores data in tables (relations) with rows and columns.
Enforces relationships between tables using keys (Primary Key, Foreign Key).
Based on E.F. Codd's relational model (1970).

Examples: MySQL, PostgreSQL, Oracle, SQL Server, SQLite.

Key features over DBMS:
  - Data stored in structured tables
  - Relationships enforced between tables
  - Supports SQL (Structured Query Language)
  - ACID properties guaranteed
  - Normalization supported`,
      },
      {
        name: 'Key Differences',
        body: `Feature              DBMS                      RDBMS
─────────────────────────────────────────────────────────────
Data storage         Files / hierarchical       Tables (rows & columns)
Relationships        Not enforced               Enforced via keys
Normalization        Not supported              Supported
ACID compliance      Partial / none             Full
Query language       Proprietary / none         SQL (standardized)
Data redundancy      High                       Minimized
Examples             MS Access, XML DB          MySQL, Oracle, PostgreSQL
Suitable for         Small applications         Large, complex systems`,
      },
    ],

    freqTypes: [
      {
        type: 'Interview: Difference between DBMS and RDBMS?',
        approach: 'Give 3 clear points: data model, relationship enforcement, ACID compliance.',
        example: {
          q: 'What is the main difference between DBMS and RDBMS?',
          steps: [
            'DBMS stores data as files or hierarchies; RDBMS stores in tables with rows and columns.',
            'RDBMS enforces relationships between tables via primary and foreign keys; DBMS does not.',
            'RDBMS guarantees ACID properties; DBMS may not.',
          ],
          answer: 'RDBMS is a DBMS with relational data model, SQL support, and ACID guarantee.',
        },
      },
    ],
  },


  // ============================================================
  // 2. SCHEMA & DATA MODELS
  // ============================================================
  schema: {
    title: 'Schema & Data Models',
    why: 'Schema defines the structure of the database. Interviews test whether you understand the three-level architecture and what a schema actually means.',

    concepts: [
      {
        name: 'What is a Schema?',
        body: `A schema is the logical structure (blueprint) of a database.
It defines: tables, columns, data types, constraints, and relationships.

Three-Level ANSI/SPARC Architecture:

1. External Level (View Level):
   - What individual users see
   - Different users may see different views of same data
   - E.g., a student sees only their own grades

2. Conceptual Level (Logical Level):
   - The overall logical structure of the entire database
   - Defines all tables, relationships, constraints
   - Hidden from end users

3. Internal Level (Physical Level):
   - How data is physically stored on disk
   - Indexes, file organization, storage blocks
   - Hidden from most users`,
        ascii: `┌─────────────────────────────────────┐
│  External Level (User Views)         │
│  View1    View2    View3             │
├─────────────────────────────────────┤
│  Conceptual Level (Logical Schema)   │
│  Tables, Relationships, Constraints  │
├─────────────────────────────────────┤
│  Internal Level (Physical Storage)   │
│  Files, Indexes, Blocks              │
└─────────────────────────────────────┘`,
      },
      {
        name: 'Data Independence',
        body: `Data independence means changing one level does not affect the level above it.

Logical Data Independence:
  - Change conceptual schema without affecting external views
  - Example: adding a new column to a table doesn't break existing user views

Physical Data Independence:
  - Change physical storage without affecting logical schema
  - Example: changing index type or file organization doesn't change table definitions

Edge Case:
  Physical independence is easier to achieve than logical independence.
  Most modern RDBMS provide good physical independence via abstraction layers.`,
      },
    ],
  },


  // ============================================================
  // 3. KEYS
  // ============================================================
  keys: {
    title: 'Keys in RDBMS',
    why: 'Keys are the foundation of relational databases. Every question about normalization, joins, and integrity involves keys. Know all types and their differences cold.',

    concepts: [
      {
        name: 'Primary Key',
        body: `A Primary Key (PK) uniquely identifies each row in a table.
Rules:
  - Must be UNIQUE — no two rows can have the same PK value
  - Must be NOT NULL — cannot be empty
  - Each table can have only ONE primary key
  - Can be single column or composite (multiple columns together)

Example:
  In Student(RollNo, Name, Email), RollNo is the primary key.

Edge Case:
  Auto-increment integers are commonly used as PKs (1, 2, 3...) to ensure uniqueness without manual management.
  Using a mutable attribute (like email) as PK is risky — if email changes, all foreign key references break.`,
        ascii: `Student Table:
┌────────┬────────────┬────────────────────┐
│ RollNo │ Name       │ Email              │
│  (PK)  │            │                    │
├────────┼────────────┼────────────────────┤
│   1    │ Alice      │ alice@mail.com      │
│   2    │ Bob        │ bob@mail.com        │
│   3    │ Charlie    │ charlie@mail.com    │
└────────┴────────────┴────────────────────┘
RollNo: unique, not null → valid PK`,
      },
      {
        name: 'Foreign Key',
        body: `A Foreign Key (FK) in one table references the Primary Key of another table.
Enforces REFERENTIAL INTEGRITY — you cannot insert a FK value that doesn't exist in the referenced table.

Example:
  Enrollment(StudentID, CourseID)
  StudentID is a FK referencing Student(RollNo)
  CourseID is a FK referencing Course(CourseID)

Edge Case:
  Cascade operations: what happens to FK rows when the referenced PK row is deleted?
    ON DELETE CASCADE    : delete child rows automatically
    ON DELETE SET NULL   : set FK column to NULL
    ON DELETE RESTRICT   : prevent deletion if children exist (default in most DBs)

  Circular FK references are possible but dangerous — handle carefully.`,
        ascii: `Student              Enrollment
┌────────┬──────┐    ┌───────────┬──────────┐
│ RollNo │ Name │    │ StudentID │ CourseID │
│  (PK)  │      │    │   (FK)    │   (FK)   │
├────────┼──────┤    ├───────────┼──────────┤
│   1    │Alice │◄───│     1     │   CS101  │
│   2    │Bob   │◄───│     2     │   CS101  │
└────────┴──────┘    │     1     │   MA201  │
                     └───────────┴──────────┘`,
      },
      {
        name: 'Candidate Key',
        body: `A Candidate Key is any column (or set of columns) that can qualify as a primary key.
Properties: unique + not null.

A table can have MULTIPLE candidate keys.
One is chosen as the Primary Key; the rest become Alternate Keys.

Example:
  Employee(EmpID, AadharNo, Email, Name)
  Candidate keys: {EmpID}, {AadharNo}, {Email} — all three are unique and not null.
  If EmpID is chosen as PK → AadharNo and Email are alternate keys.

Edge Case:
  A composite candidate key: (FirstName, LastName) might be unique together even if neither is unique alone.
  However, composite candidate keys are fragile in practice — prefer surrogate keys.`,
      },
      {
        name: 'Composite Key',
        body: `A key made of TWO or MORE columns together that uniquely identify a row.
No single column alone is sufficient.

Example:
  Enrollment(StudentID, CourseID, EnrollDate)
  PK = (StudentID, CourseID) — a student can enroll in multiple courses, a course has multiple students,
  but the COMBINATION is unique.

Edge Case:
  Composite keys as foreign keys: the child table must reference ALL columns of the composite PK.
  Composite keys make joins verbose — often replaced by a surrogate auto-increment ID in practice.`,
        ascii: `Enrollment Table:
┌───────────┬──────────┬────────────┐
│ StudentID │ CourseID │ EnrollDate │
│    (PK)   │   (PK)   │            │  ← composite PK
├───────────┼──────────┼────────────┤
│     1     │  CS101   │ 2024-01-10 │
│     1     │  MA201   │ 2024-01-11 │  ← same student, different course ✓
│     2     │  CS101   │ 2024-01-10 │  ← same course, different student ✓
│     1     │  CS101   │  (ERROR)   │  ← duplicate PK combination ✗
└───────────┴──────────┴────────────┘`,
      },
      {
        name: 'Super Key',
        body: `A Super Key is ANY set of columns that can uniquely identify a row.
A super key may have extra columns beyond the minimum needed.

All primary keys and candidate keys are super keys.
Not all super keys are candidate keys.

Example:
  Student(RollNo, Name, Email)
  Super keys: {RollNo}, {Email}, {RollNo, Name}, {RollNo, Email}, {RollNo, Name, Email}, ...
  Candidate keys: {RollNo}, {Email}  ← minimal super keys`,
      },
      {
        name: 'Unique Key',
        body: `Similar to Primary Key — enforces uniqueness.
Differences from PK:
  - Can contain NULL values (one NULL allowed per column in most databases)
  - A table can have MULTIPLE unique keys
  - Not used for foreign key references by convention

Example:
  Employee(EmpID PK, AadharNo UNIQUE, Email UNIQUE, Name)
  AadharNo and Email are unique keys — no two employees share them, but they can be NULL.`,
      },
    ],

    formulas: [
      { label: 'Primary Key',   formula: 'Unique + Not Null + One per table' },
      { label: 'Foreign Key',   formula: 'References PK of another table — enforces referential integrity' },
      { label: 'Candidate Key', formula: 'Minimal Super Key — could be PK' },
      { label: 'Composite Key', formula: 'Two or more columns together form the key' },
      { label: 'Super Key',     formula: 'Any set of columns that uniquely identifies a row (may have extras)' },
      { label: 'Unique Key',    formula: 'Like PK but allows NULL, multiple per table' },
    ],

    freqTypes: [
      {
        type: 'Primary Key vs Unique Key',
        approach: 'Three differences: NULL allowed, count per table, FK reference.',
        example: {
          q: 'What is the difference between Primary Key and Unique Key?',
          steps: [
            'Primary Key: NOT NULL enforced. Unique Key: allows NULL.',
            'Only one Primary Key per table. Multiple Unique Keys allowed.',
            'Foreign Keys typically reference Primary Keys, not Unique Keys.',
          ],
          answer: 'PK = unique + not null + one per table. Unique Key = unique + nullable + many per table.',
        },
      },
    ],
  },


  // ============================================================
  // 4. ER DIAGRAM
  // ============================================================
  er_diagram: {
    title: 'ER Diagram (Entity-Relationship Diagram)',
    why: 'ER diagrams are how you design a database before writing SQL. Interviewers ask you to draw ER diagrams for real-world scenarios — library, hospital, college, e-commerce.',

    concepts: [
      {
        name: 'Components of ER Diagram',
        body: `Entity: A real-world object about which data is stored.
  Strong Entity: exists independently. E.g., Student, Product.
  Weak Entity: depends on another entity for existence. E.g., Dependent (depends on Employee).
  Represented as: Rectangle (strong), Double Rectangle (weak)

Attribute: Property of an entity.
  Simple: cannot be divided. E.g., Age, Name.
  Composite: can be divided. E.g., Name → {FirstName, LastName}.
  Multivalued: can have multiple values. E.g., PhoneNumbers.
  Derived: computed from other attributes. E.g., Age from DateOfBirth.
  Represented as: Oval (simple), Double Oval (multivalued), Dashed Oval (derived)

Relationship: Association between entities.
  Represented as: Diamond

Cardinality: How many instances relate to each other.
  1:1   — One-to-One
  1:N   — One-to-Many
  M:N   — Many-to-Many`,
        ascii: `Entity:       [ Student ]
Attribute:    Student → (RollNo), (Name), (Age)
Relationship: [ Student ] ──<Enrolls>── [ Course ]

ER Diagram for Student-Course:

(RollNo)  (Name)        (CourseID) (CourseName)
   │        │                │         │
 [Student] ──── <Enrolls> ──── [Course]
                  M        N
(Many students can enroll in many courses)`,
      },
      {
        name: 'Cardinality — Explained with Examples',
        body: `One-to-One (1:1):
  Each entity in A relates to at most one in B, and vice versa.
  Example: Person ←→ Passport (one person has one passport)

One-to-Many (1:N):
  One entity in A relates to many in B, but each B relates to only one A.
  Example: Department ←→ Employee (one department has many employees)

Many-to-Many (M:N):
  Many in A relate to many in B.
  Example: Student ←→ Course (students take many courses, courses have many students)
  Implementation: requires a junction/bridge table.

Edge Case:
  M:N relationships CANNOT be directly represented in a relational table.
  You must create a bridge table: Enrollment(StudentID, CourseID) with both as composite PK.`,
        ascii: `1:1  Person ──────────── Passport
1:N  Department ──────── Employee (many on right)
               ─────── Employee
               ─────── Employee
M:N  Student ──────────── Course
     Student ──────────── Course
     Student ──────────── Course`,
      },
      {
        name: 'Participation Constraints',
        body: `Total Participation (mandatory):
  Every entity in the set MUST participate in at least one relationship.
  Represented by double line.
  Example: Every employee MUST belong to a department.

Partial Participation (optional):
  Some entities may not participate.
  Represented by single line.
  Example: Some employees may not manage a project.`,
      },
    ],

    freqTypes: [
      {
        type: 'Design ER Diagram for a Library System',
        approach: 'Identify entities, attributes, relationships, cardinality.',
        example: {
          q: 'Design an ER diagram for a Library Management System.',
          steps: [
            'Entities: Book, Member, Author, Branch.',
            'Attributes: Book(ISBN, Title, Genre), Member(MemberID, Name, Email), Author(AuthorID, Name).',
            'Relationships: Member –<Borrows>– Book (M:N), Author –<Writes>– Book (M:N), Book –<Stored_In>– Branch (M:N).',
            'Bridge tables needed: Borrow(MemberID, ISBN, BorrowDate, ReturnDate), BookAuthor(ISBN, AuthorID).',
          ],
          answer: '4 entities, 3 M:N relationships, 2 bridge tables needed.',
        },
      },
    ],
  },


  // ============================================================
  // 5. SQL — ALL COMMANDS
  // ============================================================
  sql: {
    title: 'SQL — Structured Query Language',
    why: 'SQL is tested in every technical interview. From startups to FAANG. You must write queries fluently — not just know syntax, but understand what each clause does and in what order they execute.',

    concepts: [
      {
        name: 'SQL Command Categories',
        body: `DDL — Data Definition Language: defines structure.
  CREATE, ALTER, DROP, TRUNCATE, RENAME

DML — Data Manipulation Language: manipulates data.
  SELECT, INSERT, UPDATE, DELETE

DCL — Data Control Language: access control.
  GRANT, REVOKE

TCL — Transaction Control Language: manages transactions.
  COMMIT, ROLLBACK, SAVEPOINT

DQL — Data Query Language (subset of DML):
  SELECT (sometimes classified separately)`,
      },
      {
        name: 'SELECT — Basic Querying',
        body: `The most used SQL command. Retrieves data from one or more tables.

Clause execution ORDER (not writing order):
  FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT

Writing order vs Execution order is a common interview trick.
You write SELECT first, but the DB executes FROM first.

Edge Case:
  SELECT * is fine for exploration but bad in production — fetches unnecessary columns, slows query.
  Column aliases (AS) defined in SELECT are NOT available in WHERE clause — because WHERE runs before SELECT.`,
        code: `-- Basic select
SELECT Name, Age FROM Student;

-- All columns
SELECT * FROM Student;

-- With alias
SELECT Name AS StudentName, Age AS StudentAge FROM Student;

-- Distinct values
SELECT DISTINCT Department FROM Employee;

-- With condition
SELECT * FROM Employee WHERE Salary > 50000;

-- Sorted
SELECT * FROM Employee ORDER BY Salary DESC;

-- Limit results
SELECT * FROM Employee ORDER BY Salary DESC LIMIT 5;`,
      },
      {
        name: 'WHERE Clause',
        body: `Filters rows BEFORE grouping or aggregation.
Supports: =, !=, <, >, <=, >=, BETWEEN, IN, NOT IN, LIKE, IS NULL, IS NOT NULL, AND, OR, NOT.

LIKE patterns:
  % → zero or more characters
  _ → exactly one character

Edge Case:
  NULL comparisons: WHERE col = NULL is WRONG — always use IS NULL or IS NOT NULL.
  BETWEEN is inclusive on both ends: BETWEEN 10 AND 20 includes 10 and 20.`,
        code: `-- Comparison
SELECT * FROM Employee WHERE Department = 'IT';

-- Range
SELECT * FROM Employee WHERE Salary BETWEEN 30000 AND 70000;

-- List membership
SELECT * FROM Employee WHERE Department IN ('IT', 'HR', 'Finance');

-- Pattern matching
SELECT * FROM Student WHERE Name LIKE 'A%';      -- starts with A
SELECT * FROM Student WHERE Name LIKE '_o%';     -- second letter is 'o'

-- NULL check
SELECT * FROM Employee WHERE ManagerID IS NULL;  -- top-level employees

-- Compound conditions
SELECT * FROM Employee WHERE Department = 'IT' AND Salary > 60000;`,
      },
      {
        name: 'GROUP BY & HAVING',
        body: `GROUP BY: groups rows with the same column value. Used with aggregate functions.
Aggregate functions: COUNT(), SUM(), AVG(), MIN(), MAX().

HAVING: filters GROUPS (like WHERE but for groups, runs AFTER GROUP BY).

Key difference:
  WHERE  → filters individual rows (before grouping)
  HAVING → filters groups (after grouping)

Edge Case:
  Every column in SELECT must either be in GROUP BY or inside an aggregate function.
  Violating this rule causes an error in strict SQL mode.`,
        code: `-- Count employees per department
SELECT Department, COUNT(*) AS EmpCount
FROM Employee
GROUP BY Department;

-- Average salary per department
SELECT Department, AVG(Salary) AS AvgSal
FROM Employee
GROUP BY Department;

-- Departments with more than 5 employees (HAVING)
SELECT Department, COUNT(*) AS EmpCount
FROM Employee
GROUP BY Department
HAVING COUNT(*) > 5;

-- WHERE vs HAVING together
SELECT Department, AVG(Salary)
FROM Employee
WHERE Salary > 20000           -- filter rows first
GROUP BY Department
HAVING AVG(Salary) > 50000;   -- then filter groups`,
      },
      {
        name: 'ORDER BY',
        body: `Sorts the result set. Runs after SELECT.
  ASC  → ascending (default)
  DESC → descending

Can sort by multiple columns: primary sort, then secondary sort for ties.

Edge Case:
  NULLs sort FIRST in ASC order in PostgreSQL, LAST in MySQL — behavior varies by database.
  ORDER BY column alias works (because ORDER BY runs after SELECT).`,
        code: `-- Sort by salary descending
SELECT Name, Salary FROM Employee ORDER BY Salary DESC;

-- Sort by department ascending, then salary descending
SELECT Name, Department, Salary
FROM Employee
ORDER BY Department ASC, Salary DESC;

-- Sort by column position (1-indexed)
SELECT Name, Salary FROM Employee ORDER BY 2 DESC;  -- 2 = Salary column`,
      },
      {
        name: 'INSERT',
        body: `Adds new rows to a table.

Edge Case:
  Inserting without specifying column names relies on column order — dangerous if table schema changes.
  Always specify column names explicitly.
  Inserting a PK that already exists → DUPLICATE KEY error.
  Inserting NULL into a NOT NULL column → constraint violation error.`,
        code: `-- Insert with column names (recommended)
INSERT INTO Student (RollNo, Name, Email, Age)
VALUES (1, 'Alice', 'alice@mail.com', 20);

-- Insert multiple rows
INSERT INTO Student (RollNo, Name, Age)
VALUES (2, 'Bob', 21),
       (3, 'Charlie', 19);

-- Insert from another table
INSERT INTO ArchivedStudents
SELECT * FROM Student WHERE GraduationYear < 2020;`,
      },
      {
        name: 'UPDATE',
        body: `Modifies existing rows.

Edge Case:
  UPDATE without WHERE updates ALL rows in the table — very dangerous.
  Always double-check WHERE condition before running UPDATE in production.
  Use a SELECT with the same WHERE first to preview which rows will be affected.`,
        code: `-- Update specific row
UPDATE Employee SET Salary = 75000 WHERE EmpID = 101;

-- Update multiple columns
UPDATE Employee
SET Salary = 80000, Department = 'IT'
WHERE EmpID = 102;

-- Update based on condition
UPDATE Employee SET Salary = Salary * 1.10
WHERE Department = 'IT';    -- 10% raise for IT

-- DANGEROUS (no WHERE — updates all rows)
UPDATE Employee SET Salary = 0;   -- DO NOT DO THIS`,
      },
      {
        name: 'DELETE',
        body: `Removes rows from a table.

DELETE vs TRUNCATE:
  DELETE: removes rows one by one, fires triggers, can be rolled back, can have WHERE.
  TRUNCATE: removes ALL rows at once, faster, cannot be rolled back in most DBs, no triggers.

Edge Case:
  DELETE without WHERE → deletes ALL rows (table remains, just empty).
  Deleting a row that is referenced by a FK in another table → FK constraint error (unless CASCADE set).`,
        code: `-- Delete specific row
DELETE FROM Student WHERE RollNo = 3;

-- Delete based on condition
DELETE FROM Employee WHERE Department = 'HR' AND Salary < 20000;

-- Delete all rows (dangerous — no WHERE)
DELETE FROM TempTable;

-- Truncate (faster delete all, no rollback)
TRUNCATE TABLE TempTable;`,
      },
      {
        name: 'DDL — CREATE, ALTER, DROP',
        body: `CREATE TABLE: defines a new table with columns, types, and constraints.
ALTER TABLE: modifies existing table — add/drop/modify columns, add constraints.
DROP TABLE: permanently deletes the table and all its data.

Edge Case:
  DROP TABLE cannot be rolled back in most databases (DDL is auto-committed).
  ALTER TABLE on a large table can be slow — it may lock the table during modification.`,
        code: `-- CREATE TABLE
CREATE TABLE Student (
    RollNo    INT PRIMARY KEY,
    Name      VARCHAR(100) NOT NULL,
    Email     VARCHAR(150) UNIQUE,
    Age       INT CHECK (Age >= 18),
    Dept      VARCHAR(50) DEFAULT 'Undecided'
);

-- ALTER: add column
ALTER TABLE Student ADD COLUMN PhoneNo VARCHAR(15);

-- ALTER: modify column type
ALTER TABLE Student MODIFY COLUMN Name VARCHAR(200);

-- ALTER: drop column
ALTER TABLE Student DROP COLUMN PhoneNo;

-- ALTER: add constraint
ALTER TABLE Student ADD CONSTRAINT chk_age CHECK (Age < 100);

-- DROP TABLE
DROP TABLE Student;

-- DROP only if it exists (safe)
DROP TABLE IF EXISTS Student;`,
      },
      {
        name: 'JOINS — All Types',
        body: `Joins combine rows from two or more tables based on a related column.

INNER JOIN : returns rows where there is a MATCH in BOTH tables.
LEFT JOIN  : returns ALL rows from left table + matched rows from right. Non-matches → NULL on right.
RIGHT JOIN : returns ALL rows from right table + matched rows from left. Non-matches → NULL on left.
FULL JOIN  : returns ALL rows from BOTH tables. Non-matches → NULL on the other side.
SELF JOIN  : joins a table with ITSELF. Used for hierarchical data.
CROSS JOIN : Cartesian product — every row of A with every row of B. O(n×m) rows.

Edge Case:
  INNER JOIN is the most common and most performant.
  LEFT JOIN with WHERE right.col IS NULL → finds rows in left table that have NO match in right table (anti-join).
  FULL OUTER JOIN is not supported in MySQL — simulate with UNION of LEFT and RIGHT JOIN.`,
        ascii: `Tables:
Employee              Department
┌───┬──────┬───────┐  ┌───────┬──────────┐
│ID │Name  │DeptID │  │DeptID │DeptName  │
├───┼──────┼───────┤  ├───────┼──────────┤
│ 1 │Alice │  10   │  │  10   │IT        │
│ 2 │Bob   │  20   │  │  20   │HR        │
│ 3 │Charlie│ 30   │  │  40   │Finance   │ ← no employee
│ 4 │Dave  │ NULL  │
└───┴──────┴───────┘

INNER JOIN: Alice-IT, Bob-HR       (Charlie and Finance excluded — no match)
LEFT JOIN:  Alice-IT, Bob-HR, Charlie-NULL, Dave-NULL
RIGHT JOIN: Alice-IT, Bob-HR, NULL-Finance
FULL JOIN:  Alice-IT, Bob-HR, Charlie-NULL, Dave-NULL, NULL-Finance`,
        code: `-- INNER JOIN
SELECT E.Name, D.DeptName
FROM Employee E
INNER JOIN Department D ON E.DeptID = D.DeptID;

-- LEFT JOIN
SELECT E.Name, D.DeptName
FROM Employee E
LEFT JOIN Department D ON E.DeptID = D.DeptID;

-- RIGHT JOIN
SELECT E.Name, D.DeptName
FROM Employee E
RIGHT JOIN Department D ON E.DeptID = D.DeptID;

-- FULL OUTER JOIN (MySQL workaround)
SELECT E.Name, D.DeptName
FROM Employee E
LEFT JOIN Department D ON E.DeptID = D.DeptID
UNION
SELECT E.Name, D.DeptName
FROM Employee E
RIGHT JOIN Department D ON E.DeptID = D.DeptID;

-- SELF JOIN: Find employees and their managers
SELECT E.Name AS Employee, M.Name AS Manager
FROM Employee E
LEFT JOIN Employee M ON E.ManagerID = M.EmpID;

-- Anti-join: employees with no department
SELECT E.Name
FROM Employee E
LEFT JOIN Department D ON E.DeptID = D.DeptID
WHERE D.DeptID IS NULL;`,
      },
      {
        name: 'Subqueries',
        body: `A subquery is a query nested inside another query.

Types:
  Scalar subquery    : returns single value. Used in SELECT, WHERE.
  Row subquery       : returns one row. Used in WHERE with row comparison.
  Column subquery    : returns one column. Used with IN, NOT IN, ANY, ALL.
  Table subquery     : returns a table. Used in FROM clause (derived table).
  Correlated subquery: references outer query. Runs once per outer row. Slower.

Edge Case:
  Correlated subquery is O(n×m) — runs the inner query for each row of the outer query.
  Often replaceable with a JOIN, which is faster.
  Subquery in FROM clause must always have an alias.`,
        code: `-- Scalar: find employees earning more than average salary
SELECT Name, Salary
FROM Employee
WHERE Salary > (SELECT AVG(Salary) FROM Employee);

-- IN: find employees in IT or HR departments
SELECT Name FROM Employee
WHERE DeptID IN (
    SELECT DeptID FROM Department
    WHERE DeptName IN ('IT', 'HR')
);

-- Correlated: for each employee, check if any colleague earns more
SELECT Name, Salary
FROM Employee E1
WHERE Salary < (
    SELECT MAX(Salary) FROM Employee E2
    WHERE E1.DeptID = E2.DeptID   -- references outer query
);

-- Derived table (subquery in FROM)
SELECT dept_avg.DeptID, dept_avg.AvgSal
FROM (
    SELECT DeptID, AVG(Salary) AS AvgSal
    FROM Employee
    GROUP BY DeptID
) AS dept_avg                      -- alias required
WHERE dept_avg.AvgSal > 50000;`,
      },
      {
        name: 'Views',
        body: `A view is a virtual table created from a SELECT query.
The view does NOT store data — it stores the query definition.
Every time you query the view, the underlying SELECT runs.

Uses:
  - Simplify complex queries (reuse them as a table)
  - Restrict access (expose only certain columns/rows to users)
  - Logical data independence

Edge Case:
  Updatable views: simple views (single table, no GROUP BY, no DISTINCT) can support INSERT/UPDATE/DELETE.
  Complex views (joins, aggregates) are NOT updatable.
  Materialized Views (PostgreSQL): store the actual result — must be manually refreshed. Faster reads.`,
        code: `-- Create a view
CREATE VIEW IT_Employees AS
SELECT EmpID, Name, Salary
FROM Employee
WHERE Department = 'IT';

-- Query the view (like a table)
SELECT * FROM IT_Employees WHERE Salary > 60000;

-- Update through view (only for simple views)
UPDATE IT_Employees SET Salary = 75000 WHERE EmpID = 5;

-- Drop view
DROP VIEW IT_Employees;`,
      },
      {
        name: 'Stored Procedures & Functions',
        body: `Stored Procedure: a saved block of SQL code that can be executed by name.
  - Can have IN, OUT, INOUT parameters
  - Does NOT have to return a value
  - Can perform INSERT, UPDATE, DELETE

Function: similar but MUST return a value. Used inside SELECT queries.

Advantages:
  - Reusability
  - Reduced network traffic (send one call, not many queries)
  - Security (grant access to procedure, not underlying tables)

Edge Case:
  Stored procedures are DB-specific (MySQL syntax differs from Oracle/PostgreSQL).
  Over-using stored procedures makes business logic hard to maintain and test.`,
        code: `-- Stored Procedure (MySQL)
DELIMITER $$
CREATE PROCEDURE GetEmployeesByDept(IN dept_name VARCHAR(50))
BEGIN
    SELECT * FROM Employee
    WHERE Department = dept_name;
END $$
DELIMITER ;

-- Call procedure
CALL GetEmployeesByDept('IT');

-- Function
DELIMITER $$
CREATE FUNCTION GetSalaryGrade(sal INT) RETURNS VARCHAR(10)
BEGIN
    IF sal > 80000 THEN RETURN 'A';
    ELSEIF sal > 50000 THEN RETURN 'B';
    ELSE RETURN 'C';
    END IF;
END $$
DELIMITER ;

-- Use function in SELECT
SELECT Name, GetSalaryGrade(Salary) AS Grade FROM Employee;`,
      },
      {
        name: 'Triggers',
        body: `A trigger is a stored procedure that automatically executes when a specified event occurs on a table.

Events: INSERT, UPDATE, DELETE
Timing: BEFORE or AFTER the event

Use cases:
  - Audit logging
  - Enforcing complex business rules
  - Auto-updating related tables

Edge Case:
  Triggers can cause recursive triggering — trigger A fires trigger B which fires trigger A again → infinite loop.
  Triggers are hidden side effects — hard to debug.
  Avoid triggers for simple constraints — use CHECK constraints instead.`,
        code: `-- Trigger: log every salary update
CREATE TABLE SalaryLog (
    EmpID INT, OldSalary INT, NewSalary INT, ChangedAt DATETIME
);

DELIMITER $$
CREATE TRIGGER AfterSalaryUpdate
AFTER UPDATE ON Employee
FOR EACH ROW
BEGIN
    IF OLD.Salary != NEW.Salary THEN
        INSERT INTO SalaryLog
        VALUES (OLD.EmpID, OLD.Salary, NEW.Salary, NOW());
    END IF;
END $$
DELIMITER ;`,
      },
      {
        name: 'Aggregate Functions',
        body: `Operate on a set of rows and return a single value.

COUNT(*) : counts all rows including NULLs
COUNT(col): counts non-NULL values in that column
SUM(col) : total of numeric column
AVG(col) : average (ignores NULLs)
MIN(col) : minimum value
MAX(col) : maximum value

Edge Case:
  AVG ignores NULL — AVG(10, NULL, 20) = 15, not 10.
  COUNT(*) vs COUNT(col): if col has NULLs, COUNT(col) < COUNT(*).
  Can be used with DISTINCT: COUNT(DISTINCT col) counts unique non-null values.`,
        code: `SELECT
    COUNT(*)           AS TotalEmployees,
    COUNT(ManagerID)   AS EmployeesWithManager,   -- excludes NULLs
    SUM(Salary)        AS TotalPayroll,
    AVG(Salary)        AS AverageSalary,
    MIN(Salary)        AS LowestSalary,
    MAX(Salary)        AS HighestSalary,
    COUNT(DISTINCT Department) AS UniqueDepts
FROM Employee;`,
      },
      {
        name: 'Window Functions',
        body: `Window functions perform calculations across a set of related rows (a "window") without collapsing rows like GROUP BY does.

Common window functions:
  ROW_NUMBER()  : unique row number in each partition
  RANK()        : rank with gaps (1,2,2,4)
  DENSE_RANK()  : rank without gaps (1,2,2,3)
  NTILE(n)      : divides rows into n equal buckets
  LAG(col, n)   : value of col from n rows before current
  LEAD(col, n)  : value of col from n rows after current
  SUM/AVG OVER(): running total or moving average

Syntax: function() OVER (PARTITION BY col ORDER BY col)

Edge Case:
  ROW_NUMBER always gives unique numbers even for ties.
  RANK gives same rank to ties but skips next ranks (1,1,3).
  DENSE_RANK gives same rank to ties without skipping (1,1,2).`,
        code: `-- Rank employees by salary within each department
SELECT Name, Department, Salary,
    RANK() OVER (PARTITION BY Department ORDER BY Salary DESC) AS Rank,
    DENSE_RANK() OVER (PARTITION BY Department ORDER BY Salary DESC) AS DenseRank,
    ROW_NUMBER() OVER (PARTITION BY Department ORDER BY Salary DESC) AS RowNum
FROM Employee;

-- Running total of salary
SELECT Name, Salary,
    SUM(Salary) OVER (ORDER BY EmpID) AS RunningTotal
FROM Employee;

-- Compare with previous row (salary difference)
SELECT Name, Salary,
    LAG(Salary, 1) OVER (ORDER BY EmpID) AS PrevSalary,
    Salary - LAG(Salary, 1) OVER (ORDER BY EmpID) AS Difference
FROM Employee;

-- Top 1 employee per department
SELECT * FROM (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY Department ORDER BY Salary DESC) AS rn
    FROM Employee
) ranked WHERE rn = 1;`,
      },
    ],

    freqTypes: [
      {
        type: 'Find Nth Highest Salary',
        approach: 'Use DENSE_RANK window function or subquery with LIMIT/OFFSET.',
        example: {
          q: 'Find the 3rd highest salary from Employee table.',
          code: `-- Method 1: Window function (preferred)
SELECT Salary FROM (
    SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) AS rnk
    FROM Employee
) ranked WHERE rnk = 3;

-- Method 2: Subquery
SELECT DISTINCT Salary FROM Employee
ORDER BY Salary DESC
LIMIT 1 OFFSET 2;     -- skip top 2, take next`,
          answer: 'Use DENSE_RANK for correctness with duplicates.',
        },
      },
      {
        type: 'Find Duplicate Records',
        approach: 'GROUP BY the column, HAVING COUNT > 1.',
        example: {
          q: 'Find all duplicate emails in the Employee table.',
          code: `SELECT Email, COUNT(*) AS cnt
FROM Employee
GROUP BY Email
HAVING COUNT(*) > 1;`,
          answer: 'Returns emails that appear more than once.',
        },
      },
    ],
  },


  // ============================================================
  // 6. NORMALIZATION
  // ============================================================
  normalization: {
    title: 'Normalization',
    why: 'Normalization eliminates data redundancy and update anomalies. Every DBMS interview asks you to normalize a table or identify which normal form it violates.',

    concepts: [
      {
        name: 'Why Normalization?',
        body: `Without normalization, databases suffer from:

Insertion Anomaly: Cannot insert data without other data.
  E.g., Cannot add a new department without having at least one employee in it.

Update Anomaly: Changing one fact requires updating multiple rows.
  E.g., If department name changes, must update every employee row.

Deletion Anomaly: Deleting data unintentionally removes other data.
  E.g., Deleting last employee of a department removes the department's info entirely.

Normalization solves these by decomposing tables into smaller, well-structured tables.`,
        ascii: `Unnormalized (problematic):
┌─────┬────────┬────────┬─────────┬───────────┐
│EmpID│EmpName │DeptID  │DeptName │DeptHead   │
├─────┼────────┼────────┼─────────┼───────────┤
│  1  │ Alice  │  D1    │  IT     │  Mr.Smith │
│  2  │ Bob    │  D1    │  IT     │  Mr.Smith │  ← DeptName/DeptHead repeated
│  3  │ Charlie│  D2    │  HR     │  Ms.Jones │
└─────┴────────┴────────┴─────────┴───────────┘
Update IT dept head → must update rows 1 and 2`,
      },
      {
        name: '1NF — First Normal Form',
        body: `Rules for 1NF:
  1. Each column must have ATOMIC (indivisible) values — no lists or sets in a cell.
  2. Each column must contain values of a single type.
  3. Each row must be uniquely identifiable (have a primary key).
  4. No repeating groups of columns.

Violation example:
  Student(ID, Name, Subjects) where Subjects = "Math, Physics, Chemistry" → NOT 1NF.

Fix: one row per subject, or separate table for subjects.

Edge Case:
  A column storing JSON/arrays is technically a 1NF violation.
  Modern NoSQL databases deliberately violate 1NF for flexibility.`,
        ascii: `NOT 1NF:                          1NF:
┌──┬───────┬──────────────────┐   ┌──┬───────┬─────────┐
│ID│Name   │Subjects          │   │ID│Name   │Subject  │
├──┼───────┼──────────────────┤   ├──┼───────┼─────────┤
│1 │Alice  │Math,Physics      │   │1 │Alice  │Math     │
│2 │Bob    │Chemistry,Biology │   │1 │Alice  │Physics  │
└──┴───────┴──────────────────┘   │2 │Bob    │Chemistry│
                                  │2 │Bob    │Biology  │
                                  └──┴───────┴─────────┘`,
      },
      {
        name: '2NF — Second Normal Form',
        body: `Prerequisite: Must be in 1NF.
Rule: No PARTIAL DEPENDENCY — every non-key attribute must depend on the WHOLE primary key, not just part of it.

Partial dependency only occurs when the primary key is COMPOSITE.
If PK is a single column, 1NF → automatically 2NF.

Example violation:
  Enrollment(StudentID, CourseID, StudentName, CourseName, Grade)
  PK = (StudentID, CourseID)
  StudentName depends only on StudentID — partial dependency.
  CourseName depends only on CourseID — partial dependency.
  Grade depends on (StudentID, CourseID) — full dependency. ✓

Fix: decompose into:
  Student(StudentID, StudentName)
  Course(CourseID, CourseName)
  Enrollment(StudentID, CourseID, Grade)`,
        ascii: `Partial Dependency (violates 2NF):
  (StudentID, CourseID) → Grade         ✓ full dependency
   StudentID            → StudentName   ✗ partial dependency
   CourseID             → CourseName    ✗ partial dependency

Fix — split into 3 tables:
  Student(StudentID PK, StudentName)
  Course(CourseID PK, CourseName)
  Enrollment(StudentID FK, CourseID FK, Grade)  PK=(StudentID,CourseID)`,
      },
      {
        name: '3NF — Third Normal Form',
        body: `Prerequisite: Must be in 2NF.
Rule: No TRANSITIVE DEPENDENCY — a non-key attribute must NOT depend on another non-key attribute.

A → B → C: if C depends on B, and B depends on A (PK), then C transitively depends on A. This is a violation.

Example violation:
  Employee(EmpID, Name, DeptID, DeptName, DeptHead)
  EmpID → DeptID → DeptName (transitive — DeptName depends on DeptID, not EmpID directly)
  EmpID → DeptID → DeptHead (transitive)

Fix:
  Employee(EmpID, Name, DeptID)
  Department(DeptID, DeptName, DeptHead)

Edge Case:
  3NF is the target for most practical database designs.
  BCNF is stricter but may introduce loss of some functional dependencies.`,
        ascii: `Transitive Dependency (violates 3NF):
  EmpID → DeptID      ✓ (DeptID depends on PK)
  DeptID → DeptName   → so EmpID → DeptName is TRANSITIVE  ✗

Fix:
  Employee(EmpID PK, Name, DeptID FK)
  Department(DeptID PK, DeptName, DeptHead)`,
      },
      {
        name: 'BCNF — Boyce-Codd Normal Form',
        body: `Stronger version of 3NF.
Rule: For every functional dependency X → Y, X must be a SUPER KEY.

3NF allows some exceptions for candidate keys. BCNF does not.

BCNF violation is rare — only occurs when:
  - Table has multiple overlapping candidate keys

Example violation:
  Course_Teacher(StudentID, Subject, Teacher)
  Candidate keys: {StudentID, Subject}, {StudentID, Teacher}
  Subject → Teacher (Subject alone determines Teacher — but Subject is not a super key alone)

Fix: decompose into:
  Subject_Teacher(Subject, Teacher)
  Student_Subject(StudentID, Subject)

Edge Case:
  Decomposing to BCNF may lose some functional dependencies (lossless join, but not dependency-preserving).
  This is why 3NF is preferred in practice — always dependency-preserving.`,
      },
      {
        name: 'Normalization Summary Table',
        body: `Normal Form  | Rule
─────────────────────────────────────────────────────
1NF          | Atomic values, no repeating groups
2NF          | 1NF + No partial dependencies on PK
3NF          | 2NF + No transitive dependencies
BCNF         | 3NF + Every determinant is a super key
─────────────────────────────────────────────────────
Practical target: 3NF for most databases.
BCNF for high-integrity, low-redundancy systems.`,
      },
    ],

    freqTypes: [
      {
        type: 'Identify Normal Form of a given table',
        approach: 'Check 1NF (atomic), then partial deps (2NF), then transitive deps (3NF), then super key rule (BCNF).',
        example: {
          q: 'Student(SID, SName, CourseID, CourseName, InstructorID, InstructorName). PK=(SID, CourseID). What normal form is this in?',
          steps: [
            '1NF: All values atomic, PK exists → 1NF satisfied.',
            '2NF: SName depends only on SID (partial dep on composite PK) → 2NF VIOLATED.',
            'It is only in 1NF.',
          ],
          answer: '1NF. Violates 2NF due to partial dependency (SName on SID only).',
        },
      },
    ],
  },


  // ============================================================
  // 7. TRANSACTIONS & ACID
  // ============================================================
  transactions: {
    title: 'Transactions & ACID Properties',
    why: 'Transactions are the backbone of data integrity. ACID properties are asked in every DBMS interview — understand each property with a real example, not just the definition.',

    concepts: [
      {
        name: 'What is a Transaction?',
        body: `A transaction is a sequence of database operations that are treated as a single unit of work.
Either ALL operations succeed (committed), or ALL are undone (rolled back).

Example: Bank transfer of ₹500 from Account A to Account B:
  Step 1: Deduct ₹500 from A
  Step 2: Add ₹500 to B

If Step 1 succeeds but Step 2 fails — money disappears! Transactions prevent this.

States of a Transaction:
  Active      → transaction is executing
  Partially committed → last statement executed, not yet committed
  Committed   → successfully completed and saved
  Failed      → error occurred
  Aborted     → rolled back, database restored to state before transaction`,
        ascii: `BEGIN TRANSACTION
  ┌──────────────────────────────┐
  │ 1. Deduct ₹500 from Account A│
  │ 2. Add ₹500 to Account B     │
  └──────────────────────────────┘
       ↓ all succeed?          ↓ any fail?
    COMMIT                  ROLLBACK
  (save changes)         (undo all changes)`,
      },
      {
        name: 'A — Atomicity',
        body: `All operations in a transaction must succeed, or none take effect.
"All or nothing."

Implemented by: ROLLBACK mechanism — if any step fails, all previous steps in the transaction are undone.

Example:
  Transfer ₹500: deduct from A, add to B.
  If power fails after deducting from A → rollback undoes the deduction. Balance unchanged.

Edge Case:
  Partial writes can occur at the physical level — atomicity at the DBMS level abstracts this away using logs.`,
      },
      {
        name: 'C — Consistency',
        body: `A transaction takes the database from one VALID state to another VALID state.
All defined rules, constraints, and triggers must hold before AND after the transaction.

Example:
  Rule: Account balance cannot go negative.
  If transfer would make balance negative → transaction aborted → consistency maintained.

Edge Case:
  Consistency is partly the DBMS's job (enforcing constraints) and partly the APPLICATION's job (writing correct logic).
  DBMS cannot catch logical errors in business rules that aren't defined as constraints.`,
      },
      {
        name: 'I — Isolation',
        body: `Concurrent transactions must NOT interfere with each other.
Each transaction executes as if it were the only transaction running.

Without isolation, problems occur:
  Dirty Read       : T1 reads data written by uncommitted T2. T2 rolls back → T1 read invalid data.
  Non-Repeatable Read : T1 reads value, T2 updates it and commits, T1 reads again → different value.
  Phantom Read     : T1 queries rows, T2 inserts new rows matching the query, T1 queries again → extra rows appear.

Isolation Levels (SQL standard):
  READ UNCOMMITTED : dirty reads allowed.
  READ COMMITTED   : no dirty reads, but non-repeatable reads possible.
  REPEATABLE READ  : no dirty/non-repeatable reads, phantoms possible. (MySQL default)
  SERIALIZABLE     : full isolation, no anomalies, but slowest.

Edge Case:
  Higher isolation = fewer anomalies = lower concurrency = worse performance.
  Most applications use READ COMMITTED (PostgreSQL default) or REPEATABLE READ (MySQL default).`,
        ascii: `Dirty Read (no isolation):
T1: BEGIN
T1: reads balance = 1000
                        T2: BEGIN
                        T2: deducts 500 → balance = 500
T1: reads balance = 500  ← dirty read (T2 not committed)
                        T2: ROLLBACK → balance = 1000
T1 has wrong value 500 ← problem!`,
      },
      {
        name: 'D — Durability',
        body: `Once a transaction is committed, changes are permanent — even if the system crashes immediately after.

Implemented by: Write-Ahead Logging (WAL) — changes are written to a log on disk BEFORE being applied to the database.
On recovery after crash, the log is replayed to restore committed state.

Edge Case:
  Durability requires disk writes — this is why commits are slower than in-memory operations.
  SSDs improve durability performance over HDDs but don't change the guarantee.`,
      },
      {
        name: 'COMMIT, ROLLBACK, SAVEPOINT',
        body: `COMMIT   : makes all changes in current transaction permanent.
ROLLBACK : undoes all changes since last COMMIT (or start of transaction).
SAVEPOINT: creates a checkpoint within a transaction. Can rollback to savepoint without rolling back everything.

Edge Case:
  DDL statements (CREATE, DROP, ALTER) in MySQL are auto-committed — cannot be rolled back.
  In PostgreSQL, DDL is transactional — can be rolled back.`,
        code: `BEGIN;

UPDATE Account SET Balance = Balance - 500 WHERE AccID = 1;
SAVEPOINT after_deduct;

UPDATE Account SET Balance = Balance + 500 WHERE AccID = 2;

-- If second update failed:
ROLLBACK TO SAVEPOINT after_deduct;  -- only undoes second update

-- If all OK:
COMMIT;`,
      },
    ],

    freqTypes: [
      {
        type: 'Explain ACID with Bank Transfer Example',
        approach: 'Use the transfer scenario to explain all four properties.',
        example: {
          q: 'Explain ACID properties with an example.',
          steps: [
            'Atomicity: Transfer deducts from A and adds to B. If add fails, deduct is rolled back. No partial update.',
            'Consistency: Balance cannot go negative. Constraint enforced before and after.',
            'Isolation: Two simultaneous transfers to same account do not interfere — appear sequential.',
            'Durability: After COMMIT, even if server crashes, the transfer is saved on disk.',
          ],
          answer: 'All 4 properties ensure reliable, correct database behavior under failures and concurrency.',
        },
      },
    ],
  },


  // ============================================================
  // 8. CONCURRENCY CONTROL & LOCKING
  // ============================================================
  concurrency: {
    title: 'Concurrency Control & Locking',
    why: 'Databases handle thousands of concurrent transactions. Without control, data gets corrupted. Interviews ask about locking, deadlocks, and isolation — know the mechanisms.',

    concepts: [
      {
        name: 'Why Concurrency Control?',
        body: `Multiple transactions running simultaneously can conflict.
Without control:
  Lost Update       : T1 and T2 read same value, both update — one update is lost.
  Dirty Read        : T1 reads uncommitted data from T2.
  Unrepeatable Read : T1 reads twice, T2 modifies in between — different results.
  Phantom Read      : T1 queries rows, T2 inserts matching rows — T1 sees new "phantom" rows.`,
        ascii: `Lost Update (no control):
T1: read balance = 1000
T2: read balance = 1000
T2: write balance = 1500  (added 500)
T1: write balance = 800   (deducted 200) ← T2's update LOST`,
      },
      {
        name: 'Locks',
        body: `Locks control concurrent access to data.

Shared Lock (S-Lock / Read Lock):
  Multiple transactions can hold shared lock on same data simultaneously.
  No transaction can WRITE data that is shared-locked.

Exclusive Lock (X-Lock / Write Lock):
  Only ONE transaction can hold exclusive lock at a time.
  No other transaction can READ or WRITE while exclusive lock is held.

Lock Compatibility:
  S + S = compatible (both can read)
  S + X = NOT compatible (one reading, one wants to write)
  X + X = NOT compatible (two writers)

Two-Phase Locking (2PL):
  Growing phase: transaction acquires locks, releases none.
  Shrinking phase: transaction releases locks, acquires none.
  2PL guarantees serializability (isolation).

Edge Case:
  Strict 2PL: holds all X-locks until COMMIT. Prevents cascading rollbacks.
  Lock granularity: row-level locks (fine-grained, more concurrency) vs table-level locks (coarse, less concurrency).`,
      },
      {
        name: 'Deadlock',
        body: `A deadlock occurs when two or more transactions are waiting for each other's locks — none can proceed.

Classic example:
  T1 holds lock on A, waits for lock on B.
  T2 holds lock on B, waits for lock on A.
  → Circular wait → deadlock.

Four necessary conditions (Coffman conditions — same as OS):
  1. Mutual Exclusion: resource held exclusively.
  2. Hold and Wait: holding one resource while waiting for another.
  3. No Preemption: resources cannot be forcibly taken.
  4. Circular Wait: circular chain of waiting transactions.

Deadlock handling:
  Prevention : ensure at least one condition never holds (e.g., request all locks upfront).
  Detection  : detect cycles in wait-for graph, choose a victim to rollback.
  Avoidance  : use Banker's algorithm — check if granting a lock leads to unsafe state.
  Timeout    : abort transaction if it waits too long.

Edge Case:
  Most RDBMS (MySQL, PostgreSQL) use deadlock detection — periodically check wait-for graph, abort the "cheapest" transaction.
  The aborted transaction must be retried by the application.`,
        ascii: `Deadlock:
T1: LOCK(A) ──────────────────────────────► holds A
T2: LOCK(B) ──────────────────────────────► holds B
T1: LOCK(B) ──► WAITING for B (held by T2) ↑
T2: LOCK(A) ──► WAITING for A (held by T1) ↑
→ Circular wait → DEADLOCK`,
      },
    ],
  },


  // ============================================================
  // 9. INDEXING
  // ============================================================
  indexing: {
    title: 'Indexing',
    why: 'Indexing is the primary tool for query performance optimization. Interviewers ask why queries are slow and how to fix them — the answer is almost always indexing. Know the types and tradeoffs.',

    concepts: [
      {
        name: 'What is an Index?',
        body: `An index is a data structure (usually B+ Tree) that allows the DB to find rows quickly without scanning the entire table.

Without index: full table scan for every query → O(n) per query.
With index: B+ Tree lookup → O(log n) per query.

Analogy: An index in a textbook — instead of reading every page to find "Normalization," you look up the index.

Tradeoffs:
  Faster reads (SELECT)
  Slower writes (INSERT, UPDATE, DELETE) — index must be updated too
  Extra disk space

Edge Case:
  Too many indexes slow down writes significantly. Only index columns used in WHERE, JOIN, and ORDER BY.
  An index on a column with very low cardinality (e.g., Gender: M/F) provides little benefit — full scan may be faster.`,
      },
      {
        name: 'Clustered Index',
        body: `A clustered index determines the PHYSICAL ORDER of rows in the table.
The rows are stored ON DISK in the order of the clustered index key.

Only ONE clustered index per table (because data can only be physically sorted one way).
In MySQL InnoDB: Primary Key IS the clustered index by default.

Advantage: range queries on the indexed column are very fast (data is contiguous on disk).
Disadvantage: inserts in the middle of the key range require physical reordering.

Edge Case:
  If no PK is defined, MySQL InnoDB creates a hidden clustered index on a 6-byte row ID.
  Clustered index on a UUID (random PK) causes fragmentation — sequential IDs preferred.`,
        ascii: `Clustered on EmpID:
Disk layout:
[EmpID=1, Alice, IT] [EmpID=2, Bob, HR] [EmpID=3, Charlie, IT] ...
Rows are physically in EmpID order on disk

Range query: WHERE EmpID BETWEEN 5 AND 100
→ Jump to EmpID=5, read sequentially → very fast`,
      },
      {
        name: 'Non-Clustered Index (Secondary Index)',
        body: `A non-clustered index is a SEPARATE structure from the table data.
It stores index key + pointer (row ID or PK) to the actual row.

Multiple non-clustered indexes per table are allowed.

Lookup process:
  1. Search non-clustered index → find pointer to row.
  2. Follow pointer to fetch actual row data (extra step: "bookmark lookup" or "key lookup").

Edge Case:
  Covering index: if all columns needed by a query are IN the index itself, step 2 is skipped → even faster.
  Creating too many non-clustered indexes increases write overhead and storage.`,
        ascii: `Non-Clustered Index on Name:
Index Structure:          Table (physical order by EmpID):
[Alice → row ptr] ──────► [EmpID=1, Alice, IT]
[Bob → row ptr]   ──────► [EmpID=2, Bob, HR]
[Charlie → ptr]   ──────► [EmpID=3, Charlie, IT]

Query: WHERE Name = 'Alice'
→ Search index → find ptr → fetch row from table`,
      },
      {
        name: 'B+ Tree Index (Internals)',
        body: `Most RDBMS use B+ Trees for indexes.

Properties:
  - All data lives in LEAF nodes (internal nodes hold only keys for routing)
  - Leaf nodes are linked in a doubly linked list → range queries are efficient
  - Balanced → height is O(log n) → O(log n) search/insert/delete
  - High branching factor (many keys per node) → very short trees even for millions of rows

Why not Binary Search Tree?
  BST has branching factor 2 → height O(log₂ n) → many disk accesses.
  B+ Tree branching factor 100+ → height O(log₁₀₀ n) → very few disk accesses.

Edge Case:
  B+ Tree nodes are sized to match disk page size (4KB or 8KB) for optimal I/O.
  Index range scan: traverse leaf linked list directly without going back to root.`,
        ascii: `B+ Tree (order 3):
                [30 | 60]
               /    |     \\
         [10|20] [30|50] [60|80]   ← leaf nodes
          ↕        ↕        ↕      ← linked list
All data in leaves, leaves linked for range traversal`,
      },
      {
        name: 'Composite Index',
        body: `An index on multiple columns together.
Order of columns MATTERS — index is useful for queries that filter on the leftmost prefix.

Example: INDEX(Department, Salary)
  Useful for: WHERE Department = 'IT'
  Useful for: WHERE Department = 'IT' AND Salary > 50000
  NOT useful for: WHERE Salary > 50000 (skips first column — leftmost prefix rule)

Edge Case:
  Composite index (A, B, C): queries on A, (A,B), (A,B,C) benefit. Queries on just B or C alone do not.
  This is called the "leftmost prefix rule" — very commonly tested.`,
      },
    ],

    formulas: [
      { label: 'Full table scan (no index)',     formula: 'O(n)' },
      { label: 'B+ Tree index lookup',           formula: 'O(log n)' },
      { label: 'Clustered indexes per table',    formula: 'Exactly 1' },
      { label: 'Non-clustered indexes per table',formula: 'Multiple allowed' },
    ],

    freqTypes: [
      {
        type: 'Why is a query slow? How to fix it?',
        approach: 'Check for missing index, full table scan, no use of covering index.',
        example: {
          q: 'Query SELECT * FROM Employee WHERE Email = "x@y.com" is slow on 10 million rows.',
          steps: [
            'No index on Email → full table scan of 10M rows → O(n).',
            'Create index: CREATE INDEX idx_email ON Employee(Email);',
            'Now query uses B+ Tree → O(log n) → fast.',
          ],
          answer: 'Add an index on the Email column.',
        },
      },
    ],
  },


  // OOP TOPICS

};
