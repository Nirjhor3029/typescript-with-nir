// ANY - avoid using
let user: any = "hello"
user = 42
user = true
user()
console.log(user.name)
// Everything works - that's the problem!

// UNKNOWN - safe alternative
let value: unknown = "hello"
// console.log(value.toUpperCase()) // Error! need checking
if (typeof value === "string") {
  console.log(value.toUpperCase())
}

// NEVER - for functions that never return
function throwError(message: string): never {
  throw new Error(message)
}

// VOID - for functions that return nothing
function greet(name: string): void {
  console.log(`Hello, ${name}`)
}
