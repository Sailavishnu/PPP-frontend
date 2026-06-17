export const OOPS_CONTENT = {

  // ============================================================
  // 1. CLASSES & OBJECTS
  // ============================================================
  classes_objects: {
    title: 'Classes & Objects',
    why: 'Everything in Java is built on classes and objects. Understanding the blueprint vs instance distinction is the foundation of all OOP concepts.',
    concepts: [
      {
        name: 'Class vs Object — Blueprint vs Instance',
        body: `A class is a blueprint or template. It describes what data to hold and what actions to perform.
An object is a real, living instance created from that blueprint — it occupies memory.

Real-world analogy:
  Class  = the architectural plan of a house (on paper)
  Object = the actual house built from that plan

You can build many houses from one plan. Each house is independent — changing one doesn't affect others.
Similarly, you can create many objects from one class.`,
        mermaid: `classDiagram
  class Car {
    +String brand
    +int speed
    +void accelerate()
    +void brake()
  }
  class car1 {
    brand = "Toyota"
    speed = 60
  }
  class car2 {
    brand = "BMW"
    speed = 120
  }
  Car <|-- car1 : instance of
  Car <|-- car2 : instance of`,
      },
      {
        name: 'Memory Layout — Stack vs Heap',
        body: `When you create an object in Java, two areas of memory are used:

Stack: stores the reference variable (the variable that holds the address of the object).
Heap:  stores the actual object data (fields, values).

Think of it like:
  Stack = a sticky note with a locker number written on it
  Heap  = the actual locker containing your stuff

If you do: Car myCar = new Car();
  - "myCar" lives on the stack — it's just a pointer
  - the Car object (brand, speed, etc.) lives on the heap`,
        ascii: `STACK                    HEAP
+----------+             +------------------+
| myCar  --|-----------> | brand: "Toyota"  |
+----------+             | speed: 60        |
| car2   --|---+         +------------------+
+----------+   |
               +-------> +------------------+
                         | brand: "BMW"     |
                         | speed: 120       |
                         +------------------+`,
      },
      {
        name: 'Creating Objects with `new`',
        body: `The new keyword does three things:
  1. Allocates memory on the heap for the object
  2. Calls the constructor to initialize the fields
  3. Returns the reference (address) to that memory

Syntax: ClassName variableName = new ClassName(arguments);

You can also have a null reference — a variable that points to nothing.
Accessing a null reference causes NullPointerException.`,
        code: `class Car {
    String brand;
    int speed;

    // Constructor
    Car(String brand, int speed) {
        this.brand = brand;
        this.speed = speed;
    }

    void display() {
        System.out.println(brand + " going at " + speed + " km/h");
    }
}

public class Main {
    public static void main(String[] args) {
        Car car1 = new Car("Toyota", 60);  // object 1 on heap
        Car car2 = new Car("BMW", 120);    // object 2 on heap

        car1.display(); // Toyota going at 60 km/h
        car2.display(); // BMW going at 120 km/h

        Car car3 = null; // no object yet, just an empty reference
    }
}`,
      },
      {
        name: 'Instance Variables vs Methods',
        body: `Instance variables (fields): data that belongs to each object separately.
  Each object gets its own copy. Changing car1.speed doesn't affect car2.speed.

Instance methods: actions that operate on a specific object's data.
  They can read and modify the instance variables of the object they're called on.

The separation keeps data (state) and behavior (actions) together inside one unit — the object.`,
      },
      {
        name: '`this` Keyword',
        body: `"this" is a reference to the current object — the object on which the method or constructor is currently executing.

Most common uses:
  1. Distinguish instance variable from parameter when both have the same name
  2. Call another constructor from within a constructor (constructor chaining)
  3. Pass the current object as an argument to another method`,
        code: `class Student {
    String name;
    int age;

    Student(String name, int age) {
        this.name = name;  // "this.name" = instance variable
        this.age  = age;   // "name" alone = the parameter
    }

    void printSelf() {
        System.out.println("I am " + this.name + ", age " + this.age);
        // "this" here just makes it explicit — optional when no ambiguity
    }
}`,
      },
    ],
    formulas: [
      { label: 'Object creation syntax', formula: 'ClassName ref = new ClassName(args);' },
      { label: 'Stack stores', formula: 'Reference variable (address / pointer)' },
      { label: 'Heap stores', formula: 'Actual object data (fields)' },
      { label: 'this refers to', formula: 'Current object instance' },
      { label: 'null means', formula: 'Reference pointing to no object' },
    ],
    freqTypes: [
      {
        type: 'What is the difference between a class and an object?',
        approach: 'Blueprint vs instance analogy. Class = template (no memory for data). Object = runtime instance on heap.',
        example: {
          q: 'Explain class vs object with an example.',
          steps: [
            'Class is like a cookie cutter — the mold.',
            'Object is the actual cookie made using that mold.',
            'One class → many objects, each independent.',
          ],
          answer: 'Class is a design template with no data of its own. Object is a concrete instance created with `new`, living on the heap with its own copy of fields.',
        },
      },
      {
        type: 'Where is an object stored in Java — stack or heap?',
        approach: 'Reference on stack, actual object on heap.',
        example: {
          q: 'What happens memory-wise when you write: Car c = new Car();',
          steps: [
            'new Car() allocates memory on the heap for the object.',
            'The constructor initializes the fields.',
            'The address of that heap memory is stored in variable c on the stack.',
          ],
          answer: 'The variable c is on the stack (holds a reference). The actual Car object with all its fields is on the heap.',
          ascii: `Stack: | c -----|----> Heap: [ brand, speed, ... ]`,
        },
      },
      {
        type: 'What does `this` keyword do?',
        approach: 'Points to the current object. Resolves ambiguity between field and parameter of same name.',
        example: {
          q: 'Why do we write this.name = name; inside a constructor?',
          steps: [
            'Both the field and the parameter are named "name".',
            'Without this.name, Java would assign name = name (parameter to itself).',
            'this.name explicitly refers to the instance variable.',
          ],
          answer: 'this.name is the field of the current object. name alone is the constructor parameter. this resolves the naming conflict.',
        },
      },
    ],
  },

  // ============================================================
  // 2. CONSTRUCTOR & DESTRUCTOR
  // ============================================================
  constructor_destructor: {
    title: 'Constructor & Destructor',
    why: 'Constructors are called automatically at object creation to set initial state. Java has no destructors — garbage collection handles cleanup, but interview questions still ask about it.',
    concepts: [
      {
        name: 'What is a Constructor?',
        body: `A constructor is a special method that:
  - Has the SAME name as the class
  - Has NO return type (not even void)
  - Is called automatically when you use new

Its job: initialize the object's fields to a valid starting state.

Real-world analogy:
  When you buy a new phone, the factory setup runs automatically —
  you don't have to manually turn on the OS, set up contacts storage, etc.
  The constructor is that factory setup.`,
        code: `class Phone {
    String model;
    int battery;

    // Constructor — runs automatically on new Phone(...)
    Phone(String model, int battery) {
        this.model   = model;
        this.battery = battery;
        System.out.println(model + " initialized!");
    }
}

// Usage
Phone p = new Phone("iPhone 15", 100);
// Prints: iPhone 15 initialized!`,
      },
      {
        name: 'Default Constructor',
        body: `If you write NO constructor in your class, Java silently provides a default no-arg constructor:
    ClassName() {}

It sets all fields to default values:
  int/double/etc → 0
  boolean        → false
  Object/String  → null

WARNING: The moment you write any constructor with parameters, Java STOPS providing the default constructor.
If you still need a no-arg constructor, you must write it yourself.`,
        code: `class Box {
    int width;
    int height;
    // No constructor written → Java adds:  Box() {}
}

Box b = new Box(); // works — uses Java's default constructor
System.out.println(b.width);  // 0 (default int value)

// ---- After adding a parameterized constructor ----
class Box2 {
    int width, height;
    Box2(int w, int h) { width = w; height = h; } // explicit constructor
}

Box2 b2 = new Box2();      // ERROR! Default no-arg constructor no longer exists
Box2 b3 = new Box2(3, 5);  // OK`,
      },
      {
        name: 'Parameterized Constructor',
        body: `Accepts arguments to set fields to custom values at the time of creation.
This is the most common constructor you'll write and see.`,
        code: `class Student {
    String name;
    int    rollNo;

    Student(String name, int rollNo) {  // parameterized
        this.name   = name;
        this.rollNo = rollNo;
    }
}

Student s1 = new Student("Alice", 101);
Student s2 = new Student("Bob",   102);`,
      },
      {
        name: 'Copy Constructor',
        body: `Creates a new object by copying the field values from an existing object of the same class.
Java does NOT provide one automatically — you must write it.

Useful when you want a duplicate but independent copy (not the same reference).`,
        code: `class Point {
    int x, y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    // Copy constructor — takes another Point as parameter
    Point(Point other) {
        this.x = other.x;
        this.y = other.y;
    }
}

Point p1 = new Point(3, 7);
Point p2 = new Point(p1);  // copy constructor — independent object

p2.x = 99;
System.out.println(p1.x); // still 3 — p1 unaffected`,
      },
      {
        name: 'Constructor Chaining — this() and super()',
        body: `Constructor chaining = calling one constructor from another.

Within same class: use this(args) — MUST be first line.
From child to parent: use super(args) — MUST be first line.

Why useful? Avoids duplicating initialization code across multiple constructors.`,
        code: `class Rectangle {
    int width, height, color;

    Rectangle() {
        this(1, 1);  // calls Rectangle(int,int) — must be first line
    }

    Rectangle(int width, int height) {
        this(width, height, 0xFFFFFF);  // calls 3-arg constructor
    }

    Rectangle(int width, int height, int color) {
        this.width  = width;
        this.height = height;
        this.color  = color;
    }
}

// ---- super() example ----
class Animal {
    String name;
    Animal(String name) { this.name = name; }
}

class Dog extends Animal {
    String breed;
    Dog(String name, String breed) {
        super(name);        // calls Animal(String) — MUST be first line
        this.breed = breed;
    }
}`,
      },
      {
        name: 'Destructor in Java — Garbage Collection',
        body: `Java has NO destructor like C++. You cannot manually destroy objects.

Instead, Java uses Garbage Collection (GC):
  - An automatic process that runs in the background
  - Finds objects with zero references (unreachable objects)
  - Frees their heap memory automatically

When does GC run? Non-deterministic — you can suggest it with System.gc() but Java decides.

Real-world analogy:
  Like a cleaning crew in a hotel. You check out (lose the reference).
  The crew (GC) comes by eventually and frees the room.

finalize() method (DEPRECATED since Java 9, removed in Java 18):
  Was called by GC just before reclaiming the object.
  Unreliable — do NOT use. Still appears in interview questions.`,
        code: `class Resource {
    String name;

    Resource(String name) { this.name = name; }

    // finalize() — DEPRECATED, do not use in new code
    // Just know it for interviews
    @Override
    protected void finalize() throws Throwable {
        System.out.println("Cleaning up: " + name);
        super.finalize();
    }
}

// Losing reference — object becomes eligible for GC
Resource r = new Resource("DB Connection");
r = null;          // no reference → eligible for garbage collection
System.gc();       // suggests GC run (not guaranteed)`,
      },
    ],
    formulas: [
      { label: 'Constructor name', formula: 'Same as class name' },
      { label: 'Constructor return type', formula: 'None (not even void)' },
      { label: 'Default constructor', formula: 'Provided by Java only if no constructor is written' },
      { label: 'this() call', formula: 'Calls another constructor in the SAME class; must be first line' },
      { label: 'super() call', formula: 'Calls parent class constructor; must be first line' },
      { label: 'Java destructor', formula: 'None — GC handles cleanup automatically' },
      { label: 'finalize()', formula: 'Called by GC before object removal — deprecated, unreliable' },
    ],
    freqTypes: [
      {
        type: 'What is constructor chaining?',
        approach: 'One constructor calling another using this() or super(). Avoids code duplication.',
        example: {
          q: 'Show constructor chaining within the same class.',
          steps: [
            'Write 3 constructors with different parameter counts.',
            'Use this(args) in the simpler ones to delegate to the fully-specified one.',
            'this() must always be the first statement.',
          ],
          answer: 'this(args) inside a constructor calls another constructor of the same class. Chains avoid repeating initialization logic.',
        },
      },
      {
        type: 'What happens if I define a parameterized constructor but not a no-arg one?',
        approach: 'Java removes the implicit default constructor. Calling new ClassName() will fail to compile.',
        example: {
          q: 'class A { A(int x){} } — can you do new A()?',
          steps: [
            'You defined a constructor with a parameter.',
            'Java no longer adds the default no-arg constructor.',
            'new A() fails: "no suitable constructor found".',
          ],
          answer: 'No. Once any constructor is explicitly defined, the default no-arg constructor is removed. You must add it back manually if needed.',
        },
      },
      {
        type: 'What does Java use instead of destructors?',
        approach: 'Garbage collector with automatic memory management. finalize() is deprecated.',
        example: {
          q: 'How does Java clean up objects?',
          steps: [
            'When no references point to an object, it becomes unreachable.',
            'GC detects unreachable objects and frees heap memory.',
            'finalize() was the old hook but is removed in modern Java.',
          ],
          answer: 'Java uses garbage collection. Objects are freed automatically when they have no references. There is no explicit destructor call.',
        },
      },
    ],
  },


  // ============================================================
  // 3. ENCAPSULATION
  // ============================================================
  encapsulation: {
    title: 'Encapsulation',
    why: 'Encapsulation protects an object\'s internal state from direct outside interference. It bundles data and the methods that operate on it into one unit, controlling access via getters/setters.',
    concepts: [
      {
        name: 'What is Encapsulation?',
        body: `Encapsulation = wrapping data (fields) and code (methods) together, and restricting direct access to the data.

Achieved by:
  1. Making fields private
  2. Providing public getter (read) and setter (write) methods

Real-world analogy:
  An ATM machine. The cash and internals are locked inside.
  You interact only through the keypad and screen (public interface).
  You can't reach in and grab cash directly — every action goes through controlled buttons.`,
        ascii: `+---------------------------------------------+
|              BankAccount (class)            |
|  -----------------------------------------  |
|  PRIVATE (hidden, protected)                |
|    - balance : double                       |
|    - accountNumber : String                 |
|  -----------------------------------------  |
|  PUBLIC (interface to outside world)        |
|    + getBalance() : double                  |
|    + deposit(amount)                        |
|    + withdraw(amount)                       |
+---------------------------------------------+
        Outside code can ONLY call public methods.
        Direct access to balance is BLOCKED.`,
      },
      {
        name: 'Implementing Encapsulation in Java',
        body: `Step 1: Declare all fields as private.
Step 2: Write public getters to allow reading.
Step 3: Write public setters to allow writing (with validation if needed).`,
        code: `class BankAccount {
    private double balance;        // private — no direct access
    private String accountNumber;

    public BankAccount(String accNo, double initialBalance) {
        this.accountNumber = accNo;
        this.balance       = initialBalance;
    }

    // Getter — read-only access
    public double getBalance() {
        return balance;
    }

    public String getAccountNumber() {
        return accountNumber;
    }

    // Setter with validation — controlled write
    public void deposit(double amount) {
        if (amount <= 0) {
            System.out.println("Invalid deposit amount.");
            return;
        }
        balance += amount;
    }

    public void withdraw(double amount) {
        if (amount > balance) {
            System.out.println("Insufficient funds.");
            return;
        }
        balance -= amount;
    }
}

// Usage
BankAccount acc = new BankAccount("ACC001", 1000.0);
acc.deposit(500);
System.out.println(acc.getBalance()); // 1500.0

// acc.balance = -99999; // COMPILE ERROR — private field!`,
      },
      {
        name: 'Why Validation in Setters Matters',
        body: `Without a setter, anyone can set any value — even impossible ones.
  age = -5,  speed = -100,  balance = Integer.MIN_VALUE

With a setter, you add a gatekeeper:
  Only valid values get through. Invalid input is rejected with a message or exception.

This is why encapsulation is called data hiding + data protection.`,
        code: `class Person {
    private int age;

    public void setAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Invalid age: " + age);
        }
        this.age = age;
    }

    public int getAge() {
        return age;
    }
}

Person p = new Person();
p.setAge(25);      // OK
p.setAge(-5);      // throws IllegalArgumentException`,
      },
    ],
    formulas: [
      { label: 'Encapsulation rule', formula: 'private fields + public getters/setters' },
      { label: 'Getter naming', formula: 'getFieldName() — returns the field value' },
      { label: 'Setter naming', formula: 'setFieldName(value) — validates then sets' },
      { label: 'Benefit', formula: 'Data hiding + controlled access + easy to change internals without breaking outside code' },
    ],
    freqTypes: [
      {
        type: 'What is encapsulation and why is it important?',
        approach: 'Bundle data + methods, make fields private, expose only via getters/setters. Prevents invalid state.',
        example: {
          q: 'Why not just make all fields public?',
          steps: [
            'Public fields allow any code to set any value — including invalid ones.',
            'Private fields + setters let you validate before accepting a value.',
            'You can also change the internal implementation without breaking external code.',
          ],
          answer: 'Public fields expose internals and allow invalid state. Encapsulation hides the data and protects it through controlled access methods.',
        },
      },
      {
        type: 'Can a class be partially encapsulated?',
        approach: 'Yes — some fields private, some public. Best practice is full encapsulation (all private).',
        example: {
          q: 'Is it valid to have some public and some private fields?',
          steps: [
            'Java allows mixing access modifiers.',
            'But best practice is to make all fields private.',
            'Partial encapsulation is valid but reduces protection.',
          ],
          answer: 'Yes, technically valid. But for proper encapsulation all instance fields should be private with public accessor methods.',
        },
      },
    ],
  },

  // ============================================================
  // 4. ABSTRACTION
  // ============================================================
  abstraction: {
    title: 'Abstraction',
    why: 'Abstraction lets you hide the complex implementation and expose only the essential features. It reduces complexity for the user of a class and lets you change internals without affecting users.',
    concepts: [
      {
        name: 'What is Abstraction?',
        body: `Abstraction = showing WHAT something does, hiding HOW it does it.

Real-world analogy:
  Car dashboard. You press the accelerator pedal → car moves faster.
  You don't see or need to understand fuel injection, combustion, gear ratios.
  The "go faster" interface is exposed. The engine complexity is hidden.

In code: You call list.sort() without knowing whether it uses TimSort, MergeSort, or QuickSort internally.
That's abstraction — you know WHAT it does, not HOW.`,
      },
      {
        name: 'How to Achieve Abstraction in Java',
        body: `Two ways:
  1. Abstract classes (partial abstraction — can have some concrete methods)
  2. Interfaces (full abstraction — traditionally only method signatures)

Abstract class: use when you want to share some default behavior + force subclasses to fill in specific parts.
Interface:      use when you just want to define a contract — any class implementing it must provide certain methods.`,
        ascii: `[Abstract Class / Interface]      [Concrete Subclass]
  + methodA()  ← abstract     →   must implement methodA()
  + methodB()  ← concrete     →   inherits directly (no need to override)
  + methodC()  ← abstract     →   must implement methodC()`,
      },
      {
        name: 'Abstraction via Abstract Class',
        body: `An abstract class can have:
  - Abstract methods (no body — subclass MUST provide body)
  - Concrete methods (have body — subclass inherits directly)
  - Constructors (called via super() from subclass)
  - Fields

Cannot be instantiated directly.`,
        code: `abstract class Shape {
    String color;

    Shape(String color) {
        this.color = color;
    }

    // Abstract — no body — subclass must implement
    abstract double area();
    abstract double perimeter();

    // Concrete — shared behavior for all shapes
    void displayColor() {
        System.out.println("Color: " + color);
    }
}

class Circle extends Shape {
    double radius;

    Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }

    @Override
    double area() {
        return Math.PI * radius * radius;
    }

    @Override
    double perimeter() {
        return 2 * Math.PI * radius;
    }
}

// Shape s = new Shape("red"); // ERROR — cannot instantiate abstract class
Circle c = new Circle("blue", 5);
System.out.println(c.area());        // 78.53...
c.displayColor();                    // Color: blue`,
      },
      {
        name: 'Encapsulation vs Abstraction — Key Difference',
        body: `These two are related but solve different problems.

Encapsulation: focuses on DATA HIDING (protecting fields from direct access).
Abstraction:   focuses on COMPLEXITY HIDING (hiding implementation details from the user).`,
        ascii: `ENCAPSULATION                      ABSTRACTION
"How the data is stored"           "What operations are available"
Hide fields with private           Hide implementation with abstract/interface
Use getters/setters                User calls methods without knowing internals
Example: private balance field     Example: list.sort() — you don't see the algorithm`,
      },
    ],
    formulas: [
      { label: 'Abstraction = ', formula: 'Showing WHAT, hiding HOW' },
      { label: 'Tools', formula: 'Abstract classes + Interfaces' },
      { label: 'Abstract class', formula: 'Partial abstraction — mix of abstract + concrete methods' },
      { label: 'Interface', formula: 'Full abstraction — defines contract only' },
      { label: 'Encapsulation vs Abstraction', formula: 'Encapsulation hides DATA. Abstraction hides IMPLEMENTATION.' },
    ],
    freqTypes: [
      {
        type: 'What is the difference between abstraction and encapsulation?',
        approach: 'Abstraction = design level (what). Encapsulation = implementation level (how data is protected).',
        example: {
          q: 'Explain abstraction vs encapsulation with a real-world example.',
          steps: [
            'TV remote: Abstraction — you know what the buttons do (volume, channel). You don\'t see the IR signal logic.',
            'TV remote: Encapsulation — the internal circuit board is sealed inside the plastic casing (private). You can only interact through buttons (public methods).',
          ],
          answer: 'Abstraction hides complexity at the design level — you see only the interface. Encapsulation hides data at the implementation level — fields are private, accessed only via methods.',
        },
      },
      {
        type: 'When would you use an abstract class over an interface?',
        approach: 'Abstract class when sharing state/default behavior. Interface when defining pure contract.',
        example: {
          q: 'Should Animal be an abstract class or interface?',
          steps: [
            'Animals share fields (name, age) and some behavior (eat, sleep).',
            'An interface cannot hold instance fields or shared concrete methods (pre-Java 8).',
            'Abstract class is better here — provides common defaults plus forces sound() to be overridden.',
          ],
          answer: 'Use abstract class when subclasses share fields or some implemented behavior. Use interface when you only need to define a contract (what must exist, not how).',
        },
      },
    ],
  },

  // ============================================================
  // 5. INHERITANCE
  // ============================================================
  inheritance: {
    title: 'Inheritance',
    why: 'Inheritance enables code reuse by letting a child class acquire properties and behaviors of a parent class. It models real-world IS-A relationships and is the backbone of polymorphism.',
    concepts: [
      {
        name: 'What is Inheritance? — IS-A Relationship',
        body: `Inheritance allows a class (child/subclass) to inherit fields and methods from another class (parent/superclass).

The relationship is IS-A:
  Dog IS-A Animal ✓
  Car IS-A Vehicle ✓
  Circle IS-A Shape ✓

Real-world analogy:
  A child inherits traits from parents — eye color, height tendencies.
  But the child also develops their own unique traits and behaviors.
  Similarly, a subclass inherits from the superclass but can add/override behavior.

Keyword: extends`,
        mermaid: `classDiagram
  class Animal {
    +String name
    +void eat()
    +void sleep()
  }
  class Dog {
    +String breed
    +void bark()
  }
  class Cat {
    +void purr()
  }
  class GuideDog {
    +void guide()
  }
  Animal <|-- Dog : extends
  Animal <|-- Cat : extends
  Dog <|-- GuideDog : extends`,
      },
      {
        name: 'Types of Inheritance',
        body: `Single:        One child, one parent.
Multilevel:    A → B → C  (chain of inheritance)
Hierarchical:  One parent, multiple children.
Multiple:      One child inherits from 2+ parents.

IMPORTANT: Java does NOT support multiple inheritance with classes.
Reason: Diamond Problem — if two parents have the same method, Java doesn't know which version to use.

Java solves this by allowing multiple inheritance only through interfaces.`,
        ascii: `Single:          Multilevel:       Hierarchical:
  Animal            Animal              Animal
    |                 |                /      \\
   Dog               Dog             Dog      Cat
                      |
                  GuideDog

Multiple (NOT allowed with classes in Java):
    Animal    Pet
      \\      /
       Dog  ← DIAMOND PROBLEM — which eat() to use?`,
      },
      {
        name: 'extends keyword and What is Inherited',
        body: `A child class inherits:
  ✓ public fields and methods
  ✓ protected fields and methods
  ✗ private fields/methods (they exist in the object but child cannot access directly)
  ✗ constructors (not inherited, but called via super())

To access private fields of parent, use the parent's getters.`,
        code: `class Animal {
    String name;      // package-private
    private int age;  // private — child cannot access directly

    Animal(String name, int age) {
        this.name = name;
        this.age  = age;
    }

    public int getAge() { return age; } // child uses this to read age

    public void eat() {
        System.out.println(name + " is eating.");
    }
}

class Dog extends Animal {
    String breed;

    Dog(String name, int age, String breed) {
        super(name, age);  // call parent constructor
        this.breed = breed;
    }

    public void bark() {
        System.out.println(name + " says: Woof!");
        System.out.println("Age: " + getAge()); // access via getter
    }
}

Dog d = new Dog("Rex", 3, "Labrador");
d.eat();   // inherited from Animal — Rex is eating.
d.bark();  // Dog's own method`,
      },
      {
        name: 'super keyword',
        body: `super has two uses:
  1. super() — call parent's constructor (must be first line in child constructor)
  2. super.method() — call parent's version of an overridden method

Useful when you want to extend the parent's behavior rather than completely replace it.`,
        code: `class Vehicle {
    void start() {
        System.out.println("Vehicle starting...");
    }
}

class Car extends Vehicle {
    @Override
    void start() {
        super.start();                      // call Vehicle's start()
        System.out.println("Car engine ready."); // add Car-specific behavior
    }
}

Car c = new Car();
c.start();
// Output:
// Vehicle starting...
// Car engine ready.`,
      },
    ],
    formulas: [
      { label: 'Keyword', formula: 'extends' },
      { label: 'Relationship', formula: 'IS-A (child IS-A parent)' },
      { label: 'Inherited', formula: 'public and protected members; NOT private, NOT constructors' },
      { label: 'super()', formula: 'Calls parent constructor — must be first line' },
      { label: 'super.method()', formula: 'Calls parent\'s version of the method' },
      { label: 'Multiple inheritance', formula: 'NOT allowed with classes; allowed via interfaces' },
      { label: 'Diamond problem', formula: 'Ambiguity when two parents have same method — reason Java disallows multiple class inheritance' },
    ],
    freqTypes: [
      {
        type: 'Why doesn\'t Java support multiple inheritance?',
        approach: 'Diamond problem — ambiguity in method resolution when two parents have the same method.',
        example: {
          q: 'Why can\'t a class extend two classes in Java?',
          steps: [
            'Suppose A and B both have a method display().',
            'Class C extends A, B.',
            'c.display() — which version runs? Java cannot decide.',
            'This ambiguity is the diamond problem.',
          ],
          answer: 'Java avoids the diamond problem by prohibiting multiple class inheritance. Interfaces are allowed because the implementing class must provide the method body, eliminating ambiguity.',
        },
      },
      {
        type: 'What is the difference between IS-A and HAS-A?',
        approach: 'IS-A = inheritance (extends). HAS-A = composition (field of another class type).',
        example: {
          q: 'Dog IS-A Animal vs Car HAS-A Engine — what\'s the difference?',
          steps: [
            'Dog IS-A Animal → use extends. Dog inherits Animal\'s behavior.',
            'Car HAS-A Engine → Engine is a field inside Car. No inheritance.',
            'IS-A is a tighter coupling. HAS-A is more flexible (composition).',
          ],
          answer: 'IS-A uses extends — the child is a specialized version of the parent. HAS-A uses composition — one class contains a reference to another.',
        },
      },
      {
        type: 'Can a child class access private members of the parent?',
        approach: 'No direct access, but can use public/protected getters of the parent.',
        example: {
          q: 'Parent has private int salary. Can the child class print it?',
          steps: [
            'private means only the declaring class can access it directly.',
            'Child class cannot do super.salary or this.salary.',
            'But if parent provides getSalary(), child can call that.',
          ],
          answer: 'No direct access to private members. The child class uses inherited public or protected accessor methods from the parent.',
        },
      },
    ],
  },


  // ============================================================
  // 6. POLYMORPHISM
  // ============================================================
  polymorphism: {
    title: 'Polymorphism',
    why: 'Polymorphism — "many forms" — lets one interface work with different underlying types. It makes code extensible: add a new subclass without changing existing code that uses the parent reference.',
    concepts: [
      {
        name: 'What is Polymorphism?',
        body: `Polymorphism = the ability of a single entity (method, reference) to take many forms depending on the actual object.

Real-world analogy:
  A "Pay" button on an e-commerce site.
  You click it — but the actual behavior depends on whether you chose Credit Card, UPI, or NetBanking.
  Same button (interface), different behavior (implementation) = polymorphism.

Two types in Java:
  Compile-time polymorphism: resolved at compile time → Method Overloading
  Runtime polymorphism:      resolved at run time   → Method Overriding`,
      },
      {
        name: 'Compile-time vs Runtime Polymorphism',
        body: `Compile-time (Static Binding / Early Binding):
  - Decided at compile time based on method signature
  - Achieved via method overloading
  - Faster (no lookup needed at runtime)

Runtime (Dynamic Binding / Late Binding):
  - Decided at runtime based on actual object type
  - Achieved via method overriding
  - Enables powerful extensible designs`,
        ascii: `Compile-time (Overloading):
  print(int)         → compiler picks which print() based on argument type
  print(String)
  print(int, int)

Runtime (Overriding):
  Animal ref = new Dog();   // ref type = Animal, actual object = Dog
  ref.sound();              // JVM looks at actual object → calls Dog's sound()
                            // NOT Animal's sound()`,
      },
      {
        name: 'Runtime Polymorphism — Dynamic Dispatch',
        body: `Dynamic dispatch = the JVM determines which overridden method to call at runtime by looking at the actual object, not the reference type.

Key pattern:
  Parent ref = new Child();
  ref.method() → calls Child's method, not Parent's

This is the heart of runtime polymorphism. It lets you write code against the parent type but work with any subclass.`,
        code: `class Payment {
    void pay() {
        System.out.println("Generic payment processing...");
    }
}

class CreditCard extends Payment {
    @Override
    void pay() {
        System.out.println("Charging credit card...");
    }
}

class UPI extends Payment {
    @Override
    void pay() {
        System.out.println("Sending UPI request...");
    }
}

class NetBanking extends Payment {
    @Override
    void pay() {
        System.out.println("Redirecting to bank portal...");
    }
}

public class Main {
    static void checkout(Payment p) {
        p.pay();  // dynamic dispatch — actual method depends on object type
    }

    public static void main(String[] args) {
        checkout(new CreditCard());  // Charging credit card...
        checkout(new UPI());         // Sending UPI request...
        checkout(new NetBanking());  // Redirecting to bank portal...
        // No code change in checkout() — just pass a different object!
    }
}`,
      },
    ],
    formulas: [
      { label: 'Polymorphism', formula: '"Many forms" — one interface, many behaviors' },
      { label: 'Compile-time polymorphism', formula: 'Method overloading — resolved by compiler' },
      { label: 'Runtime polymorphism', formula: 'Method overriding — resolved by JVM at runtime' },
      { label: 'Dynamic dispatch', formula: 'Parent ref = new Child(); ref.method() → calls Child\'s method' },
      { label: 'Binding', formula: 'Static binding = overloading. Dynamic binding = overriding.' },
    ],
    freqTypes: [
      {
        type: 'What is dynamic dispatch in Java?',
        approach: 'JVM determines at runtime which overridden method to call based on the actual object type, not the reference type.',
        example: {
          q: 'Animal a = new Dog(); a.sound(); — which sound() is called?',
          steps: [
            'Reference type is Animal, actual object is Dog.',
            'JVM looks at the actual object (Dog) at runtime.',
            'Dog\'s overridden sound() is called, not Animal\'s.',
          ],
          answer: 'Dog\'s sound() is called. This is dynamic dispatch — method resolution is based on the actual object at runtime, not the declared reference type.',
        },
      },
      {
        type: 'What is the difference between compile-time and runtime polymorphism?',
        approach: 'Overloading = compile-time (signature). Overriding = runtime (actual object type).',
        example: {
          q: 'Give one example each of compile-time and runtime polymorphism.',
          steps: [
            'Compile-time: print(int) vs print(String) — compiler decides which based on argument.',
            'Runtime: Animal ref = new Cat(); ref.sound() — JVM decides which sound() at runtime.',
          ],
          answer: 'Compile-time is method overloading resolved by the compiler. Runtime is method overriding resolved by the JVM based on the actual object.',
        },
      },
    ],
  },

  // ============================================================
  // 7. OVERLOADING
  // ============================================================
  overloading: {
    title: 'Method Overloading',
    why: 'Overloading lets you use the same intuitive method name for similar operations on different types or numbers of inputs. It improves readability — one name like print() instead of printInt(), printString(), etc.',
    concepts: [
      {
        name: 'What is Method Overloading?',
        body: `Method overloading = multiple methods in the SAME class with the SAME name but DIFFERENT parameter lists.

The compiler differentiates them based on:
  1. Number of parameters
  2. Type of parameters
  3. Order of parameters

Real-world analogy:
  A coffee machine with one button "Make Coffee".
  Press with small cup → espresso
  Press with large cup → latte
  Press with hot milk preset → cappuccino
  Same button (name), different behavior based on input.`,
        code: `class Printer {

    // 1. Different number of parameters
    void print(int n) {
        System.out.println("Integer: " + n);
    }

    void print(int a, int b) {
        System.out.println("Two integers: " + a + ", " + b);
    }

    // 2. Different type of parameters
    void print(String s) {
        System.out.println("String: " + s);
    }

    void print(double d) {
        System.out.println("Double: " + d);
    }

    // 3. Different order of parameters
    void print(int n, String s) {
        System.out.println("Int then String: " + n + ", " + s);
    }

    void print(String s, int n) {
        System.out.println("String then Int: " + s + ", " + n);
    }
}

Printer p = new Printer();
p.print(5);          // Integer: 5
p.print(3, 7);       // Two integers: 3, 7
p.print("Hello");    // String: Hello
p.print(3.14);       // Double: 3.14
p.print(1, "one");   // Int then String: 1, one
p.print("one", 1);   // String then Int: one, 1`,
      },
      {
        name: 'Return Type Alone is NOT Enough',
        body: `You CANNOT overload methods by changing only the return type.

Why? Because when you call a method without using its return value (common practice),
the compiler cannot distinguish between them:

  void display() { }
  int  display() { return 5; }

  display();  // which one? Compiler can't tell → COMPILE ERROR.

The parameter list (signature) is what matters for overloading, not return type.`,
        code: `class Example {
    void show() {
        System.out.println("void show");
    }

    // int show() { return 0; }  // COMPILE ERROR
    // "method show() is already defined"

    // This IS valid overloading — different parameter
    int show(int x) {
        return x * 2;
    }
}`,
      },
      {
        name: 'Static Binding',
        body: `Overloading is resolved at compile time — this is called static binding or early binding.

The compiler looks at the method call, examines the arguments, and decides which overloaded version to use.
No runtime lookup needed, so it's fast.

Contrast with overriding (dynamic binding), where the JVM decides at runtime.`,
      },
    ],
    formulas: [
      { label: 'Overloading rule', formula: 'Same name, different parameter list (count / type / order)' },
      { label: 'Return type', formula: 'NOT sufficient alone to distinguish overloaded methods' },
      { label: 'Binding type', formula: 'Static / compile-time binding' },
      { label: 'Class scope', formula: 'Both methods must be in the SAME class' },
    ],
    freqTypes: [
      {
        type: 'Can you overload a method by changing only the return type?',
        approach: 'No. Return type is not part of the method signature for overloading.',
        example: {
          q: 'Is having void display() and int display() valid overloading?',
          steps: [
            'Overloading requires different parameter lists.',
            'Return type is not considered.',
            'display() call is ambiguous — compiler can\'t decide which to use.',
          ],
          answer: 'No. Changing only the return type causes a compile error. The parameter list must differ.',
        },
      },
      {
        type: 'What are the rules for method overloading?',
        approach: 'Same method name, different: number of parameters, type of parameters, or order of parameters.',
        example: {
          q: 'List three ways to create a valid overload of add(int a, int b).',
          steps: [
            'add(int a) — different number of parameters.',
            'add(double a, double b) — different type of parameters.',
            'add(String a, int b) — different type and order.',
          ],
          answer: 'Change the number, type, or order of parameters. Return type and parameter names don\'t count.',
        },
      },
    ],
  },

  // ============================================================
  // 8. OVERRIDING
  // ============================================================
  overriding: {
    title: 'Method Overriding',
    why: 'Overriding lets a subclass provide a specific implementation of a method already defined in the parent class. It\'s the core mechanism behind runtime polymorphism — same call, different behavior based on actual object.',
    concepts: [
      {
        name: 'What is Method Overriding?',
        body: `Method overriding = child class defines a method with the EXACT same signature as in the parent class, replacing (overriding) the parent's version.

Rules for valid overriding:
  1. Same method name
  2. Same parameter list
  3. Same (or covariant — more specific) return type
  4. Child's access modifier must be equal or wider than parent's
  5. Cannot override final or private methods

Real-world analogy:
  Animal makes a generic "sound". Dog overrides it to "bark".
  Cat overrides it to "meow". Same method name, specific behavior per class.`,
        code: `class Animal {
    void sound() {
        System.out.println("Some generic sound...");
    }
}

class Dog extends Animal {
    @Override
    void sound() {  // EXACTLY same signature
        System.out.println("Woof!");
    }
}

class Cat extends Animal {
    @Override
    void sound() {
        System.out.println("Meow!");
    }
}

Animal a = new Animal();
a.sound();  // Some generic sound...

Animal b = new Dog(); // parent reference, child object
b.sound();  // Woof!  ← dynamic dispatch — Dog's version called

Animal c = new Cat();
c.sound();  // Meow!`,
      },
      {
        name: '@Override Annotation',
        body: `@Override is a compile-time annotation that tells the compiler:
  "I intend this method to override a parent method — verify it."

If the signature doesn't match any parent method, the compiler throws an error.
This catches common bugs like typos in the method name.

Always use @Override when overriding. It's a safety net.`,
        code: `class Animal {
    void eat() { System.out.println("Animal eating"); }
}

class Dog extends Animal {
    @Override
    void eat() { System.out.println("Dog eating"); }  // correct

    // @Override
    // void Et() { }   // COMPILE ERROR — no such method in parent
    //                 // annotation catches the typo
}`,
      },
      {
        name: 'What Cannot Be Overridden',
        body: `final methods:   Marked with final — cannot be overridden. Subclass can't change it.
private methods: Not visible to subclass — child can define a method with same name,
                 but it's a NEW method, not an override.
static methods:  Not overridden — they are HIDDEN. If child defines same static method,
                 it hides the parent's. The call depends on reference type (not object type).

Key interview distinction:
  Overriding (instance method) → dynamic dispatch, depends on object
  Hiding (static method)       → static dispatch, depends on reference type`,
        code: `class Parent {
    final void locked() { System.out.println("Parent locked"); }

    private void secret() { System.out.println("Parent secret"); }

    static void staticMethod() { System.out.println("Parent static"); }
}

class Child extends Parent {
    // void locked() { }  // COMPILE ERROR — cannot override final

    void secret() {  // NOT overriding — this is a new method in Child
        System.out.println("Child secret");
    }

    static void staticMethod() {  // HIDING, not overriding
        System.out.println("Child static");
    }
}

Parent ref = new Child();
ref.staticMethod();  // Parent static ← reference type decides (hiding)
// ref.secret() would call Parent's secret — not Child's (private)`,
      },
    ],
    formulas: [
      { label: 'Overriding requires', formula: 'Same name + same parameters + same or covariant return type' },
      { label: '@Override', formula: 'Compile-time check — verifies valid override. Always use it.' },
      { label: 'Binding type', formula: 'Dynamic / runtime binding' },
      { label: 'Cannot override', formula: 'final, private, static methods' },
      { label: 'Static method in child', formula: 'Method HIDING (not overriding) — reference type decides which runs' },
      { label: 'Access rule', formula: 'Child method access must be equal or wider than parent\'s' },
    ],
    freqTypes: [
      {
        type: 'What is the difference between method overloading and method overriding?',
        approach: 'Overloading = same class, different params, compile-time. Overriding = child class, same signature, runtime.',
        example: {
          q: 'Overloading vs Overriding — key differences.',
          steps: [
            'Overloading: same class, different parameter list, compile-time binding.',
            'Overriding: parent-child relationship, same signature, runtime binding.',
            'Overloading is static polymorphism. Overriding is dynamic polymorphism.',
          ],
          answer: 'Overloading is within one class (different params, compile-time). Overriding is across parent-child (same signature, runtime).',
          ascii: `Overloading: void print(int) + void print(String) — same class
Overriding:  Animal.sound() overridden by Dog.sound() — different classes`,
        },
      },
      {
        type: 'Can you override a static method?',
        approach: 'No — static methods are hidden, not overridden. Dispatch is based on reference type, not object.',
        example: {
          q: 'Parent p = new Child(); p.staticMethod(); — which runs?',
          steps: [
            'staticMethod is static — belongs to the class, not the object.',
            'Java resolves static methods based on the reference type (Parent), not the actual object (Child).',
            'This is method hiding, not overriding.',
          ],
          answer: 'Parent\'s staticMethod runs. Static methods cannot be overridden — only hidden. Dispatch is based on reference type.',
        },
      },
    ],
  },


  // ============================================================
  // 9. ACCESS SPECIFIERS
  // ============================================================
  access_specifiers: {
    title: 'Access Specifiers',
    why: 'Access specifiers control who can see and use your class members. Proper use prevents unintended access, enforces encapsulation, and defines the public API of your class.',
    concepts: [
      {
        name: 'The Four Access Levels',
        body: `Java has four access specifiers, from most restrictive to most open:

  private:    Only within the SAME class
  default:    Within the SAME package (no keyword — just don't write any modifier)
  protected:  Same package + subclasses anywhere
  public:     Everywhere

Real-world analogies:
  private   = your diary — only YOU can read it
  default   = office notice board — colleagues (same package) can see it
  protected = family home — relatives (subclasses) can also enter
  public    = public park — anyone can access it`,
        ascii: `Access Level    | Same Class | Same Package | Subclass | Other Package
----------------|------------|--------------|----------|--------------
private         |     ✓      |      ✗       |    ✗     |      ✗
default         |     ✓      |      ✓       |    ✗     |      ✗
protected       |     ✓      |      ✓       |    ✓     |      ✗
public          |     ✓      |      ✓       |    ✓     |      ✓`,
      },
      {
        name: 'private',
        body: `The most restrictive. Only the class itself can access private members.
Not even subclasses can access them directly.

Use for: all instance fields (encapsulation), helper methods not meant for outside use.`,
        code: `class Account {
    private double balance;  // only Account methods can touch this

    public void deposit(double amount) {
        if (amount > 0) balance += amount;  // OK — same class
    }
}

class SavingsAccount extends Account {
    void showBalance() {
        // System.out.println(balance);  // COMPILE ERROR — private!
        // Must use a getter if needed
    }
}`,
      },
      {
        name: 'default (package-private)',
        body: `No keyword written. Accessible within the same package only.
Like shared office tools — your teammates can use them but outsiders can't.

Use for: classes and members that are implementation details within a module.`,
        code: `// In package: com.myapp.model
class Helper {
    // No modifier = default access
    void doInternalWork() {
        System.out.println("Internal helper");
    }
}

// Also in com.myapp.model — can access
class User {
    void test() {
        Helper h = new Helper();
        h.doInternalWork();  // OK — same package
    }
}

// In package: com.myapp.view — different package
// h.doInternalWork();  // COMPILE ERROR — package-private`,
      },
      {
        name: 'protected',
        body: `Accessible in same package AND in subclasses (even in different packages).
Perfect for members you want subclasses to use but not the general public.

Use for: methods/fields that subclasses need to override or access, but external code shouldn't touch.`,
        code: `class Animal {
    protected String name;   // accessible to subclasses

    protected void breathe() {
        System.out.println(name + " is breathing");
    }
}

// In a different package, but extends Animal
class Dog extends Animal {
    Dog(String name) {
        this.name = name;       // protected field — accessible in subclass
    }

    void live() {
        breathe();              // protected method — accessible in subclass
    }
}`,
      },
      {
        name: 'public',
        body: `Accessible from anywhere. No restrictions.
Use sparingly — only for the intended public API of your class.

Common mistake: making everything public. This removes all protection and makes
it very hard to change internals later without breaking other code.`,
        code: `public class Calculator {
    public int add(int a, int b) {   // intentionally public API
        return a + b;
    }

    private int carry;               // internal state — private
    private void computeCarry() { }  // internal helper — private
}`,
      },
    ],
    formulas: [
      { label: 'private', formula: 'Same class only' },
      { label: 'default', formula: 'Same package only (no keyword)' },
      { label: 'protected', formula: 'Same package + all subclasses' },
      { label: 'public', formula: 'Everywhere' },
      { label: 'Best practice', formula: 'Fields = private. Methods = public only if needed. Subclass access = protected.' },
    ],
    freqTypes: [
      {
        type: 'What is the difference between protected and default access?',
        approach: 'Both allow same-package access. Protected additionally allows subclasses outside the package.',
        example: {
          q: 'Can a subclass in a different package access a protected method?',
          steps: [
            'Protected = same package + subclasses everywhere.',
            'The subclass is in a different package but extends the parent.',
            'Subclass can access the protected method via inheritance.',
          ],
          answer: 'Yes. Protected allows subclasses in any package to access the member. Default (package-private) would deny access from a different package even if it\'s a subclass.',
        },
      },
      {
        type: 'Can a private method be overridden?',
        approach: 'No. Private methods are not inherited — child can define a same-named method but it\'s a new method.',
        example: {
          q: 'Parent has private void display(). Child writes void display(). Is this overriding?',
          steps: [
            'private is not visible outside the class.',
            'Child cannot see or inherit it.',
            'Child\'s display() is a brand new method, not an override.',
          ],
          answer: 'No. Private methods are not inherited, so they cannot be overridden. The child\'s method with the same name is an independent new method.',
        },
      },
    ],
  },

  // ============================================================
  // 10. STATIC MEMBERS
  // ============================================================
  static_members: {
    title: 'Static Members',
    why: 'Static members belong to the CLASS, not to any individual object. They are shared across all instances — perfect for counters, utility methods, constants, and factory patterns.',
    concepts: [
      {
        name: 'What Are Static Members?',
        body: `Normal (instance) fields: each object gets its own copy.
Static fields:           only ONE copy shared by ALL objects of the class.

Real-world analogy:
  Bank scenario:
  Each bank account has its own balance (instance variable — each account differs).
  But "total number of accounts created" is ONE shared number for the entire bank.
  → That counter is a static variable.

Access: ClassName.staticMember (preferred) or objectRef.staticMember (works but misleading)`,
        ascii: `Instance (normal):                Static:
  acc1 → balance: 1000           BankAccount.totalAccounts = 3
  acc2 → balance: 5000           (one copy, shared by all)
  acc3 → balance: 2000

  Each has its OWN balance.      ONE totalAccounts for the class.`,
      },
      {
        name: 'Static Variables and Methods',
        body: `Static variable: one copy shared across all objects. Initialized once when class is loaded.
Static method:  belongs to the class. Can be called without creating an object.
               CANNOT access instance variables or use 'this' — there's no object context.

Common uses:
  - Utility classes (Math.sqrt(), Collections.sort())
  - Counters, configuration constants
  - Factory methods`,
        code: `class BankAccount {
    private double balance;
    private String owner;
    private static int totalAccounts = 0;  // shared counter

    BankAccount(String owner, double initial) {
        this.owner   = owner;
        this.balance = initial;
        totalAccounts++;  // increments shared counter for every new object
    }

    // Static method — no object needed to call this
    public static int getTotalAccounts() {
        return totalAccounts;
        // return this.balance;  // ERROR — no 'this' in static method
    }

    public double getBalance() {    // instance method — needs an object
        return balance;
    }
}

BankAccount a1 = new BankAccount("Alice", 1000);
BankAccount a2 = new BankAccount("Bob",   2000);
BankAccount a3 = new BankAccount("Carol", 3000);

System.out.println(BankAccount.getTotalAccounts());  // 3
// No need to create an object — called on class name directly`,
      },
      {
        name: 'Static Block',
        body: `A static block runs ONCE when the class is first loaded into memory — before any object is created.
Use it for complex static initialization that can't be done in a single line.`,
        code: `class Config {
    static final String DB_URL;
    static final int    MAX_CONNECTIONS;

    // Static block — runs once at class loading
    static {
        DB_URL          = "jdbc:mysql://localhost:3306/mydb";
        MAX_CONNECTIONS = 10;
        System.out.println("Config initialized!");
    }
}

// When this class is first used, "Config initialized!" prints.
// Then DB_URL and MAX_CONNECTIONS are set and available.`,
      },
      {
        name: 'Static vs Instance — Cannot Mix',
        body: `Static methods cannot use instance variables or call instance methods directly.
Why? Static methods have no 'this' reference. They don't belong to any object.

Instance methods CAN access static variables (they know the class).`,
        code: `class Example {
    int   instanceVar = 10;   // instance variable
    static int staticVar = 20; // static variable

    static void staticMethod() {
        System.out.println(staticVar);     // OK — static accessing static
        // System.out.println(instanceVar); // ERROR — which object's instanceVar?
        // System.out.println(this.x);      // ERROR — no 'this' in static context
    }

    void instanceMethod() {
        System.out.println(instanceVar);  // OK
        System.out.println(staticVar);    // OK — instance can access static
    }
}`,
      },
    ],
    formulas: [
      { label: 'Static variable', formula: 'One copy shared by all objects of the class' },
      { label: 'Static method', formula: 'Belongs to class, not object. Call via ClassName.method()' },
      { label: 'this in static', formula: 'NOT allowed — no object context' },
      { label: 'Instance var in static method', formula: 'NOT allowed — cannot access without object' },
      { label: 'Static block', formula: 'Runs once when class is loaded' },
    ],
    freqTypes: [
      {
        type: 'Why can\'t you use `this` inside a static method?',
        approach: 'this refers to the current object. Static methods don\'t belong to any object — no object exists when they\'re called.',
        example: {
          q: 'What happens if you use `this` in a static method?',
          steps: [
            'this = reference to the current object.',
            'Static methods are called on the class, not on an instance.',
            'There is no "current object" — so this has no meaning.',
          ],
          answer: 'Compile error: "non-static variable this cannot be referenced from a static context". Static methods have no object context.',
        },
      },
      {
        type: 'What is the difference between static and instance variables?',
        approach: 'Static = one shared copy for the class. Instance = separate copy per object.',
        example: {
          q: 'Explain with a bank account example.',
          steps: [
            'balance is instance — each account has its own balance.',
            'totalAccounts is static — one count for the entire class.',
            'Changing one account\'s balance doesn\'t affect others. But totalAccounts is shared.',
          ],
          answer: 'Instance variables are per-object (each copy independent). Static variables are per-class (one shared copy across all instances).',
        },
      },
    ],
  },


  // ============================================================
  // 11. INTERFACES
  // ============================================================
  interfaces: {
    title: 'Interfaces',
    why: 'Interfaces define a contract — a set of methods any implementing class must provide. They enable multiple inheritance of type in Java and are the backbone of loose coupling and pluggable design.',
    concepts: [
      {
        name: 'What is an Interface?',
        body: `An interface is a pure contract — it defines WHAT a class must be able to do, without specifying HOW.

Key characteristics:
  - All methods are implicitly public and abstract (before Java 8)
  - All fields are implicitly public, static, and final (constants)
  - Cannot be instantiated
  - A class IMPLEMENTS an interface using the implements keyword
  - A class can implement MULTIPLE interfaces

Real-world analogy:
  USB interface. Any device — phone, keyboard, hard drive — that implements USB works with any USB port.
  The USB standard defines WHAT the connector must do (transfer data, provide power).
  Each device implements HOW internally.`,
        code: `interface Chargeable {
    void charge();                   // abstract method — implementors must define
    int getBatteryLevel();
}

interface Connectable {
    void connect(String host);
}

// A class can implement MULTIPLE interfaces
class Smartphone implements Chargeable, Connectable {

    private int battery = 0;

    @Override
    public void charge() {
        battery = 100;
        System.out.println("Smartphone charging...");
    }

    @Override
    public int getBatteryLevel() {
        return battery;
    }

    @Override
    public void connect(String host) {
        System.out.println("Connecting to: " + host);
    }
}`,
      },
      {
        name: 'Default Methods (Java 8+)',
        body: `Before Java 8, you had to implement every interface method — even when most implementations would be identical.
Java 8 introduced default methods: concrete methods in an interface with a body.

Why? To add new methods to existing interfaces without breaking all classes that implement them.
Think of it as an optional upgrade — implementing classes inherit the default if they don't override it.`,
        code: `interface Logger {
    void log(String message);  // abstract — must implement

    // Default method — has a body, optional to override
    default void logError(String message) {
        System.out.println("[ERROR] " + message);
    }
}

class ConsoleLogger implements Logger {
    @Override
    public void log(String message) {
        System.out.println("[LOG] " + message);
    }
    // logError() is inherited with default behavior — no need to override
}

ConsoleLogger cl = new ConsoleLogger();
cl.log("Server started");          // [LOG] Server started
cl.logError("Connection failed");  // [ERROR] Connection failed`,
      },
      {
        name: 'Interface vs Abstract Class',
        body: `Both achieve abstraction, but they serve different purposes. Choosing between them is a common interview topic.`,
        ascii: `Feature                  | Interface              | Abstract Class
-------------------------|------------------------|---------------------
Instance fields          | NOT allowed            | Allowed
Constructors             | NOT allowed            | Allowed
Concrete methods         | Only via default (J8+) | Yes — freely mix
Abstract methods         | All (unless default)   | Some or none
Multiple inheritance     | YES — many interfaces  | NO — one class only
Use when...              | Defining a contract    | Sharing base behavior
Access for methods        | public only            | Any modifier
Keyword                  | implements             | extends`,
      },
    ],
    formulas: [
      { label: 'Keyword', formula: 'implements' },
      { label: 'Interface fields', formula: 'public static final (constants only)' },
      { label: 'Interface methods', formula: 'public abstract by default; default methods allowed (Java 8+)' },
      { label: 'Multiple interfaces', formula: 'A class CAN implement multiple interfaces' },
      { label: 'Cannot instantiate', formula: 'new InterfaceName() is not allowed' },
    ],
    freqTypes: [
      {
        type: 'What is the difference between an interface and an abstract class?',
        approach: 'Interface = pure contract, multiple allowed. Abstract class = partial implementation, single inheritance.',
        example: {
          q: 'Should Flyable be an interface or abstract class?',
          steps: [
            'Many unrelated things fly: birds, planes, drones, superheroes.',
            'They share no common state or base behavior.',
            'Flyable is a capability — best modeled as an interface.',
          ],
          answer: 'Interface. Flying is a capability that unrelated classes might have. Abstract class is better when there\'s shared state or default behavior to reuse.',
        },
      },
      {
        type: 'Can an interface have a constructor?',
        approach: 'No. Interfaces cannot be instantiated, so constructors are meaningless.',
        example: {
          q: 'Why can\'t interfaces have constructors?',
          steps: [
            'A constructor is called when an object is created with new.',
            'Interfaces cannot be instantiated — you can\'t do new Interface().',
            'No object creation → no need for a constructor.',
          ],
          answer: 'Interfaces cannot be instantiated, so constructors serve no purpose and are not allowed.',
        },
      },
      {
        type: 'How does Java support multiple inheritance if classes can\'t extend multiple classes?',
        approach: 'Through interfaces — a class can implement multiple interfaces.',
        example: {
          q: 'Can a class implement more than one interface?',
          steps: [
            'Yes — class Drone implements Flyable, Chargeable, Connectable { }',
            'No diamond problem — each interface method has one defined implementation in the class.',
            'If two interfaces have same default method, the class must override it to resolve.',
          ],
          answer: 'Yes. A class can implement multiple interfaces. This gives multiple inheritance of type. Default method conflicts are resolved by the implementing class overriding the method.',
        },
      },
    ],
  },

  // ============================================================
  // 12. ABSTRACT CLASSES
  // ============================================================
  abstract_classes: {
    title: 'Abstract Classes',
    why: 'Abstract classes provide partial abstraction — a base with some shared concrete behavior and some behavior forced to be defined by subclasses. They\'re ideal when related classes share common logic but each has its own specific behavior.',
    concepts: [
      {
        name: 'What is an Abstract Class?',
        body: `An abstract class is a class that:
  - May have abstract methods (no body — subclass must implement)
  - May have concrete methods (with body — subclass inherits)
  - May have instance fields and constructors
  - CANNOT be instantiated directly (cannot use new AbstractClass())

Real-world analogy:
  "Vehicle" is abstract. You never say "I drive a vehicle" — you drive a Car, Bus, or Bike.
  But all vehicles share things: they have an engine, they move, they have fuel.
  Vehicle is the abstract template; Car, Bus, Bike are concrete implementations.`,
        code: `abstract class Vehicle {
    String brand;
    int fuelLevel;

    // Constructor — called via super() from child
    Vehicle(String brand, int fuelLevel) {
        this.brand     = brand;
        this.fuelLevel = fuelLevel;
    }

    // Abstract method — no body — each vehicle moves differently
    abstract void move();

    // Concrete method — shared by all vehicles
    void refuel(int amount) {
        fuelLevel += amount;
        System.out.println(brand + " refueled. Level: " + fuelLevel);
    }
}

class Car extends Vehicle {
    Car(String brand, int fuel) {
        super(brand, fuel);
    }

    @Override
    void move() {
        System.out.println(brand + " drives on road.");
    }
}

class Boat extends Vehicle {
    Boat(String brand, int fuel) {
        super(brand, fuel);
    }

    @Override
    void move() {
        System.out.println(brand + " sails on water.");
    }
}

// Vehicle v = new Vehicle("X", 50);  // ERROR — cannot instantiate abstract class
Car c = new Car("Toyota", 100);
c.move();      // Toyota drives on road.
c.refuel(50);  // Toyota refueled. Level: 150`,
      },
      {
        name: 'Abstract Methods',
        body: `An abstract method has no body — just a signature ending with ;

abstract returnType methodName(params);

Subclasses MUST implement all abstract methods (unless the subclass is also abstract).
If a subclass doesn't implement an abstract method, it must itself be declared abstract.`,
        code: `abstract class Shape {
    abstract double area();      // no body
    abstract double perimeter(); // no body

    void describe() {
        // Can call abstract methods from concrete methods in same class
        System.out.println("Area: " + area() + ", Perimeter: " + perimeter());
    }
}

class Square extends Shape {
    double side;

    Square(double side) { this.side = side; }

    @Override
    double area()      { return side * side; }

    @Override
    double perimeter() { return 4 * side; }
}

Square s = new Square(5);
s.describe();  // Area: 25.0, Perimeter: 20.0`,
      },
      {
        name: 'When to Use Abstract Class vs Interface',
        body: `Use ABSTRACT CLASS when:
  ✓ Related classes share state (fields) or default behavior
  ✓ You want to provide a template with some work already done
  ✓ You're building a framework base (Template Method pattern)
  ✓ Non-public methods are needed (abstract class allows protected/private)

Use INTERFACE when:
  ✓ Defining a capability that unrelated classes might implement
  ✓ You need multiple inheritance of type
  ✓ You just want to define a contract with no shared behavior
  ✓ The types are unrelated (Bird, Plane both Flyable — very different classes)

Rule of thumb:
  Abstract class = what you ARE (a Vehicle, a Shape)
  Interface      = what you CAN DO (Flyable, Printable, Serializable)`,
      },
    ],
    formulas: [
      { label: 'Keyword', formula: 'abstract class ClassName' },
      { label: 'Abstract method', formula: 'abstract returnType method(); — no body' },
      { label: 'Cannot instantiate', formula: 'new AbstractClass() — COMPILE ERROR' },
      { label: 'Subclass must', formula: 'Implement ALL abstract methods (or be declared abstract itself)' },
      { label: 'Constructor', formula: 'Allowed — called via super() from child' },
      { label: 'Abstract class vs interface', formula: 'Abstract = IS-A with shared state. Interface = CAN-DO contract.' },
    ],
    freqTypes: [
      {
        type: 'Can an abstract class have a constructor?',
        approach: 'Yes. Constructors in abstract classes are called by subclass constructors via super().',
        example: {
          q: 'Why would an abstract class need a constructor if it can\'t be instantiated?',
          steps: [
            'When a concrete subclass is instantiated, it calls super() to initialize the parent\'s fields.',
            'The abstract class constructor runs as part of object creation.',
            'This initializes shared fields defined in the abstract class.',
          ],
          answer: 'Yes, abstract classes can have constructors. They\'re called via super() when a concrete subclass is instantiated, to initialize the parent\'s fields.',
        },
      },
      {
        type: 'What happens if a subclass doesn\'t implement all abstract methods?',
        approach: 'The subclass must also be declared abstract, or it won\'t compile.',
        example: {
          q: 'abstract class A has abstract void doWork(). class B extends A but doesn\'t implement doWork(). Is this valid?',
          steps: [
            'B is a concrete class (no abstract keyword).',
            'B inherits doWork() which has no implementation.',
            'Compile error unless B is also declared abstract.',
          ],
          answer: 'Compile error. A concrete subclass must implement ALL abstract methods. If it doesn\'t, the subclass must also be declared abstract.',
        },
      },
    ],
  },

  // ============================================================
  // 13. ASSOCIATION, AGGREGATION & COMPOSITION
  // ============================================================
  association_aggregation: {
    title: 'Association, Aggregation & Composition',
    why: 'These three describe how objects relate to and depend on each other. They model real-world relationships and help you design flexible vs tightly coupled systems. A very common interview design discussion topic.',
    concepts: [
      {
        name: 'Overview — The Three HAS-A Relationships',
        body: `All three describe a HAS-A relationship (one class contains/uses another), but they differ in how tightly coupled the objects are.

Association:  A uses B. Loosely coupled. Neither depends on the other for existence.
Aggregation:  A HAS B. B can exist without A (weak ownership). Parts can be shared.
Composition:  A OWNS B. B CANNOT exist without A (strong ownership). Parts are exclusive.

Real-world quick check:
  Teacher ↔ Student         = Association (they interact, but exist independently)
  University → Department   = Aggregation (department can exist as a research body without the university)
  House → Room              = Composition (a room has no meaning outside the house — destroyed together)`,
        mermaid: `classDiagram
  class Teacher
  class Student
  class University
  class Department
  class House
  class Room

  Teacher "1" --> "many" Student : Association (uses)
  University "1" o-- "many" Department : Aggregation (has, weak)
  House "1" *-- "many" Room : Composition (owns, strong)`,
      },
      {
        name: 'Association',
        body: `Association = the most general relationship. Object A uses Object B.
No ownership. Both objects can exist independently.
A single object can be associated with many others simultaneously.

Real-world: A Doctor treats a Patient. The doctor and patient both exist independently.
The doctor can treat many patients; a patient can see many doctors.`,
        code: `class Doctor {
    String name;

    Doctor(String name) { this.name = name; }

    // Receives a Patient but doesn't own it
    void treat(Patient patient) {
        System.out.println(name + " is treating " + patient.name);
    }
}

class Patient {
    String name;

    Patient(String name) { this.name = name; }
}

Doctor  d = new Doctor("Dr. Smith");
Patient p = new Patient("Alice");

d.treat(p);  // Association — doctor uses patient, no ownership

// Both continue to exist independently after the consultation`,
      },
      {
        name: 'Aggregation (Weak HAS-A)',
        body: `Aggregation = A HAS B, but B can exist independently of A.
The child object (B) can be shared between multiple parent objects.
If parent (A) is destroyed, child (B) lives on.

Real-world: University HAS Department.
If the university closes, the Computer Science department can still operate as an independent research institute.

In code: child object is passed into the parent (not created by the parent).`,
        code: `class Department {
    String name;

    Department(String name) { this.name = name; }

    void work() {
        System.out.println(name + " department is working.");
    }
}

class University {
    String name;
    List<Department> departments;  // aggregation — University HAS departments

    University(String name, List<Department> departments) {
        this.name        = name;
        this.departments = departments;  // departments passed in, not created here
    }

    void operate() {
        for (Department d : departments) {
            d.work();
        }
    }
}

// Departments exist independently
Department cs  = new Department("Computer Science");
Department bio = new Department("Biology");

University uni = new University("MIT", List.of(cs, bio));
uni.operate();

// uni goes out of scope — cs and bio still exist`,
      },
      {
        name: 'Composition (Strong HAS-A)',
        body: `Composition = A OWNS B. B is created by A and CANNOT exist without A.
B is not shared — it belongs exclusively to A.
If A is destroyed, B is also destroyed.

Real-world: House HAS Rooms. You cannot move a room to another house — it's part of this house only.
Engine HAS Pistons. The piston only makes sense as part of this specific engine.

In code: child object is created INSIDE the parent's constructor.`,
        code: `class Room {
    String name;

    Room(String name) {
        this.name = name;
        System.out.println("Room created: " + name);
    }
}

class House {
    String address;
    Room livingRoom;  // composition — Room is part of House
    Room bedroom;

    House(String address) {
        this.address    = address;
        this.livingRoom = new Room("Living Room");  // created inside House
        this.bedroom    = new Room("Bedroom");      // created inside House
    }

    void describe() {
        System.out.println("House at " + address);
        System.out.println("Has: " + livingRoom.name + ", " + bedroom.name);
    }
}

House h = new House("123 Main St");
h.describe();

// When House object is garbage collected, livingRoom and bedroom go with it.
// They have no separate existence outside this House.`,
      },
      {
        name: 'How to Identify Which to Use',
        body: `Ask these questions:
  1. Can the part exist without the whole?
     YES → Aggregation or Association
     NO  → Composition

  2. Does A own B exclusively, or is B shared?
     Exclusive, created inside A → Composition
     Shared / passed in         → Aggregation

  3. Is there even any ownership?
     No ownership, just interaction → Association

Quick table:
  Relationship  | Ownership  | Lifetime of Part    | Code pattern
  --------------|------------|---------------------|------------------
  Association   | None       | Fully independent   | Parameter/method call
  Aggregation   | Weak       | Outlives the whole  | Passed in constructor
  Composition   | Strong     | Dies with the whole | Created in constructor`,
        ascii: `Association:  A --------> B     (uses, no ownership)
Aggregation:  A <>-------> B   (has, weak — diamond open)
Composition:  A <>--------B   (owns, strong — diamond filled)`,
      },
    ],
    formulas: [
      { label: 'Association', formula: 'A uses B. No ownership. Both exist independently.' },
      { label: 'Aggregation', formula: 'A HAS B (weak). B can exist without A. B is passed in.' },
      { label: 'Composition', formula: 'A OWNS B (strong). B created inside A. B dies with A.' },
      { label: 'UML notation', formula: 'Association: arrow. Aggregation: open diamond. Composition: filled diamond.' },
    ],
    freqTypes: [
      {
        type: 'What is the difference between aggregation and composition?',
        approach: 'Aggregation = weak ownership, part survives. Composition = strong ownership, part dies with whole.',
        example: {
          q: 'Explain the difference between aggregation and composition with examples.',
          steps: [
            'Aggregation: Car HAS Driver. The driver exists outside the car and can drive other cars.',
            'Composition: Car HAS Engine. The engine is created for this specific car. If the car is scrapped, the engine is too.',
            'Key test: can the part exist independently? Yes → aggregation. No → composition.',
          ],
          answer: 'Aggregation is weak HAS-A — the part can exist independently (Driver exists without the Car). Composition is strong HAS-A — the part is exclusively owned and destroyed with the whole (Engine is part of this Car).',
        },
      },
      {
        type: 'How do you represent aggregation and composition in code?',
        approach: 'Aggregation = pass object in constructor/method. Composition = create object inside constructor.',
        example: {
          q: 'How does the code differ for aggregation vs composition?',
          steps: [
            'Aggregation: Department is created outside and passed into University constructor.',
            'Composition: Room is created with `new Room()` INSIDE the House constructor.',
            'The location of object creation reveals the relationship type.',
          ],
          answer: 'In aggregation the contained object is passed in (created externally). In composition the contained object is created inside the containing class\'s constructor.',
          ascii: `Aggregation: new University(existingDept)    // dept passed in
Composition: class House { Room r = new Room(); } // room created inside`,
        },
      },
      {
        type: 'What is the difference between association and aggregation?',
        approach: 'Association = no ownership (temporary use). Aggregation = has-a ownership (though weak).',
        example: {
          q: 'Teacher–Student vs University–Department — which is association and which is aggregation?',
          steps: [
            'Teacher uses Student in a method (treat, teach) — no ownership → Association.',
            'University holds a collection of Departments as a field → HAS-A → Aggregation.',
            'The field-vs-method distinction is a good code-level indicator.',
          ],
          answer: 'Teacher–Student is association (interaction without ownership). University–Department is aggregation (University maintains departments as part of its structure, but departments can exist independently).',
        },
      },
    ],
  },

};
