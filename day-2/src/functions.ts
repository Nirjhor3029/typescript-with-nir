// Function Types
let myAdd: (a: number, b: number) => number
myAdd = (x, y) => x + y

// Arrow Functions with types
const multiply = (a: number, b: number): number => a * b

// Default Parameters
function greet(name: string = "Guest"): string {
  return `Hello, ${name}!`
}

// Optional Parameters
function introduce(name: string, age?: number): string {
  if (age) {
    return `I am ${name}, ${age} years old`
  }
  return `I am ${name}`
}

// Rest Parameters
function sumAll(...numbers: number[]): number {
  return numbers.reduce((sum, n) => sum + n, 0)
}

// Function Callback
function processArray(
  arr: number[],
  callback: (item: number, index: number) => void
): void {
  arr.forEach((item, index) => callback(item, index))
}

// Function Overloading
function getValue(value: string): string
function getValue(value: number): number
function getValue(value: boolean): boolean
function getValue(value: string | number | boolean): string | number | boolean {
  return value
}

console.log(myAdd(5, 3))
console.log(multiply(4, 5))
console.log(greet())
console.log(greet("Alice"))
console.log(introduce("Bob"))
console.log(introduce("Charlie", 30))
console.log(sumAll(1, 2, 3, 4, 5))
processArray([1, 2, 3], (item, idx) => console.log(`[${idx}]: ${item}`))
console.log(getValue(42))
console.log(getValue("hello"))
