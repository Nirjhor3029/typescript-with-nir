# 📘 টাইপস্ক্রিপ্ট বুটক্যাম্প — দিন ১

> **TypeScript শেখা বাংলাতে — সহজভাবে, উদাহরণ সহকারে**

---

## 📌 মডিউল ১: কেন টাইপস্ক্রিপ্ট? (Why TypeScript?)

### জাভাস্ক্রিপ্টের ডায়নামিক টাইপিং সমস্যা

জাভাস্ক্রিপ্ট একটি ডায়নামিক টাইপড ভাষা। তার মানে হলো — আপনি ভেরিয়েবলের টাইপ আগে থেকে ঠিক করে দেন না, আর রানটাইমে সেটা নিজে থেকে ঠিক হয়ে যায়। কিন্তু এখানেই সমস্যা।

```javascript
function add(a, b) {
  return a + b
}

console.log(add(10, "20")) // ❌ "1020" (string concatenation)
// আমরা চেয়েছিলাম 30, কিন্তু পেলাম "1020"
```

`add(10, "20")` এখানে `a` হলো number, `b` হলো string। জাভাস্ক্রিপ্ট ভুল বুঝে `10`-কে string বানিয়ে `"10" + "20" = "1020"` করে দিল। কোনো error দিল না, কিন্তু আমাদের intended কাজ হলো না।

### Runtime Error vs Compile Time Error

| Error Type | ব্যাখ্যা |
|---|---|
| **Runtime Error** | প্রোগ্রাম চলাকালীন সময়ে error হয়। ইউজার দেখে। |
| **Compile Time Error** | কোড কম্পাইল হওয়ার সময় error ধরা পড়ে। ডেভেলপার দেখে। |

TypeScript কম্পাইল টাইমেই error ধরে ফেলে — প্রোডাকশনে যাওয়ার আগেই!

### টাইপস্ক্রিপ্ট কিভাবে সমস্যা সমাধান করে?

```typescript
function add(a: number, b: number): number {
  return a + b
}

// add(10, "20") // ❌ Compile Error! Type 'string' is not assignable to parameter of type 'number'
console.log(add(10, 20)) // ✅ 30
```

TypeScript টাইপ যোগ করে। কম্পাইলার আগেই বলে দিবে — "ভাই, এখানে string দিলে হবে না, number দিন।"

---

## 📌 মডিউল ২: ইনস্টলেশন (Installation)

### Step 1: Node.js এবং npm ইনস্টল

প্রথমে [Node.js](https://nodejs.org) ডাউনলোড করে ইনস্টল করুন। npm Node.js এর সাথেই আসে।

```bash
node --version   # Node.js version দেখাবে
npm --version    # npm version দেখাবে
```

### Step 2: TypeScript এবং ts-node ইনস্টল

```bash
npm install -g typescript ts-node
```

- **typescript**: মূল কম্পাইলার (`.ts` → `.js`)
- **ts-node**: সরাসরি TypeScript ফাইল রান করার জন্য (npm run বা node দিয়ে না চালিয়েই)

### Step 3: VS এক্সটেনশন

- **TypeScript (by Microsoft)** — VS Code বিল্ট-ইন থাকেই, আপডেট রাখুন
- **ESLint** — কোড কোয়ালিটির জন্য
- **Prettier** — কোড ফরম্যাটিং

### Step 4: tsc এবং ts-node কমান্ড

```bash
tsc --version           # TypeScript কম্পাইলার ভার্সন
ts-node --version       # ts-node ভার্সন

tsc --init              # tsconfig.json তৈরি করবে
tsc                     # সব .ts ফাইল কম্পাইল করবে
ts-node file.ts         # সরাসরি .ts ফাইল রান করবে
```

---

## 📌 মডিউল ৩: প্রজেক্ট স্ট্রাকচার (Project Structure)

### ডিরেক্টরি স্ট্রাকচার

```
typescript-course/
├── src/              # আপনার .ts ফাইল এখানে রাখুন
│   └── index.ts
├── dist/             # কম্পাইল হওয়া .js ফাইল এখানে যাবে
│   └── index.js
├── package.json
├── tsconfig.json
└── node_modules/
```

### tsconfig.json — মূল কনফিগারেশন ফাইল

`tsc --init` দিলে এই ফাইল জেনারেট হয়। নিচে গুরুত্বপূর্ণ অপশনগুলো ব্যাখ্যা করা হলো:

```json
{
  "compilerOptions": {
    "rootDir": "./src",           // আপনার TypeScript ফাইল কোথায়?
    "outDir": "./dist",           // কম্পাইল হওয়া ফাইল কোথায় যাবে?
    "target": "ES2020",           // কোন JS ভার্সনে কম্পাইল হবে?
    "strict": true,               // সকল strict চেক অন (recommended)
    "module": "commonjs",         // কোন module system? (Node.js → commonjs)
    "moduleResolution": "node",   // কিভাবে module resolve করবে?
    "sourceMap": true,            // ডিবাগিং এ সাহায্য করে (.map file)
    "noImplicitAny": true,        // implicit any থাকলে error দেখাবে
    "include": ["src/**/*"],      // কোন ফাইল কম্পাইল করবে?
    "exclude": ["node_modules"]   // কোন ফাইল বাদ দিবে?
  }
}
```

> **মনে রাখার টিপস:** প্রতিটি অপশন মুখস্থ করার দরকার নেই। বুঝুন — `rootDir` = ইনপুট, `outDir` = আউটপুট, `target` = কোন JS এ কনভার্ট হবে, `strict` = কঠোরতা। এতটুকুই যথেষ্ট শুরুতে।

---

## 📌 মডিউল ৪: প্রিমিটিভ টাইপস (Primitive Types)

TypeScript-এ ৭টি primitive type আছে:

### 1. `string` — টেক্সট সংরক্ষণ করে

```typescript
let name: string = "John"
let message: string = `Hello, ${name}`
```

### 2. `number` — সব সংখ্যা (integer, float, negative সবই)

```typescript
let age: number = 25
let price: number = 99.99
let negative: number = -10
```

### 3. `boolean` — true / false

```typescript
let isActive: boolean = true
let isComplete: boolean = false
```

### 4. `bigint` — খুব বড় সংখ্যার জন্য (ES2020+)

```typescript
let bigNumber: bigint = 9007199254740991n
```

### 5. `symbol` — ইউনিক আইডেন্টিফায়ার

```typescript
let id: symbol = Symbol("uniqueId")
```

### 6. `null` — ইচ্ছাকৃতভাবে খালি

```typescript
let data: null = null
```

### 7. `undefined` — এখনও ডিফাইন করা হয়নি

```typescript
let nothing: undefined = undefined
```

### সবগুলো একসাথে:

```typescript
let username: string = "John"
let age: number = 22
let isAdmin: boolean = false
let big: bigint = 100n
let sym: symbol = Symbol("id")
let n: null = null
let u: undefined = undefined
```

---

## 📌 মডিউল ৫: টাইপ ইনফারেন্স (Type Inference)

TypeScript স্মার্ট — আপনি টাইপ না লিখলেও অনেক সময় নিজেই বুঝে নেয়।

```typescript
let age = 20       // ✅ TypeScript বুঝে গেছে: number
let name = "John"  // ✅ TypeScript বুঝে গেছে: string
let isOk = true    // ✅ TypeScript বুঝে গেছে: boolean
```

এখানে আমরা টাইপ লিখিনি, কিন্তু TypeScript নিজেই ডিডিউস করে নিয়েছে। এটাই **Type Inference**।

### Inference vs Annotation

| বৈশিষ্ট্য | Inference | Annotation |
|---|---|---|
| কি হয় | কম্পাইলার নিজেই টাইপ ঠিক করে | আমরা explicitely টাইপ লিখি |
| কোড | `let age = 20` | `let age: number = 20` |
| কখন ব্যবহার করবেন | ভেরিয়েবল instantiate করার সময় | ফাংশন প্যারামিটার, return type |
| উদাহরণ | `let name = "John"` | `function add(a: number, b: number): number` |

---

## 📌 মডিউল ৬: টাইপ অ্যানোটেশন (Type Annotation)

টাইপ অ্যানোটেশন মানে আমরা নিজে নিজে টাইপ লিখে দেওয়া।

```typescript
let name: string = "John"        // name শুধু string হতে পারবে
let salary: number = 50000       // salary শুধু number হতে পারবে
let isMarried: boolean = false   // isMarried শুধু boolean হতে পারবে
```

টাইপ অ্যানোটেশন ব্যবহার করলে:

```typescript
name = 42        // ❌ Error: Type 'number' is not assignable to type 'string'
salary = "fifty" // ❌ Error: Type 'string' is not assignable to type 'number'
isMarried = 1    // ❌ Error
```

---

## 📌 মডিউল ৭: Any, Unknown, Never, Void

### ⚠️ `any` — বিপজ্জনক! এড়িয়ে চলুন

`any` টাইপ ব্যবহার করলে TypeScript এর সব সুবিধা হারাবেন। যেকোনো কিছু করতে পারবেন — কিন্তু এটাই সমস্যা!

```typescript
let user: any = "hello"
user = 42        // ✅ OK
user = true      // ✅ OK
user()           // ✅ এটাও OK (কিন্তু runtime এ error দিবে!)
console.log(user.name) // ✅ এটাও OK (কিন্তু undefined)
```

`any` ব্যবহার করলে আপনি আবার পুরনো JavaScript-এ ফিরে যাচ্ছেন। **Don't use `any` unless absolutely necessary.**

### ✅ `unknown` — নিরাপদ alternative

`unknown` এর ক্ষেত্রে টাইপ চেক করে তারপর ব্যবহার করতে হবে।

```typescript
let value: unknown = "hello"
// console.log(value.toUpperCase()) // ❌ Error! Object is of type 'unknown'

if (typeof value === "string") {
  console.log(value.toUpperCase()) // ✅ এখন OK, কারণ আমরা চেক করে নিশ্চিত হয়েছি
}
```

`unknown` ব্যবহার করা নিরাপদ কারণ এটি আপনাকে টাইপ চেক করতে বাধ্য করে।

### ❌ `never` — যে ফাংশন কখনো রিটার্ন করে না

```typescript
function throwError(message: string): never {
  throw new Error(message)
  // এই ফাংশন কখনো শেষ হয় না — error throw করায়
}

function infiniteLoop(): never {
  while (true) {
    // infinite loop — কখনো শেষ হবে না
  }
}
```

### 🔄 `void` — যে ফাংশন কিছু রিটার্ন করে না

```typescript
function greet(name: string): void {
  console.log(`Hello, ${name}`)
  // return কিছু নেই — void
}
```

### তুলনা:

| টাইপ | কী বোঝায় | ব্যবহার |
|---|---|---|
| `any` | যেকোনো কিছু | ❌ এড়িয়ে চলুন |
| `unknown` | টাইপ জানি না, চেক করে ব্যবহার করুন | ✅ নিরাপদ |
| `never` | কখনো রিটার্ন হবে না | ফাংশন যে error throw করে বা infinite loop |
| `void` | কিছু রিটার্ন করে না | ফাংশন যার কোনো return value নেই |

---

## ✍️ প্র্যাকটিস: ৩০টি ছোট প্রোগ্রাম

নিচের প্রতিটি কাজ `day-1/src/practice.ts` ফাইলে করুন:

### String (১-৫)
1. একটি `string` টাইপ ভেরিয়েবল ডিক্লেয়ার করুন এবং আপনার নাম দিন
2. একটি `string` টাইপ ভেরিয়েবলে টেমপ্লেট লিটারেল (` backtick `) ব্যবহার করুন
3. `toUpperCase()` মেথড ব্যবহার করুন
4. `toLowerCase()` মেথড ব্যবহার করুন
5. `.length` প্রপার্টি ব্যবহার করে স্ট্রিংয়ের দৈর্ঘ্য বের করুন

### Number (৬-১০)
6. একটি `number` টাইপ ভেরিয়েবলে দশমিক সংখ্যা রাখুন (যেমন: ৩.১৪১৬)
7. দুটি সংখ্যা যোগ, বিয়োগ, গুণ, ভাগ করুন
8. টাইপ ইনফারেন্স ব্যবহার করে একটি সংখ্যা ভেরিয়েবল তৈরি করুন
9. NaN চেক করুন (যেমন: `isNaN()`)
10. টাইপ অ্যানোটেশন দিয়ে সংখ্যা ডিক্লেয়ার করুন

### Boolean (১১-১৫)
11. একটি `boolean` ভেরিয়েবল ডিক্লেয়ার করুন
12. একটি শর্ত (condition) চেক করে boolean রিটার্ন করুন
13. `&&`, `||`, `!` অপারেটর ব্যবহার করুন
14. টাইপ ইনফারেন্স দিয়ে boolean তৈরি করুন
15. টাইপ অ্যানোটেশন দিয়ে boolean ডিক্লেয়ার করুন

### Bigint & Symbol (১৬-২০)
16. একটি `bigint` ভেরিয়েবল ডিক্লেয়ার করুন (প্রান্তে `n` দিয়ে)
17. দুটি bigint যোগ করুন
18. একটি `symbol` ভেরিয়েবল তৈরি করুন
19. দুটি symbol তুলনা করুন (তারা কি সমান?)
20. symbol এর description বের করুন

### Null & Undefined (২১-২৫)
21. একটি `null` ভেরিয়েবল ডিক্লেয়ার করুন
22. একটি `undefined` ভেরিয়েবল ডিক্লেয়ার করুন
23. null এবং undefined এর মধ্যে পার্থক্য console.log করুন
24. চেক করুন একটি ভেরিয়েবল null কিনা
25. চেক করুন একটি ভেরিয়েবল undefined কিনা

### Any, Unknown, Never, Void (২৬-৩০)
26. একটি `any` ভেরিয়েবল ব্যবহার করুন (এবং দেখুন কেন এটি বিপজ্জনক)
27. একটি `unknown` ভেরিয়েবল ব্যবহার করুন এবং typeof চেক করে তার মান ব্যবহার করুন
28. একটি `void` ফাংশন তৈরি করুন
29. একটি `never` ফাংশন তৈরি করুন
30. `any` এবং `unknown` এর মধ্যে পার্থক্য দেখান

---

## ❓ ইন্টারভিউ প্রশ্ন ও উত্তর (বাংলায়)

### 1️⃣ `any`, `unknown`, `never`, `void` এর মধ্যে পার্থক্য কী?

| টাইপ | ব্যাখ্যা |
|---|---|
| `any` | টাইপ চেকিং বন্ধ করে দেয়। যেকোনো অপারেশন অনুমোদিত। **বিপজ্জনক।** |
| `unknown` | টাইপ জানা নেই, কিন্তু ব্যবহারের আগে চেক করতে হবে। **নিরাপদ।** |
| `never` | যে ফাংশন কখনো রিটার্ন করে না (error throw বা infinite loop)। |
| `void` | যে ফাংশন কিছু রিটার্ন করে না। (return undefined হয় implicitly) |

```typescript
let a: any = "text"
a = 42        // ✅ OK
a.trim()      // ✅ এটা runtime এ crash করবে কিন্তু compile time এ error নেই!

let u: unknown = "text"
// u.trim()   // ❌ Compile Error! আগে চেক করতে হবে
if (typeof u === "string") u.trim() // ✅

function err(): never { throw new Error("!") }
function log(): void { console.log("hello") }
```

### 2️⃣ টাইপ ইনফারেন্স (Type Inference) কী?

TypeScript যখন নিজে থেকে ভেরিয়েবলের টাইপ বুঝে নেয়, তাকে টাইপ ইনফারেন্স বলে।

```typescript
let age = 25          // TypeScript নিজেই বুঝল: number
let name = "Rahim"    // TypeScript নিজেই বুঝল: string
```

আপনি টাইপ না লিখলেও TypeScript ভ্যালু দেখে টাইপ ঠিক করে নেয়। এটি আপনার টাইপ লেখার ঝামেলা কমায় কিন্তু টাইপ সেফটিও রাখে।

### 3️⃣ কেন TypeScript ব্যবহার করবেন JavaScript-এর বদলে?

1. **টাইপ সেফটি** — কম্পাইল টাইমে error ধরা পড়ে, প্রোডাকশনে না
2. **বেটার ডকুমেন্টেশন** — টাইপই ডকুমেন্টেশন
3. **বেটার ডিবাগিং** — error আগেই দেখায়
4. **ইনটেলিসেন্স** — VS Code এ বেটার autocomplete
5. **বেটার রিফ্যাক্টরিং** — টাইপ পরিবর্তন করলে সব জায়গায় error দেখায়
6. **প্রফেশনাল প্রজেক্ট** — বড় কোম্পানিগুলো TypeScript ব্যবহার করে

### 4️⃣ `tsconfig.json` কী?

এটি TypeScript প্রজেক্টের কনফিগারেশন ফাইল। এতে নির্ধারণ করা হয়:
- কোন ফাইল কম্পাইল হবে (`include`, `exclude`)
- কোথায় আউটপুট ফাইল যাবে (`outDir`, `rootDir`)
- কোন JS ভার্সনে কনভার্ট হবে (`target`)
- কতটা কঠোর হবে (`strict`, `noImplicitAny`)

`tsc --init` কমান্ড দিয়ে তৈরি করা যায়।

### 5️⃣ Strict Mode কী?

`tsconfig.json`-এ `"strict": true` দিলে TypeScript আরও কঠোর হয়:

```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

Strict mode চালু করলে যা যা হয়:
- `noImplicitAny` — implicit any থাকলে error
- `strictNullChecks` — null/undefined চেক বাধ্যতামূলক
- `strictFunctionTypes` — ফাংশন প্যারামিটার টাইপ চেকিং কঠোর হয়
- `alwaysStrict` — সব JS ফাইলে `"use strict"` যোগ করে

> **পরামর্শ:** সব সময় `strict: true` রাখুন। এতে বেশি error আগেই ধরা পড়ে এবং কোড কোয়ালিটি ভালো হয়।

---

## 🚀 মিনি প্রোজেক্ট: স্টুডেন্ট ম্যানেজমেন্ট সিস্টেম

একটি ছোট প্রজেক্ট যেখানে আমরা Student এর তথ্য টাইপ সহ সংরক্ষণ করব।

ফাইল: `day-1/src/student-management.ts`

```typescript
// Student Management System
interface Student {
  name: string
  roll: number
  cgpa: number
  isPassed: boolean
}

const student1: Student = {
  name: "Rahim",
  roll: 101,
  cgpa: 3.75,
  isPassed: true
}

const student2: Student = {
  name: "Karim",
  roll: 102,
  cgpa: 2.50,
  isPassed: true
}

const students: Student[] = [student1, student2]

console.log("Student List:", students)
students.forEach(s => {
  console.log(`${s.name} - CGPA: ${s.cgpa} - ${s.isPassed ? "Passed ✅" : "Failed ❌"}`)
})
```

### চ্যালেঞ্জ:
1. আরও ৩ জন স্টুডেন্ট যোগ করুন
2. যে সব স্টুডেন্ট পাশ করেছে (cgpa >= 2.00) শুধু তাদের দেখান
3. সিজিপিএ অনুযায়ী স্টুডেন্টদের সর্ট করুন

---

> 🎉 **দিন ১ শেষ!** আপনি এখন TypeScript-এর বেসিক টাইপ, কনফিগারেশন, এবং ব্যবহার সম্পর্কে জানেন। পরের দিনে আমরা Array, Tuple, Enum, Union, এবং Intersection টাইপ নিয়ে শিখব।
