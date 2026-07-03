# Day 2: TypeScript Advanced Types & Functions

## Arrays (অ্যারে)

TypeScript-এ অ্যারে ডিফাইন করার দুটি উপায় আছে:

```typescript
// Square bracket syntax
let numbers: number[] = [1, 2, 3, 4, 5]
let names: string[] = ["Alice", "Bob", "Charlie"]

// Generic syntax
let ids: Array<number> = [101, 102, 103]
```

Mixed type array-ও সম্ভব:

```typescript
let mixed: (string | number)[] = ["hello", 42, "world", 100]
```

---

## Readonly Arrays (রিড-অনলি অ্যারে)

`readonly` কীওয়ার্ড ব্যবহার করে অ্যারেকে ইমিউটেবল (immutable) বানানো যায়:

```typescript
let arr: readonly number[] = [1, 2, 3]

// arr.push(4)    // ❌ Error: Property 'push' does not exist
// arr.pop()      // ❌ Error: Property 'pop' does not exist
// arr[0] = 99    // ❌ Error: Index signature in type 'readonly number[]' only permits reading
```

**কেন দরকার?**
- ডাটা যাতে অপ্রত্যাশিতভাবে পরিবর্তন না হয়
- ফাংশনে প্যারামিটার হিসেবে পাঠালে নিরাপদ থাকে
- ফাংশনাল প্রোগ্রামিং-এ ইমিউটেবিলিটি নিশ্চিত করে

---

## Tuple (টাপল)

Tuple হলো fixed-length অ্যারে যেখানে প্রতিটি এলিমেন্টের টাইপ পূর্বনির্ধারিত:

```typescript
let tuple: [string, number, boolean] = ["Alice", 25, true]
let color: [number, number, number] = [255, 0, 0]

// Tuple with optional element
let optTuple: [string, number?] = ["hello"]
optTuple = ["hello", 42]
```

### Array vs Tuple — পার্থক্য

| Feature | Array | Tuple |
|---------|-------|-------|
| Length | Dynamic (পরিবর্তনশীল) | Fixed (নির্দিষ্ট) |
| Element types | Homogeneous (একই টাইপ) | Heterogeneous (ভিন্ন টাইপ) |
| Syntax | `number[]` | `[string, number]` |
| Use case | Same-type list | Different-type record |

---

## Object Types (অবজেক্ট টাইপ)

TypeScript-এ অবজেক্টের স্ট্রাকচার ডিফাইন করা যায়:

```typescript
let user: { name: string; age: number } = {
  name: "Alice",
  age: 25
}
```

### Optional Properties (`?`)

যে প্রোপার্টি থাকতেও পারে না-ও পারে, তার পরে `?` চিহ্ন দিতে হবে:

```typescript
let config: { apiKey: string; timeout?: number } = {
  apiKey: "abc123"
}
// timeout না দিলেও কোন সমস্যা নেই
config = { apiKey: "abc123", timeout: 5000 }
```

### Readonly Property

`readonly` প্রোপার্টি শুধুমাত্র অবজেক্ট তৈরি করার সময় সেট করা যায়, পরে পরিবর্তন করা যায় না:

```typescript
let employee: { readonly id: number; name: string } = {
  id: 101,
  name: "Bob"
}
// employee.id = 102 // ❌ Error: Cannot assign to 'id' because it is a read-only property
```

### Nested Objects

অবজেক্টের ভিতরে অবজেক্ট:

```typescript
let company: {
  name: string
  address: {
    street: string
    city: string
    zip: string
  }
  employees: number
} = {
  name: "Tech Corp",
  address: {
    street: "123 Main St",
    city: "Dhaka",
    zip: "1205"
  },
  employees: 150
}
```

---

## Function Types (ফাংশন টাইপ)

ফাংশন ভেরিয়েবলে টাইপ অ্যানোটেশন:

```typescript
let myAdd: (a: number, b: number) => number
myAdd = (x, y) => x + y
```

### Arrow Functions

```typescript
const multiply = (a: number, b: number): number => a * b
```

### Default Parameters

প্যারামিটারের ডিফল্ট ভ্যালু সেট করা:

```typescript
function greet(name: string = "Guest"): string {
  return `Hello, ${name}!`
}
```

### Optional Parameters

প্যারামিটার নাও আসতে পারে:

```typescript
function introduce(name: string, age?: number): string {
  if (age) {
    return `I am ${name}, ${age} years old`
  }
  return `I am ${name}`
}
```

### Rest Parameters

অনির্দিষ্ট সংখ্যক আর্গুমেন্ট:

```typescript
function sumAll(...numbers: number[]): number {
  return numbers.reduce((sum, n) => sum + n, 0)
}
```

### Return Type

ফাংশনের রিটার্ন টাইপ স্পষ্ট করে বলা:

```typescript
function add(a: number, b: number): number {
  return a + b
}
```

### Function Callback

কলব্যাক ফাংশনের টাইপিং:

```typescript
function processArray(
  arr: number[],
  callback: (item: number, index: number) => void
): void {
  arr.forEach((item, index) => callback(item, index))
}
```

### Function Overloading

একই ফাংশনের একাধিক সিগনেচার:

```typescript
function getValue(value: string): string
function getValue(value: number): number
function getValue(value: boolean): boolean
function getValue(value: string | number | boolean): string | number | boolean {
  return value
}
```

**ব্যাখ্যা:** প্রথম তিন লাইন হল ওভারলোড সিগনেচার — এগুলো TypeScript-কে বলে দেয় ফাংশনটি কোন কোন টাইপের আর্গুমেন্ট নিতে পারে এবং কি রিটার্ন করবে। চতুর্থ লাইন হল ইমপ্লিমেন্টেশন।

---

## ✍️ Practice Tasks

### Task 1: Employee Object
```typescript
type Employee = {
  id: number
  name: string
  department: string
  salary: number
  isActive: boolean
}

function createEmployee(name: string, dept: string, salary: number): Employee {
  return {
    id: Math.floor(Math.random() * 1000),
    name,
    department: dept,
    salary,
    isActive: true
  }
}
```

### Task 2: Product Object
```typescript
type Product = {
  id: number
  name: string
  price: number
  category: string
  inStock: boolean
}

function discountPrice(product: Product, discount: number): number {
  return product.price - (product.price * discount) / 100
}
```

### Task 3: Order Object
```typescript
type Order = {
  orderId: number
  customerName: string
  products: Product[]
  totalAmount: number
  status: "pending" | "shipped" | "delivered"
}

function updateOrderStatus(order: Order, newStatus: "pending" | "shipped" | "delivered"): Order {
  return { ...order, status: newStatus }
}
```

### Task 4: Shopping Cart (shopping-cart.ts দেখুন)

---

## ❓ Interview Questions (Bangla)

### 1️⃣ Array আর Tuple-এর মধ্যে পার্থক্য কী?

**উত্তর:** Array হলো একই টাইপের এলিমেন্টের একটি ডায়নামিক লিস্ট (যেমন `number[]`), যেখানে এলিমেন্টের সংখ্যা পরিবর্তন করা যায়। Tuple হলো fixed-length, fixed-type — প্রতিটি পজিশনের টাইপ নির্ধারিত (যেমন `[string, number]`)। Array-তে `push`, `pop` করা যায়, Tuple-তেও যায় কিন্তু টাইপ সেফটি নষ্ট হওয়ার risk থাকে।

### 2️⃣ Optional Property (`?`) আর `undefined` টাইপের মধ্যে পার্থক্য কী?

**উত্তর:** `age?: number` মানে প্রোপার্টিটি নাও থাকতে পারে — অবজেক্টে একেবারেই না থাকলে error হবে না। আর `age: number | undefined` মানে প্রোপার্টিটি অবশ্যই থাকবে, কিন্তু এর মান `undefined` হতে পারে। প্রথমটিতে প্রোপার্টি access করার সময় undefined-check করা ভালো, দ্বিতীয়টিতে প্রোপার্টি সবসময় exists করে কিন্তু মান undefined হতে পারে।

### 3️⃣ Readonly Array কী এবং কেন ব্যবহার করব?

**উত্তর:** Readonly array (`readonly number[]`) এমন একটি অ্যারে যা তৈরি করার পরে পরিবর্তন করা যায় না — `push`, `pop`, `splice`, বা index-assignment (`arr[0] = 5`) করা যায় না। এটি ব্যবহার করা হয় যখন আমরা নিশ্চিত করতে চাই যে ডাটা কোথাও পরিবর্তন হবে না। ফাংশনের প্যারামিটার হিসেবে পাঠালে এটি খুব useful — ফাংশন যাতে অ্যারে মিউটেট না করতে পারে।

### 4️⃣ Rest Parameter কীভাবে কাজ করে?

**উত্তর:** Rest parameter (`...numbers: number[]`) ফাংশনে একাধিক আর্গুমেন্টকে একটি অ্যারেতে রূপান্তরিত করে। উদাহরণ: `sumAll(1, 2, 3, 4, 5)` কল করলে `numbers` হবে `[1, 2, 3, 4, 5]`। এটি spread operator-এর উল্টো — spread operator অ্যারেকে আলাদা আলাদা ভ্যালুতে বিচ্ছিন্ন করে, rest parameter আলাদা আলাদা ভ্যালুকে অ্যারেতে একত্রিত করে।

### 5️⃣ Function Overloading কী এবং কেন দরকার?

**উত্তর:** Function overloading মানে একই ফাংশন নামে একাধিক সিগনেচার ডিফাইন করা, কিন্তু ভিন্ন ভিন্ন প্যারামিটার টাইপ এবং রিটার্ন টাইপ সহ। TypeScript কম্পাইলার কল করার সময় আর্গুমেন্টের টাইপ দেখে সঠিক সিগনেচার ম্যাচ করে। এটি দরকার যখন একটি ফাংশন একাধিক টাইপের ডাটা নিয়ে কাজ করতে পারে এবং আমরা টাইপ সেফটি বজায় রাখতে চাই।

---

## 🚀 Mini Project: Library Management

`library-management.ts` ফাইলটি দেখুন। সেখানে বিস্তারিত ইমপ্লিমেন্টেশন দেওয়া আছে।

**কভার করা concepts:**
- Type aliases (`type Book`, `type Member`, `type Loan`)
- Object types with multiple properties
- Optional properties (`returnDate?`)
- `readonly` arrays (`borrowedBooks: number[]`) — ফাংশনের মাধ্যমে modify করা
- Function types in object methods
- Type-safe return types (Union type: `Loan | string`)
