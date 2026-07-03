// Arrays
let numbers: number[] = [1, 2, 3, 4, 5]
let names: string[] = ["Alice", "Bob", "Charlie"]
let mixed: (string | number)[] = ["hello", 42, "world", 100]

// Alternative syntax
let ids: Array<number> = [101, 102, 103]

// Readonly Arrays
let readonlyNums: readonly number[] = [1, 2, 3]
// readonlyNums.push(4) // ❌ Error

// Tuples
let tuple: [string, number, boolean] = ["Alice", 25, true]
let color: [number, number, number] = [255, 0, 0]

// Tuple with optional
let optTuple: [string, number?] = ["hello"]
optTuple = ["hello", 42]

console.log(numbers, names, tuple, color)
