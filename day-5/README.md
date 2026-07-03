# Day 5: TypeScript Generics ও Utility Types 🎯

## সূচিপত্র
1. [Generics Introduction](#generics-introduction)
2. [Generic Function](#generic-function)
3. [Generic Class](#generic-class)
4. [Generic Interface](#generic-interface)
5. [Generic Constraints](#generic-constraints)
6. [keyof Operator](#keyof-operator)
7. [typeof Operator (type context)](#typeof-operator-type-context)
8. [Indexed Access Types](#indexed-access-types)
9. [Utility Types](#utility-types)
10. [✍️ Practice Tasks](#️-practice-tasks)
11. [❓ Interview Questions](#-interview-questions)
12. [🚀 Mini Project: Todo API Type System](#-mini-project-todo-api-type-system)

---

## Generics Introduction

### কেন Generics দরকার?

Generics ছাড়া আমরা প্রতিটি type-এর জন্য আলাদা function লিখতাম:

```typescript
// Generics ছাড়া — repetitive code
function identityNumber(arg: number): number { return arg }
function identityString(arg: string): string { return arg }
// প্রতিটি new type-এর জন্য নতুন function!
```

Generics ব্যবহার করলে একটি function সব type-এর সাথে কাজ করে, কিন্তু type safety বজায় থাকে:

```typescript
function identity<T>(arg: T): T {
  return arg
}

identity<string>("hello") // ✅
identity<number>(42)      // ✅
// identity<number>("hello") // ❌ TypeScript error!
```

**Generics-এর ৩টি বড় সুবিধা:**
1. **Reusability** — একবার লিখো, সব type-এ ব্যবহার করো
2. **Type Safety** — compile-time-এ type check হয়
3. **Abstraction** — implementation type-নির্ভরশীল নয়

> **TypeScript-এ Generics হলো এমন একটি টুল যা আপনাকে type-safe way-তে reusable component লিখতে সাহায্য করে। এটি "type variable" ব্যবহার করে, যা runtime-এ concrete type-এ পরিণত হয়।**

---

## Generic Function

### Single Type Parameter `<T>`

`<T>` হলো একটি type variable — এটি function call-এর সময় concrete type ধারণ করে।

```typescript
function identity<T>(arg: T): T {
  return arg
}

// Explicit type
console.log(identity<string>("hello")) // "hello"

// Type inference — TypeScript নিজেই বুঝে নেয়
console.log(identity(42)) // 42

// Generic Arrow Function
const identity = <T>(arg: T): T => arg
```

### Multiple Type Parameters `<T, U>`

একাধিক type parameter ব্যবহার করে ভিন্ন ভিন্ন type-এর argument নেওয়া যায়:

```typescript
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second]
}

console.log(pair<string, number>("age", 25))
// Type inference works too:
console.log(pair("name", "Rahim")) // [string, string]
console.log(pair(true, 100))       // [boolean, number]
```

### Generic Function with Array

```typescript
function getFirst<T>(arr: T[]): T {
  return arr[0]
}

const num = getFirst([1, 2, 3])    // number
const str = getFirst(["a", "b"])  // string
```

---

## Generic Class

Generic class-এর instance তৈরি করার সময় type parameter পাস করা হয়।

```typescript
class Box<T> {
  constructor(private content: T) {}

  getContent(): T {
    return this.content
  }

  setContent(content: T): void {
    this.content = content
  }
}

const stringBox = new Box<string>("books")
stringBox.getContent() // type: string

const numberBox = new Box<number>(100)
numberBox.getContent() // type: number
// numberBox.setContent("hello") // ❌ Error — number expected
```

**ব্যবহারিক উদাহরণ:**

```typescript
class Stack<T> {
  private items: T[] = []

  push(item: T): void {
    this.items.push(item)
  }

  pop(): T | undefined {
    return this.items.pop()
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1]
  }

  get size(): number {
    return this.items.length
  }
}

const numStack = new Stack<number>()
numStack.push(1)
numStack.push(2)
console.log(numStack.pop()) // 2
```

---

## Generic Interface

Generic interface বিভিন্ন type-এর জন্য consistent contract তৈরি করতে সাহায্য করে।

```typescript
interface Repository<T> {
  getAll(): T[]
  getById(id: number): T | undefined
  create(item: T): T
  update(id: number, item: T): T | undefined
  delete(id: number): boolean
}
```

**Implement করার সময় concrete type দাও:**

```typescript
interface User {
  id: number
  name: string
}

class UserRepository implements Repository<User> {
  private users: User[] = []

  getAll(): User[] {
    return this.users
  }

  getById(id: number): User | undefined {
    return this.users.find(u => u.id === id)
  }

  create(item: User): User {
    this.users.push(item)
    return item
  }

  update(id: number, item: User): User | undefined {
    const i = this.users.findIndex(u => u.id === id)
    if (i !== -1) {
      this.users[i] = item
      return this.users[i]
    }
    return undefined
  }

  delete(id: number): boolean {
    const i = this.users.findIndex(u => u.id === id)
    if (i !== -1) {
      this.users.splice(i, 1)
      return true
    }
    return false
  }
}
```

**Generic interface function-এও ব্যবহার করা যায়:**

```typescript
async function fetchData<T>(url: string): Promise<T> {
  const res = await fetch(url)
  return res.json()
}

// ব্যবহার:
interface User { name: string }
const user = await fetchData<User>("/api/user/1")
```

---

## Generic Constraints

কখনও কখনও আমরা type parameter-এ কিছু restriction দিতে চাই। `<T extends Constraint>` syntax ব্যবহার করি।

```typescript
interface HasLength {
  length: number
}

// শুধু সেই types যাদের .length property আছে
function logLength<T extends HasLength>(arg: T): number {
  console.log(arg.length)
  return arg.length
}

logLength("hello")       // ✅ string has length: 5
logLength([1, 2, 3])    // ✅ array has length: 3
// logLength(42)         // ❌ Error! number has no length
// logLength(true)       // ❌ Error! boolean has no length
```

**Another example — keyof constraint:**

```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user = { name: "Rahim", age: 25 }
getProperty(user, "name") // ✅ "Rahim"
getProperty(user, "age")  // ✅ 25
// getProperty(user, "email") // ❌ Error! "email" নেই User-এ
```

**Interface-এ extends ব্যবহার করে constraint:**

```typescript
interface Identifiable {
  id: number
}

class Repository<T extends Identifiable> {
  // T-এর সবসময় id: number থাকবেই
  findById(items: T[], id: number): T | undefined {
    return items.find(item => item.id === id)
  }
}
```

---

## keyof Operator

`keyof` একটি type operator যা একটি object type-এর সব keys-এর union type তৈরি করে।

```typescript
interface User {
  name: string
  age: number
  email: string
}

type UserKeys = keyof User
// Result: "name" | "age" | "email"
```

### keyof দিয়ে type-safe property access

```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user: User = { name: "Rahim", age: 25, email: "r@e.com" }
getProperty(user, "name")  // ✅ return type: string
getProperty(user, "age")   // ✅ return type: number
// getProperty(user, "salary") // ❌ Error!
```

### keyof with index signature

```typescript
interface Dictionary {
  [key: string]: unknown
}

type DictKeys = keyof Dictionary
// string | number

// Reason: JavaScript objects always convert numeric keys to strings
```

### Practical use case — form validation

```typescript
interface UserForm {
  username: string
  password: string
  email: string
}

function validateField(form: UserForm, field: keyof UserForm): boolean {
  return form[field] !== undefined && form[field] !== ""
}

validateField({ username: "rahim", password: "123", email: "r@e.com" }, "username") // ✅
// validateField({...}, "invalid") // ❌ Error
```

---

## typeof Operator (type context)

`typeof` runtime-এ value-এর type জানতে ব্যবহার হয়। কিন্তু TypeScript-এ **type context**-এ `typeof` ব্যবহার করে value থেকে type বের করা যায়।

```typescript
const person = { name: "Alice", age: 30 }
type PersonType = typeof person
// { name: string; age: number }

const greeting = "hello"
type GreetingType = typeof greeting
// string

const numbers = [1, 2, 3]
type NumbersType = typeof numbers
// number[]
```

### Real-world use case — function থেকে type

```typescript
function createUser() {
  return { id: 1, name: "Rahim", age: 25 }
}

type CreateUserReturn = ReturnType<typeof createUser>
// { id: number; name: string; age: number }

// অথবা সরাসরি:
type User = typeof createUser extends (...args: any[]) => infer R ? R : never
```

### typeof with class

```typescript
class Car {
  brand: string = "Toyota"
  start() {}
}

type CarType = typeof Car
// typeof Car — this is the constructor type, not instance type!
// Use InstanceType<typeof Car> for instance type
```

---

## Indexed Access Types

Indexed access type object type-এর specific property-র type বের করে। Syntax: `Type["key"]`

```typescript
interface User {
  name: string
  age: number
  email: string
}

type UserNameType = User["name"]
// string

type UserValueTypes = User["name" | "age"]
// string | number

type AllValues = User[keyof User]
// string | number
```

### Nested indexed access

```typescript
interface Company {
  name: string
  address: {
    street: string
    city: string
    zip: string
  }
}

type AddressType = Company["address"]
// { street: string; city: string; zip: string }

type CityType = Company["address"]["city"]
// string
```

### Dynamic key access

```typescript
function getPropertyValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const val = getPropertyValue({ name: "Rahim", age: 25 }, "name")
// val-এর type: string
```

### With union types

```typescript
type EventData = {
  click: { x: number; y: number }
  focus: { element: string }
  scroll: { position: number }
}

type ClickData = EventData["click"]
// { x: number; y: number }

type AllEventData = EventData[keyof EventData]
// { x: number; y: number } | { element: string } | { position: number }
```

---

## Utility Types

TypeScript-এ কিছু built-in utility type আছে যা common type transformations খুব সহজে করে দেয়।

### Partial\<T\>

Object-এর **সব property optional** করে দেয়।

```typescript
interface User {
  id: number
  name: string
  email: string
}

// সব fields optional
const partialUser: Partial<User> = { name: "Rahim" }
// ✅ valid — বাকি fields undefined
```

**Use case:** `update` function-এ শুধু specific fields পাঠানো।

```typescript
function updateUser(id: number, updates: Partial<User>) {
  // শুধু যেসব field পাঠানো হয়েছে সেগুলো update করো
}
```

### Required\<T\>

Object-এর **সব property required** করে দেয় (optional থাকলে বাধ্যতামূলক)।

```typescript
interface Config {
  apiUrl?: string
  timeout?: number
  retry?: boolean
}

// সব fields এখন required
type StrictConfig = Required<Config>
// { apiUrl: string; timeout: number; retry: boolean }

function loadApp(config: Required<Config>) {
  // সব fields থাকবেই — safe access
}
```

### Readonly\<T\>

Object-এর **সব property readonly** করে দেয় — reassign করা যাবে না।

```typescript
interface User {
  id: number
  name: string
}

const user: Readonly<User> = { id: 1, name: "Rahim" }
// user.name = "Karim" // ❌ Cannot assign to readonly property
```

**Use case:** API থেকে আসা data যা পরিবর্তন করা উচিত নয়।

```typescript
async function fetchUser(id: number): Promise<Readonly<User>> {
  const res = await fetch(`/api/users/${id}`)
  return res.json()
  // return value read-only — accidentally change করা যাবে না
}
```

### Pick\<T, K\>

Object থেকে **নির্দিষ্ট properties নিয়ে নতুন type** তৈরি করে।

```typescript
interface User {
  id: number
  name: string
  email: string
  age: number
  isActive: boolean
}

type UserPreview = Pick<User, "id" | "name" | "email">
// { id: number; name: string; email: string }

const preview: UserPreview = { id: 1, name: "Rahim", email: "r@e.com" }
```

### Omit\<T, K\>

Object থেকে **নির্দিষ্ট properties বাদ দিয়ে নতুন type** তৈরি করে। Pick-এর উল্টো।

```typescript
type UserWithoutSensitive = Omit<User, "email" | "isActive">
// { id: number; name: string; age: number }

const safe: UserWithoutSensitive = { id: 1, name: "Rahim", age: 25 }
```

**Kiedy Pick, kiedy Omit?**
- Pick ব্যবহার করো যখন কয়েকটা property চাও (whitelist)
- Omit ব্যবহার করো যখন কয়েকটা property বাদ দিতে চাও (blacklist)

### Record\<K, T\>

**Key-value pair type** তৈরি করে। সব keys একই type এবং সব values একই type।

```typescript
type UserMap = Record<string, User>
const usersMap: UserMap = {
  "user-1": { id: 1, name: "Rahim", email: "r@e.com", age: 25, isActive: true }
}

// Specific keys দিয়েও use করা যায়:
type PageRoutes = Record<"home" | "about" | "contact", string>
const routes: PageRoutes = {
  home: "/",
  about: "/about",
  contact: "/contact"
}
```

### Exclude\<T, U\>

Union type থেকে **specific types বাদ দেয়**।

```typescript
type Status = "active" | "inactive" | "banned"
type ActiveStatus = Exclude<Status, "banned">
// "active" | "inactive"

type T = Exclude<string | number | boolean, boolean>
// string | number
```

### Extract\<T, U\>

Union type থেকে **common types বের করে** (intersection). Exclude-এর উল্টো।

```typescript
type A = string | number | boolean
type B = number | boolean | symbol
type Common = Extract<A, B>
// number | boolean
```

### Awaited\<T\>

Promise-কে **unwrap** করে inner type বের করে।

```typescript
type PromiseType = Promise<string>
type Unwrapped = Awaited<PromiseType>
// string

// Nested promise-ও unwrap করে:
type Nested = Awaited<Promise<Promise<number>>>
// number
```

**Use case:** async function-এর return type বের করা।

```typescript
async function fetchData(): Promise<User> {
  return { id: 1, name: "Rahim", email: "r@e.com" }
}

type DataType = Awaited<ReturnType<typeof fetchData>>
// User
```

### ReturnType\<T\>

Function-এর **return type বের করে**।

```typescript
function createUser() {
  return { id: 1, name: "Rahim", age: 25 }
}

type CreateUserReturn = ReturnType<typeof createUser>
// { id: number; name: string; age: number }
```

### Parameters\<T\>

Function-এর **parameter types tuple আকারে বের করে**।

```typescript
function updateUser(id: number, data: { name?: string; age?: number }): void {}
type UpdateUserParams = Parameters<typeof updateUser>
// [id: number, data: { name?: string; age?: number }]
```

### InstanceType\<T\>

Class-এর **instance type বের করে** (constructor type থেকে)।

```typescript
class Car {
  brand: string = "Toyota"
  start() { return "Vroom" }
}

type CarInstance = InstanceType<typeof Car>
// Car (the instance type)
```

### Utility Types Comparison Table

| Utility Type | Input | Output | বাংলা |
|---|---|---|---|
| `Partial<T>` | Object | সব optional | আংশিক |
| `Required<T>` | Object | সব required | বাধ্যতামূলক |
| `Readonly<T>` | Object | সব readonly | শুধু-পাঠ্য |
| `Pick<T, K>` | Object | নির্দিষ্ট keys | বেছে নাও |
| `Omit<T, K>` | Object | বাদ দেওয়া keys | বাদ দাও |
| `Record<K, T>` | K = keys, T = type | Key-value pair | ম্যাপিং |
| `Exclude<T, U>` | Union | বাদ দেওয়া union | বর্জন |
| `Extract<T, U>` | Union | সাধারণ union | নির্যাস |
| `Awaited<T>` | Promise<T> | Unwrapped type | প্রতীক্ষিত |
| `ReturnType<T>` | Function | Return type | ফেরতের type |
| `Parameters<T>` | Function | Parameter types | প্যারামিটার |
| `InstanceType<T>` | Constructor | Instance type | instance-এর type |

---

## ✍️ Practice Tasks

### Task 1: Generic API Response

```typescript
// Step 1: ApiResponse<T> interface তৈরি করো
// Step 2: success, message, data fields দাও
// Step 3: বিভিন্ন data type-এর জন্য use করো (User, Product, etc.)
```

**Solution hint:**
```typescript
interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  timestamp: Date
}

interface User { id: number; name: string }
const res: ApiResponse<User> = {
  success: true,
  message: "User found",
  data: { id: 1, name: "Rahim" },
  timestamp: new Date()
}
```

### Task 2: Generic Pagination

```typescript
// Step 1: PaginatedResponse<T> interface তৈরি করো
// Step 2: items, total, page, limit, totalPages fields দাও
// Step 3: hasNext, hasPrev দাও
// Step 4: বিভিন্ন type-এর জন্য paginated response তৈরি করো
```

**Solution hint:**
```typescript
interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

const users: PaginatedResponse<User> = {
  items: [{ id: 1, name: "Rahim" }, { id: 2, name: "Karim" }],
  total: 2,
  page: 1,
  limit: 10,
  totalPages: 1,
  hasNext: false,
  hasPrev: false
}
```

### Task 3: Generic Repository

```typescript
// Step 1: Identifiable interface তৈরি করো (id: number)
// Step 2: GenericRepository<T extends Identifiable> class তৈরি করো
// Step 3: CRUD methods implement করো
// Step 4: Partial<T> দিয়ে update করো
```

**Solution: `src/generic-repository.ts` file দেখো**

---

## ❓ Interview Questions

### 1. Generics কী এবং কেন ব্যবহার করেন?

**Generics** হলো TypeScript-এর একটি ফিচার যা type-safe reusable code লেখার সুযোগ দেয়। Generics ব্যবহার না করলে আমরা `any` ব্যবহার করতাম, যা type safety নষ্ট করে।

**কারণসমূহ:**
- **Reusability:** একই function/class বিভিন্ন type-এর সাথে কাজ করে
- **Type Safety:** compile-time-এ type checking হয়
- **Abstraction:** type-নির্ভর logic আলাদা করা যায়
- **Developer Experience:** autocomplete এবং intellisense কাজ করে

```typescript
// Without Generics
function identity(arg: any): any { return arg } // ❌ type safety নাই

// With Generics
function identity<T>(arg: T): T { return arg } // ✅ type-safe
```

### 2. keyof Operator কী?

`keyof` একটি type operator যা একটি object type-এর সব public property keys-এর union type তৈরি করে।

```typescript
interface User {
  name: string
  age: number
}

type K = keyof User // "name" | "age"
```

**ব্যবহার:**
- Type-safe property access (`getProperty<T, K extends keyof T>`)
- Dynamic form validation
- Enum-like type constraints

### 3. typeof Operator (type context) কী?

`typeof` runtime-এ value-এর type জানতে ব্যবহার হয়। কিন্তু TypeScript-এর **type annotation**-এ `typeof` ব্যবহার করলে সেটি value থেকে type বের করে।

```typescript
const person = { name: "Alice", age: 30 }
type PersonType = typeof person
// { name: string; age: number }
```

**মনে রাখবেন:**
- `typeof person` (runtime) → `"object"`
- `type T = typeof person` (type context) → `{ name: string; age: number }`

### 4. পাঁচটি Utility Type উদাহরণ সহ ব্যাখ্যা করুন।

**Partial\<T\>:** সব property optional করে।
```typescript
interface User { id: number; name: string }
const u: Partial<User> = { name: "Rahim" } // ✅ id optional
```

**Required\<T\>:** সব property required করে।
```typescript
interface Config { url?: string }
const c: Required<Config> = { url: "/api" } // ✅ এখন required
```

**Readonly\<T\>:** সব property readonly করে।
```typescript
const u: Readonly<User> = { id: 1, name: "Rahim" }
// u.id = 2 // ❌ Error
```

**Pick\<T, K\>:** নির্দিষ্ট properties নেয়।
```typescript
type Preview = Pick<User, "id" | "name">
```

**Omit\<T, K\>:** নির্দিষ্ট properties বাদ দেয়।
```typescript
type Safe = Omit<User, "email">
```

### 5. Generic Constraints কেন প্রয়োজন?

Generic Constraints ব্যবহার করার কারণ হলো type parameter-এ কিছু restriction দেওয়া। সব type-ই generic function-এর জন্য উপযুক্ত নয়।

```typescript
// Constraint ছাড়া:
function logLength<T>(arg: T): number {
  // return arg.length // ❌ Error! T-তে .length নাও থাকতে পারে
}

// Constraint সহ:
interface HasLength { length: number }
function logLength<T extends HasLength>(arg: T): number {
  return arg.length // ✅ safe — length থাকবেই
}

logLength("hello")   // ✅
logLength([1, 2, 3]) // ✅
// logLength(42)     // ❌ Error
```

**কেন দরকার:**
1. Type safety নিশ্চিত করতে
2. Compile-time error ধরতে
3. নির্দিষ্ট operations-এর availability নিশ্চিত করতে
4. Better developer experience (autocomplete)

---

## 🚀 Mini Project: Todo API Type System

একটি Todo API-র জন্য complete type system তৈরি করো। `src/todo-api-types.ts` file দেখো।

### Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Todo API Type System                  │
├─────────────────────────────────────────────────────────┤
│  Entity:        Todo                                    │
│  DTOs:          CreateTodoDTO, UpdateTodoDTO            │
│  Generics:      ApiResponse<T>, PaginatedResponse<T>    │
│  Repository:    IRepository<T>                          │
│  Service:       TodoService                             │
└─────────────────────────────────────────────────────────┘
```

### Key Concepts Applied

| Concept | Used In |
|---|---|
| Generic Interface | `ApiResponse<T>`, `PaginatedResponse<T>`, `IRepository<T>` |
| Generic Constraint | `IRepository<T extends { id: number }>` |
| Partial\<T\> | `UpdateTodoDTO extends Partial<CreateTodoDTO>` |
| Omit\<T\> | `Omit<T, "id" \| "createdAt">` in repository |
| keyof | Type-safe property access |
| Utility Types | Partial, Omit, Pick |

### What You Learned Today

✅ Generics: Reusable, type-safe code
✅ Generic Functions, Classes, Interfaces
✅ Generic Constraints (`extends`)
✅ keyof, typeof, Indexed Access Types
✅ সব Utility Types (Partial, Required, Readonly, Pick, Omit, Record, Exclude, Extract, Awaited, ReturnType, Parameters, InstanceType)
✅ Real-world project: Todo API Type System

---

**🎯 Day 5 Complete! এখন আপনি TypeScript-এর Generics এবং Utility Types-এ দক্ষ!**
