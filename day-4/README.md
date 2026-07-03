# Day 4 🎯 TypeScript Classes — Bangla Tutorial

> NestJS, Angular, React এ OOP বোঝার জন্য Day 4 অত্যন্ত গুরুত্বপূর্ণ!

---

## 🎯 Class এবং Object

**Class** হলো একটা blueprint বা ছাঁচ। **Object** হলো সেই ছাঁচ থেকে তৈরি বাস্তব জিনিস।

```typescript
// Class definition
class Person {
  name: string
  age: number

  introduce(): string {
    return `Hi, I'm ${this.name}`
  }
}

// Object তৈরি
const person1 = new Person()
person1.name = "Alice"
console.log(person1.introduce())
```

### Class-এর ভিতরে কী কী থাকতে পারে?
| Member | বর্ণনা |
|--------|--------|
| **Properties** | ভেরিয়েবল (name, age) |
| **Constructor** | অবজেক্ট তৈরি করার সময় কল হয় |
| **Methods** | ফাংশন (introduce) |
| **Access Modifiers** | public, private, protected |
| **Getters/Setters** | প্রপার্টি access নিয়ন্ত্রণ |

---

## 🔧 Constructor

`constructor()` মেথডটি অবজেক্ট তৈরি করার সময় **স্বয়ংক্রিয়ভাবে** কল হয়। `this` কিওয়ার্ড বর্তমান ক্লাসের প্রপার্টি বা মেথড বোঝায়।

```typescript
class Person {
  name: string
  age: number

  constructor(name: string, age: number) {
    this.name = name  // this.name = class property
    this.age = age    // age = parameter
  }

  introduce(): string {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old.`
  }
}

const person1 = new Person("Alice", 25) // constructor কল হবে
console.log(person1.introduce())
```

### `this` কিওয়ার্ড
- `this` সবসময় **বর্তমান অবজেক্টকে** নির্দেশ করে
- ক্লাসের ভিতরে নিজের প্রপার্টি access করতে `this.propertyName` লিখতে হবে

---

## 🔐 Access Modifiers

TypeScript-এ ৩টি access modifier আছে:

| Modifier | Access Level | বর্ণনা |
|----------|-------------|--------|
| `public` | সব জায়গা | ডিফল্ট, সবাই access করতে পারে |
| `private` | শুধু নিজ ক্লাস | বাইরে থেকে access করা যায় না |
| `protected` | নিজ ক্লাস + subclass | extends করা ক্লাস access পায় |

```typescript
class BankAccount {
  public accountName: string
  private balance: number
  protected accountNumber: string

  constructor(accountName: string, balance: number, accountNumber: string) {
    this.accountName = accountName
    this.balance = balance
    this.accountNumber = accountNumber
  }

  public getBalance(): number {
    return this.balance // private নিজ ক্লাসে access করা যায়
  }
}

class SavingsAccount extends BankAccount {
  showAccountNumber() {
    console.log(this.accountNumber) // ✅ protected - subclass এ access OK
    // console.log(this.balance)    // ❌ private - শুধু BankAccount-এ
  }
}

const account = new BankAccount("Rahim", 10000, "ACC-001")
console.log(account.accountName) // ✅ public
// console.log(account.balance)  // ❌ private - error
// console.log(account.accountNumber) // ❌ protected - error
```

### কেন Access Modifiers দরকার?
- **Encapsulation** (ডাটা লুকানো)
- ক্লাসের ভেতরের জিনিস বাইরে থেকে নষ্ট করা থেকে বাঁচায়
- intentional API তৈরি করতে সাহায্য করে

---

## 🔒 Readonly Properties

`readonly` প্রপার্টি শুধু **ডিক্লেয়ার করার সময়** বা **constructor-এ** সেট করা যায়। এরপর পরিবর্তন করা যায় না।

```typescript
class Car {
  readonly brand: string
  readonly wheels: number = 4

  constructor(brand: string) {
    this.brand = brand // ✅ OK - constructor-এ সেট করা যায়
  }

  updateBrand(newBrand: string): void {
    // this.brand = newBrand // ❌ Error - readonly পরিবর্তন করা যাবে না
  }
}

const car = new Car("Toyota")
console.log(car.brand) // "Toyota"
// car.brand = "Honda" // ❌ Error
```

### Readonly vs Const
| `const` | `readonly` |
|---------|------------|
| Variable-এর জন্য | Property-এর জন্য |
| শুধু declaration-এ সেট | Declaration বা constructor-এ সেট |

---

## ⚡ Static Properties & Methods

`static` members **ক্লাসের সাথে সম্পর্কিত**, instance-এর সাথে নয়। ক্লাসের নাম দিয়েই access করতে হয়।

```typescript
class MathUtils {
  static PI: number = 3.1416

  static add(a: number, b: number): number {
    return a + b
  }

  static calculateCircleArea(radius: number): number {
    return this.PI * radius * radius
  }
}

// Static members access - instance ছাড়াই
console.log(MathUtils.PI)           // 3.1416
console.log(MathUtils.add(10, 20))  // 30
console.log(MathUtils.calculateCircleArea(5)) // 78.54

// ❌ Instance দিয়ে access করা যাবে না
// const math = new MathUtils()
// console.log(math.PI) // Error
```

### Static কখন ব্যবহার করব?
- **Utility functions** (Math.PI, Date.now())
- **Factory methods**
- **Singleton pattern**
- **Configuration/Constants**

---

## 🔄 Getter এবং Setter

Getter এবং Setter প্রপার্টির মতো দেখতে কিন্তু ফাংশনের মতো কাজ করে। এরা **encapsulation** বজায় রাখতে সাহায্য করে।

```typescript
class BankAccount {
  private _balance: number

  constructor(initialBalance: number) {
    this._balance = initialBalance
  }

  // Getter - প্রপার্টির মতো পড়া যায়
  get balance(): number {
    return this._balance
  }

  // Setter - প্রপার্টির মতো সেট করা যায় (কিন্তু validation সহ)
  set deposit(amount: number) {
    if (amount > 0) {
      this._balance += amount
    } else {
      console.log("Invalid amount!")
    }
  }
}

const account = new BankAccount(10000)
console.log(account.balance)  // গেটার ব্যবহার - প্রপার্টি like
account.deposit = 5000        // সেটার ব্যবহার - প্রপার্টি like
console.log(account.balance)  // 15000
```

### Getter/Setter কেন ভালো?
- **Validation** যোগ করা যায় (setter-এ চেক করা)
- **Read-only** প্রপার্টি তৈরি করা যায় (শুধু getter)
- ক্যালকুলেটেড ভ্যালু রিটার্ন করা যায়
- **Encapsulation** বজায় থাকে

---

## 📝 Parameter Properties

TypeScript-এ একটি **শর্টকাট সিনট্যাক্স**। কনস্ট্রাক্টর প্যারামিটারে access modifier দিলে স্বয়ংক্রিয়ভাবে প্রপার্টি ডিক্লেয়ার ও অ্যাসাইন হয়ে যায়।

### Before (Verbose)
```typescript
class OldWay {
  public name: string
  public age: number
  private salary: number

  constructor(name: string, age: number, salary: number) {
    this.name = name
    this.age = age
    this.salary = salary
  }
}
// 9 লাইন
```

### After (Clean — NestJS Style)
```typescript
class NewWay {
  constructor(
    public name: string,
    public age: number,
    private salary: number,
    readonly id: number
  ) {}

  getSalary(): number {
    return this.salary
  }
}
// 4 লাইন
```

**NestJS, Angular-এ এই প্যাটার্ন সবসময় ব্যবহার করা হয়।**

---

## 🧬 Inheritance (উত্তরাধিকার)

একটি ক্লাস আরেকটি ক্লাসের প্রপার্টি ও মেথড **inheritance** করতে পারে।

```typescript
class Animal {
  constructor(public name: string) {}

  eat(): void {
    console.log(`${this.name} is eating`)
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name) // parent constructor কল করা বাধ্যতামূলক
  }

  bark(): void {
    console.log("Woof! Woof!")
  }
}

const dog = new Dog("Buddy")
dog.eat()  // Animal থেকে
dog.bark() // Dog-এর নিজস্ব
```

### super() কেন দরকার?
- প্যারেন্ট ক্লাসের কনস্ট্রাক্টর কল করার জন্য **super()** ব্যবহার করতেই হবে
- প্যারেন্ট ক্লাসের মেথড কল করতেও `super.methodName()` ব্যবহার করা যায়

---

## ✏️ Method Override

চাইল্ড ক্লাস প্যারেন্ট ক্লাসের মেথডকে **ওভাররাইড** করতে পারে — অর্থাৎ নিজস্ব ইমপ্লিমেন্টেশন দিতে পারে।

```typescript
class Animal {
  constructor(public name: string) {}

  makeSound(): void {
    console.log("Some generic sound")
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name)
  }

  // Override
  makeSound(): void {
    console.log("Woof! Woof!")
  }
}

class Cat extends Animal {
  constructor(name: string) {
    super(name)
  }

  // Override
  makeSound(): void {
    console.log("Meow! Meow!")
  }
}
```

### Override কেন দরকার?
- **Polymorphism** — প্যারেন্ট টাইপের রেফারেন্সে চাইল্ডের মেথড কল
- একই ইন্টারফেস, ভিন্ন ইমপ্লিমেন্টেশন

---

## 🔮 Abstract Class

Abstract class **ইনস্ট্যান্টিয়েট করা যায় না**। শুধু extends করার জন্য। এর ভিতরে abstract method থাকলে সেটা child class-কে implement করতেই হবে।

```typescript
abstract class Animal {
  constructor(public name: string) {}

  // Concrete method - সরাসরি ব্যবহার করা যায়
  eat(): void {
    console.log(`${this.name} is eating`)
  }

  // Abstract method - child-কে implement করতেই হবে
  abstract makeSound(): void
}

// const animal = new Animal("Generic") // ❌ Error - abstract class instantiate করা যায় না

class Dog extends Animal {
  constructor(name: string) {
    super(name)
  }

  makeSound(): void {
    console.log("Woof! Woof!")
  }
}

const dog = new Dog("Buddy")
dog.eat()        // ✅ Concrete method
dog.makeSound()  // ✅ Abstract method implemented
```

### Abstract Class-এর বৈশিষ্ট্য
| বৈশিষ্ট্য | বিস্তারিত |
|-----------|----------|
| `new` করা যায় না | `new Animal()` ❌ |
| `extends` করতে হবে | `class Dog extends Animal` |
| Abstract method | শুধু signature, body নেই |
| Concrete method | body সহ থাকতে পারে |

### কেন Abstract Class দরকার?
- **Template** — বেস কাঠামো define করে দেয়
- child class-কে কিছু মেথড implement করতে বাধ্য করে
- ডুপ্লিকেট কোড কমায়

---

## 📋 Implements (Interface)

ক্লাস **interface-কে implement** করতে পারে। Interface শুধু **contract** (কী কী থাকবে) define করে।

```typescript
interface IEmployee {
  id: number
  name: string
  calculateSalary(): number
  getDetails(): string
}

class Developer implements IEmployee {
  constructor(
    public id: number,
    public name: string,
    private hourlyRate: number,
    private hoursWorked: number
  ) {}

  calculateSalary(): number {
    return this.hourlyRate * this.hoursWorked
  }

  getDetails(): string {
    return `Developer: ${this.name} (ID: ${this.id})`
  }
}

const dev = new Developer(1, "Rahim", 500, 160)
console.log(dev.getDetails()) // Developer: Rahim (ID: 1)
```

### implements vs extends
| `implements` | `extends` |
|--------------|-----------|
| Interface থেকে | Class থেকে |
| কোন ইমপ্লিমেন্টেশন পায় না | সব মেথড ও প্রপার্টি পায় |
| নিজে সব implement করতে হয় | শুধু override করতে হয় |

---

## 🏗️ Interface with Class

**Interface → Class:** Interface define করে কী কী থাকবে, class সেটা fulfill করে।

```typescript
// Interface (contract)
interface IUser {
  name: string
  age: number
  greet(): string
}

// Class fulfill করে
class User implements IUser {
  constructor(
    public name: string,
    public age: number
  ) {}

  greet(): string {
    return `Hello, I'm ${this.name}`
  }
}

// Interface extends interface
interface IAdmin extends IUser {
  role: string
}

class Admin implements IAdmin {
  constructor(
    public name: string,
    public age: number,
    public role: string
  ) {}

  greet(): string {
    return `Admin ${this.name} here!`
  }
}
```

### Interface + Class ব্যবহার করার নিয়ম
1. Interface define করো (কী কী থাকবে)
2. Class `implements` করো Interface-টি
3. Class-কে Interface-এর সব মেথড ও প্রপার্টি implement করতেই হবে
4. একাধিক Interface implement করা যায়: `class X implements A, B`

---

## ✍️ Practice Tasks

### Task 1: Animal Class Hierarchy 🐾
```typescript
// বানাও: Animal (abstract), Dog, Cat, Cow
// Animal-এ abstract method: makeSound()
// প্রত্যেকের নিজস্ব sound থাকবে
```

### Task 2: Vehicle Rental System 🚗
```typescript
// বানাও: Vehicle (abstract base class)
// Properties: brand, model, year, rentalPrice
// Methods: displayInfo(), abstract calculateRentalCost(days: number)
// Subclasses: Car, Bike, Truck
```

### Task 3: Bank Account System 🏦
```typescript
// বানাও: BankAccount (base class)
// SavingsAccount, CurrentAccount (subclasses)
// interest rate, minimum balance ইত্যাদি
```

### Task 4: Student Management 👨‍🎓
```typescript
// বানাও: Person (base class with name, age, address)
// Student (extends Person - adds studentId, grade, courses[])
// displayInfo() method override করো
```

### Task 5: Employee Management 💼
```typescript
// Interface: IEmployee (id, name, department, calculateSalary)
// Class: FullTimeEmployee, PartTimeEmployee
```

### Task 6: Shape Area Calculator 📐
```typescript
// Abstract class: Shape
// Abstract method: calculateArea()
// Circle, Rectangle, Triangle
```

---

## ❓ Interview Questions (Bangla)

### 1. OOP কী? এর ৪টি Principle কী কী?

**OOP (Object-Oriented Programming)** হলো প্রোগ্রামিং প্যারাডাইম যেখানে ডাটা এবং মেথডগুলো object-এ Organized থাকে।

**৪টি Principle (Abbreviation: A PIE)**

| Principle | বাংলা | ব্যাখ্যা |
|-----------|-------|----------|
| **Encapsulation** | ডাটা গোপন | private members দিয়ে ডাটা লুকানো, getter/setter দিয়ে access |
| **Inheritance** | উত্তরাধিকার | extends কীওয়ার্ড দিয়ে parent class-এর property/method reuse |
| **Polymorphism** | বহুরূপী | একই মেথড ভিন্ন ভাবে কাজ করতে পারে (method override) |
| **Abstraction** | জটিলতা লুকানো | abstract class/interfaces দিয়ে বাস্তবায়ন লুকানো |

### 2. Private vs Protected vs Public — পার্থক্য কী?

```typescript
class Parent {
  public a: string    // ✅ সবাই access করতে পারে
  private b: string   // ✅ শুধু Parent class
  protected c: string // ✅ Parent + Child class
}

class Child extends Parent {
  test() {
    console.log(this.a) // ✅ OK
    // console.log(this.b) // ❌ Error - private
    console.log(this.c) // ✅ OK - protected
  }
}

let obj = new Child()
console.log(obj.a)  // ✅ OK
// console.log(obj.b) // ❌ Error
// console.log(obj.c) // ❌ Error (protected - বাইরে থেকে না)
```

### 3. Abstract Class কী?

Abstract class এমন একটি class যা **শুধু extends করার জন্য**, নিজে instantiate করা যায় না।

**বৈশিষ্ট্য:**
- `new AbstractClass()` করা যায় না
- abstract method থাকলে child-কে implement করতেই হবে
- concrete method (body সহ) থাকতে পারে

**ব্যবহার:**
```typescript
abstract class Database {
  abstract connect(): void    // child implement করবে
  abstract disconnect(): void
  log(): void {               // concrete method
    console.log("Logging...")
  }
}
```

### 4. Parameter Properties কী?

TypeScript-এর একটি **শর্টকাট সিনট্যাক্স**। কনস্ট্রাক্টর প্যারামিটারে access modifier (public, private, protected, readonly) দিলে স্বয়ংক্রিয়ভাবে প্রপার্টি তৈরি ও অ্যাসাইন হয়।

```typescript
// Shorthand
class User {
  constructor(
    public name: string,
    private age: number,
    readonly id: number
  ) {}
}

// Equivalent to:
class UserOld {
  public name: string
  private age: number
  readonly id: number

  constructor(name: string, age: number, id: number) {
    this.name = name
    this.age = age
    this.id = id
  }
}
```

**NestJS, Angular-এ এটি খুবই কমন।**

### 5. Interface vs Abstract Class — পার্থক্য কী?

| বিষয় | Interface | Abstract Class |
|-------|-----------|---------------|
| **কীওয়ার্ড** | `interface` | `abstract class` |
| **Method body** | শুধু signature (body নেই) | abstract + concrete method |
| **Multiple inheritance** | ✅ একাধিক implement করা যায় | ❌ শুধু একটাকে extends |
| **Constructor** | ❌ থাকতে পারে না | ✅ থাকতে পারে |
| **Access modifiers** | ❌ সব public | ✅ public, private, protected |
| **Properties** | ✅ | ✅ |
| **কখন ব্যবহার করব?** | Contract/Structure define | Common functionality share |
| **implements/extends** | `implements` | `extends` |

**কখন কী ব্যবহার করব?**
- **Interface:** শুধু structure/contract define করতে চাইলে
- **Abstract Class:** Common implementation + কিছু abstract method থাকলে

---

## 🚀 Mini Project: School Management System

```typescript
// সম্পূর্ণ কোড src/school-management.ts ফাইলে দেওয়া আছে

// ক্লাস ডায়াগ্রাম:
// Person (abstract) → Student, Teacher
// Course → Students[], Teacher
// School → Students[], Teachers[], Courses[]

// Features:
// ✅ Student enrollment in courses
// ✅ Teacher assignment to courses
// ✅ School summary
// ✅ Polymorphism via Person[]
```

### Run করে দেখো:
```bash
npx ts-node src/school-management.ts
```

---

## 📚 সারসংক্ষেপ

| Concept | কীওয়ার্ড | ব্যবহার |
|---------|-----------|---------|
| Class | `class` | Blueprint |
| Object | `new Class()` | Instance |
| Constructor | `constructor()` | Initialize |
| Public | `public` | সবার জন্য |
| Private | `private` | শুধু নিজ ক্লাস |
| Protected | `protected` | নিজ + child class |
| Readonly | `readonly` | Immutable property |
| Static | `static` | Class-level member |
| Getter/Setter | `get`/`set` | Encapsulated access |
| Parameter Property | `constructor(public x)` | Shorthand |
| Inheritance | `extends` | Code reuse |
| Override | same method name | Polymorphism |
| Abstract | `abstract class` | Template |
| Implements | `implements` | Contract fulfillment |

---

### 🎯 Day 4 Checklist

- [ ] Class এবং Object বুঝেছি?
- [ ] Constructor এবং `this` বুঝেছি?
- [ ] public, private, protected বুঝেছি?
- [ ] Readonly প্রপার্টি বুঝেছি?
- [ ] Static members বুঝেছি?
- [ ] Getter/Setter বুঝেছি?
- [ ] Parameter Properties বুঝেছি?
- [ ] Inheritance (extends) বুঝেছি?
- [ ] Method Override বুঝেছি?
- [ ] Abstract Class বুঝেছি?
- [ ] Interface implements বুঝেছি?
- [ ] Practice Tasks করেছি?
- [ ] Mini Project বুঝেছি?

---

> **Next:** Day 5 → Generics 🚀
