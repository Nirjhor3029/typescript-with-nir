// Optional Chaining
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

console.log(user1?.address?.city) // undefined (no error)
console.log(user2?.address?.city) // "Dhaka"
console.log(user1?.getGreeting?.()) // undefined (no error)

// Nullish Coalescing
let value1: string | null | undefined = null
let value2: string | null | undefined = "hello"
let value3: string | null | undefined = ""

console.log(value1 ?? "default") // "default"
console.log(value2 ?? "default") // "hello"
console.log(value3 ?? "default") // "" (empty string is not null/undefined)

// Difference with ||
console.log(value3 || "default") // "default" (because "" is falsy)

// Non-Null Assertion
function getElementById(id: string): HTMLElement | null {
  return document.getElementById(id)
}

// When we KNOW it exists:
// const element = getElementById("myId")!
// element!.innerHTML = "Hello"

// Practical example
interface Config {
  apiKey: string
  timeout?: number
  retryCount?: number
}

const config: Config = { apiKey: "abc123" }

// We know timeout exists after initialization
config.timeout = 5000
console.log(config.timeout!.toFixed(0)) // Non-null assertion

console.log(user1, user2, config)
