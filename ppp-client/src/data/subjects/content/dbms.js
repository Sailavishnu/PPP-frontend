export const DBMS_CONTENT = {

  // ============================================================
  // 1. DBMS BASICS
  // ============================================================
  dbms_basics: {
    title: 'DBMS Basics',
    why: 'Every database interview starts here. You need to clearly explain what a DBMS is, why it exists, the difference from a file system, and the three-level architecture.',
    concepts: [
      {
        name: 'What is a DBMS?',
        body: `A Database Management System (DBMS) is software that provides an organized way to store, manage, and retrieve data.

Without a DBMS, data would be stored in plain files — leading to:
  • Data redundancy: same data stored in multiple places
  • Data inconsistency: different versions of the same data
  • No concurrent access control
  • No security or recovery mechanisms

A DBMS solves all of this by acting as an intermediary between users/applications and the actual stored data.

Examples:
  • Relational DBMS: MySQL, PostgreSQL, Oracle, SQL Server
  • NoSQL DBMS: MongoDB, Cassandra, Redis
  • Embedded: SQLite`,
        ascii: `Without DBMS:                 With DBMS:
  App 1 → file1.txt          App 1 ─┐
  App 2 → file2.txt          App 2 ─┤→ DBMS → Database
  App 3 → duplicate data     App 3 ─┘

Problems:                     Solutions:
  Redundancy, no sharing        Single source of truth
  Inconsistency                 Integrity constraints
  No security                   Access control
  No recovery                   Backup and recovery`,
      },
      {
        name: 'DBMS vs RDBMS',
        body: `DBMS: manages data — not necessarily in table form. Does not enforce relationships.
RDBMS: stores data in TABLES (relations). Enforces relationships using keys. Supports SQL. Guarantees ACID.

Feature         | DBMS                  | RDBMS
────────────────|───────────────────────|──────────────────────
Data model      | Hierarchical / Files  | Tables (rows, columns)
Relationships   | Not enforced          | Enforced via keys
Normalization   | Not supported         | Supported
ACID            | Partial / none        | Full guarantee
Query language  | Proprietary           | SQL (standardized)
Examples        | MS Access, XML DB     | MySQL, PostgreSQL, Oracle`,
      },
      {
        name: 'Three-Level Architecture (ANSI/SPARC)',
        body: `The three-level architecture separates HOW data is stored from HOW users see it.

Level 1 — External Level (View Level):
  What individual users SEE. Each user can have a different view.
  A bank teller sees customer account details. A manager sees summaries.

Level 2 — Conceptual Level (Logical Level):
  The COMPLETE logical structure of the entire database.
  All tables, relationships, constraints — the schema.
  DBA works at this level.

Level 3 — Internal Level (Physical Level):
  How data is ACTUALLY stored on disk.
  File organization, indexes, storage blocks.
  Handled by the DBMS itself.

Why this matters:
  Physical Independence: change how data is stored (Level 3) without affecting the logical schema (Level 2).
  Logical Independence: change the logical schema (Level 2) without affecting user views (Level 1).`,
        ascii: `┌─────────────────────────────────────────────┐
│         External Level (View Level)         │
│  View 1 (Teller) | View 2 (Manager) | ...  │
├─────────────────────────────────────────────┤
│        Conceptual Level (Logical)           │
│   Complete schema: tables, relationships    │
├─────────────────────────────────────────────┤
│         Internal Level (Physical)           │
│   Files, indexes, storage blocks on disk    │
└─────────────────────────────────────────────┘`,
      },
      {
        name: 'Data Models',
        body: `A data model defines HOW data is organized and related.

Hierarchical Model:
  Data organized as a tree. Parent-child relationships only.
  Problem: can't represent many-to-many relationships easily.
  Example: old IBM IMS system.

Network Model:
  Data as a graph. Records can have multiple parents.
  More flexible than hierarchical but complex to navigate.

Relational Model (most used):
  Data in tables (relations). Rows = tuples. Columns = attributes.
  Relationships via shared keys. Based on set theory.
  Example: MySQL, Oracle.

Object-Oriented Model:
  Data as objects with attributes and methods.
  Used in OODBs. Not widely adopted for general use.

NoSQL Models:
  Document: JSON-like documents (MongoDB)
  Key-Value: Redis
  Column-family: Cassandra
  Graph: Neo4j`,
      },
      {
        name: 'Data Abstraction',
        body: `DBMS hides complexity through three levels of abstraction:

Physical Abstraction: HOW data is actually stored (B+ trees, hash files, extents). Hidden from users.
Logical Abstraction: WHAT data exists and its relationships. Tables, columns, constraints. Seen by developers/DBAs.
View Abstraction: WHAT a particular user needs to see. Customized views hiding irrelevant data.

This abstraction makes the database portable and maintainable.
You can change the physical storage without rewriting queries.`,
      },
    ],
    formulas: [
      { label: 'DBMS Levels', formula: 'External → Conceptual → Internal' },
      { label: 'Abstraction Levels', formula: 'View → Logical → Physical' },
    ],
    freqTypes: [
      {
        type: 'What is the purpose of a DBMS?',
        approach: 'Explain the problems of file-based systems and how DBMS solves each.',
        example: {
          q: 'Why use a DBMS over file-based storage?',
          steps: ['Eliminates redundancy and inconsistency', 'Provides concurrent access control', 'Enforces integrity constraints', 'Supports backup and recovery', 'Provides security and access control'],
          answer: 'DBMS provides a reliable, consistent, secure, and efficient way to manage large amounts of data.',
        },
      },
    ],
  },


  // ============================================================
  // 2. KEYS & CONSTRAINTS
  // ============================================================
  keys: {
    title: 'Keys & Constraints',
    why: 'Keys are the foundation of relational databases. Every table design question in an interview revolves around choosing the right keys. Constraints enforce data integrity — critical for any production system.',
    concepts: [
      {
        name: 'What is a Key?',
        body: `A key is an attribute (or set of attributes) that uniquely identifies a row in a table.

Without keys:
  • Two rows could be identical — no way to distinguish them
  • Relationships between tables would be ambiguous
  • Data integrity cannot be maintained

Keys solve these problems by guaranteeing uniqueness and enabling relationships.`,
        ascii: `Student Table:
┌──────────┬────────────┬─────┬──────────────┐
│ Roll_No  │ Name       │ Age │ Email        │
├──────────┼────────────┼─────┼──────────────┤
│ 101      │ Alice      │ 20  │ a@mail.com   │
│ 102      │ Bob        │ 21  │ b@mail.com   │
│ 103      │ Alice      │ 20  │ c@mail.com   │
└──────────┴────────────┴─────┴──────────────┘

Roll_No uniquely identifies each row → it's a KEY.
Name alone cannot — two Alices exist.`,
      },
      {
        name: 'Super Key',
        body: `A Super Key is any set of attributes that can UNIQUELY identify a row.

It may contain extra (unnecessary) attributes.

Example (Student table with Roll_No, Name, Email):
  {Roll_No} → super key
  {Email} → super key
  {Roll_No, Name} → super key (but Name is redundant)
  {Roll_No, Name, Email} → super key (lots of redundancy)

Super key = any combination that ensures uniqueness, even with extras.`,
      },
      {
        name: 'Candidate Key',
        body: `A Candidate Key is a MINIMAL super key — no attribute can be removed while maintaining uniqueness.

From the super keys above:
  {Roll_No} → candidate key (minimal, can't remove Roll_No)
  {Email} → candidate key (minimal)
  {Roll_No, Name} → NOT candidate (Name is redundant — {Roll_No} alone works)

Multiple candidate keys can exist in a table.
We choose ONE of them to be the Primary Key.`,
        ascii: `Super Keys:                   Candidate Keys:
{Roll_No}           ← ✓     {Roll_No}
{Email}             ← ✓     {Email}
{Roll_No, Name}       ✗     (Name is redundant)
{Roll_No, Email}      ✗     (either alone works)
{Roll_No,Name,Email}  ✗     (many redundant attrs)`,
      },
      {
        name: 'Primary Key',
        body: `A Primary Key is the CHOSEN candidate key used to uniquely identify every row.

Rules:
  • UNIQUE: no two rows can have the same PK value
  • NOT NULL: PK column cannot have null values
  • Only ONE primary key per table (can be composite)
  • Immutable ideally — shouldn't change after creation

Best practice: use a surrogate key (auto-increment integer) rather than natural data.
  Natural: Roll_No, Email — meaningful but may change
  Surrogate: id = 1, 2, 3... — meaningless but stable`,
        ascii: `Student Table:
┌──────────┬────────────┬──────────────┐
│ id (PK)  │ Name       │ Email        │
├──────────┼────────────┼──────────────┤
│ 1        │ Alice      │ a@mail.com   │  ← PK=1 (unique, not null)
│ 2        │ Bob        │ b@mail.com   │  ← PK=2
│ NULL     │ Charlie    │ c@mail.com   │  ← INVALID! PK cannot be null
│ 1        │ Dave       │ d@mail.com   │  ← INVALID! PK must be unique
└──────────┴────────────┴──────────────┘`,
        code: `CREATE TABLE Student (
    id       INT          NOT NULL AUTO_INCREMENT,
    name     VARCHAR(50)  NOT NULL,
    email    VARCHAR(100) UNIQUE,
    PRIMARY KEY (id)
);`,
      },
      {
        name: 'Foreign Key',
        body: `A Foreign Key is an attribute in one table that REFERENCES the Primary Key of another table.

It establishes a RELATIONSHIP between two tables and enforces REFERENTIAL INTEGRITY.

Rules:
  • FK value must either be null OR exist in the referenced table's PK
  • Prevents orphan records (a student enrolled in a non-existent course)

On Delete behaviors:
  CASCADE: deleting parent row deletes all child rows
  SET NULL: child FK becomes null
  RESTRICT: delete blocked if child rows exist
  NO ACTION: same as RESTRICT in most databases`,
        ascii: `Student Table:                   Enrollment Table:
┌────┬───────┐                  ┌────┬────────────┬──────────┐
│ id │ Name  │                  │ id │ Student_id │ Course   │
├────┼───────┤                  ├────┼────────────┼──────────┤
│ 1  │ Alice │◄─────────────────┤ 1  │  1 (FK)    │ Math     │
│ 2  │ Bob   │◄─────────────────┤ 2  │  1 (FK)    │ Physics  │
└────┴───────┘                  │ 3  │  2 (FK)    │ Math     │
                                │ 4  │  99 (FK)   │ CS       │ ← ERROR!
                                └────┴────────────┴──────────┘
                                  Student 99 doesn't exist → FK violation`,
        code: `CREATE TABLE Enrollment (
    id         INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    course     VARCHAR(50),
    FOREIGN KEY (student_id) REFERENCES Student(id)
        ON DELETE CASCADE
);`,
      },
      {
        name: 'Composite Key',
        body: `A Composite Key uses TWO or more attributes together as a primary key.

Used when no single attribute is unique, but their combination is.

Example: Enrollment table
  Student_id alone → not unique (one student can enroll in many courses)
  Course_id alone → not unique (many students in same course)
  (Student_id, Course_id) together → unique! One student can only enroll in a course once.`,
        ascii: `Enrollment Table:
┌────────────┬───────────┬────────────────────┐
│ student_id │ course_id │ grade              │
├────────────┼───────────┼────────────────────┤
│     1      │    101    │ A                  │ ← (1,101) unique ✓
│     1      │    102    │ B                  │ ← (1,102) unique ✓
│     2      │    101    │ A                  │ ← (2,101) unique ✓
│     1      │    101    │ A+                 │ ← (1,101) DUPLICATE! ✗
└────────────┴───────────┴────────────────────┘

PRIMARY KEY (student_id, course_id)  ← composite`,
      },
      {
        name: 'Alternate Key',
        body: `An Alternate Key is a candidate key that was NOT chosen as the primary key.

Example: If both Roll_No and Email are candidate keys, and we choose Roll_No as PK:
  Email becomes the Alternate Key.

Alternate keys are often enforced with UNIQUE constraints.`,
        code: `CREATE TABLE Student (
    roll_no  INT  PRIMARY KEY,        -- chosen as PK
    email    VARCHAR(100) UNIQUE,      -- alternate key (unique but not PK)
    name     VARCHAR(50)
);`,
      },
      {
        name: 'Constraints',
        body: `Constraints are rules that enforce data integrity in a table.

NOT NULL: column cannot have a null value.
UNIQUE: all values in column must be distinct (allows one null in most DBs).
PRIMARY KEY: NOT NULL + UNIQUE combined.
FOREIGN KEY: value must exist in referenced table or be null.
CHECK: custom condition that values must satisfy.
DEFAULT: provides a default value when none is specified.

These constraints are checked on every INSERT and UPDATE.
Violating any constraint causes the operation to FAIL.`,
        code: `CREATE TABLE Employee (
    emp_id   INT          PRIMARY KEY,
    name     VARCHAR(50)  NOT NULL,
    email    VARCHAR(100) UNIQUE,
    salary   DECIMAL(10,2) CHECK (salary > 0),
    dept     VARCHAR(30)  DEFAULT 'General',
    dept_id  INT,
    FOREIGN KEY (dept_id) REFERENCES Department(id)
);`,
      },
    ],
    formulas: [
      { label: 'Super Key', formula: 'Any attribute set ensuring uniqueness (may have extras)' },
      { label: 'Candidate Key', formula: 'Minimal super key (no redundant attributes)' },
      { label: 'Primary Key', formula: 'Chosen candidate key: UNIQUE + NOT NULL' },
      { label: 'Foreign Key', formula: 'References PK of another table — enforces referential integrity' },
    ],
    freqTypes: [
      {
        type: 'Difference between Primary Key and Unique Key',
        approach: 'Three clear differences: null handling, number per table, indexing.',
        example: {
          q: 'How does PRIMARY KEY differ from UNIQUE?',
          steps: ['PRIMARY KEY: cannot be null. UNIQUE: can have one null (in most databases).', 'Only ONE primary key per table. Multiple UNIQUE constraints allowed.', 'PK automatically creates a clustered index. UNIQUE creates a non-clustered index.'],
          answer: 'PK = identity of a row. UNIQUE = alternate uniqueness constraint allowing nulls.',
        },
      },
      {
        type: 'What is referential integrity?',
        approach: 'Explain FK constraint — child row cannot have a value not present in parent table.',
        example: {
          q: 'Student table has id=1,2. Enrollment has student_id=3. Is this valid?',
          steps: ['Enrollment.student_id is a FK referencing Student.id', 'Value 3 does not exist in Student.id', 'FK constraint violation — INSERT would fail'],
          answer: 'No. Referential integrity prevents orphan records.',
        },
      },
    ],
  },


  // ============================================================
  // 3. ER DIAGRAMS
  // ============================================================
  er_diagram: {
    title: 'ER Diagrams',
    why: 'ER diagrams are the first step in database design. You model the real world before writing a single line of SQL. Interviewers ask you to draw ER diagrams for systems like a library, hospital, or e-commerce platform.',
    concepts: [
      {
        name: 'What is an ER Diagram?',
        body: `An Entity-Relationship (ER) Diagram is a visual blueprint of a database.

It shows:
  • What things (entities) exist in the system
  • What information (attributes) those things have
  • How those things relate to each other (relationships)

Created before writing SQL. Translates directly into tables.

Three main components:
  1. Entity: a real-world object or concept (Student, Course, Employee)
  2. Attribute: property of an entity (Name, Age, Salary)
  3. Relationship: association between entities (Student ENROLLS IN Course)`,
        ascii: `ER Diagram Symbols:
┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ╱─────────────╲
│  Rectangle  │  │   Ellipse   │  │  Diamond    │  │  Double      │
│  = Entity   │  │ = Attribute │  │=Relationship│  │  Rectangle   │
└─────────────┘  └─────────────┘  └─────────────┘  ╲= Weak Entity╱

Attribute types:
  (Name)         → Simple attribute
  (Full_Name)    → Composite: subdivides into First, Last
  (Phone_Numbers)→ Multivalued: person can have multiple phones
  ((Age))        → Derived: calculated from DOB
  (__SSN__)      → Key attribute: underlined = uniquely identifies entity`,
      },
      {
        name: 'Entities and Attributes',
        body: `Strong Entity: has its own primary key. Exists independently.
  Example: Student (has Roll_No), Employee (has Emp_ID)

Weak Entity: cannot exist without another entity. Has no PK of its own.
  Example: Dependent (of Employee) — a child depends on the employee existing.
  Identified by: Partial key + Parent's PK combined.
  Drawn with double rectangle in ER diagram.

Attribute types:
  Simple: single indivisible value (Age, Salary)
  Composite: can be divided further (Address → Street, City, Zip)
  Multivalued: can have multiple values (Phone numbers, Skills)
  Derived: computed from other data (Age derived from DOB)
  Key: uniquely identifies entity (underlined in diagram)`,
        ascii: `Entity: EMPLOYEE (strong)
  ┌───────────────────────────────────┐
  │          EMPLOYEE                 │
  │  __ __ __ __    ──────           │
  │  |   Emp_ID  |  (  Name )        │  Emp_ID = key attribute
  │  |__(PK)__ __|  ──────           │
  │                 (  Salary )       │
  │                 ( (Exp_Years) )   │  Derived from hire date
  └───────────────────────────────────┘

Weak Entity: DEPENDENT
  ══════════════════
  ║  DEPENDENT     ║   Has no PK of its own
  ║  (Dep_Name)    ║   Identified by (Emp_ID + Dep_Name)
  ╚════════════════╝`,
      },
      {
        name: 'Relationships and Cardinality',
        body: `A Relationship defines HOW two entities are associated.

Cardinality describes HOW MANY instances of one entity relate to how many of another.

One-to-One (1:1):
  One person has one passport. One passport belongs to one person.
  Example: Person ─── Has ─── Passport

One-to-Many (1:N):
  One department has many employees. Each employee belongs to one department.
  Example: Department ─── Has ──< Employee

Many-to-Many (M:N):
  One student enrolls in many courses. One course has many students.
  Example: Student >──── Enrolls ────< Course
  In SQL, implemented with a JOIN table.

Participation Constraints:
  Total (mandatory): double line — every entity MUST participate.
    Every Employee MUST work in some Department.
  Partial (optional): single line — entity may or may not participate.
    Not every Employee MUST manage a project.`,
        ascii: `1:1 Relationship:
  ┌─────────┐        ┌───────────┐        ┌──────────┐
  │ Person  │───────◆│   Has     │◆───────│ Passport │
  └─────────┘   1    └───────────┘    1   └──────────┘

1:N Relationship:
  ┌────────────┐     ┌──────────┐     ┌──────────┐
  │ Department │─────│  Has     │─────│ Employee │
  └────────────┘  1  └──────────┘  N  └──────────┘

M:N Relationship:
  ┌─────────┐     ┌──────────┐     ┌────────┐
  │ Student │─────│ Enrolls  │─────│ Course │
  └─────────┘  M  └──────────┘  N  └────────┘
  (Needs a junction table: Enrollment(student_id, course_id))`,
      },
      {
        name: 'ER to Table Mapping',
        body: `Converting an ER diagram to relational tables:

Rule 1 — Strong Entity: becomes a table. Attributes become columns. Key = PK.
Rule 2 — Weak Entity: becomes a table. Composite PK = (Parent PK + Partial Key).
Rule 3 — 1:1 Relationship: merge both entities into one table, or add FK to one side.
Rule 4 — 1:N Relationship: add FK on the "many" side table pointing to "one" side.
Rule 5 — M:N Relationship: create a new junction table with FKs from both entities.
Rule 6 — Multivalued Attribute: create a separate table for that attribute.`,
        ascii: `ER: Student ──(M:N)── Enrolls ──(M:N)── Course

Tables:
  Student(student_id PK, name, age)
  Course(course_id PK, title, credits)
  Enrollment(student_id FK, course_id FK, grade)  ← junction table
            └─── Composite PK: (student_id, course_id) ───┘`,
      },
    ],
    freqTypes: [
      {
        type: 'Design ER diagram for a Library Management System',
        approach: 'Identify entities, attributes, relationships, and cardinalities systematically.',
        example: {
          q: 'Draw ER diagram for Library: Books, Members, Loans',
          steps: [
            'Entities: Book (isbn, title, author), Member (member_id, name), Loan (loan_id, date)',
            'Relationships: Member BORROWS Book (M:N through Loan)',
            'Cardinality: One member can borrow many books. One book can be borrowed by many members (over time)',
            'Loan table: (loan_id, member_id FK, isbn FK, borrow_date, return_date)',
          ],
          answer: 'Three tables: Book, Member, Loan (junction)',
        },
      },
    ],
  },


  // ============================================================
  // 4. DDL
  // ============================================================
  ddl: {
    title: 'DDL — Data Definition Language',
    why: 'DDL commands define and modify the structure of database objects. Every project starts with CREATE TABLE. Interviews test whether you can design tables with proper constraints.',
    concepts: [
      {
        name: 'What is DDL?',
        body: `DDL (Data Definition Language) consists of SQL commands that define, modify, or drop DATABASE STRUCTURES — tables, indexes, views, schemas.

DDL commands are auto-committed — they cannot be rolled back in most databases.

Commands: CREATE, ALTER, DROP, TRUNCATE, RENAME`,
      },
      {
        name: 'CREATE',
        body: `Creates a new database, table, view, or index.

CREATE TABLE syntax:
  CREATE TABLE table_name (
    column_name datatype constraints,
    ...
    table_constraints
  );

Common data types:
  INT / BIGINT: whole numbers
  VARCHAR(n): variable-length string up to n chars
  CHAR(n): fixed-length string
  DECIMAL(p,s): exact decimal (p=total digits, s=decimal places)
  DATE: YYYY-MM-DD
  DATETIME / TIMESTAMP: date and time
  BOOLEAN: true/false
  TEXT: long strings`,
        code: `-- Create database
CREATE DATABASE university;
USE university;

-- Create table with constraints
CREATE TABLE Student (
    student_id  INT           NOT NULL AUTO_INCREMENT,
    name        VARCHAR(100)  NOT NULL,
    email       VARCHAR(150)  UNIQUE NOT NULL,
    age         INT           CHECK (age >= 17 AND age <= 60),
    branch      VARCHAR(50)   DEFAULT 'CSE',
    enrolled_on DATE,
    PRIMARY KEY (student_id)
);

-- Create table with composite PK and FK
CREATE TABLE Enrollment (
    student_id  INT NOT NULL,
    course_id   INT NOT NULL,
    grade       CHAR(2),
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES Student(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id)  REFERENCES Course(course_id)
);`,
      },
      {
        name: 'ALTER',
        body: `Modifies an existing table structure — add/drop columns, modify data types, add/remove constraints.`,
        code: `-- Add a new column
ALTER TABLE Student ADD COLUMN phone VARCHAR(15);

-- Drop a column
ALTER TABLE Student DROP COLUMN phone;

-- Modify data type of a column
ALTER TABLE Student MODIFY COLUMN age TINYINT;

-- Rename a column (MySQL 8+)
ALTER TABLE Student RENAME COLUMN enrolled_on TO join_date;

-- Add a constraint after table creation
ALTER TABLE Student ADD CONSTRAINT chk_age CHECK (age >= 17);

-- Drop a constraint
ALTER TABLE Student DROP CHECK chk_age;`,
      },
      {
        name: 'DROP vs TRUNCATE',
        body: `DROP TABLE: removes the entire table — structure AND all data. Cannot be rolled back.
TRUNCATE TABLE: removes ALL rows from a table but KEEPS the table structure. Faster than DELETE.

Key differences:
  Feature          | DROP            | TRUNCATE            | DELETE
  ─────────────────|─────────────────|─────────────────────|──────────────
  Removes          | Table + data    | All rows only       | Specific rows
  Structure kept   | No              | Yes                 | Yes
  Rollback         | No (auto-commit)| No (auto-commit)    | Yes
  Triggers fired   | No              | No                  | Yes
  WHERE clause     | N/A             | Not supported       | Supported
  Speed            | Fast            | Very fast           | Slow (logged)`,
        code: `-- Drop the entire table
DROP TABLE Enrollment;

-- Remove all rows but keep table
TRUNCATE TABLE TempLogs;

-- DROP with IF EXISTS (avoids error if table doesn't exist)
DROP TABLE IF EXISTS OldBackup;`,
      },
    ],
    freqTypes: [
      {
        type: 'Difference between DROP, TRUNCATE, DELETE',
        approach: 'Focus on: what is removed, rollback, performance, triggers.',
        example: {
          q: 'Which is faster — TRUNCATE or DELETE for removing all rows?',
          steps: ['TRUNCATE deallocates entire data pages — minimal logging', 'DELETE logs each row deletion — much slower for large tables', 'TRUNCATE does not fire row-level triggers', 'TRUNCATE cannot be rolled back in most databases'],
          answer: 'TRUNCATE is significantly faster but irreversible and does not fire triggers.',
        },
      },
    ],
  },

  // ============================================================
  // 5. DML
  // ============================================================
  dml: {
    title: 'DML — Data Manipulation Language',
    why: 'DML is what you use every day. INSERT, UPDATE, DELETE, SELECT are the four most-used SQL operations in any application. Interviews test edge cases, NULL handling, and correct WHERE clause usage.',
    concepts: [
      {
        name: 'What is DML?',
        body: `DML (Data Manipulation Language) commands manipulate the DATA inside tables.

Commands: INSERT, UPDATE, DELETE, SELECT
(SELECT is sometimes classified separately as DQL — Data Query Language)

Unlike DDL, DML operations CAN be rolled back within a transaction.`,
      },
      {
        name: 'INSERT',
        body: `Adds new rows into a table.`,
        code: `-- Insert a single row (explicit column names — recommended)
INSERT INTO Student (name, email, age, branch)
VALUES ('Alice', 'alice@mail.com', 20, 'CSE');

-- Insert multiple rows at once
INSERT INTO Student (name, email, age, branch)
VALUES
  ('Bob',   'bob@mail.com',   22, 'ECE'),
  ('Carol', 'carol@mail.com', 21, 'MECH');

-- Insert using values from another table
INSERT INTO ArchivedStudents (name, email)
SELECT name, email FROM Student WHERE age > 25;`,
      },
      {
        name: 'UPDATE',
        body: `Modifies existing rows. ALWAYS use a WHERE clause — without it, ALL rows get updated!`,
        code: `-- Update a specific row
UPDATE Student
SET branch = 'IT', age = 21
WHERE student_id = 3;

-- Update based on a condition
UPDATE Student
SET grade = 'Pass'
WHERE marks >= 40;

-- DANGEROUS: no WHERE — updates EVERY row!
UPDATE Student SET branch = 'CSE';  -- Don't do this accidentally`,
      },
      {
        name: 'DELETE',
        body: `Removes specific rows. Always use WHERE unless you intentionally want to empty the table.`,
        code: `-- Delete a specific row
DELETE FROM Student WHERE student_id = 5;

-- Delete based on condition
DELETE FROM Student WHERE age < 18;

-- Delete all rows (but table remains)
DELETE FROM Student;
-- (use TRUNCATE instead for this — much faster)`,
      },
      {
        name: 'NULL Handling',
        body: `NULL means "unknown" or "not applicable" — it is NOT zero or empty string.

Rules:
  • Any arithmetic with NULL = NULL  (NULL + 5 = NULL)
  • Any comparison with NULL = UNKNOWN  (NULL = NULL is UNKNOWN, not TRUE)
  • Use IS NULL or IS NOT NULL — never = NULL

Functions:
  IFNULL(col, default): returns default if col is NULL
  COALESCE(a, b, c): returns first non-null value`,
        code: `-- Find students with no email recorded
SELECT name FROM Student WHERE email IS NULL;

-- Replace NULL with a default in output
SELECT name, IFNULL(phone, 'Not provided') AS phone FROM Student;

-- COALESCE: first non-null wins
SELECT COALESCE(mobile, phone, 'No contact') AS contact FROM Student;

-- NULL in arithmetic
SELECT 5 + NULL;  -- Result: NULL
SELECT 5 = NULL;  -- Result: NULL (not TRUE or FALSE!)`,
      },
    ],
    freqTypes: [
      {
        type: 'Update without WHERE — what happens?',
        approach: 'Explain that ALL rows get updated — common dangerous mistake.',
        example: {
          q: 'What does UPDATE Employee SET salary = 50000; do?',
          steps: ['No WHERE clause is specified', 'ALL rows in Employee table are updated', 'Every employee now has salary = 50000', 'This cannot be undone unless inside an explicit transaction'],
          answer: 'Sets salary = 50000 for every employee. Always add WHERE clause.',
        },
      },
    ],
  },


  // ============================================================
  // 6. QUERIES (SELECT)
  // ============================================================
  queries: {
    title: 'Queries — SELECT',
    why: 'SELECT is the most-used SQL command. Interviewers test filtering, ordering, grouping, aggregate functions, and HAVING vs WHERE. You must write correct queries quickly.',
    concepts: [
      {
        name: 'Basic SELECT',
        body: `The SELECT statement retrieves data from one or more tables.

SELECT clause order (mandatory — must be in this order):
  SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT

Logical processing order (how database actually executes):
  FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT`,
        code: `-- Select all columns
SELECT * FROM Student;

-- Select specific columns
SELECT name, email, branch FROM Student;

-- Select with alias (rename column in output)
SELECT name AS student_name, age AS student_age FROM Student;

-- Select with expression
SELECT name, salary * 1.10 AS increased_salary FROM Employee;

-- Select distinct values (remove duplicates)
SELECT DISTINCT branch FROM Student;`,
      },
      {
        name: 'WHERE Clause',
        body: `WHERE filters rows BEFORE grouping. It uses boolean conditions.

Operators:
  =, !=, <>, <, >, <=, >=
  BETWEEN x AND y: inclusive range
  IN (a, b, c): matches any value in list
  LIKE: pattern matching ('A%' = starts with A, '%a' = ends with a, '%ab%' = contains ab)
  IS NULL / IS NOT NULL
  AND, OR, NOT`,
        code: `-- Simple filter
SELECT name FROM Student WHERE branch = 'CSE';

-- Range filter
SELECT name, salary FROM Employee WHERE salary BETWEEN 30000 AND 60000;

-- Multiple values
SELECT name FROM Student WHERE branch IN ('CSE', 'IT', 'ECE');

-- Pattern match
SELECT name FROM Student WHERE name LIKE 'A%';      -- starts with A
SELECT name FROM Student WHERE email LIKE '%@gmail.com'; -- gmail users

-- Combined conditions
SELECT name FROM Student
WHERE branch = 'CSE' AND age >= 20 AND email IS NOT NULL;`,
      },
      {
        name: 'ORDER BY and LIMIT',
        body: `ORDER BY: sorts the result.
  ASC = ascending (default), DESC = descending.
  Can sort on multiple columns.

LIMIT: restricts how many rows are returned.
  LIMIT n: first n rows
  LIMIT offset, n: skip offset rows, return next n`,
        code: `-- Sort by salary descending
SELECT name, salary FROM Employee ORDER BY salary DESC;

-- Sort by branch then name
SELECT * FROM Student ORDER BY branch ASC, name ASC;

-- Top 5 highest paid employees
SELECT name, salary FROM Employee ORDER BY salary DESC LIMIT 5;

-- Pagination: page 2, 10 rows per page
SELECT * FROM Student ORDER BY student_id LIMIT 10 OFFSET 10;`,
      },
      {
        name: 'Aggregate Functions',
        body: `Aggregate functions compute a single value from a set of rows.

COUNT(col): number of non-null values. COUNT(*) = total rows.
SUM(col):   total sum of numeric column.
AVG(col):   average of numeric column.
MAX(col):   maximum value.
MIN(col):   minimum value.

These are used with GROUP BY to compute per-group statistics.`,
        code: `-- Total number of students
SELECT COUNT(*) AS total_students FROM Student;

-- Count students in each branch
SELECT branch, COUNT(*) AS count FROM Student GROUP BY branch;

-- Average salary by department
SELECT dept, AVG(salary) AS avg_salary FROM Employee GROUP BY dept;

-- Highest and lowest salary
SELECT MAX(salary) AS max_sal, MIN(salary) AS min_sal FROM Employee;

-- Total sales per product
SELECT product_id, SUM(quantity) AS total_sold FROM Orders GROUP BY product_id;`,
      },
      {
        name: 'GROUP BY and HAVING',
        body: `GROUP BY: groups rows with the same value in specified columns. Used with aggregate functions.
HAVING: filters GROUPS (like WHERE but after grouping).

Key rule:
  WHERE filters INDIVIDUAL ROWS before grouping.
  HAVING filters GROUPS after grouping.
  You cannot use aggregate functions in WHERE — use HAVING.`,
        code: `-- Branches with more than 50 students
SELECT branch, COUNT(*) AS count
FROM Student
GROUP BY branch
HAVING COUNT(*) > 50;

-- Departments where avg salary > 60000
SELECT dept, AVG(salary) AS avg_sal
FROM Employee
GROUP BY dept
HAVING AVG(salary) > 60000;

-- Wrong: aggregate in WHERE
SELECT dept FROM Employee WHERE AVG(salary) > 50000; -- ERROR!
-- Correct: use HAVING
SELECT dept FROM Employee GROUP BY dept HAVING AVG(salary) > 50000;`,
      },
    ],
    formulas: [
      { label: 'SELECT execution order', formula: 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT' },
      { label: 'WHERE vs HAVING', formula: 'WHERE: filters rows (before GROUP BY). HAVING: filters groups (after GROUP BY).' },
    ],
    freqTypes: [
      {
        type: 'Find second highest salary',
        approach: 'Use LIMIT/OFFSET or subquery with MAX.',
        example: {
          q: 'Find the second highest salary from Employee table',
          steps: ['Method 1: SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee)', 'Method 2: SELECT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 1', 'Method 3: Use DENSE_RANK() window function'],
          answer: 'Subquery or LIMIT+OFFSET both work.',
        },
      },
      {
        type: 'Count employees per department with at least 5 employees',
        approach: 'GROUP BY department, use HAVING to filter groups.',
        example: {
          q: 'Which departments have at least 5 employees?',
          steps: ['SELECT dept, COUNT(*) FROM Employee GROUP BY dept HAVING COUNT(*) >= 5'],
          answer: 'Departments with employee count ≥ 5.',
        },
      },
    ],
  },


  // ============================================================
  // 7. JOINS
  // ============================================================
  joins: {
    title: 'Joins',
    why: 'Joins combine data from multiple tables. This is the most-tested SQL topic in interviews. You must visually understand INNER, LEFT, RIGHT, FULL, CROSS, and SELF joins and know when to use each.',
    concepts: [
      {
        name: 'What is a Join?',
        body: `A JOIN combines rows from two or more tables based on a related column between them.

Without joins, you'd need to run multiple queries and combine results manually.
With joins, you get one result set from multiple tables in a single query.

Tables we'll use throughout:
  Employee: emp_id, name, dept_id, salary
  Department: dept_id, dept_name, location

Join condition: Employee.dept_id = Department.dept_id`,
        ascii: `Employee Table:            Department Table:
┌────────┬───────┬─────────┐  ┌─────────┬──────────┬──────────┐
│ emp_id │ name  │ dept_id │  │ dept_id │ dept_name│ location │
├────────┼───────┼─────────┤  ├─────────┼──────────┼──────────┤
│  1     │ Alice │    10   │  │   10    │ Finance  │ Mumbai   │
│  2     │ Bob   │    20   │  │   20    │ HR       │ Delhi    │
│  3     │ Carol │    10   │  │   30    │ IT       │ Bangalore│
│  4     │ Dave  │  NULL   │  └─────────┴──────────┴──────────┘
└────────┴───────┴─────────┘
  Dave has no department. Dept 30 (IT) has no employees.`,
      },
      {
        name: 'INNER JOIN',
        body: `Returns ONLY rows that have matching values in BOTH tables.
Rows with no match on either side are excluded.

Use when: you only care about rows that exist in both tables.`,
        ascii: `INNER JOIN result (Employee INNER JOIN Department):

┌────────┬───────┬──────────┬──────────┐
│ emp_id │ name  │ dept_name│ location │
├────────┼───────┼──────────┼──────────┤
│  1     │ Alice │ Finance  │ Mumbai   │
│  2     │ Bob   │ HR       │ Delhi    │
│  3     │ Carol │ Finance  │ Mumbai   │
└────────┴───────┴──────────┴──────────┘

Dave excluded (dept_id = NULL, no match)
IT department excluded (no employees)`,
        code: `SELECT e.emp_id, e.name, d.dept_name, d.location
FROM Employee e
INNER JOIN Department d ON e.dept_id = d.dept_id;`,
      },
      {
        name: 'LEFT JOIN (LEFT OUTER JOIN)',
        body: `Returns ALL rows from the LEFT table, and matched rows from the RIGHT table.
If no match on right side → NULL values for right table columns.

Use when: you want all left-side records, even if they don't have a match.`,
        ascii: `LEFT JOIN result (Employee LEFT JOIN Department):

┌────────┬───────┬──────────┬──────────┐
│ emp_id │ name  │ dept_name│ location │
├────────┼───────┼──────────┼──────────┤
│  1     │ Alice │ Finance  │ Mumbai   │
│  2     │ Bob   │ HR       │ Delhi    │
│  3     │ Carol │ Finance  │ Mumbai   │
│  4     │ Dave  │  NULL    │  NULL    │ ← Dave included, NULLs for dept
└────────┴───────┴──────────┴──────────┘
IT department still excluded (it's on the right side)`,
        code: `-- All employees, even those without a department
SELECT e.emp_id, e.name, d.dept_name
FROM Employee e
LEFT JOIN Department d ON e.dept_id = d.dept_id;

-- Find employees with NO department (orphan rows)
SELECT e.name
FROM Employee e
LEFT JOIN Department d ON e.dept_id = d.dept_id
WHERE d.dept_id IS NULL;`,
      },
      {
        name: 'RIGHT JOIN (RIGHT OUTER JOIN)',
        body: `Returns ALL rows from the RIGHT table, and matched rows from the LEFT table.
If no match on left side → NULL for left table columns.

Use when: you want all right-side records even without a match.`,
        ascii: `RIGHT JOIN result (Employee RIGHT JOIN Department):

┌────────┬───────┬──────────┬──────────┐
│ emp_id │ name  │ dept_name│ location │
├────────┼───────┼──────────┼──────────┤
│  1     │ Alice │ Finance  │ Mumbai   │
│  2     │ Bob   │ HR       │ Delhi    │
│  3     │ Carol │ Finance  │ Mumbai   │
│  NULL  │  NULL │ IT       │Bangalore │ ← IT included, NULLs for employees
└────────┴───────┴──────────┴──────────┘
Dave excluded (he's on the left side without a match)`,
        code: `-- All departments, even empty ones
SELECT e.name, d.dept_name
FROM Employee e
RIGHT JOIN Department d ON e.dept_id = d.dept_id;`,
      },
      {
        name: 'FULL OUTER JOIN',
        body: `Returns ALL rows from BOTH tables. Where no match exists, NULLs fill in.

Use when: you want all data from both sides regardless of matches.

Note: MySQL does not support FULL OUTER JOIN directly.
Workaround: LEFT JOIN UNION RIGHT JOIN`,
        ascii: `FULL OUTER JOIN result:

┌────────┬───────┬──────────┐
│ emp_id │ name  │ dept_name│
├────────┼───────┼──────────┤
│  1     │ Alice │ Finance  │
│  2     │ Bob   │ HR       │
│  3     │ Carol │ Finance  │
│  4     │ Dave  │  NULL    │ ← unmatched employee
│  NULL  │  NULL │ IT       │ ← unmatched department
└────────┴───────┴──────────┘`,
        code: `-- Full outer join in MySQL (workaround)
SELECT e.name, d.dept_name
FROM Employee e
LEFT JOIN Department d ON e.dept_id = d.dept_id

UNION

SELECT e.name, d.dept_name
FROM Employee e
RIGHT JOIN Department d ON e.dept_id = d.dept_id;`,
      },
      {
        name: 'CROSS JOIN',
        body: `Returns the CARTESIAN PRODUCT — every row from left paired with every row from right.
No ON condition needed.

If left has 3 rows and right has 4 rows → result has 3 × 4 = 12 rows.
Use carefully — can be explosive on large tables.`,
        code: `-- Every combination of size and color
SELECT size, color FROM Sizes CROSS JOIN Colors;
-- If Sizes has 3 rows and Colors has 4 rows → 12 result rows`,
      },
      {
        name: 'SELF JOIN',
        body: `A table joined with ITSELF. Used to compare rows within the same table.

Classic use: find employees and their managers (both are in the same Employee table).`,
        ascii: `Employee Table:
┌────────┬───────────┬────────────┐
│ emp_id │ name      │ manager_id │
├────────┼───────────┼────────────┤
│  1     │ Alice     │   NULL     │ ← CEO, no manager
│  2     │ Bob       │   1        │ ← reports to Alice
│  3     │ Carol     │   1        │ ← reports to Alice
│  4     │ Dave      │   2        │ ← reports to Bob
└────────┴───────────┴────────────┘`,
        code: `-- Self join: employee name and their manager name
SELECT e.name AS employee, m.name AS manager
FROM Employee e
LEFT JOIN Employee m ON e.manager_id = m.emp_id;

-- Result:
-- Bob   → Alice
-- Carol → Alice
-- Dave  → Bob
-- Alice → NULL (no manager)`,
      },
    ],
    formulas: [
      { label: 'INNER JOIN', formula: 'Only matching rows from both tables' },
      { label: 'LEFT JOIN', formula: 'All left rows + matching right rows (NULL if no match)' },
      { label: 'RIGHT JOIN', formula: 'All right rows + matching left rows (NULL if no match)' },
      { label: 'FULL OUTER JOIN', formula: 'All rows from both sides (NULL where unmatched)' },
      { label: 'CROSS JOIN', formula: 'Cartesian product: m × n rows' },
      { label: 'SELF JOIN', formula: 'Table joined with itself using alias' },
    ],
    freqTypes: [
      {
        type: 'List all employees and their department names (including employees with no department)',
        approach: 'LEFT JOIN keeps all employees, NULL shows where department is missing.',
        example: {
          q: 'Show all employees with department name. Show NULL if no department.',
          steps: ['SELECT e.name, d.dept_name FROM Employee e LEFT JOIN Department d ON e.dept_id = d.dept_id'],
          answer: 'All 4 employees shown. Dave shows NULL for dept_name.',
        },
      },
      {
        type: 'Find departments with no employees',
        approach: 'RIGHT JOIN or LEFT JOIN with NULL check on employee side.',
        example: {
          q: 'Which departments have zero employees?',
          steps: ['SELECT d.dept_name FROM Employee e RIGHT JOIN Department d ON e.dept_id = d.dept_id WHERE e.emp_id IS NULL'],
          answer: 'IT department (no employees assigned to it).',
        },
      },
    ],
  },


  // ============================================================
  // 8. SET OPERATIONS
  // ============================================================
  set_operations: {
    title: 'Set Operations',
    why: 'Set operations combine results of two or more SELECT queries. UNION, INTERSECT, EXCEPT are classic interview questions — you must know what each returns and their rules.',
    concepts: [
      {
        name: 'Rules for Set Operations',
        body: `All set operations require:
  1. Same number of columns in both queries
  2. Compatible data types in corresponding columns
  3. Result column names come from the FIRST query

Set operations work on COMPLETE ROWS — they compare full rows, not individual columns.`,
      },
      {
        name: 'UNION',
        body: `UNION combines results of two queries and REMOVES DUPLICATES.
UNION ALL keeps ALL rows including duplicates (faster — no dedup step).

Use UNION when: combining two lists that might overlap, but you want each item once.
Use UNION ALL when: duplicates are acceptable or you need maximum performance.`,
        ascii: `Query A result:    Query B result:    UNION result:
┌──────────┐      ┌──────────┐      ┌──────────┐
│ name     │      │ name     │      │ name     │
├──────────┤      ├──────────┤      ├──────────┤
│ Alice    │      │ Bob      │      │ Alice    │
│ Bob      │      │ Carol    │      │ Bob      │ ← dedup
└──────────┘      └──────────┘      │ Carol    │
                                    └──────────┘`,
        code: `-- Students from CSE OR IT (no duplicates)
SELECT name FROM Student WHERE branch = 'CSE'
UNION
SELECT name FROM Student WHERE branch = 'IT';

-- With duplicates (faster)
SELECT name FROM CSE_Students
UNION ALL
SELECT name FROM IT_Students;`,
      },
      {
        name: 'INTERSECT',
        body: `INTERSECT returns only rows that appear in BOTH result sets.

Use when: finding common elements between two groups.

Note: MySQL does not support INTERSECT directly.
Workaround: use INNER JOIN or IN with subquery.`,
        ascii: `Query A:  {Alice, Bob, Carol}
Query B:  {Bob, Carol, Dave}
INTERSECT: {Bob, Carol}   ← only common rows`,
        code: `-- Students enrolled in BOTH Math AND Physics
-- Standard SQL:
SELECT student_id FROM Enrollment WHERE course = 'Math'
INTERSECT
SELECT student_id FROM Enrollment WHERE course = 'Physics';

-- MySQL workaround:
SELECT student_id FROM Enrollment WHERE course = 'Math'
AND student_id IN (
  SELECT student_id FROM Enrollment WHERE course = 'Physics'
);`,
      },
      {
        name: 'EXCEPT (MINUS)',
        body: `EXCEPT returns rows from the FIRST query that do NOT appear in the second.
In Oracle/older SQL, this is called MINUS.

Use when: finding items in one set but not another — set difference.`,
        ascii: `Query A:  {Alice, Bob, Carol}
Query B:  {Bob, Carol, Dave}
EXCEPT:   {Alice}   ← in A but not in B`,
        code: `-- Students in CSE but NOT in any club
SELECT student_id FROM Student WHERE branch = 'CSE'
EXCEPT
SELECT student_id FROM ClubMembership;

-- MySQL workaround:
SELECT student_id FROM Student WHERE branch = 'CSE'
AND student_id NOT IN (SELECT student_id FROM ClubMembership);`,
      },
    ],
    freqTypes: [
      {
        type: 'UNION vs UNION ALL',
        approach: 'Explain performance trade-off and when duplicates matter.',
        example: {
          q: 'When would you prefer UNION ALL over UNION?',
          steps: ['UNION removes duplicates — requires sorting or hashing the combined result', 'UNION ALL skips deduplication — much faster for large datasets', 'If you KNOW there are no duplicates, always use UNION ALL'],
          answer: 'Use UNION ALL when duplicates are impossible or acceptable. Use UNION when you need uniqueness.',
        },
      },
    ],
  },

  // ============================================================
  // 9. SUBQUERIES
  // ============================================================
  subqueries: {
    title: 'Subqueries',
    why: 'Subqueries let you use the result of one query inside another. They power complex filtering, comparisons, and calculations that simple joins cannot handle. A staple in every SQL interview.',
    concepts: [
      {
        name: 'What is a Subquery?',
        body: `A subquery (inner query / nested query) is a SELECT query embedded inside another SQL statement.

The outer query uses the result of the inner query.
Subqueries can appear in: WHERE, FROM, SELECT, HAVING clauses.

Types:
  Single-row subquery: returns one row, one column. Used with =, >, <.
  Multi-row subquery: returns multiple rows. Used with IN, ANY, ALL.
  Correlated subquery: references outer query. Runs ONCE PER ROW of outer query.
  Scalar subquery: returns exactly one value (one row, one column).`,
      },
      {
        name: 'Subquery in WHERE',
        body: `Most common use: filter rows based on a computed value from another query.`,
        code: `-- Employees earning more than the average salary
SELECT name, salary FROM Employee
WHERE salary > (SELECT AVG(salary) FROM Employee);

-- Students in the same branch as Alice
SELECT name FROM Student
WHERE branch = (SELECT branch FROM Student WHERE name = 'Alice');

-- Employees in departments located in Mumbai
SELECT name FROM Employee
WHERE dept_id IN (
  SELECT dept_id FROM Department WHERE location = 'Mumbai'
);`,
      },
      {
        name: 'Subquery in FROM (Derived Table)',
        body: `A subquery in the FROM clause creates a temporary virtual table.
This virtual table must be given an alias.

Useful when you need to filter or aggregate on an already-aggregated result.`,
        code: `-- Find departments where average salary is above overall average
SELECT dept, avg_sal
FROM (
  SELECT dept, AVG(salary) AS avg_sal
  FROM Employee
  GROUP BY dept
) AS dept_avg
WHERE avg_sal > (SELECT AVG(salary) FROM Employee);`,
      },
      {
        name: 'Correlated Subquery',
        body: `A correlated subquery references a column from the outer query.
It is re-executed for EACH row of the outer query — can be slow on large tables.

Key indicator: inner query uses a column from the outer query's table.`,
        code: `-- Employees earning more than the average salary in THEIR OWN department
SELECT e1.name, e1.salary, e1.dept
FROM Employee e1
WHERE e1.salary > (
  SELECT AVG(e2.salary)
  FROM Employee e2
  WHERE e2.dept = e1.dept   -- ← references outer query's e1
);`,
      },
      {
        name: 'EXISTS and NOT EXISTS',
        body: `EXISTS: returns TRUE if the subquery returns ANY rows.
Stops as soon as one matching row is found — can be faster than IN for large datasets.
NOT EXISTS: returns TRUE if subquery returns NO rows.`,
        code: `-- Students who have enrolled in at least one course
SELECT name FROM Student s
WHERE EXISTS (
  SELECT 1 FROM Enrollment e WHERE e.student_id = s.student_id
);

-- Students who have NOT enrolled in any course
SELECT name FROM Student s
WHERE NOT EXISTS (
  SELECT 1 FROM Enrollment e WHERE e.student_id = s.student_id
);`,
      },
    ],
    freqTypes: [
      {
        type: 'Find the employee with the highest salary in each department',
        approach: 'Correlated subquery or GROUP BY with HAVING.',
        example: {
          q: 'Find employees whose salary equals max in their department',
          steps: ['SELECT name, dept, salary FROM Employee e1 WHERE salary = (SELECT MAX(salary) FROM Employee e2 WHERE e2.dept = e1.dept)'],
          answer: 'One employee per department with the maximum salary.',
        },
      },
    ],
  },


  // ============================================================
  // 10. VIEWS & INDEXES
  // ============================================================
  views_indexes: {
    title: 'Views & Indexes',
    why: 'Views simplify complex queries and control access. Indexes make queries fast. Both are critical in production databases and are tested in system design and optimization interviews.',
    concepts: [
      {
        name: 'What is a View?',
        body: `A view is a VIRTUAL TABLE created from a SELECT query.
It does not store data itself — it's a saved query that looks like a table.
Every time you query a view, it executes the underlying SELECT and returns fresh results.

Benefits:
  • Simplicity: hide complex joins behind a simple name
  • Security: expose only certain columns/rows to specific users
  • Abstraction: change underlying table structure without breaking application queries

Limitations:
  • Most views cannot be updated (if they involve joins or aggregates)
  • Not cached by default — the query runs each time`,
        code: `-- Create a view showing only active employee info
CREATE VIEW ActiveEmployees AS
SELECT emp_id, name, dept, salary
FROM Employee
WHERE is_active = 1;

-- Use the view like a table
SELECT name, salary FROM ActiveEmployees WHERE dept = 'IT';

-- View hiding sensitive salary info
CREATE VIEW PublicEmployeeInfo AS
SELECT emp_id, name, dept, location
FROM Employee
JOIN Department USING (dept_id);

-- Drop a view
DROP VIEW IF EXISTS ActiveEmployees;`,
      },
      {
        name: 'Updatable vs Non-Updatable Views',
        body: `Updatable View: can INSERT/UPDATE/DELETE through it.
  Requirements: single table, no DISTINCT, no GROUP BY, no aggregates.

Non-Updatable View: read-only.
  Caused by: JOIN, UNION, GROUP BY, DISTINCT, subqueries, aggregates.`,
        code: `-- Updatable view (single table, no aggregates)
CREATE VIEW CSEStudents AS
SELECT student_id, name, email FROM Student WHERE branch = 'CSE';

-- This UPDATE works through the view
UPDATE CSEStudents SET email = 'new@mail.com' WHERE student_id = 1;

-- Non-updatable (has JOIN)
CREATE VIEW StudentDeptView AS
SELECT s.name, d.dept_name
FROM Student s JOIN Department d ON s.dept_id = d.dept_id;
-- UPDATE StudentDeptView ... would fail`,
      },
      {
        name: 'What is an Index?',
        body: `An index is a data structure that speeds up SELECT queries at the cost of extra storage and slower writes.

Without index: database scans EVERY row (full table scan) to find matching rows — O(n).
With index: database uses the index tree to jump directly to matching rows — O(log n).

Analogy:
  Finding a word in a book:
  Without index: read every page
  With index: look in the table of contents, go directly to page

Internally most indexes use a B+ Tree structure.

When to add index:
  ✓ Columns frequently used in WHERE, JOIN, ORDER BY
  ✓ Foreign key columns
  ✓ Columns with high cardinality (many distinct values)

When NOT to add index:
  ✗ Columns rarely queried
  ✗ Columns with very few distinct values (gender: M/F — not useful)
  ✗ Small tables (full scan is fast enough)`,
      },
      {
        name: 'Types of Indexes',
        body: `Primary Index (Clustered Index):
  The table's rows are PHYSICALLY sorted in the order of this index.
  Only ONE clustered index per table (the rows can only be physically sorted one way).
  In MySQL InnoDB: the PRIMARY KEY is always the clustered index.

Secondary Index (Non-Clustered Index):
  A separate structure that points to the actual row locations.
  Multiple non-clustered indexes allowed per table.
  Lookup: search index → get pointer → fetch actual row (double lookup).

Unique Index:
  Ensures all values in the indexed column(s) are distinct.
  Automatically created for PRIMARY KEY and UNIQUE constraints.

Composite Index:
  Index on two or more columns.
  Order matters: index on (dept, salary) helps queries filtering by dept first.
  Rule: leftmost prefix of the index must be used for the index to apply.

Full-Text Index:
  Used for text search (LIKE '%word%' doesn't use regular index).
  Supports MATCH...AGAINST syntax in MySQL.`,
        ascii: `B+ Tree Index on Employee.salary:

           [50000]
          /        \\
    [30000]          [70000]
   /      \\         /      \\
[25000] [40000] [60000]  [80000]

Row pointers at leaf nodes → direct row access

Query: WHERE salary = 60000
Without index: scan 10,000 rows
With index:    3 comparisons → found!`,
        code: `-- Create an index on salary column
CREATE INDEX idx_salary ON Employee(salary);

-- Composite index on (dept, salary)
CREATE INDEX idx_dept_salary ON Employee(dept, salary);

-- Unique index (prevents duplicates)
CREATE UNIQUE INDEX idx_email ON Student(email);

-- Drop an index
DROP INDEX idx_salary ON Employee;

-- View indexes on a table
SHOW INDEX FROM Employee;`,
      },
    ],
    formulas: [
      { label: 'Without index', formula: 'Full table scan O(n)' },
      { label: 'With index (B+ Tree)', formula: 'O(log n) lookup' },
      { label: 'Clustered index per table', formula: 'Exactly 1' },
      { label: 'Non-clustered indexes per table', formula: 'Multiple allowed' },
    ],
    freqTypes: [
      {
        type: 'When would adding an index hurt performance?',
        approach: 'Explain write overhead and storage cost.',
        example: {
          q: 'Should you add an index on every column?',
          steps: ['Every index must be updated on INSERT, UPDATE, DELETE — slows writes', 'Indexes consume disk space', 'On columns with low cardinality (e.g., gender), index provides little benefit', 'Too many indexes confuse the query optimizer'],
          answer: 'Index selectively: only columns frequently used in queries with high selectivity.',
        },
      },
    ],
  },

  // ============================================================
  // 11. STORED PROCEDURES & TRIGGERS
  // ============================================================
  stored_proc_triggers: {
    title: 'Stored Procedures & Triggers',
    why: 'Stored procedures encapsulate business logic in the database. Triggers automate actions in response to data changes. Both appear in database design interviews and enterprise applications.',
    concepts: [
      {
        name: 'Stored Procedures',
        body: `A stored procedure is a named, precompiled set of SQL statements stored in the database.
Called by name to execute — like a function for SQL.

Benefits:
  • Reusability: write once, call from anywhere
  • Performance: precompiled — executed faster than repeated ad-hoc queries
  • Security: grant EXECUTE permission without exposing table structure
  • Reduced network traffic: one call executes multiple statements`,
        code: `-- Create a stored procedure
DELIMITER //
CREATE PROCEDURE GetEmployeesByDept(IN dept_name VARCHAR(50))
BEGIN
  SELECT e.name, e.salary
  FROM Employee e
  JOIN Department d ON e.dept_id = d.dept_id
  WHERE d.dept_name = dept_name;
END //
DELIMITER ;

-- Call the procedure
CALL GetEmployeesByDept('Finance');

-- Procedure with OUT parameter
DELIMITER //
CREATE PROCEDURE GetEmployeeCount(IN dept_name VARCHAR(50), OUT emp_count INT)
BEGIN
  SELECT COUNT(*) INTO emp_count
  FROM Employee e
  JOIN Department d ON e.dept_id = d.dept_id
  WHERE d.dept_name = dept_name;
END //
DELIMITER ;

-- Use:
CALL GetEmployeeCount('Finance', @count);
SELECT @count;`,
      },
      {
        name: 'Triggers',
        body: `A trigger is a stored procedure that AUTOMATICALLY EXECUTES in response to a data event (INSERT, UPDATE, DELETE) on a specific table.

You don't call triggers — the database fires them automatically.

Trigger timing:
  BEFORE: fires before the operation. Can validate or modify data before insert/update.
  AFTER: fires after the operation. Used for logging, cascading updates.

Trigger events: INSERT, UPDATE, DELETE

Use cases:
  • Audit logging: record who changed what and when
  • Data validation: enforce complex business rules
  • Auto-update: update a summary table when detail changes
  • Cascading changes beyond FK capabilities`,
        code: `-- Audit log table
CREATE TABLE AuditLog (
  log_id     INT AUTO_INCREMENT PRIMARY KEY,
  action     VARCHAR(10),
  emp_id     INT,
  old_salary DECIMAL(10,2),
  new_salary DECIMAL(10,2),
  changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- AFTER UPDATE trigger: logs salary changes
DELIMITER //
CREATE TRIGGER after_salary_update
AFTER UPDATE ON Employee
FOR EACH ROW
BEGIN
  IF OLD.salary != NEW.salary THEN
    INSERT INTO AuditLog (action, emp_id, old_salary, new_salary)
    VALUES ('UPDATE', OLD.emp_id, OLD.salary, NEW.salary);
  END IF;
END //
DELIMITER ;

-- Now any salary update is automatically logged:
UPDATE Employee SET salary = 75000 WHERE emp_id = 1;
-- AuditLog automatically gets a new row`,
      },
      {
        name: 'Stored Procedure vs Trigger vs Function',
        body: `Feature            | Stored Procedure    | Trigger              | Function
───────────────────|─────────────────────|──────────────────────|──────────────
Called by          | Explicit CALL       | Automatic (event)    | SQL expression
Can return value   | Via OUT params      | No                   | Yes (returns value)
Can have DML       | Yes                 | Yes                  | No (usually)
Used in SELECT     | No                  | No                   | Yes
Transaction control| Yes                 | Inherits parent txn  | Limited`,
      },
    ],
    freqTypes: [
      {
        type: 'When to use a trigger vs application-level code?',
        approach: 'Compare DB-level enforcement vs app-level flexibility.',
        example: {
          q: 'Should audit logging be done via trigger or application code?',
          steps: ['Trigger: automatic, cannot be bypassed even with direct DB access', 'Application code: more flexible, easier to test, but can be bypassed', 'Best practice: critical audit trails → trigger. Business logic → application code'],
          answer: 'Triggers for unavoidable data-level operations; app code for business logic.',
        },
      },
    ],
  },


  // ============================================================
  // 12. NORMALIZATION
  // ============================================================
  normalization: {
    title: 'Normalization',
    why: 'Normalization is the art of designing tables without redundancy. Every database design interview covers 1NF, 2NF, 3NF, and BCNF. You must recognize anomalies and explain how each normal form fixes them.',
    concepts: [
      {
        name: 'What is Normalization?',
        body: `Normalization is the process of organizing a database to reduce DATA REDUNDANCY and improve DATA INTEGRITY.

Problems in un-normalized tables:
  Update anomaly: same data in multiple rows — update one, forget others → inconsistency
  Insert anomaly: can't add data about one thing without another unrelated thing
  Delete anomaly: deleting one record accidentally deletes unrelated information

Normalization fixes these by decomposing tables into smaller, well-structured tables using normal forms.`,
        ascii: `Un-normalized table (Student_Course):
┌───────┬────────┬──────┬──────────────┬────────────┐
│ S_ID  │ S_Name │ Age  │ Course_ID    │ Course_Name│
├───────┼────────┼──────┼──────────────┼────────────┤
│  1    │ Alice  │  20  │    C1        │  Math      │
│  1    │ Alice  │  20  │    C2        │  Physics   │ ← Alice duplicated
│  2    │ Bob    │  21  │    C1        │  Math      │ ← Math duplicated
└───────┴────────┴──────┴──────────────┴────────────┘

Problems:
  Update: if Alice's age changes, must update 2 rows
  Delete: delete Bob's enrollment in Math → lose info that C1 = "Math"
  Insert: can't add a new course until some student enrolls`,
      },
      {
        name: '1NF — First Normal Form',
        body: `Rule: Every column must contain ATOMIC (indivisible) values. No repeating groups or multi-valued cells.

Violations:
  • A column contains a list: "Math, Physics, Chemistry"
  • Multiple columns for the same thing: Course1, Course2, Course3

Fix: Create separate rows for each value.`,
        ascii: `Violates 1NF (multi-valued cell):
┌───────┬────────┬─────────────────────────┐
│ S_ID  │ Name   │ Courses                 │
├───────┼────────┼─────────────────────────┤
│  1    │ Alice  │ Math, Physics           │ ← NOT atomic!
└───────┴────────┴─────────────────────────┘

After 1NF:
┌───────┬────────┬─────────┐
│ S_ID  │ Name   │ Course  │
├───────┼────────┼─────────┤
│  1    │ Alice  │ Math    │
│  1    │ Alice  │ Physics │
└───────┴────────┴─────────┘`,
      },
      {
        name: '2NF — Second Normal Form',
        body: `Prerequisites: Must be in 1NF.
Rule: No PARTIAL DEPENDENCY — every non-key attribute must depend on the ENTIRE primary key, not just part of it.

Applies only to tables with COMPOSITE primary keys.

Partial dependency: non-key column depends on only one part of the composite PK.

Fix: decompose into separate tables.`,
        ascii: `Table: (S_ID, C_ID) → composite PK

┌───────┬───────┬────────┬────────────┐
│ S_ID  │ C_ID  │ Grade  │ C_Name     │
├───────┼───────┼────────┼────────────┤
│  1    │  C1   │   A    │  Math      │
│  1    │  C2   │   B    │  Physics   │
└───────┴───────┴────────┴────────────┘

Grade depends on (S_ID, C_ID) ✓ — full dependency
C_Name depends only on C_ID ✗ — PARTIAL DEPENDENCY!

After 2NF (decompose):
  Enrollment(S_ID, C_ID, Grade)   ← Grade depends on both
  Course(C_ID, C_Name)             ← C_Name depends only on C_ID`,
      },
      {
        name: '3NF — Third Normal Form',
        body: `Prerequisites: Must be in 2NF.
Rule: No TRANSITIVE DEPENDENCY — non-key attributes must not depend on other non-key attributes.

Transitive dependency: A → B → C, where B is not a key.

Fix: extract the transitively dependent attributes into a separate table.`,
        ascii: `Table: Student(S_ID, Name, Zip, City)

S_ID → Zip → City

S_ID is the PK. Zip is not a key.
City depends on Zip (not directly on S_ID) → TRANSITIVE DEPENDENCY!

After 3NF:
  Student(S_ID, Name, Zip)     ← S_ID → Zip (direct)
  ZipCity(Zip, City)            ← Zip → City (extracted)`,
      },
      {
        name: 'BCNF — Boyce-Codd Normal Form',
        body: `Prerequisites: Must be in 3NF.
Rule: For every functional dependency X → Y, X must be a SUPER KEY.

BCNF is stricter than 3NF. In 3NF, a non-key can determine a key attribute if the non-key is part of a candidate key. BCNF does not allow this.

BCNF resolves anomalies that 3NF misses in tables with overlapping candidate keys.`,
        ascii: `Table: Course(Student, Course, Instructor)
  CK1: (Student, Course) → Instructor
  CK2: (Student, Instructor) → Course

Dependency: Instructor → Course  (Instructor is not a super key)
This violates BCNF!

After BCNF:
  InstructorCourse(Instructor, Course)
  StudentInstructor(Student, Instructor)`,
      },
      {
        name: 'Normal Forms Summary',
        body: `Normal Form | Eliminates
────────────|──────────────────────────────────────────
1NF         | Multi-valued / non-atomic attributes
2NF         | Partial dependencies (on part of composite PK)
3NF         | Transitive dependencies (non-key → non-key)
BCNF        | All violations where determinant is not a super key
4NF         | Multi-valued dependencies (rarely tested at placement level)

Tip for interviews:
  Always go through 1NF → 2NF → 3NF in that order.
  Show a before table, identify the violation, then show the decomposed result.`,
      },
    ],
    formulas: [
      { label: '1NF', formula: 'Atomic values only, no repeating groups' },
      { label: '2NF', formula: '1NF + no partial dependency on composite PK' },
      { label: '3NF', formula: '2NF + no transitive dependency (non-key → non-key)' },
      { label: 'BCNF', formula: '3NF + every determinant is a super key' },
    ],
    freqTypes: [
      {
        type: 'Given a table, identify which normal form it violates',
        approach: 'Check each rule in order: atomic → full PK dependency → no transitive → BCNF.',
        example: {
          q: 'Table: (OrderID, ProductID, ProductName, Qty). PK = (OrderID, ProductID). Is it in 2NF?',
          steps: ['Check 1NF: all columns atomic ✓', 'Check 2NF: ProductName depends only on ProductID (partial dep on composite PK) ✗', 'Violates 2NF'],
          answer: 'Not in 2NF. Fix: split into Order_Line(OrderID, ProductID, Qty) and Product(ProductID, ProductName).',
        },
      },
    ],
  },


  // ============================================================
  // 13. TRANSACTIONS & ACID
  // ============================================================
  transactions: {
    title: 'Transactions & ACID',
    why: 'Transactions protect data integrity in multi-step operations. ACID properties are asked in every serious database interview. "What happens if the system crashes mid-transaction?" is a classic question.',
    concepts: [
      {
        name: 'What is a Transaction?',
        body: `A transaction is a sequence of one or more SQL operations treated as a SINGLE UNIT OF WORK.
Either ALL operations succeed (commit), or NONE take effect (rollback).

Classic example: Bank transfer from Alice to Bob.
  Step 1: Deduct ₹1000 from Alice's account
  Step 2: Add ₹1000 to Bob's account

If the system crashes after Step 1 but before Step 2:
  Without transactions: Alice loses ₹1000, Bob gets nothing — money disappears!
  With transactions: both steps succeed OR both are rolled back — money preserved.

Transaction commands:
  BEGIN / START TRANSACTION: starts a transaction
  COMMIT: saves all changes permanently
  ROLLBACK: undoes all changes since the last BEGIN
  SAVEPOINT name: marks a point you can rollback to
  ROLLBACK TO SAVEPOINT name: partial rollback`,
        code: `-- Bank transfer example
START TRANSACTION;

UPDATE Account SET balance = balance - 1000 WHERE account_id = 'ALICE';
UPDATE Account SET balance = balance + 1000 WHERE account_id = 'BOB';

-- If both succeed:
COMMIT;

-- If anything fails:
ROLLBACK;

-- Savepoints for partial rollback
START TRANSACTION;
INSERT INTO Orders VALUES (1, 'Product A', 500);
SAVEPOINT after_order;

INSERT INTO Payment VALUES (1, 500, 'Credit');
-- Something went wrong with payment:
ROLLBACK TO SAVEPOINT after_order;
-- Order is saved, payment is not`,
      },
      {
        name: 'ACID Properties',
        body: `ACID is the set of four properties that guarantee reliable transaction processing.

A — Atomicity: "All or Nothing"
  A transaction either fully completes or fully fails. No partial updates.
  Implementation: UNDO logs (write original values before changes)

C — Consistency: "Database stays valid"
  A transaction takes the database from one VALID STATE to another valid state.
  All constraints, rules, and relationships remain satisfied.
  Example: after transfer, (Alice balance + Bob balance) must equal the original total.

I — Isolation: "Transactions don't interfere"
  Concurrent transactions execute as if they were sequential.
  Changes from an incomplete transaction are not visible to others.
  Implementation: locking mechanisms, MVCC

D — Durability: "Committed changes survive crashes"
  Once a transaction is committed, it persists permanently — even if the system crashes immediately after.
  Implementation: REDO logs, Write-Ahead Logging (WAL)`,
        ascii: `ACID in action — bank transfer:

Atomicity:    If crash occurs after debit but before credit
              → full ROLLBACK, Alice's money restored

Consistency:  Before: Alice=5000, Bob=3000, Total=8000
              After:  Alice=4000, Bob=4000, Total=8000 ✓
              Constraint maintained!

Isolation:    If two users transfer simultaneously
              → each sees committed state only

Durability:   After COMMIT, even if power fails immediately
              → data is safe on disk via write-ahead log`,
      },
      {
        name: 'Transaction States',
        body: `A transaction goes through these states:

Active → Partially Committed → Committed (success path)
Active → Failed → Aborted (failure path)

Active: transaction is executing, operations in progress.
Partially Committed: last statement executed, about to commit.
Committed: all changes permanently saved.
Failed: transaction cannot proceed (error/constraint violation).
Aborted: ROLLBACK completed, database restored to previous state.`,
        ascii: `Transaction lifecycle:

   ┌─────────┐
   │  Active  │──── error / abort ──────────────┐
   └────┬─────┘                                  ↓
        │ last stmt                         ┌─────────┐
        ↓ executed                          │  Failed  │
   ┌──────────────────┐                     └────┬─────┘
   │ Partially Committed│                         │ rollback
   └─────────┬──────────┘                         ↓
             │ commit                         ┌─────────┐
             ↓                                │ Aborted  │
        ┌───────────┐                         └─────────┘
        │ Committed │
        └───────────┘`,
      },
    ],
    formulas: [
      { label: 'ACID', formula: 'Atomicity + Consistency + Isolation + Durability' },
      { label: 'Atomicity implementation', formula: 'UNDO logs (rollback journal)' },
      { label: 'Durability implementation', formula: 'REDO logs (Write-Ahead Logging)' },
    ],
    freqTypes: [
      {
        type: 'What is ACID? Explain with a real-world example.',
        approach: 'Always use bank transfer as the example — it covers all four properties naturally.',
        example: {
          q: 'Explain ACID using a fund transfer from account A to B.',
          steps: ['A: If server crashes after debit → rollback both steps (Atomicity)', 'C: Total balance before = total balance after (Consistency)', 'I: Other transactions cannot see half-done transfer (Isolation)', 'D: After COMMIT, even a crash won\'t undo the transfer (Durability)'],
          answer: 'ACID ensures the transfer either fully happens or doesn\'t happen, with no inconsistency and permanent results.',
        },
      },
    ],
  },

  // ============================================================
  // 14. CONCURRENCY CONTROL
  // ============================================================
  concurrency: {
    title: 'Concurrency Control',
    why: 'When multiple users access a database simultaneously, conflicts arise. Isolation levels, locks, and problems like dirty reads and deadlocks are tested in every senior-level interview.',
    concepts: [
      {
        name: 'Why Concurrency Control?',
        body: `In a real system, hundreds of transactions run simultaneously.
Without control, they can interfere and corrupt data.

Four concurrency problems:

Dirty Read:
  T1 modifies a row but hasn't committed yet.
  T2 reads that modified (dirty) row.
  T1 rolls back — T2 has read data that never existed.

Non-Repeatable Read:
  T1 reads a row. T2 modifies and commits that row. T1 reads the row again.
  T1 gets a different value the second time within the same transaction.

Phantom Read:
  T1 executes a query returning 10 rows. T2 inserts 2 new rows. T1 re-runs the query.
  Now 12 rows returned — T1 sees "phantom" rows that weren't there before.

Lost Update:
  T1 and T2 both read a value (balance=1000).
  T1 updates to 1500. T2 updates to 800.
  T2's commit overwrites T1's — T1's update is "lost".`,
        ascii: `Dirty Read:
T1: UPDATE balance = 500 (not committed)
T2: SELECT balance → 500 (reads dirty data)
T1: ROLLBACK (balance back to original)
T2: acted on invalid data!

Lost Update:
T1: reads balance = 1000
T2: reads balance = 1000
T1: sets balance = 1200 (adds 200)
T2: sets balance = 800  (subtracts 200)
Final: 800 — T1's update is LOST! Should be 800 (1000+200-200=1000)`,
      },
      {
        name: 'Isolation Levels',
        body: `Isolation levels define how much concurrent transactions can see each other's changes.
Higher isolation = fewer anomalies = lower performance (more locking).

Level 1 — READ UNCOMMITTED:
  Reads dirty (uncommitted) data.
  Problems: Dirty Read, Non-Repeatable Read, Phantom Read.
  Highest performance. Almost never used.

Level 2 — READ COMMITTED (default in PostgreSQL, Oracle):
  Only reads committed data. No dirty reads.
  Problems: Non-Repeatable Read, Phantom Read.

Level 3 — REPEATABLE READ (default in MySQL InnoDB):
  Guarantees that if you read a row twice in a transaction, you get the same value.
  Problems: Phantom Read still possible.

Level 4 — SERIALIZABLE:
  Complete isolation — transactions execute as if they were sequential.
  No dirty, non-repeatable, or phantom reads.
  Lowest performance — maximum locking.`,
        ascii: `Isolation Level    | Dirty Read | Non-Repeatable | Phantom
───────────────────|────────────|────────────────|──────────
READ UNCOMMITTED   |    ✓ Yes   |    ✓ Yes       |  ✓ Yes
READ COMMITTED     |    ✗ No    |    ✓ Yes       |  ✓ Yes
REPEATABLE READ    |    ✗ No    |    ✗ No        |  ✓ Yes
SERIALIZABLE       |    ✗ No    |    ✗ No        |  ✗ No`,
        code: `-- Set isolation level (MySQL)
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
START TRANSACTION;
-- ... your queries ...
COMMIT;`,
      },
      {
        name: 'Locking',
        body: `Locking prevents concurrent access conflicts.

Shared Lock (S-Lock / Read Lock):
  Multiple transactions can hold shared locks simultaneously.
  Only READING — no writes while shared lock held.

Exclusive Lock (X-Lock / Write Lock):
  Only ONE transaction can hold it at a time.
  No other reads or writes allowed while held.

Two-Phase Locking (2PL):
  Growing Phase: transaction acquires locks, releases none.
  Shrinking Phase: transaction releases locks, acquires none.
  Guarantees serializability — but can cause deadlocks.

Deadlock:
  T1 holds lock on A, waits for lock on B.
  T2 holds lock on B, waits for lock on A.
  Both wait forever — deadlock!

Deadlock prevention:
  Timeout: abort the transaction if it waits too long.
  Wait-Die / Wound-Wait: older transaction gets priority.
  Lock ordering: always acquire locks in same order.`,
        ascii: `Deadlock scenario:

T1: LOCK A → waiting for B ──┐
T2: LOCK B → waiting for A ──┘
          (circular wait = deadlock)

Detection: wait-for graph. If cycle exists → deadlock.
Resolution: kill one transaction (victim), let other proceed.`,
      },
      {
        name: 'MVCC — Multi-Version Concurrency Control',
        body: `Used in PostgreSQL and MySQL InnoDB.
Instead of locking, each transaction sees a SNAPSHOT of data at the time it started.
Reads don't block writes. Writes don't block reads.

Each row has a version timestamp. Transactions see only rows committed before they started.
Old versions are kept until no transaction needs them (garbage collected).

Benefits:
  • High read throughput
  • No read-write contention
  • Non-blocking reads even during writes`,
      },
    ],
    freqTypes: [
      {
        type: 'Explain dirty read with an example',
        approach: 'Use a bank transaction scenario. Show T1 writes, T2 reads, T1 rolls back.',
        example: {
          q: 'What is a dirty read?',
          steps: ['T1: UPDATE salary = 80000 WHERE emp_id = 5 (not committed)', 'T2: SELECT salary WHERE emp_id = 5 → reads 80000', 'T1: ROLLBACK (salary reverts to 60000)', 'T2 acted on salary = 80000 which never actually existed'],
          answer: 'Dirty read = reading uncommitted (potentially invalid) data from another transaction.',
        },
      },
    ],
  },

  // ============================================================
  // 15. INDEXING & B+ TREES
  // ============================================================
  indexing: {
    title: 'Indexing & B+ Trees',
    why: 'Indexing is the single most important optimization in databases. B+ Trees are the internal structure of most database indexes. Understanding how they work helps you design better queries and database schemas.',
    concepts: [
      {
        name: 'Why B+ Tree for Indexes?',
        body: `Databases need a data structure that supports:
  1. Fast point queries: find all rows where salary = 50000 → O(log n)
  2. Fast range queries: find rows where 30000 ≤ salary ≤ 70000 → O(log n + k)
  3. Sequential scan: read data in sorted order efficiently
  4. Works on disk: minimizes disk I/O (the bottleneck for databases)

Why not a regular BST?
  BSTs can be unbalanced — degenerate to O(n) in worst case.
  BST nodes hold one key — each node needs separate disk access.

Why not a Hash Table?
  Hash tables are O(1) for exact lookups but cannot do RANGE queries.
  You can't efficiently answer "salary BETWEEN 30000 AND 60000" with a hash.

B+ Tree solves all of this.`,
      },
      {
        name: 'B+ Tree Structure',
        body: `A B+ Tree is a self-balancing tree where:

Internal nodes: contain only KEYS used for routing (no actual data). Each internal node has m keys and m+1 child pointers (order m B+ tree).
Leaf nodes: contain ALL keys AND data pointers. Leaves are linked together in a doubly-linked list.

Properties:
  • All leaves are at the SAME depth — always balanced
  • Each node has between ⌈m/2⌉ and m keys
  • All data is accessible from leaf nodes
  • Leaf-to-leaf links enable fast range scans

Height is O(log_m n) — very shallow even for millions of records.`,
        ascii: `B+ Tree (order 4) indexing salary column:

Internal nodes (routing only):
           [40  70]
          /   |    \\
    [20,30] [50,60] [80,90]
    ↓  ↓ ↓   ↓  ↓ ↓   ↓  ↓ ↓
Leaf nodes (data pointers + linked):
[10,20,30]↔[40,50,60]↔[70,80,90]
    ↕          ↕          ↕
  row ptr    row ptr    row ptr

Query WHERE salary = 50:
  Root: 50 ≥ 40, go right of 40 → [50,60] node
  Leaf: found 50 → follow pointer to actual row

Range WHERE salary BETWEEN 40 AND 70:
  Find first leaf with 40
  Follow leaf links until value > 70
  → retrieves entire range in O(log n + k)`,
      },
      {
        name: 'Dense vs Sparse Index',
        body: `Dense Index: one index entry for EVERY row in the table.
  Larger index size, but can answer any query from index alone.
  All secondary (non-clustered) indexes are dense.

Sparse Index: one index entry per BLOCK (page) of data.
  Only applicable when data is physically sorted (clustered).
  Smaller index — only need to find the right block, then scan within it.
  Primary clustered index can be sparse.`,
        ascii: `Dense Index:                   Sparse Index:
All rows indexed               One entry per block

Index     Data                 Index      Data block
[10]  →  row 10               [10]   →   Block 1: rows 10-30
[20]  →  row 20               [40]   →   Block 2: rows 40-60
[30]  →  row 30               [70]   →   Block 3: rows 70-90
[40]  →  row 40
Every row has an entry        Only block boundaries indexed`,
      },
      {
        name: 'Clustered vs Non-Clustered Index',
        body: `Clustered Index:
  The actual table data rows are PHYSICALLY SORTED in the order of this index.
  Only ONE per table — data can only be physically sorted one way.
  Range queries are extremely fast — related rows are on the same disk page.
  In MySQL InnoDB: PRIMARY KEY is always the clustered index.

Non-Clustered Index:
  A SEPARATE structure that points to the actual data rows.
  Multiple non-clustered indexes per table.
  Lookup: search index tree → get row pointer → fetch actual row (extra disk I/O).
  Good for columns frequently used in WHERE but not the PK.`,
        ascii: `Clustered Index on emp_id:
  Data pages physically ordered by emp_id:
  Page 1: [1,Alice] [2,Bob] [3,Carol]
  Page 2: [4,Dave]  [5,Eve] [6,Frank]
  → Range query emp_id 2–5 reads contiguous pages

Non-Clustered Index on salary:
  Index:      Data pages (scattered):
  [25000] ──► Page 3, slot 2 (emp_id=5)
  [30000] ──► Page 1, slot 1 (emp_id=2)
  [50000] ──► Page 7, slot 4 (emp_id=1)
  → Range query salary 25000–50000 may jump across many pages`,
      },
    ],
    formulas: [
      { label: 'B+ Tree height', formula: 'O(log_m n) — m = order, n = number of records' },
      { label: 'Point query with index', formula: 'O(log n)' },
      { label: 'Range query with index', formula: 'O(log n + k) — k = result size' },
      { label: 'Without index (full scan)', formula: 'O(n)' },
    ],
    freqTypes: [
      {
        type: 'Why can\'t you use a hash index for range queries?',
        approach: 'Explain that hashing destroys order — adjacent values hash to completely different locations.',
        example: {
          q: 'Index on salary. Query: salary BETWEEN 30000 AND 60000. Which index type helps?',
          steps: ['Hash index: hash(30000) and hash(31000) are unrelated buckets — must check every value individually', 'B+ Tree index: find 30000 in the leaf, follow linked leaf list until 60000 — all in sorted order', 'B+ Tree handles range queries in O(log n + k)'],
          answer: 'B+ Tree. Hash indexes only work for exact equality queries.',
        },
      },
    ],
  },

};
