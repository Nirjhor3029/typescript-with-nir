# Day 3: TypeScript Advanced Types 🚀

## 🎯 আজকের লক্ষ্য
TypeScript-এর **Advanced Type System** শিখবো — Union, Intersection, Interface, Mapped Types, Type Narrowing, Discriminated Union, এবং এগুলো নিয়ে বাস্তব Mini Project করবো।

---

## 1. Union Types (ইউনিয়ন টাইপ)

Union Type ব্যবহার করে একটি ভেরিয়েবল একাধিক টাইপ হতে পারে।

```typescript
let value: string | number = "hello"
value = 42        // ✅ ঠিক আছে
// value = true   // ❌ Error — boolean অনুমোদিত নয়
```

### কেন Union Types দরকার?
একটি ফাংশন যখন বিভিন্ন টাইপের ডাটা নিতে পারে — যেমন ID স্ট্রিং বা নাম্বার হতে পারে:

```typescript
function printId(id: string | number) {
  console.log(`ID: ${id}`)
}
printId("abc")   // ✅
printId(123)     // ✅
```

---

## 2. Literal Types (লিটারেল টাইপ)

Literal Type-এ আমরা শুধু **নির্দিষ্ট ভ্যালু** টাইপ হিসেবে সেট করতে পারি।

```typescript
let direction: "left" | "right" = "left"
direction = "right"  // ✅
// direction = "up"  // ❌ Error — "up" অনুমোদিত নয়

type Dice = 1 | 2 | 3 | 4 | 5 | 6
let roll: Dice = 4   // ✅
```

**কেন দরকার?** — নির্দিষ্ট অপশন সীমাবদ্ধ করতে, যেমন API status, direction, payment method ইত্যাদি।

---

## 3. Intersection Types (ইন্টারসেকশন টাইপ)

Intersection Type (`&`) একাধিক টাইপ **একসাথে জোড়া** দেয়। সব টাইপের প্রপার্টি থাকতেই হবে।

```typescript
type Person = { name: string; age: number }
type Employee = { empId: number; department: string }

type Staff = Person & Employee
// Staff-এর সব প্রপার্টি: name, age, empId, department

const staff: Staff = {
  name: "Alice",
  age: 30,
  empId: 101,
  department: "Engineering"
}
```

**Union (`|`) vs Intersection (`&`):**
| দিক | Union (`|`) | Intersection (`&`) |
|------|------------|-------------------|
| অর্থ | যেকোনো একটি | সবগুলো একসাথে |
| উদাহরণ | `string \| number` | `A & B` |
| ব্যবহার | বিকল্প টাইপ | কম্বাইন্ড টাইপ |

---

## 4. Type Alias (টাইপ আলিয়াস)

টাইপের জন্য একটি **নাম** তৈরি করা — পুনরায় ব্যবহারযোগ্য।

```typescript
type User = {
  name: string
  age: number
  email?: string   // অপশনাল প্রপার্টি
}

type ID = string | number
type Callback = (n: number) => void
```

---

## 5. Interface (ইন্টারফেস)

Interface শুধু **অবজেক্টের শেপ** ডিফাইন করার জন্য।

```typescript
interface User {
  name: string
  age: number
  email?: string
}
```

---

## 6. Extending Interface

Interface আরেকটি Interface-কে **extend** করতে পারে:

```typescript
interface Admin extends User {
  role: string
  permissions: string[]
}

const admin: Admin = {
  name: "Nir",
  age: 28,
  email: "nir@dev.com",
  role: "superadmin",
  permissions: ["read", "write", "delete"]
}
```

---

## 7. Declaration Merging (ডিক্লারেশন মার্জিং)

একই Interface **একাধিক বার ডিক্লেয়ার** করলে TypeScript স্বয়ংক্রিয়ভাবে **মার্জ** করে ফেলে।

```typescript
interface User {
  name: string
}

interface User {
  age: number
}

// এখন User-এর name এবং age দুটোই আছে
const user: User = { name: "Rahim", age: 25 }  // ✅
```

**❗️ Type-এর জন্য Declaration Merging নেই — এটি শুধু Interface-এর বৈশিষ্ট্য।**

---

## 8. Interface vs Type (বিস্তারিত পার্থক্য)

| বিষয় | Interface | Type Alias |
|-------|-----------|------------|
| **Object Shape** | ✅ প্রাথমিক কাজ | ✅ পারে |
| **Declaration Merging** | ✅ সম্ভব | ❌ সম্ভব নয় |
| **Extend** | ✅ `extends` কীওয়ার্ড | ✅ `&` (Intersection) |
| **Union তৈরি** | ❌ পারে না | ✅ `type A = B \| C` |
| **Primitive Alias** | ❌ পারে না | ✅ `type ID = string` |
| **Mapped Types** | ❌ পারে না | ✅ `type Flags = { [K in T]: boolean }` |
| **Computed Properties** | ❌ পারে না | ✅ পারে |
| **Performance** | সাধারণত ভালো | বড় প্রজেক্টে ধীর হতে পারে |
| **Syntax** | `interface X { }` | `type X = { }` |

### কখন Interface ব্যবহার করবো?
- Object shape ডিফাইন করতে
- Declaration Merging দরকার হলে
- Class-এ `implements` করতে
- বড় প্রজেক্টে Library/Module তৈরি করতে

### কখন Type ব্যবহার করবো?
- Union তৈরি করতে (`type Status = "a" | "b"`)
- Mapped Types দরকার হলে
- Primitive-এর alias দরকার হলে
- টাইপ কম্পিউটেশন দরকার হলে

---

## 9. Mapped Types (ম্যাপড টাইপ)

একটি টাইপের প্রপার্টি **ট্রান্সফর্ম** করে নতুন টাইপ বানানো:

```typescript
type Features = { darkMode: boolean; fontSize: number }

// সব প্রপার্টি boolean বানিয়ে দাও:
type FeatureFlags = { [K in keyof Features]: boolean }
// Result: { darkMode: boolean; fontSize: boolean }

// অপশনাল বানাও:
type OptionalFeatures = { [K in keyof Features]?: Features[K] }
// Result: { darkMode?: boolean; fontSize?: number }

// রিডঅনলি বানাও:
type ReadonlyFeatures = { readonly [K in keyof Features]: Features[K] }
```

**বাস্তব ব্যবহার:**
```typescript
type Partial<T> = { [K in keyof T]?: T[K] }
type Readonly<T> = { readonly [K in keyof T]: T[K] }
```

---

## 10. Index Signature (ইন্ডেক্স সিগনেচার)

যখন প্রপার্টি নাম আগে থেকে জানা নেই:

```typescript
type Dictionary = {
  [key: string]: string | number
  name: string  // নির্দিষ্ট প্রপার্টিও রাখা যায়
}

const dict: Dictionary = {
  name: "test",
  age: 25,
  city: "Dhaka"
}
```

**ব্যবহার:** API response, dynamic config, translation object.

---

## 11. Type Narrowing (টাইপ ন্যারোয়িং)

কন্ডিশনের মাধ্যমে টাইপ **ছোট করে** (narrow) নির্দিষ্ট করা:

```typescript
// typeof narrowing
function process(value: string | number) {
  if (typeof value === "string") {
    // এখানে value: string — .toUpperCase() ব্যবহার করা যায়
    console.log(value.toUpperCase())
  } else {
    // এখানে value: number — .toFixed() ব্যবহার করা যায়
    console.log(value.toFixed(2))
  }
}

// instanceof narrowing
class Dog { bark() { } }
class Cat { meow() { } }

function handle(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    animal.bark()  // ✅ TypeScript জানে এটি Dog
  }
}

// 'in' narrowing
type Car = { drive(): void }
type Boat = { sail(): void }

function operate(vehicle: Car | Boat) {
  if ("drive" in vehicle) {
    vehicle.drive()
  } else {
    vehicle.sail()
  }
}
```

---

## 12. Discriminated Union (ডিসক্রিমিনেটেড ইউনিয়ন)

Union টাইপের প্রতিটি member-এ একটি **common literal property** (discriminator) থাকে। এটি দিয়ে TypeScript সহজেই টাইপ চিনতে পারে।

```typescript
type Circle = { kind: "circle"; radius: number }
type Rectangle = { kind: "rectangle"; width: number; height: number }
type Shape = Circle | Rectangle

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      // TypeScript জানে: এটা Circle — radius: number আছে
      return Math.PI * shape.radius ** 2
    case "rectangle":
      // TypeScript জানে: এটা Rectangle — width, height আছে
      return shape.width * shape.height
  }
}
```

**কেন Discriminated Union?**
- TypeScript স্বয়ংক্রিয়ভাবে টাইপ narrow করে
- সকলケース কভার করা নিশ্চিত করতে `switch` compile-time চেক করে
- Complex state management-এর জন্য ideal (যেমন Redux actions)

---

## ✍️ Practice: Payment Gateway (প্র্যাকটিস)

Bangladeshi Payment Gateway-এর জন্য types তৈরি করুন:

```typescript
type CashPayment = {
  method: "cash"
  amount: number
  currency: string
}

type CardPayment = {
  method: "card"
  amount: number
  cardNumber: string
  expiry: string
  cvv: string
}

type BkashPayment = {
  method: "bkash"
  amount: number
  phoneNumber: string
  pin: string
}

type NagadPayment = {
  method: "nagad"
  amount: number
  phoneNumber: string
  pin: string
}

type Payment = CashPayment | CardPayment | BkashPayment | NagadPayment
```

📍 **ফাইল:** `src/payment-gateway.ts` — সম্পূর্ণ কোড দেখুন।

---

## 🚀 Mini Project: User Authentication Model

User Authentication System-এর জন্য সম্পূর্ণ TypeScript মডেল:

📍 **ফাইল:** `src/user-auth-model.ts` — সম্পূর্ণ কোড দেখুন।

**যা শিখবেন এই প্রজেক্ট থেকে:**
- ✅ Interface-এর ব্যবহার (LoginRequest, RegisterRequest, UserProfile, AuthResponse)
- ✅ Type Alias (UserRole, UserStatus)
- ✅ Literal Types (`"admin" | "user" | "moderator"`)
- ✅ Optional Properties (`updatedAt?`)
- ✅ Generic Interface (`ApiResponse<T>`)
- ✅ Class-এ Type ব্যবহার
- ✅ Method return types

---

## ❓ Interview Questions (Bangla Answers)

### 1. Interface এবং Type আলাদা কীভাবে?
**উত্তর:** তিনটি মূল পার্থক্য আছে:
- **Declaration Merging:** Interface একাধিক বার ডিক্লেয়ার করলে মার্জ হয়, Type-এর ক্ষেত্রে হয় না।
- **Union:** Type দিয়ে Union (`A | B`) তৈরি যায়, Interface দিয়ে যায় না।
- **Extend Syntax:** Interface `extends` ব্যবহার করে, Type `&` (Intersection) ব্যবহার করে।
বাকি কাজ দুইটাই প্রায় একই — object shape define করা, generic, readonly, optional সবই চলে।

### 2. Union (`|`) এবং Intersection (`&`) -এর মধ্যে পার্থক্য কী?
**উত্তর:** Union মানে "যেকোনো একটি" — ভেরিয়েবল A টাইপের হবে অথবা B টাইপের হবে। Intersection মানে "একসাথে সবগুলো" — ভেরিয়েবলে A এবং B **দুটোরই** সব প্রপার্টি থাকতে হবে।
- Union: `string | number` — হয় string অথবা number
- Intersection: `Person & Employee` — Person-এর সব প্রপার্টি **এবং** Employee-এর সব প্রপার্টি

### 3. Literal Type কী?
**উত্তর:** Literal Type এমন একটি টাইপ যা শুধু **একটি নির্দিষ্ট ভ্যালু** গ্রহণ করে। যেমন `type Dice = 1 | 2 | 3 | 4 | 5 | 6` — এখানে শুধু 1 থেকে 6-এর মধ্যে যেকোনো একটি ভ্যালু নেওয়া যাবে। Literal Type আমরা সাধারণত Union-এর সাথে ব্যবহার করি, যেমন `type Status = "active" | "inactive"`।

### 4. Discriminated Union কী?
**উত্তর:** Discriminated Union এমন একটি প্যাটার্ন যেখানে Union টাইপের প্রতিটি member-এ একটি **কমন literal প্রপার্টি** (যাকে discriminator বলে) থাকে। যেমন: `{ kind: "circle"; radius: number } | { kind: "rectangle"; width: number; height: number }`। এখানে `kind` হলো discriminator। এর সুবিধা হলো — switch/case ব্যবহার করলে TypeScript স্বয়ংক্রিয়ভাবে বুঝতে পারে কোনケースে কোন টাইপ, ফলে আমরা নির্দিষ্ট প্রপার্টি access করতে পারি।

### 5. Declaration Merging কী?
**উত্তর:** Declaration Merging হলো TypeScript Interface-এর একটি বৈশিষ্ট্য যেখানে **একই নামের Interface একাধিক বার ডিক্লেয়ার** করলে TypeScript সেগুলো স্বয়ংক্রিয়ভাবে **একত্রিত (merge)** করে ফেলে। উদাহরণ:
```typescript
interface User { name: string }
interface User { age: number }
// মার্জড: { name: string; age: number }
```
Type Alias-এর জন্য এই ফিচার নেই — Type একাধিক বার ডিক্লেয়ার করলে error দেয়।

---

## 📁 প্রজেক্ট স্ট্রাকচার

```
day-3/
├── README.md
├── src/
│   ├── union-intersection.ts      # Union & Intersection Types
│   ├── interface-vs-type.ts       # Interface vs Type comparison
│   ├── literal-mapped-index.ts    # Literal, Mapped & Index Types
│   ├── type-narrowing.ts          # Type Narrowing & Discriminated Union
│   ├── payment-gateway.ts         # Practice: Payment Gateway
│   └── user-auth-model.ts         # Mini Project: User Auth Model
```

---

## 🏆 Day 3 Summary

আজ আমরা শিখলাম:

| Topic | বাংলায় |
|-------|--------|
| Union Types | একাধিক টাইপের মধ্যে যেকোনো একটি |
| Literal Types | নির্দিষ্ট ভ্যালু টাইপ হিসেবে |
| Intersection Types | একাধিক টাইপ একসাথে জোড়া |
| Type Alias | টাইপের নামকরণ |
| Interface | অবজেক্ট শেপ ডিফাইন |
| Declaration Merging | একাধিক ইন্টারফেস মার্জ |
| Mapped Types | ট্রান্সফর্ম করা টাইপ |
| Index Signature | ডায়নামিক প্রপার্টি |
| Type Narrowing | টাইপ ছোট করা |
| Discriminated Union | কমন প্রপার্টি দিয়ে টাইপ চেনা |

**পরবর্তী ধাপ:** Day 4 — Generics, Utility Types, Conditional Types!
