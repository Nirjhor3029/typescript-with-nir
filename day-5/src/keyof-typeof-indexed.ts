// keyof Operator
interface User {
  name: string
  age: number
  email: string
}

type UserKeys = keyof User
// "name" | "age" | "email"

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user: User = { name: "Rahim", age: 25, email: "r@e.com" }
console.log(getProperty(user, "name"))
console.log(getProperty(user, "age"))
// console.log(getProperty(user, "salary")) // ❌ Error

// typeof Operator (in type context)
const person = { name: "Alice", age: 30 }
type PersonType = typeof person
// { name: string; age: number }

const greeting = "hello"
type GreetingType = typeof greeting
// string

// Indexed Access Types
type UserNameType = User["name"]
// string

type UserValueTypes = User["name" | "age"]
// string | number

console.log(person, greeting)
