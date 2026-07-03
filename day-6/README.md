# Day 6: মডিউল, টাইপ গার্ড, এনাম ও অন্যান্য প্রফেশনাল TypeScript কনসেপ্ট

## সূচিপত্র

1. [মডিউল (Modules)](#মডিউল-modules)
2. [নেমস্পেস (Namespace - ঐতিহাসিক)](#নেমস্পেস-namespace---ঐতিহাসিক)
3. [টাইপ অ্যাসারশন (Type Assertions)](#টাইপ-অ্যাসারশন-type-assertions)
4. [টাইপ গার্ড (Type Guards)](#টাইপ-গার্ড-type-guards)
5. [অপশনাল চেইনিং (Optional Chaining)](#অপশনাল-চেইনিং-optional-chaining)
6. [নালিশ কোয়ালেসিং (Nullish Coalescing)](#নালিশ-কোয়ালেসিং-nullish-coalescing)
7. [নন-নাল অ্যাসারশন (Non-Null Assertion)](#নন-নাল-অ্যাসারশন-non-null-assertion)
8. [এনাম (Enums)](#এনাম-enums)
9. [টেমপ্লেট লিটারেল টাইপ (Template Literal Types)](#টেমপ্লেট-লিটারেল-টাইপ-template-literal-types)
10. [ডিক্লেয়ারেশন ফাইল (Declaration Files)](#ডিক্লেয়ারেশন-ফাইল-declaration-files)
11. [প্র্যাকটিস](#প্র্যাকটিস)
12. [ইন্টারভিউ প্রশ্ন ও উত্তর](#ইন্টারভিউ-প্রশ্ন-ও-উত্তর)
13. [মিনি প্রজেক্ট: ই-কমার্স টাইপ সিস্টেম](#মিনি-প্রজেক্ট-ই-কমার্স-টাইপ-সিস্টেম)

---

## মডিউল (Modules)

মডিউল হচ্ছে TypeScript-এর কোড অর্গানাইজ করার আধুনিক পদ্ধতি। প্রতিটি ফাইলই একটি মডিউল যখন সে `export` বা `import` ব্যবহার করে।

### Named Export

```typescript
// user.ts
export interface User {
  id: number
  name: string
}

export function createUser(name: string): User {
  return { id: Date.now(), name }
}

export const DEFAULT_ROLE = "viewer"
```

### Named Import

```typescript
// app.ts
import { User, createUser } from "./user"

const user = createUser("Rahim")
```

### Import *

```typescript
import * as UserModule from "./user"

UserModule.createUser("Karim")
```

### Default Export

```typescript
// logger.ts
export default class Logger {
  log(message: string) {
    console.log(message)
  }
}
```

### Default Import

```typescript
import Logger from "./logger"

const logger = new Logger()
logger.log("Hello")
```

### Named vs Default Export — কখন কী ব্যবহার করবেন?

| Named Export | Default Export |
|---|---|
| এক মডিউলে একাধিক export | এক মডিউলে একটিমাত্র export |
| ইম্পোর্ট করার সময় { } প্রয়োজন | { } ছাড়া ইম্পোর্ট করা যায় |
| রিফ্যাক্টরিং সহজ | নাম পরিবর্তন করে ইম্পোর্ট করা যায় |
| ট্রি-শেকিং ফ্রেন্ডলি | ট্রি-শেকিং কিছুটা সমস্যা হতে পারে |

### Re-export

```typescript
export { User as UserType } from "./user"
export * from "./types"
```

---

## নেমস্পেস (Namespace - ঐতিহাসিক)

নেমস্পেস ছিল TypeScript-এর পুরনো মডিউল সিস্টেম। এখন এটি ব্যবহার করা হয় না।

```typescript
namespace MyNamespace {
  export interface User {
    id: number
    name: string
  }

  export function greet(name: string): string {
    return `Hello, ${name}`
  }
}

// ব্যবহার
const user: MyNamespace.User = { id: 1, name: "Rahim" }
console.log(MyNamespace.greet("Rahim"))
```

### কেন নেমস্পেস আর ব্যবহার করা হয় না?

| কারণ | ব্যাখ্যা |
|---|---|
| **ES6 Modules** | ECMAScript 2015 থেকে অফিসিয়াল মডিউল সিস্টেম চলে এসেছে |
| **ট্রি-শেকিং** | নেমস্পেস ট্রি-শেকিং সাপোর্ট করে না |
| **বান্ডলার কম্প্যাটিবিলিটি** | Webpack, Rollup, Vite ইত্যাদি ES modules-এর সাথে ভালো কাজ করে |
| **স্কোপিং** | মডিউল ফাইল লেভেলে স্কোপিং দেয়, নেমস্পেস গ্লোবাল |

**নিয়ম:** আধুনিক TypeScript-এ সবসময় `import`/`export` ব্যবহার করুন। নেমস্পেস শুধু পুরনো প্রজেক্ট বা `.d.ts` ফাইলে দেখতে পাবেন।

---

## টাইপ অ্যাসারশন (Type Assertions)

টাইপ অ্যাসারশন হচ্ছে TypeScript-কে বলা "আমি তোমার চেয়ে ভালো জানি এই ভ্যারিয়েবলের টাইপ কী।"

### সিনট্যাক্স

```typescript
// Method 1: as syntax (সবার জন্য recommended)
let someValue: unknown = "this is a string"
let strLength = (someValue as string).length

// Method 2: angle bracket syntax (JSX-এ কাজ করে না)
// let strLength2 = (<string>someValue).length
```

### কখন ব্যবহার করবেন?

1. **DOM ম্যানিপুলেশন**

```typescript
const input = document.getElementById("email") as HTMLInputElement
input.value = "user@example.com"
```

2. **API রেসপন্স**

```typescript
const response = await fetch("/api/user")
const data = await response.json() as User
```

3. **ইউনিয়ন টাইপ narrowed করা**

```typescript
function process(event: MouseEvent | KeyboardEvent) {
  const mouseEvent = event as MouseEvent
  console.log(mouseEvent.clientX)
}
```

### সতর্কতা

টাইপ অ্যাসারশন রানটাইম টাইপ পরিবর্তন করে না। এটি শুধু কম্পাইলারকে বলে দেয়।

```typescript
let num: unknown = 42
(num as string).toUpperCase() // No TS error, but runtime error!
```

---

## টাইপ গার্ড (Type Guards)

টাইপ গার্ড এমন একটি ফাংশন বা এক্সপ্রেশন যা রানটাইমে চেক করে একটি নির্দিষ্ট টাইপ নিশ্চিত করে।

### typeof Type Guard

প্রিমিটিভ টাইপ চেক করার জন্য:

```typescript
function processValue(value: string | number): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase())
  } else {
    console.log(value.toFixed(2))
  }
}
```

`typeof` যেসব টাইপ চেক করতে পারে: `"string"`, `"number"`, `"boolean"`, `"symbol"`, `"undefined"`, `"object"`, `"function"`, `"bigint"`

### instanceof Type Guard

ক্লাসের ইনস্ট্যান্স চেক করার জন্য:

```typescript
class Admin {
  constructor(public name: string, public permissions: string[]) {}
}

class RegularUser {
  constructor(public name: string, public isVerified: boolean) {}
}

function getUserInfo(user: Admin | RegularUser): void {
  if (user instanceof Admin) {
    console.log(`Admin: ${user.permissions.join(", ")}`)
  } else {
    console.log(`User: ${user.isVerified}`)
  }
}
```

### in Operator Type Guard

অবজেক্টের কোনো প্রপার্টি আছে কিনা চেক করার জন্য:

```typescript
type Car = { type: "car"; doors: number }
type Bike = { type: "bike"; hasGear: boolean }

function printVehicleInfo(vehicle: Car | Bike): void {
  if ("doors" in vehicle) {
    console.log(`Car with ${vehicle.doors} doors`)
  } else {
    console.log(`Bike has gear: ${vehicle.hasGear}`)
  }
}
```

### User Defined Type Guard

আপনার নিজস্ব টাইপ গার্ড ফাংশন তৈরি করতে পারেন। রিটার্ন টাইপ হিসেবে `value is Type` ব্যবহার হয়:

```typescript
interface Fish { swim(): void }
interface Bird { fly(): void }

function isFish(animal: Fish | Bird): animal is Fish {
  return (animal as Fish).swim !== undefined
}

function move(animal: Fish | Bird): void {
  if (isFish(animal)) {
    animal.swim() // TypeScript জানে এখানে animal: Fish
  } else {
    animal.fly()  // TypeScript জানে এখানে animal: Bird
  }
}
```

---

## অপশনাল চেইনিং (Optional Chaining)

অপশনাল চেইনিং (`?.`) ব্যবহার করলে নেস্টেড অবজেক্টের প্রপার্টি এক্সেস করার সময় যদি কোনো লেভেলে `null` বা `undefined` থাকে, তাহলে এরর না হয়ে `undefined` রিটার্ন করে।

### সিনট্যাক্স

```typescript
user?.address?.city
```

### উদাহরণ

```typescript
interface Address {
  street: string
  city: string
  zip?: string
}

interface User {
  name: string
  address?: Address
  getGreeting?: () => string
}

const user1: User = { name: "Rahim" }
const user2: User = { name: "Karim", address: { street: "123 Main", city: "Dhaka" } }

console.log(user1?.address?.city) // undefined (no error!)
console.log(user2?.address?.city) // "Dhaka"
console.log(user1?.getGreeting?.()) // undefined
```

### যেকোনো জায়গায় ব্যবহার

```typescript
// Array
arr?.[0]

// Function call
func?.(args)

// Expression
const x = obj?.prop ?? "default"
```

---

## নালিশ কোয়ালেসিং (Nullish Coalescing)

নালিশ কোয়ালেসিং (`??`) শুধুমাত্র `null` বা `undefined`-এর জন্য ডিফল্ট ভ্যালু সেট করে।

### সিনট্যাক্স

```typescript
value ?? "default"
```

### || (OR) অপারেটরের সাথে পার্থক্য

```typescript
let value1: string | null | undefined = null
let value2: string | null | undefined = ""
let value3: number | null = 0

// ?? শুধু null/undefined চেক করে
console.log(value1 ?? "default") // "default" (null)
console.log(value2 ?? "default") // "" (empty string is NOT null/undefined)
console.log(value3 ?? 100)       // 0 (0 is NOT null/undefined)

// || সব falsy ভ্যালু চেক করে
console.log(value2 || "default") // "default" ("" is falsy)
console.log(value3 || 100)       // 100 (0 is falsy)
```

| ভ্যালু | `??` | `\|\|` |
|---|---|---|
| `null` | ডিফল্ট | ডিফল্ট |
| `undefined` | ডিফল্ট | ডিফল্ট |
| `""` | **ভ্যালু** | ডিফল্ট |
| `0` | **ভ্যালু** | ডিফল্ট |
| `false` | **ভ্যালু** | ডিফল্ট |

---

## নন-নাল অ্যাসারশন (Non-Null Assertion)

নন-নাল অ্যাসারশন (`!`) ব্যবহার করে আপনি TypeScript-কে বলছেন: "আমি নিশ্চিত এই ভ্যালুটি `null` বা `undefined` নয়।"

### সিনট্যাক্স

```typescript
value!.name
```

### উদাহরণ

```typescript
function getElementById(id: string): HTMLElement | null {
  return document.getElementById(id)
}

// আমরা জানি এলিমেন্টটি আছে:
const element = getElementById("myId")!
element!.innerHTML = "Hello"
```

### সতর্কতা

শুধু তখনই ব্যবহার করুন যখন আপনি **১০০% নিশ্চিত** ভ্যালুটি নাল নয়। ভুল ব্যবহারে রানটাইম এরর হবে।

```typescript
let x: string | undefined = Math.random() > 0.5 ? "hello" : undefined
console.log(x!.toUpperCase()) // Runtime error if undefined!
```

---

## এনাম (Enums)

এনাম একাধিক কনস্ট্যান্ট ভ্যালুকে একটি গ্রুপে রাখার উপায়।

### Numeric Enum

```typescript
enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right  // 3
}

console.log(Direction.Up)    // 0
console.log(Direction[0])    // "Up" (reverse mapping)
```

নিউমেরিক এনাম স্বয়ংক্রিয়ভাবে 0 থেকে শুরু হয়। চাইলে ভ্যালু কাস্টমাইজ করা যায়:

```typescript
enum StatusCode {
  Success = 200,
  NotFound = 404,
  ServerError = 500
}
```

### String Enum

```typescript
enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

console.log(Color.Red) // "RED"
```

### String Enum vs Numeric Enum

| ফিচার | Numeric Enum | String Enum |
|---|---|---|
| রিভার্স ম্যাপিং | ✅ হ্যাঁ | ❌ নেই |
| অটো-ইনক্রিমেন্ট | ✅ হ্যাঁ | ❌ নেই |
| ডিবাগ ইজি | ❌ সংখ্যা দেখা যায় | ✅ স্ট্রিং দেখা যায় |
| রানটাইম ভ্যালু | সংখ্যা | স্ট্রিং |

### Const Enum

```typescript
const enum HttpMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE"
}

const method = HttpMethod.GET
// কম্পাইল হলে: const method = "GET"
// কোন জাভাস্ক্রিপ্ট অবজেক্ট তৈরি হয় না!
```

`const enum` ব্যবহার করলে কম্পাইল করার সময় কোনো জাভাস্ক্রিপ্ট কোড জেনারেট হয় না — শুধু ভ্যালু ইনলাইন হয়ে যায়। এতে পারফরম্যান্স ভালো হয় এবং বান্ডল সাইজ ছোট হয়।

### কখন Enum ব্যবহার করবেন?

- ফিক্সড সেট অফ ভ্যালু থাকলে (যেমন: দিন, মাস, স্ট্যাটাস)
- সুইচ কেস স্টেটমেন্টে
- ডাটাবেস বা API-তে কন্সট্যান্ট ভ্যালু ম্যাপ করতে

### কখন Enum ব্যবহার করবেন না?

- ভ্যালু সেট ডায়নামিক হলে (ইউনিয়ন টাইপ ব্যবহার করুন)
- ট্রি-শেকিং অপ্টিমাইজেশনের জন্য (কন্সট এনাম বা ইউনিয়ন টাইপ ব্যবহার করুন)

---

## টেমপ্লেট লিটারেল টাইপ (Template Literal Types)

টেমপ্লেট লিটারেল টাইপ ব্যবহার করে স্ট্রিং লিটারেল টাইপের সাথে কনক্যাটিনেশন করা যায় — ঠিক টেমপ্লেট লিটারেলের মতো কিন্তু টাইপ লেভেলে।

### বেসিক সিনট্যাক্স

```typescript
type EventName = `on${string}`
// "onClick" | "onChange" | "onSubmit" | ...

type Greeting = `hello_${string}`
// "hello_world" | "hello_typescript" | ...
```

### কম্বিনেশন

```typescript
type HorizontalAlignment = "left" | "center" | "right"
type VerticalAlignment = "top" | "middle" | "bottom"

type Alignment = `${VerticalAlignment}-${HorizontalAlignment}`
// "top-left" | "top-center" | "top-right" |
// "middle-left" | "middle-center" | "middle-right" |
// "bottom-left" | "bottom-center" | "bottom-right"
```

### প্রাকটিক্যাল ইউসেজ

```typescript
// CSS Size
type CssSize = `${number}px` | `${number}rem` | `${number}%` | auto
function setWidth(width: CssSize) { /* ... */ }

// API Endpoints
type Resource = "users" | "products" | "orders"
type ApiVersion = "v1" | "v2"
type ApiEndpoint = `/${ApiVersion}/${Resource}`
// "/v1/users" | "/v1/products" | ...
```

---

## ডিক্লেয়ারেশন ফাইল (Declaration Files)

ডিক্লেয়ারেশন ফাইল (`.d.ts`) জাভাস্ক্রিপ্ট লাইব্রেরির জন্য টাইপ ডিফাইন করতে ব্যবহার করা হয়।

### `.d.ts` ফাইল

```typescript
// lodash.d.ts
declare module "lodash" {
  export function camelCase(str: string): string
  export function kebabCase(str: string): string
}
```

### `declare` কি?

`declare` কিওয়ার্ড কম্পাইলারকে বলে: "এই জিনিসটি বিদ্যমান, কিন্তু এটি জাভাস্ক্রিপ্ট রানটাইমে আছে। আমি শুধু টাইপ বলছি।"

```typescript
// গ্লোবাল ভ্যারিয়েবল
declare const API_KEY: string

// গ্লোবাল ফাংশন
declare function greet(name: string): string

// গ্লোবাল ক্লাস
declare class MyClass {
  constructor(name: string)
  getName(): string
}
```

### কখন Declaration File দরকার?

1. জাভাস্ক্রিপ্ট লাইব্রেরি ব্যবহার করলে যার TypeScript টাইপ নেই
2. কাস্টম জাভাস্ক্রিপ্ট কোডে টাইপ যোগ করতে
3. `window` অবজেক্টে কাস্টম প্রপার্টি যোগ করতে

```typescript
// global.d.ts
declare global {
  interface Window {
    myAppConfig: {
      apiUrl: string
      debug: boolean
    }
  }
}
```

---

## প্র্যাকটিস

### ✍️ অনুশীলনী ১: অথেনটিকেশন মডিউল
একটি মডিউল তৈরি করুন যেখানে `login`, `register`, `logout` ফাংশন এবং `User`, `AuthResponse` টাইপ থাকবে।

```typescript
// auth/types.ts
export interface User {
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  user: User
}

// auth/index.ts
export * from "./types"
export function login(email: string, password: string): AuthResponse { }
export function register(email: string, password: string): AuthResponse { }
export function logout(): void { }
```

### ✍️ অনুশীলনী ২: প্রোডাক্ট মডিউল
প্রোডাক্ট ক্রুড অপারেশনের জন্য মডিউল তৈরি করুন — `createProduct`, `getProduct`, `updateProduct`, `deleteProduct`।

### ✍️ অনুশীলনী ৩: ইনভয়েস মডিউল
ইনভয়েস জেনারেট করার জন্য মডিউল তৈরি করুন। ইনভয়েসে থাকবে আইটেম, ট্যাক্স, টোটাল ক্যালকুলেশন।

### ✍️ অনুশীলনী ৪: অর্ডার মডিউল
অর্ডার প্লেস, অর্ডার ট্র্যাকিং, অর্ডার ক্যান্সেলেশন ফাংশন সহ মডিউল।

---

## ইন্টারভিউ প্রশ্ন ও উত্তর

### প্রশ্ন ১: Type Assertion আর Type Casting-এর মধ্যে পার্থক্য কী?

**উত্তর:** Type Assertion এবং Type Casting দেখতে একই রকম হলেও এরা মৌলিকভাবে আলাদা:

- **Type Casting:** রানটাইমে ডাটার টাইপ পরিবর্তন করে (যেমন: `String(123)` বা `Number("42")`)
- **Type Assertion:** শুধু কম্পাইল টাইমে TypeScript-কে টাইপ সম্পর্কে বলে, রানটাইমে কিছু পরিবর্তন হয় না

```typescript
// Type Assertion — রানটাইমে কিছু হয় না
let val: unknown = "hello"
let len = (val as string).length // কম্পাইলারকে বলা হচ্ছে

// Type Casting — রানটাইমে টাইপ পরিবর্তন
let str: string = String(123) // "123"
let num: number = Number("42") // 42
```

TypeScript-এ `as` বা `<>` দিয়ে যা করছেন তা **টাইপ অ্যাসারশন**, টাইপ কাস্টিং নয়।

### প্রশ্ন ২: Type Guard কী? typeof, instanceof, in, এবং user-defined type guard ব্যাখ্যা করুন।

**উত্তর:** Type Guard এমন একটি এক্সপ্রেশন যা রানটাইমে চেক করে একটি নির্দিষ্ট টাইপ নিশ্চিত করে এবং TypeScript সেই ব্লকের মধ্যে টাইপটি narrowed করে নেয়।

**typeof** — প্রিমিটিভ টাইপের জন্য:

```typescript
if (typeof x === "string") { x.toUpperCase() }
```

**instanceof** — ক্লাসের ইনস্ট্যান্স চেক করতে:

```typescript
if (x instanceof Admin) { x.permissions }
```

**in** — অবজেক্টে প্রপার্টি আছে কিনা:

```typescript
if ("doors" in vehicle) { vehicle.doors }
```

**User-defined** — নিজস্ব ফাংশন দিয়ে টাইপ গার্ড তৈরি:

```typescript
function isFish(a: Fish | Bird): a is Fish {
  return (a as Fish).swim !== undefined
}
```

### প্রশ্ন ৩: Numeric Enum, String Enum, এবং Const Enum-এর মধ্যে পার্থক্য কী?

**উত্তর:**

| ফিচার | Numeric Enum | String Enum | Const Enum |
|---|---|---|---|
| **ভ্যালু** | সংখ্যা (0, 1, 2...) | স্ট্রিং ("RED", "GREEN") | সংখ্যা বা স্ট্রিং |
| **রিভার্স ম্যাপিং** | ✅ হ্যাঁ | ❌ নেই | ❌ নেই |
| **রানটাইম কোড** | ✅ অবজেক্ট তৈরি হয় | ✅ অবজেক্ট তৈরি হয় | ❌ শুধু ভ্যালু ইনলাইন হয় |
| **বান্ডল সাইজ** | বড় | বড় | ছোট (শূন্য) |
| **ডিবাগিং** | কঠিন | সহজ | সহজ |

```typescript
// Numeric — reverse mapping
enum Direction { Up, Down }
console.log(Direction.Up)  // 0
console.log(Direction[0])  // "Up"

// String — no reverse mapping
enum Color { Red = "RED" }
console.log(Color.Red)     // "RED"
console.log(Color["RED"])  // undefined

// Const — no runtime code
const enum HTTP { GET = "GET" }
// Compiled to: const method = "GET";
const method = HTTP.GET
```

### প্রশ্ন ৪: Optional Chaining (`?.`) এবং Nullish Coalescing (`??`) -এর মধ্যে সম্পর্ক কী?

**উত্তর:** এরা দুটোই নাল সেফটি সম্পর্কিত কিন্তু ভিন্ন কাজ করে:

- **Optional Chaining (`?.`)** — নেস্টেড প্রপার্টি এক্সেস করার সময় যদি কোনো লেভেলে `null/undefined` থাকে, তাহলে এরর না দিয়ে `undefined` রিটার্ন করে
- **Nullish Coalescing (`??`)** — এক্সপ্রেশনের ভ্যালু যদি `null` বা `undefined` হয়, তাহলে ডিফল্ট ভ্যালু রিটার্ন করে

এরা একসাথে ব্যবহার করা যায়:

```typescript
const city = user?.address?.city ?? "Unknown City"
// user বা address না থাকলে error ছাড়া "Unknown City"
```

**মনে রাখবেন:** `??` শুধু `null`/`undefined` চেক করে। `||` সব falsy ভ্যালু (`""`, `0`, `false`) চেক করে।

### প্রশ্ন ৫: Modules এবং Namespaces-এর মধ্যে পার্থক্য কী? কেন Namespace deprecated?

**উত্তর:**

| ফিচার | Modules (import/export) | Namespaces |
|---|---|---|
| **স্ট্যান্ডার্ড** | ES6+ অফিসিয়াল | TypeScript-এর নিজস্ব (pre-ES6) |
| **ফাইল বাইন্ডিং** | প্রতি ফাইল এক মডিউল | এক ফাইলে একাধিক নেমস্পেস |
| **ট্রি-শেকিং** | ✅ সাপোর্ট করে | ❌ সাপোর্ট করে না |
| **বান্ডলার সাপোর্ট** | সব বান্ডলার | শুধু TypeScript কম্পাইলার |
| **স্কোপিং** | ফাইল-লেভেল | গ্লোবাল / নাম-স্পেস |
| **ডিপেন্ডেন্সি ম্যানেজমেন্ট** | ✅ সহজ | ❌ ম্যানুয়াল |

**কেন Namespace deprecated?**
1. ES6 Modules অফিসিয়াল স্ট্যান্ডার্ড
2. ট্রি-শেকিং ইম্পসিবল
3. আধুনিক টুলিং (Webpack, Vite) মডিউল-ভিত্তিক
4. নাম কনফ্লিক্টের সম্ভাবনা বেশি

**নিয়ম:** ২০২৪-এ TypeScript লিখলে সবসময় `import`/`export` ব্যবহার করুন।

---

## মিনি প্রজেক্ট: ই-কমার্স টাইপ সিস্টেম

একটি পূর্ণাঙ্গ ই-কমার্স টাইপ সিস্টেম তৈরি করুন। নিচের ফাইলটি দেখুন:

```typescript
// src/ecommerce-types.ts

// এনাম
enum ProductCategory { Electronics, Clothing, Food, Books, Sports }
enum OrderStatus { Pending, Confirmed, Processing, Shipped, Delivered, Cancelled }
enum PaymentMethod { Cash, Card, Bkash, Nagad }
enum UserRole { Admin, Customer, Seller }

// ইন্টারফেস
interface User { id: number; name: string; email: string; role: UserRole; address?: Address }
interface Address { street: string; city: string; state: string; zip: string; country: string }
interface Product { id: number; name: string; price: number; category: ProductCategory; stock: number }
interface Cart { userId: number; items: CartItem[]; totalAmount: number }
interface CartItem { product: Product; quantity: number }
interface Order { id: number; userId: number; items: CartItem[]; status: OrderStatus; paymentMethod: PaymentMethod; totalAmount: number }

// টাইপ গার্ড
function isProduct(obj: any): obj is Product { /* ... */ }

// ইউটিলিটি টাইপ
type ProductPreview = Pick<Product, "id" | "name" | "price" | "category">
type OrderSummary = Omit<Order, "items">
type PartialOrder = Partial<Order>

// সার্ভিস ক্লাস
class EcommerceService {
  addProduct(product: Product): void
  placeOrder(userId: number, cart: Cart, payment: PaymentMethod): Order
  updateOrderStatus(orderId: number, status: OrderStatus): string
  getLowStockProducts(threshold: number): Product[]
}
```

### চ্যালেঞ্জ

1. **ইউজার রেজিস্ট্রেশন সিস্টেম** — পাসওয়ার্ড ভালিডেশন, ইমেইল ভালিডেশন সহ
2. **কোপন/ডিসকাউন্ট সিস্টেম** — ফিক্সড ডিসকাউন্ট আর পার্সেন্টেজ ডিসকাউন্টের জন্য টাইপ গার্ড
3. **পেমেন্ট প্রসেসর ইন্টিগ্রেশন** — বিভিন্ন পেমেন্ট গেটওয়ের জন্য এনাম এবং ইন্টারফেস
4. **ইনভেন্টরি ম্যানেজমেন্ট** — স্টক আপডেট, লো স্টক অ্যালার্ট
