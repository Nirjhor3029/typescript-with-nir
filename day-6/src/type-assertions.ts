// Type Assertions - when you know more than TS
let someValue: unknown = "this is a string"

// Method 1: as syntax
let strLength: number = (someValue as string).length

// Method 2: angle bracket syntax (not in JSX)
// let strLength2: number = (<string>someValue).length

console.log(strLength)

// Practical example: DOM
// const input = document.getElementById("myInput") as HTMLInputElement
// console.log(input.value)

// Caution: Assertions don't change runtime type
let num: unknown = 42
// (num as string).toUpperCase() // No TS error, but runtime error!
