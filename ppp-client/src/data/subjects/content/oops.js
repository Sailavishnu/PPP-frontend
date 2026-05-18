export const OOPS_CONTENT = {
  oop_pillars: {
    title: 'Four Pillars of OOP',
    why: 'Every OOP interview starts here. You must know all four pillars, give a real-world analogy, explain WHY each matters, and show Java code — not just recite definitions.',

    concepts: [
      {
        name: 'Encapsulation',
        body: `Encapsulation bundles data (fields) and methods that operate on that data into a single class,
and RESTRICTS direct access to fields from outside using access modifiers.

Why it matters:
  - Protects internal state from accidental or malicious modification.
  - Lets you change internal implementation without breaking external code.
  - Forces all access through controlled methods (getters/setters).

Real-world analogy:
  A hospital stores patient data in a system. A doctor can only VIEW or UPDATE a record
  through defined forms — not directly edit the database. The database is encapsulated.

Access Modifiers in Java:
  private   → only within the same class
  default   → within the same package
  protected → within package + subclasses
  public    → accessible from anywhere

Edge Case:
  Making a setter that does NO validation defeats encapsulation.
  setAge(-5) should throw an exception — always validate in setters.
  In Java, fields should almost always be private. Never make mutable fields public.`,
        ascii: `Class: BankAccount
┌──────────────────────────────────────┐
│  private double balance;             │  ← hidden
│  private String accountNumber;       │  ← hidden
│──────────────────────────────────────│
│  public void deposit(double amt)     │  ← controlled write
│  public boolean withdraw(double amt) │  ← controlled write
│  public double getBalance()          │  ← controlled read
└──────────────────────────────────────┘
External code CANNOT do: account.balance = -99999
It MUST call: account.withdraw(99999)  → validated inside`,
        code: `public class BankAccount {
    private double balance;          // private — hidden from outside
    private String accountNumber;

    public BankAccount(String accNo, double initialBalance) {
        this.accountNumber = accNo;
        this.balance = initialBalance;
    }

    public void deposit(double amount) {
        if (amount <= 0)
            throw new IllegalArgumentException("Deposit must be positive");
        this.balance += amount;
    }

    public boolean withdraw(double amount) {
        if (amount <= 0 || amount > this.balance)
            return false;
        this.balance -= amount;
        return true;
    }

    public double getBalance() {     // controlled getter
        return this.balance;
    }
    // No setter for balance — it can only change via deposit/withdraw
}

// Usage
BankAccount acc = new BankAccount("ACC001", 5000);
acc.deposit(1000);
System.out.println(acc.getBalance());  // 6000.0
acc.balance = 999999;                  // COMPILE ERROR — private`,
      },

      {
        name: 'Abstraction',
        body: `Abstraction hides the IMPLEMENTATION COMPLEXITY and exposes only what is necessary.
Focus: WHAT an object does, not HOW it does it internally.

Encapsulation vs Abstraction (most confused pair):
  Encapsulation = hiding DATA using access modifiers.
  Abstraction   = hiding IMPLEMENTATION using abstract classes / interfaces.
  Encapsulation is the mechanism. Abstraction is the design goal.

Real-world analogy:
  When you use an ATM, you press "Withdraw ₹500."
  You don't see the bank's core banking system, network calls, ledger updates.
  The ATM gives you an abstract interface — the complexity is hidden.

Achieved in Java through:
  Abstract classes  → partial abstraction (can mix concrete + abstract methods)
  Interfaces        → full abstraction (only method contracts, no implementation pre-Java 8)

Edge Case:
  An abstract class CAN have constructors — used by subclass via super().
  You CANNOT instantiate an abstract class directly.
  If a class extends an abstract class but doesn't implement all abstract methods,
  that class must also be declared abstract.`,
        ascii: `Abstract class: Shape
┌──────────────────────────────────────┐
│  abstract double area();             │ ← no implementation — MUST override
│  abstract double perimeter();        │ ← no implementation — MUST override
│  void display() {                    │ ← concrete — shared by all shapes
│      sout("Area: " + area());        │
│  }                                   │
└──────────────────────────────────────┘
          ↓ extends          ↓ extends
     [Circle]            [Rectangle]
  area() = πr²        area() = w × h`,
        code: `abstract class Shape {
    String color;

    Shape(String color) {            // abstract class CAN have constructor
        this.color = color;
    }

    abstract double area();          // no body — subclass MUST implement
    abstract double perimeter();

    void display() {                 // concrete method — reused by all
        System.out.println(color + " shape | Area: " + area());
    }
}

class Circle extends Shape {
    double radius;

    Circle(String color, double r) {
        super(color);                // calls Shape constructor
        this.radius = r;
    }

    @Override
    double area()      { return Math.PI * radius * radius; }

    @Override
    double perimeter() { return 2 * Math.PI * radius; }
}

class Rectangle extends Shape {
    double width, height;

    Rectangle(String color, double w, double h) {
        super(color);
        this.width = w; this.height = h;
    }

    @Override
    double area()      { return width * height; }

    @Override
    double perimeter() { return 2 * (width + height); }
}

// Main
Shape s1 = new Circle("Red", 5);
Shape s2 = new Rectangle("Blue", 4, 6);
s1.display();   // Red shape | Area: 78.53...
s2.display();   // Blue shape | Area: 24.0
// Shape s = new Shape("x");  // COMPILE ERROR — cannot instantiate abstract`,
      },

      {
        name: 'Inheritance',
        body: `Inheritance lets a child class acquire all non-private fields and methods of a parent class.
Promotes code reuse — write common logic once in parent, specialize in child.

IS-A relationship: Dog IS-A Animal. Car IS-A Vehicle. SavingsAccount IS-A BankAccount.

Java supports:
  Single inheritance for classes (one parent only)
  Multiple inheritance through INTERFACES

Java does NOT support multiple class inheritance to avoid the Diamond Problem.

Key rules in Java:
  - Child class gets all public + protected members of parent.
  - Private members are inherited but NOT accessible directly in child.
  - Use super.method() to call parent version from child.
  - super() must be FIRST statement in child constructor.
  - Every class implicitly extends Object if no parent specified.

Edge Case:
  If parent has no no-arg constructor and child doesn't call super(args),
  → COMPILE ERROR. Always define a no-arg constructor in parent or explicitly call super().
  Constructors are NOT inherited — child must define its own.`,
        ascii: `Single:            Multi-level:            Hierarchical:
[Vehicle]          [Vehicle]               [BankAccount]
    │                  │                    /          \\
  [Car]             [Car]          [SavingsAccount] [CurrentAccount]
                       │
                 [ElectricCar]`,
        code: `class Vehicle {
    String brand;
    int speed;

    Vehicle(String brand, int speed) {
        this.brand = brand;
        this.speed = speed;
    }

    void start() {
        System.out.println(brand + " starting...");
    }

    void showSpeed() {
        System.out.println("Speed: " + speed + " km/h");
    }
}

class Car extends Vehicle {
    int doors;

    Car(String brand, int speed, int doors) {
        super(brand, speed);         // MUST be first line
        this.doors = doors;
    }

    void honk() {
        System.out.println(brand + " beeps!");
    }
}

class ElectricCar extends Car {      // multi-level
    int batteryCapacity;

    ElectricCar(String brand, int speed, int doors, int battery) {
        super(brand, speed, doors);
        this.batteryCapacity = battery;
    }

    @Override
    void start() {
        System.out.println(brand + " silently starting on battery...");
    }
}

// Main
ElectricCar tesla = new ElectricCar("Tesla", 200, 4, 100);
tesla.start();      // Tesla silently starting on battery...
tesla.honk();       // Tesla beeps!      ← from Car
tesla.showSpeed();  // Speed: 200 km/h  ← from Vehicle`,
      },

      {
        name: 'Polymorphism',
        body: `Polymorphism means "many forms." One interface, multiple implementations.
In Java, it appears in two forms:

Compile-time (Method Overloading):
  Same method name, different parameter list in SAME class.
  Java resolves which version to call at COMPILE time based on parameter types.

Runtime (Method Overriding):
  Child class redefines parent's method with SAME signature.
  JVM decides at RUNTIME which version to call based on actual object type.
  This is Java's dynamic dispatch.

Real-world analogy:
  A "Payment" button in an app behaves differently depending on the payment method object:
  CreditCard.pay(), UPI.pay(), NetBanking.pay() — same call, different behavior.

Edge Case:
  You can only override instance methods. Static methods are CLASS-level — defining same in child is HIDING, not overriding.
  Private methods are not inherited, so they cannot be overridden.
  final methods cannot be overridden.
  @Override annotation makes the compiler verify you are actually overriding — always use it.`,
        ascii: `Runtime Polymorphism — Dynamic Dispatch:

Payment p;
p = new CreditCard();   p.pay();  // CreditCard's pay()
p = new UPI();          p.pay();  // UPI's pay()
p = new NetBanking();   p.pay();  // NetBanking's pay()

Same variable 'p', same method call '.pay()'
Different behavior at runtime → Polymorphism`,
        code: `// Compile-time: Overloading
class Printer {
    void print(String s) {
        System.out.println("String: " + s);
    }
    void print(int n) {
        System.out.println("Int: " + n);
    }
    void print(String s, int copies) {
        for (int i = 0; i < copies; i++)
            System.out.println(s);
    }
}

// Runtime: Overriding
class Payment {
    void pay(double amount) {
        System.out.println("Processing payment of " + amount);
    }
}

class CreditCard extends Payment {
    @Override
    void pay(double amount) {
        System.out.println("Paid " + amount + " via Credit Card + 2% fee");
    }
}

class UPI extends Payment {
    @Override
    void pay(double amount) {
        System.out.println("Paid " + amount + " via UPI — instant transfer");
    }
}

class NetBanking extends Payment {
    @Override
    void pay(double amount) {
        System.out.println("Paid " + amount + " via NetBanking — 2hr settlement");
    }
}

// Main — Dynamic Dispatch
Payment[] payments = {
    new CreditCard(),
    new UPI(),
    new NetBanking()
};

for (Payment p : payments) {
    p.pay(1000.0);     // correct version called at runtime
}
// Paid 1000.0 via Credit Card + 2% fee
// Paid 1000.0 via UPI — instant transfer
// Paid 1000.0 via NetBanking — 2hr settlement`,
      },
    ],

    formulas: [
      { label: 'Encapsulation',          formula: 'private fields + public getters/setters. Controls access.' },
      { label: 'Abstraction',            formula: 'abstract class / interface. Hides HOW, shows WHAT.' },
      { label: 'Inheritance',            formula: 'extends keyword. IS-A. Child gets parent non-private members.' },
      { label: 'Polymorphism (compile)', formula: 'Same name, different params, same class. Resolved at compile.' },
      { label: 'Polymorphism (runtime)', formula: 'Child overrides parent. @Override. Resolved at runtime.' },
    ],

    freqTypes: [
      {
        type: 'Encapsulation vs Abstraction — most common confusion',
        approach: 'Encapsulation = data hiding via modifiers. Abstraction = implementation hiding via abstract/interface.',
        example: {
          q: 'What is the difference between encapsulation and abstraction?',
          steps: [
            'Encapsulation hides DATA — makes fields private, exposes via getters/setters.',
            'Abstraction hides IMPLEMENTATION — defines what methods exist (abstract/interface), not how they work.',
            'Encapsulation is achieved with access modifiers (private, protected).',
            'Abstraction is achieved with abstract classes and interfaces.',
            'Real example: BankAccount hides balance field (encapsulation). Loan interface defines applyLoan(), calculateEMI() without implementation (abstraction).',
          ],
          answer: 'Encapsulation = hide data. Abstraction = hide implementation. Both reduce complexity at different levels.',
        },
      },
      {
        type: 'Overloading vs Overriding',
        approach: 'Compile-time vs runtime. Same class vs parent-child. Params differ vs same signature.',
        example: {
          q: 'Difference between method overloading and overriding in Java?',
          steps: [
            'Overloading: same method name, different parameters, within SAME class. Compile-time resolution.',
            'Overriding: same method name, same parameters, parent-child classes. Runtime resolution.',
            'Overloading — return type CAN differ. Overriding — return type must be same or covariant.',
            'Overriding needs @Override. Overloading does not.',
            'Static methods can be overloaded but NOT overridden (they get hidden instead).',
          ],
          answer: 'Overloading = same class, different params, compile-time. Overriding = parent-child, same signature, runtime.',
        },
      },
    ],
  },


  // ============================================================
  classes_objects: {
    title: 'Classes & Objects',
    why: 'Classes and objects are the building blocks of every Java program. Constructor chaining, the "this" keyword, static vs instance, and deep vs shallow copy are standard interview questions.',

    concepts: [
      {
        name: 'Class vs Object',
        body: `Class: a blueprint or template. Defines what attributes and methods instances will have.
Object: an instance of a class. Created with the "new" keyword. Lives in heap memory.

Memory layout:
  Class definition → stored in Method Area (loaded once per JVM).
  Each object's instance variables → stored in Heap.
  Object reference variable → stored in Stack.

Real-world analogy:
  Class = cookie cutter (mold). Object = the actual cookie.
  One mold, many cookies. Each cookie (object) has same shape but independent filling.`,
        ascii: `Stack                 Heap
┌──────────┐          ┌──────────────────────┐
│ emp1 ref │─────────►│ id=101, name="Alice" │
├──────────┤          ├──────────────────────┤
│ emp2 ref │─────────►│ id=102, name="Bob"   │
└──────────┘          └──────────────────────┘
                       ↑ two separate objects
                       Same class, independent state`,
        code: `class Employee {
    int id;
    String name;
    double salary;

    // Constructor
    Employee(int id, String name, double salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    void display() {
        System.out.println("ID: " + id + " | Name: " + name + " | Salary: " + salary);
    }
}

// Main
Employee emp1 = new Employee(101, "Alice", 75000);
Employee emp2 = new Employee(102, "Bob", 60000);

emp1.display();   // ID: 101 | Name: Alice | Salary: 75000.0
emp2.display();   // ID: 102 | Name: Bob   | Salary: 60000.0

emp1.salary = 80000;   // only emp1 changes — independent objects
emp2.display();        // still 60000`,
      },

      {
        name: 'Constructors — All Types',
        body: `A constructor initializes an object when it is created. Same name as class, no return type.

Types in Java:
  1. Default constructor  : no parameters. Java provides one automatically IF you define none.
  2. Parameterized        : takes arguments to set initial state.
  3. Copy constructor     : creates new object as copy of existing one (Java doesn't auto-generate — write manually).

Constructor chaining:
  this()  → call another constructor in SAME class. Must be first statement.
  super() → call parent class constructor. Must be first statement.
  Cannot use both this() and super() in the same constructor.

Edge Case:
  If you define any constructor in Java, the default no-arg constructor is NO LONGER auto-generated.
  If you then try to call new MyClass() without defining a no-arg constructor → COMPILE ERROR.
  Constructors are NOT inherited. Child must define its own or rely on super().`,
        code: `class Student {
    int rollNo;
    String name;
    String branch;

    // Default constructor
    Student() {
        this("Unknown", 0, "General");  // delegates to parameterized
        System.out.println("Default constructor called");
    }

    // Parameterized constructor
    Student(String name, int rollNo, String branch) {
        this.name = name;
        this.rollNo = rollNo;
        this.branch = branch;
    }

    // Copy constructor
    Student(Student other) {
        this.name   = other.name;
        this.rollNo = other.rollNo;
        this.branch = other.branch;
    }

    void display() {
        System.out.println(rollNo + " | " + name + " | " + branch);
    }
}

// Main
Student s1 = new Student("Alice", 101, "CSE");
Student s2 = new Student();                  // Default → delegates
Student s3 = new Student(s1);               // Copy

s1.display();   // 101 | Alice | CSE
s2.display();   //   0 | Unknown | General
s3.display();   // 101 | Alice | CSE  (independent copy)

s1.name = "Alicia";
s3.display();   // still Alice — separate object`,
      },

      {
        name: 'this keyword',
        body: `"this" refers to the CURRENT object inside an instance method or constructor.

Uses:
  1. Resolve naming conflict between field and parameter (most common use).
  2. Call another constructor in same class: this().
  3. Pass current object as argument to another method.
  4. Return current object from a method (builder pattern).

Edge Case:
  "this" cannot be used inside static methods — static methods don't belong to any instance.
  Attempting this in a static method → COMPILE ERROR.`,
        code: `class Person {
    String name;
    int age;

    Person(String name, int age) {
        this.name = name;   // 'this.name' = field, 'name' = parameter
        this.age  = age;
    }

    // Builder pattern — return this for chaining
    Person setName(String name) {
        this.name = name;
        return this;         // returns current object
    }

    Person setAge(int age) {
        this.age = age;
        return this;
    }

    void printInfo() {
        System.out.println(name + ", age " + age);
    }
}

// Method chaining using 'this'
Person p = new Person("", 0)
    .setName("Alice")
    .setAge(25);
p.printInfo();   // Alice, age 25`,
      },

      {
        name: 'Static Members',
        body: `Static fields: shared across ALL instances. One copy in memory (Method Area), not per object.
Static methods: belong to the CLASS, not any object. Called as ClassName.method().

Static method restrictions:
  - Cannot access instance (non-static) variables directly.
  - Cannot use "this" keyword.
  - CAN be called without creating an object.

Real-world analogy:
  Employee.totalEmployees is a count shared by all employees — not unique to each person.
  Math.sqrt() — you don't need a Math object to call it.

Edge Case:
  Modifying a static field via an object reference (obj.staticField = x) is allowed but misleading.
  Always use ClassName.staticField for clarity.
  Static blocks: execute once when the class is loaded — used to initialize static fields.`,
        code: `class Employee {
    private static int totalEmployees = 0;   // shared counter
    private int empId;
    private String name;

    // Static block — runs once on class load
    static {
        System.out.println("Employee class loaded");
    }

    Employee(int empId, String name) {
        this.empId = empId;
        this.name  = name;
        totalEmployees++;                    // shared counter updates
    }

    static int getTotalEmployees() {         // static method
        return totalEmployees;
        // return this.name;  // COMPILE ERROR — no 'this' in static
    }

    void display() {
        System.out.println(empId + ": " + name);
    }
}

// Main
Employee e1 = new Employee(1, "Alice");
Employee e2 = new Employee(2, "Bob");
Employee e3 = new Employee(3, "Charlie");

System.out.println(Employee.getTotalEmployees());  // 3
// e1.getTotalEmployees() — works but misleading style`,
      },

      {
        name: 'Deep Copy vs Shallow Copy',
        body: `Shallow Copy: copies the object but nested object references point to the SAME objects.
Deep Copy: copies the object AND all nested objects — fully independent.

In Java:
  Default Object.clone() → shallow copy (copies field values, not referenced objects).
  Deep copy → must be implemented manually or using serialization.

Real-world analogy:
  Shallow copy of a folder = new folder shortcut pointing to same files.
  Deep copy of a folder = new folder with duplicated files.

Edge Case:
  String fields are fine in shallow copy — Strings are immutable in Java, so sharing is safe.
  The problem occurs with mutable objects (arrays, ArrayList, custom objects) — modifying them in copy affects original.
  For deep copy, implement Cloneable and override clone(), or use a copy constructor.`,
        code: `class Address {
    String city;
    Address(String city) { this.city = city; }
}

class Person {
    String name;
    Address address;          // mutable nested object

    Person(String name, Address address) {
        this.name = name;
        this.address = address;
    }

    // Shallow copy — just copies reference to address
    Person shallowCopy() {
        return new Person(this.name, this.address);   // same Address object
    }

    // Deep copy — creates new Address object
    Person deepCopy() {
        return new Person(this.name, new Address(this.address.city));
    }
}

// Main
Person original = new Person("Alice", new Address("Chennai"));

Person shallow  = original.shallowCopy();
Person deep     = original.deepCopy();

original.address.city = "Mumbai";        // modify original

System.out.println(shallow.address.city);  // Mumbai  ← AFFECTED (same obj)
System.out.println(deep.address.city);     // Chennai ← NOT affected (independent)`,
      },
    ],

    formulas: [
      { label: 'Object in memory',         formula: 'Reference on Stack, data on Heap' },
      { label: 'Default constructor',       formula: 'Auto-generated only if NO constructor defined' },
      { label: 'this()',                    formula: 'Constructor chaining — must be first line' },
      { label: 'super()',                   formula: 'Call parent constructor — must be first line' },
      { label: 'Static field',              formula: 'One copy shared by all instances — Method Area' },
      { label: 'Shallow copy',              formula: 'Same nested object references — changes affect both' },
      { label: 'Deep copy',                 formula: 'Fully independent — all nested objects duplicated' },
    ],

    freqTypes: [
      {
        type: 'Deep Copy vs Shallow Copy — code output prediction',
        approach: 'Trace which objects share references. Mutable nested objects = danger zone.',
        example: {
          q: 'After shallow copy, if you change a field in the original, does the copy reflect the change?',
          steps: [
            'For primitive fields (int, double): NO — primitives are copied by value.',
            'For String fields: NO — Strings are immutable, new reference assigned on change.',
            'For mutable object fields (ArrayList, custom class): YES — both point to same object.',
          ],
          answer: 'Primitives and Strings: copy is safe. Mutable objects: shallow copy shares them — use deep copy.',
        },
      },
    ],
  },


  // ============================================================
  inheritance: {
    title: 'Inheritance — Deep Dive',
    why: 'Beyond the basics — interviewers test constructor chaining with super(), method hiding vs overriding, final keyword, and why multiple class inheritance is disallowed in Java.',

    concepts: [
      {
        name: 'extends and super — Constructor Chaining',
        body: `Every child constructor must initialize parent state.
super() calls the parent class constructor. Must be the FIRST statement.
If you don't write super(), Java implicitly adds super() (no-arg) as first line.
If parent has no no-arg constructor → COMPILE ERROR.

Call chain:
  new Child() → Child() → calls super() → Parent() → calls super() → Object()
  Object is the root of all Java classes.

Edge Case:
  You cannot call both this() and super() in the same constructor — both must be first statement — contradiction.
  Parent's private fields are initialized through the parent constructor — child cannot set them directly.`,
        code: `class Person {
    String name;
    int age;

    Person(String name, int age) {
        this.name = name;
        this.age  = age;
        System.out.println("Person constructor: " + name);
    }
}

class Employee extends Person {
    int empId;
    String dept;

    Employee(int empId, String name, int age, String dept) {
        super(name, age);               // MUST be first — initializes Person fields
        this.empId = empId;
        this.dept  = dept;
        System.out.println("Employee constructor: " + empId);
    }
}

class Manager extends Employee {
    int teamSize;

    Manager(int empId, String name, int age, String dept, int teamSize) {
        super(empId, name, age, dept);  // calls Employee constructor
        this.teamSize = teamSize;
        System.out.println("Manager constructor: team=" + teamSize);
    }
}

// Main
Manager m = new Manager(1, "Alice", 35, "Engineering", 10);
// Output (order of execution):
// Person constructor: Alice
// Employee constructor: 1
// Manager constructor: team=10`,
      },

      {
        name: 'Method Hiding vs Method Overriding',
        body: `Method Overriding: instance method in child replaces parent's. Runtime decision.
Method Hiding: static method in child hides parent's static. Compile-time decision.

Key difference:
  Overriding → actual object type determines which runs (dynamic dispatch).
  Hiding     → reference type determines which runs (static dispatch).

This is a subtle but frequently tested interview distinction.

Edge Case:
  @Override annotation on a static method → COMPILE ERROR. Static methods cannot be overridden.
  A private method in parent cannot be overridden in child — if child defines same name, it's a NEW method, not override.`,
        code: `class Parent {
    void instanceMethod() {                    // instance method
        System.out.println("Parent instance method");
    }

    static void staticMethod() {               // static method
        System.out.println("Parent static method");
    }
}

class Child extends Parent {
    @Override
    void instanceMethod() {                    // OVERRIDING — runtime decision
        System.out.println("Child instance method");
    }

    static void staticMethod() {               // HIDING — compile-time decision
        System.out.println("Child static method");
    }
}

// Main
Parent ref = new Child();          // parent reference, child object

ref.instanceMethod();   // Child instance method  ← runtime: actual object is Child
ref.staticMethod();     // Parent static method   ← compile-time: reference type is Parent

Child ref2 = new Child();
ref2.staticMethod();    // Child static method    ← reference type is Child`,
      },

      {
        name: 'final keyword with Inheritance',
        body: `final class   : cannot be extended. E.g., String, Integer are final in Java.
final method  : cannot be overridden in child class.
final variable: constant — value cannot be changed after initialization.

Real-world use:
  final class: security-critical classes like String — no one should extend and tamper with behavior.
  final method: template method pattern — parent defines algorithm skeleton, some steps are final.

Edge Case:
  final does NOT mean immutable for objects — a final reference cannot point to a different object,
  but the object's internal state can still be changed.
  final ArrayList list = new ArrayList() → you can still do list.add("x") — the list itself changes.`,
        code: `// final class — cannot be extended
final class Constants {
    static final double PI     = 3.14159;
    static final int    MAX_AGE = 120;
}
// class MyConstants extends Constants { }  // COMPILE ERROR

// final method — cannot be overridden
class Vehicle {
    final void startEngine() {
        System.out.println("Engine started");
    }
    void drive() {
        System.out.println("Vehicle driving");
    }
}

class Car extends Vehicle {
    // void startEngine() { }  // COMPILE ERROR — cannot override final
    @Override
    void drive() {              // OK — drive() is not final
        System.out.println("Car driving");
    }
}

// final variable
class Circle {
    final double radius;         // blank final — must be set in constructor
    Circle(double r) { this.radius = r; }
    // void setRadius(double r) { this.radius = r; }  // COMPILE ERROR`,
      },

      {
        name: 'Diamond Problem & Why Java Disallows Multiple Class Inheritance',
        body: `If Java allowed a class to extend two classes, and both have the same method, ambiguity arises.

    A (method: hello)
   / \\
  B   C    (both inherit hello from A, may override it)
   \\ /
    D       Which hello() does D get? B's or C's?

Java's solution: disallow extends with multiple classes.
Multiple inheritance of BEHAVIOR is done through interfaces (which Java allows).
Before Java 8: interfaces had no implementation → no conflict.
After Java 8: default methods in interfaces can conflict → resolved explicitly.

Edge Case:
  If two interfaces have the same default method and a class implements both
  → COMPILE ERROR unless the class explicitly overrides the method.`,
        code: `interface Flyable {
    default void move() {
        System.out.println("Flying through air");
    }
}

interface Swimmable {
    default void move() {
        System.out.println("Swimming through water");
    }
}

// Class implements both — conflict!
class Duck implements Flyable, Swimmable {
    @Override
    public void move() {                   // MUST override to resolve conflict
        Flyable.super.move();              // explicitly choose Flyable's version
        // or: Swimmable.super.move();
        // or: your own logic
        System.out.println("Duck can do both");
    }
}

// Main
Duck d = new Duck();
d.move();
// Flying through air
// Duck can do both`,
      },
    ],

    formulas: [
      { label: 'super()',          formula: 'Call parent constructor. Must be first line in child constructor.' },
      { label: 'super.method()',   formula: 'Call parent method from overridden child method.' },
      { label: 'Method Overriding',formula: 'Runtime. Instance method. Same signature. @Override.' },
      { label: 'Method Hiding',    formula: 'Compile-time. Static method. Reference type decides.' },
      { label: 'final class',      formula: 'Cannot be extended.' },
      { label: 'final method',     formula: 'Cannot be overridden.' },
      { label: 'final variable',   formula: 'Cannot be reassigned after initialization.' },
    ],

    freqTypes: [
      {
        type: 'Output prediction — super() chain',
        approach: 'Trace constructor execution order: parent first, then child.',
        example: {
          q: 'What is the output of new Manager() from the code above?',
          steps: [
            'new Manager() → Manager constructor starts → calls super(empId, name, age, dept).',
            '→ Employee constructor starts → calls super(name, age).',
            '→ Person constructor runs first → prints "Person constructor: Alice".',
            '→ Employee constructor resumes → prints "Employee constructor: 1".',
            '→ Manager constructor resumes → prints "Manager constructor: team=10".',
          ],
          answer: 'Person constructor: Alice → Employee constructor: 1 → Manager constructor: team=10',
        },
      },
    ],
  },


  // ============================================================
  polymorphism: {
    title: 'Polymorphism — Deep Dive',
    why: 'Polymorphism is the most powerful OOP concept for flexible design. Interviewers test dynamic dispatch, upcasting/downcasting, instanceof, and the real impact of runtime binding.',

    concepts: [
      {
        name: 'Upcasting & Downcasting',
        body: `Upcasting: assigning a child object to a parent reference. Automatic. Safe.
  Parent ref = new Child();
  You can only call methods defined in Parent through this reference.
  But if Child overrides those methods, Child's versions run (runtime polymorphism).

Downcasting: casting parent reference back to child type. Explicit. Can throw ClassCastException.
  Child ref2 = (Child) ref;
  Now you can call child-specific methods.

Real-world analogy:
  Upcasting: treat a Dog as an Animal — safe, you just lose Dog-specific features.
  Downcasting: treat that Animal back as a Dog — safe only if it actually IS a Dog.

Edge Case:
  Downcasting a reference that actually points to a different child type → ClassCastException at runtime.
  Always use instanceof check before downcasting to prevent this.`,
        code: `class Animal {
    void eat() { System.out.println("Animal eating"); }
}

class Dog extends Animal {
    @Override
    void eat() { System.out.println("Dog eating bones"); }

    void fetch() { System.out.println("Dog fetching ball"); }
}

class Cat extends Animal {
    @Override
    void eat() { System.out.println("Cat eating fish"); }

    void purr() { System.out.println("Cat purring"); }
}

// Main
Animal a = new Dog();       // Upcasting — implicit, safe
a.eat();                    // Dog eating bones ← runtime dispatch
// a.fetch();               // COMPILE ERROR — 'fetch' not in Animal

// Downcasting — explicit
if (a instanceof Dog) {
    Dog d = (Dog) a;        // safe — verified with instanceof
    d.fetch();              // Dog fetching ball
}

// Dangerous without instanceof check
Animal b = new Cat();
Dog d2 = (Dog) b;           // ClassCastException at runtime!
                            // b actually points to Cat, not Dog`,
      },

      {
        name: 'Method Overloading — Rules & Edge Cases',
        body: `Overloading rules in Java:
  - Method name must be same.
  - Parameters must differ: count, type, or order.
  - Return type alone is NOT enough to overload.
  - Access modifier can differ.

Java resolves overloaded calls at COMPILE TIME using:
  1. Exact match
  2. Widening (int → long → double)
  3. Autoboxing (int → Integer)
  4. Varargs (last resort)

Edge Case:
  Widening beats autoboxing: print(int) and print(Integer) both defined, calling print(5) → calls print(int) not print(Integer).
  Autoboxing then widening NOT allowed: int → Integer → Object works. int → long → Long does NOT.`,
        code: `class Overload {
    void show(int x) {
        System.out.println("int: " + x);
    }
    void show(double x) {
        System.out.println("double: " + x);
    }
    void show(int x, int y) {
        System.out.println("two ints: " + x + ", " + y);
    }
    void show(String s) {
        System.out.println("String: " + s);
    }

    // INVALID — same params, only return type differs
    // double show(int x) { return x; }   // COMPILE ERROR
}

// Main
Overload o = new Overload();
o.show(5);           // int: 5
o.show(5.0);         // double: 5.0
o.show(3, 4);        // two ints: 3, 4
o.show("hello");     // String: hello
o.show('A');         // int: 65  ← char widens to int`,
      },

      {
        name: 'Runtime Polymorphism — Real Design Example',
        body: `Notification system: one method sends notifications, behavior differs by type.
This is the Open/Closed Principle — open for extension, closed for modification.
Add a new notification type by extending the class, not changing existing code.

Edge Case:
  Without polymorphism, you'd write if-else chains:
    if (type == "email") { sendEmail() }
    else if (type == "sms") { sendSMS() }
  Adding a new type means editing existing code — fragile, error-prone.
  Polymorphism eliminates this.`,
        code: `abstract class Notification {
    String recipient;

    Notification(String recipient) {
        this.recipient = recipient;
    }

    abstract void send(String message);   // each type implements differently

    void log(String message) {
        System.out.println("[LOG] Sent to " + recipient + ": " + message);
    }
}

class EmailNotification extends Notification {
    String emailAddress;

    EmailNotification(String recipient, String email) {
        super(recipient);
        this.emailAddress = email;
    }

    @Override
    void send(String message) {
        System.out.println("Email to " + emailAddress + ": " + message);
        log(message);
    }
}

class SMSNotification extends Notification {
    String phoneNumber;

    SMSNotification(String recipient, String phone) {
        super(recipient);
        this.phoneNumber = phone;
    }

    @Override
    void send(String message) {
        System.out.println("SMS to " + phoneNumber + ": " + message);
        log(message);
    }
}

class PushNotification extends Notification {
    String deviceToken;

    PushNotification(String recipient, String token) {
        super(recipient);
        this.deviceToken = token;
    }

    @Override
    void send(String message) {
        System.out.println("Push to device " + deviceToken + ": " + message);
        log(message);
    }
}

// Main — polymorphic dispatch
Notification[] notifications = {
    new EmailNotification("Alice", "alice@mail.com"),
    new SMSNotification("Bob", "+91-9876543210"),
    new PushNotification("Charlie", "TOKEN_XYZ")
};

for (Notification n : notifications) {
    n.send("Your order has been shipped!");   // correct send() at runtime
}`,
      },
    ],

    formulas: [
      { label: 'Upcasting',      formula: 'Parent ref = new Child(). Implicit. Safe. Loses child-specific methods.' },
      { label: 'Downcasting',    formula: '(Child) parentRef. Explicit. Use instanceof first.' },
      { label: 'instanceof',     formula: 'obj instanceof ClassName → true if obj is that type or subtype' },
      { label: 'Dynamic Dispatch',formula: 'JVM selects method based on actual object type at runtime.' },
    ],

    freqTypes: [
      {
        type: 'Predict output — upcasting + overriding',
        approach: 'Track reference type (for compile-time checks) vs actual object type (for runtime dispatch).',
        example: {
          q: 'Animal a = new Dog(); a.eat(); What prints?',
          steps: [
            'Reference type is Animal → compiler checks Animal has eat() → OK.',
            'Actual object is Dog → JVM looks up Dog.eat() at runtime.',
            'Dog overrides eat() with "Dog eating bones" → that version runs.',
          ],
          answer: '"Dog eating bones" — runtime dispatch picks Dog\'s overridden version.',
        },
      },
    ],
  },


  // ============================================================
  abstract_interface: {
    title: 'Abstract Classes & Interfaces',
    why: 'The abstract vs interface question appears in almost every Java interview. You must know when to use each, Java 8 changes, and the design principle behind them.',

    concepts: [
      {
        name: 'Abstract Class',
        body: `An abstract class is a class that CANNOT be instantiated directly.
It can contain:
  - Abstract methods (no body — subclass MUST implement)
  - Concrete methods (with body — shared by all subclasses)
  - Constructors (called via super() from child)
  - Instance variables
  - Static members

Use when:
  You have a partial implementation to share among related classes (IS-A relationship).
  Example: Shape is an abstract concept — Circle, Rectangle are concrete shapes.

Edge Case:
  A class CAN extend an abstract class without implementing all abstract methods,
  but it must then also be declared abstract itself.
  Abstract class can have 0 abstract methods — valid but uncommon.`,
        ascii: `abstract class Employee
┌──────────────────────────────────────────┐
│ String name; int id;                     │ ← fields
│ Employee(name, id) { ... }               │ ← constructor
│ void displayInfo() { sout(name); }       │ ← concrete (shared)
│ abstract double calculateSalary();       │ ← abstract (must override)
│ abstract String getRole();               │ ← abstract (must override)
└──────────────────────────────────────────┘
        ↓ extends              ↓ extends
  [FullTimeEmployee]       [ContractEmployee]
  calculateSalary()        calculateSalary()
  = fixedSalary            = hoursWorked × rate`,
        code: `abstract class Employee {
    String name;
    int id;

    Employee(String name, int id) {
        this.name = name;
        this.id   = id;
    }

    void displayInfo() {                          // concrete — shared
        System.out.println("ID: " + id + " | " + name + " | Role: " + getRole());
    }

    abstract double calculateSalary();            // each type calculates differently
    abstract String getRole();
}

class FullTimeEmployee extends Employee {
    double monthlySalary;

    FullTimeEmployee(String name, int id, double salary) {
        super(name, id);
        this.monthlySalary = salary;
    }

    @Override
    double calculateSalary() { return monthlySalary; }

    @Override
    String getRole() { return "Full-Time Employee"; }
}

class ContractEmployee extends Employee {
    double hourlyRate;
    int hoursWorked;

    ContractEmployee(String name, int id, double rate, int hours) {
        super(name, id);
        this.hourlyRate = rate;
        this.hoursWorked = hours;
    }

    @Override
    double calculateSalary() { return hourlyRate * hoursWorked; }

    @Override
    String getRole() { return "Contract Employee"; }
}

// Main
Employee[] employees = {
    new FullTimeEmployee("Alice", 1, 75000),
    new ContractEmployee("Bob", 2, 500, 120)
};

for (Employee e : employees) {
    e.displayInfo();
    System.out.println("Salary: " + e.calculateSalary());
}`,
      },

      {
        name: 'Interface',
        body: `An interface is a pure contract — defines WHAT methods a class must have, not HOW.
A class "implements" an interface and provides the HOW.

Before Java 8:
  All methods → public abstract (implicitly). No body allowed.
  All fields   → public static final (constants).

Java 8 additions:
  default methods → provide a default implementation. Classes can override or use as-is.
  static methods  → belong to interface, called as Interface.method().

Java 9 addition:
  private methods → helper methods inside interface (not exposed outside).

A class can implement MULTIPLE interfaces → Java's solution to multiple inheritance.

Edge Case:
  A class implementing an interface MUST implement all abstract methods, or be declared abstract.
  Interface cannot have instance variables — only public static final constants.
  Two interfaces with same default method implemented by one class → class MUST override to resolve conflict.`,
        code: `interface Printable {
    void print();                            // abstract — must implement
}

interface Scannable {
    void scan();                             // abstract — must implement

    default void status() {                  // default — can override or use as-is
        System.out.println("Scanner is ready");
    }
}

interface Faxable {
    void fax(String destination);
}

// Class implements multiple interfaces
class AllInOnePrinter implements Printable, Scannable, Faxable {

    @Override
    public void print() {
        System.out.println("Printing document...");
    }

    @Override
    public void scan() {
        System.out.println("Scanning document...");
    }

    @Override
    public void fax(String dest) {
        System.out.println("Faxing to " + dest + "...");
    }
    // status() → uses Scannable's default implementation
}

// Main
AllInOnePrinter printer = new AllInOnePrinter();
printer.print();          // Printing document...
printer.scan();           // Scanning document...
printer.fax("+91-...");   // Faxing to +91-......
printer.status();         // Scanner is ready (default method)

// Polymorphism through interface
Printable p = new AllInOnePrinter();
p.print();                // works — AllInOnePrinter IS-A Printable`,
      },

      {
        name: 'Abstract Class vs Interface — When to Use Which',
        body: `Use Abstract Class when:
  - Classes share common state (fields) and behavior (concrete methods).
  - You have an IS-A relationship with shared code to reuse.
  - You need a constructor.
  - Example: Shape (abstract) with color field and display() method shared by all shapes.

Use Interface when:
  - You want to define a CAPABILITY/CONTRACT that unrelated classes can fulfill.
  - You need a class to have multiple types (multiple implementation).
  - You want to define CAN-DO behavior, not IS-A identity.
  - Example: Serializable, Comparable, Runnable — a Dog CAN BE Comparable without being a type of Comparable.

Java real examples:
  AbstractList (abstract class) → provides partial List implementation.
  List, Comparable, Iterable → interfaces defining contracts.

Edge Case:
  If you add a new abstract method to an abstract class → all concrete subclasses must implement it → breaking change.
  If you add a new abstract method to an interface → all implementing classes must implement it → breaking change.
  Solution: add a default method in interface to avoid breaking existing implementations.`,
        ascii: `Decision Tree:
Is it an IS-A relationship with shared code/state?
  Yes → Abstract Class
  No  → Interface

Does a class need to be multiple types?
  Yes → Interface (multiple implements)

Do you need constructors or instance fields?
  Yes → Abstract Class

Is it a capability / behavior contract?
  Yes → Interface (Flyable, Printable, Comparable)`,
      },
    ],

    formulas: [
      { label: 'Abstract class instantiation', formula: 'CANNOT instantiate directly. new AbstractClass() → error.' },
      { label: 'Interface fields',             formula: 'public static final — constants only. No instance vars.' },
      { label: 'Interface methods (pre-Java8)', formula: 'public abstract — no body.' },
      { label: 'default method (Java8+)',       formula: 'Has body. Implementing class can override or use as-is.' },
      { label: 'Multiple implementation',       formula: 'class A implements B, C, D → allowed.' },
      { label: 'Multiple inheritance (class)',  formula: 'class A extends B, C → NOT allowed in Java.' },
    ],

    freqTypes: [
      {
        type: 'Abstract class vs Interface — direct comparison',
        approach: 'Table comparison covering: instantiation, fields, methods, constructor, extends/implements, use case.',
        example: {
          q: 'What is the difference between abstract class and interface in Java?',
          steps: [
            'Abstract class: can have concrete + abstract methods, constructors, instance variables. Single inheritance.',
            'Interface: only abstract methods (pre-Java 8) + default/static (Java 8+). No constructors. No instance variables. Multiple implementation.',
            'Abstract class → IS-A with shared state. Interface → CAN-DO contract.',
            'Example: Vehicle (abstract class with brand, speed fields). Drivable, Flyable (interfaces — capabilities).',
          ],
          answer: 'Abstract class = partial implementation + IS-A. Interface = full contract + CAN-DO + multiple types.',
        },
      },
      {
        type: 'Interface default method conflict resolution',
        approach: 'Two interfaces with same default method → class must override explicitly.',
        example: {
          q: 'Class C implements A and B. Both A and B have default void greet(). What happens?',
          steps: [
            'COMPILE ERROR — Java cannot decide which greet() to use.',
            'Class C must override greet() explicitly.',
            'Inside override, can delegate: A.super.greet() or B.super.greet().',
          ],
          code: `class C implements A, B {
    @Override
    public void greet() {
        A.super.greet();   // explicitly choose A's version
    }
}`,
          answer: 'Compile error unless class C overrides greet(). Resolve with InterfaceName.super.method().',
        },
      },
    ],
  },


  // ============================================================
  oop_advanced: {
    title: 'Advanced OOP Concepts',
    why: 'These are the topics that separate average answers from strong ones — virtual destructors, object slicing, covariant return, design principles. Expect these in senior rounds and product companies.',

    concepts: [
      {
        name: 'Covariant Return Type',
        body: `In Java, when you override a method, the return type of the overriding method
can be a SUBTYPE of the return type in the parent method.
This is called covariant return type.

Introduced in Java 5.
Allows more specific return types in child classes without breaking the contract.

Edge Case:
  Covariance is for return types only — parameter types cannot be covariant in standard Java overriding.
  Changing the parameter type makes it an OVERLOAD, not an OVERRIDE.`,
        code: `class Animal {
    Animal create() {               // returns Animal
        return new Animal();
    }
}

class Dog extends Animal {
    @Override
    Dog create() {                  // returns Dog — subtype of Animal — VALID
        return new Dog();
    }
}

// Main
Animal a = new Dog();
Animal result = a.create();        // returns Dog object — valid
System.out.println(result.getClass().getName());  // Dog`,
      },

      {
        name: 'Object Slicing (C++ concept — Java equivalent)',
        body: `Object Slicing (C++):
  When a derived object is ASSIGNED to a base type OBJECT (not pointer/reference),
  the derived part is "sliced off." Only the base portion is copied.

Java equivalent — Loss of polymorphism:
  In Java you don't have value types for objects — everything is via references.
  But a similar issue occurs if you serialize/deserialize only the base type,
  or when a parent type is used and child-specific data is lost in certain contexts.

More relevant Java concept — why reference type matters for non-virtual members:
  Static methods and fields are resolved by REFERENCE type, not object type.
  This is where "slicing" of behavior happens in Java.`,
        code: `// Java — Loss of child behavior through parent reference
class Vehicle {
    static String type = "Vehicle";
    String getType() { return "Vehicle instance"; }
}

class Car extends Vehicle {
    static String type = "Car";              // hides parent static field
    @Override
    String getType() { return "Car instance"; }
}

// Main
Vehicle v = new Car();                       // parent ref, child object

System.out.println(v.type);      // "Vehicle" ← static field uses reference type
System.out.println(v.getType()); // "Car instance" ← instance method uses actual type

// Static = reference-type-bound (slicing effect)
// Instance = actual-object-bound (polymorphism)`,
      },

      {
        name: 'Marker Interface',
        body: `A marker interface is an empty interface — no methods, no fields.
It marks a class as having a certain property.
The JVM or framework checks for this marker using instanceof.

Built-in Java markers:
  Serializable  → marks class as serializable to byte stream.
  Cloneable     → marks class as allowing clone() call.
  RandomAccess  → marks List implementations that support fast index access.

Alternative in modern Java: Annotations (@Serializable) are preferred over marker interfaces.

Edge Case:
  Implementing Cloneable alone is not enough — you must also override clone() and handle CloneNotSupportedException.
  If you call clone() on a class that doesn't implement Cloneable → CloneNotSupportedException at runtime.`,
        code: `import java.io.*;

class Employee implements Serializable {   // marker — no methods to implement
    String name;
    double salary;

    Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }
}

// Main — serialize and deserialize
Employee emp = new Employee("Alice", 75000);

// Serialize to file
try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("emp.dat"))) {
    oos.writeObject(emp);
}

// Deserialize from file
try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream("emp.dat"))) {
    Employee restored = (Employee) ois.readObject();
    System.out.println(restored.name + " | " + restored.salary);
    // Alice | 75000.0
}`,
      },

      {
        name: 'SOLID Principles — Overview',
        body: `Five design principles for maintainable, extensible OOP code.

S — Single Responsibility Principle:
  A class should have only ONE reason to change.
  Bad: Invoice class that calculates, prints, and saves to DB.
  Good: InvoiceCalculator, InvoicePrinter, InvoiceRepository — each does one thing.

O — Open/Closed Principle:
  Open for extension, closed for modification.
  Add new behavior by adding new classes (extending), not modifying existing code.
  Achieved by polymorphism and abstraction.

L — Liskov Substitution Principle:
  Objects of a subclass should be substitutable for objects of the parent class without breaking the program.
  If you pass a Dog where an Animal is expected, everything should still work correctly.
  Violation: Square extends Rectangle but overrides setWidth/setHeight in a way that breaks rectangle assumptions.

I — Interface Segregation Principle:
  Do not force a class to implement methods it does not need.
  Bad: one fat interface with 10 methods — a class that only needs 2 must implement all 10.
  Good: split into smaller, focused interfaces.

D — Dependency Inversion Principle:
  High-level modules should not depend on low-level modules. Both should depend on abstractions.
  Bad: OrderProcessor directly creates MySQLDatabase object.
  Good: OrderProcessor depends on Database interface — can swap MySQL for MongoDB without changing OrderProcessor.`,
        code: `// S — Single Responsibility
class InvoiceCalculator {
    double calculate(Order o) { return o.quantity * o.price; }
}
class InvoicePrinter {
    void print(Invoice inv) { System.out.println(inv); }
}
class InvoiceRepository {
    void save(Invoice inv) { /* DB save */ }
}

// O — Open/Closed (using polymorphism)
abstract class Discount {
    abstract double apply(double price);
}
class SeasonalDiscount extends Discount {
    double apply(double price) { return price * 0.9; }
}
class LoyaltyDiscount extends Discount {
    double apply(double price) { return price * 0.85; }
}
// Add new discount type → new class, no change to existing code

// D — Dependency Inversion
interface Database {
    void save(String data);
}
class MySQLDatabase implements Database {
    public void save(String data) { System.out.println("MySQL: " + data); }
}
class MongoDB implements Database {
    public void save(String data) { System.out.println("Mongo: " + data); }
}
class OrderProcessor {
    private Database db;                   // depends on interface, not concrete class
    OrderProcessor(Database db) { this.db = db; }
    void process(String order) { db.save(order); }
}

// Main
Database db = new MySQLDatabase();        // swap to MongoDB anytime
OrderProcessor op = new OrderProcessor(db);
op.process("Order#101");`,
      },

      {
        name: 'Anonymous Class & Functional Interface',
        body: `Anonymous class: a class defined and instantiated in a single expression.
No name. Used when you need a one-time implementation of an interface or abstract class.

Functional interface: interface with exactly ONE abstract method.
Annotated with @FunctionalInterface.
Can be implemented using a lambda expression (Java 8+).

Real-world use:
  Thread (Runnable), event handlers, comparators, callbacks.

Edge Case:
  Anonymous classes can access local variables from the enclosing scope
  ONLY if those variables are effectively final (not reassigned after initialization).`,
        code: `// Anonymous class
Runnable r = new Runnable() {            // implements Runnable anonymously
    @Override
    public void run() {
        System.out.println("Running in thread: " + Thread.currentThread().getName());
    }
};
new Thread(r).start();

// Lambda (shorthand for functional interface)
Runnable r2 = () -> System.out.println("Lambda thread running");
new Thread(r2).start();

// Custom functional interface
@FunctionalInterface
interface Greeting {
    String greet(String name);
}

Greeting formal = name -> "Good morning, " + name;
Greeting casual = name -> "Hey " + name + "!";

System.out.println(formal.greet("Alice"));   // Good morning, Alice
System.out.println(casual.greet("Bob"));     // Hey Bob!

// Comparator using lambda
import java.util.*;
List<String> names = Arrays.asList("Charlie", "Alice", "Bob");
Collections.sort(names, (a, b) -> a.compareTo(b));
System.out.println(names);   // [Alice, Bob, Charlie]`,
      },
    ],

    formulas: [
      { label: 'Covariant return',       formula: 'Overriding method can return subtype of parent return type.' },
      { label: 'Marker interface',       formula: 'Empty interface. Tags a class. Checked via instanceof.' },
      { label: 'Serializable',           formula: 'Marker. Enables object to be converted to byte stream.' },
      { label: 'SRP',                    formula: 'One class, one responsibility, one reason to change.' },
      { label: 'OCP',                    formula: 'Extend behavior via new classes, not modifying old ones.' },
      { label: 'LSP',                    formula: 'Child must be substitutable for parent without breaking code.' },
      { label: 'ISP',                    formula: 'Many specific interfaces > one fat interface.' },
      { label: 'DIP',                    formula: 'Depend on abstractions (interfaces), not concrete classes.' },
      { label: 'Functional interface',   formula: 'Exactly 1 abstract method. Can use lambda.' },
    ],

    freqTypes: [
      {
        type: 'Liskov Substitution Violation — Square-Rectangle Problem',
        approach: 'Show why Square extending Rectangle breaks LSP.',
        example: {
          q: 'Does Square extending Rectangle violate LSP? Why?',
          steps: [
            'Rectangle: setWidth(w) and setHeight(h) set independently. area() = width × height.',
            'Square: setWidth(w) must also set height=w (to remain a square). Overrides both setters.',
            'Code written for Rectangle: rect.setWidth(5); rect.setHeight(3); assert area()==15.',
            'If rect is actually a Square: setWidth(5) sets both to 5, setHeight(3) sets both to 3. area()=9. Assertion fails.',
            'Square breaks Rectangle behavior → LSP violated.',
          ],
          answer: 'Yes. Square cannot substitute Rectangle without breaking existing Rectangle assumptions. Use separate classes or a common Shape parent instead.',
        },
      },
      {
        type: 'Can an abstract class have a constructor?',
        approach: 'Yes — called via super() from child, not via new AbstractClass().',
        example: {
          q: 'Can you define a constructor inside an abstract class?',
          steps: [
            'Yes. Abstract class CAN have constructors.',
            'They cannot be called directly with new (abstract class cannot be instantiated).',
            'Child class calls parent abstract class constructor using super().',
            'Purpose: initialize fields that are common to all subclasses.',
          ],
          answer: 'Yes. Abstract class constructors exist to initialize common state. Called by child via super().',
        },
      },
    ],
  },




};
