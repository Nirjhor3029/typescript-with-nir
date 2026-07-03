// Generic Function
function identity<T>(arg: T): T {
  return arg
}

console.log(identity<string>("hello"))
console.log(identity<number>(42))

// Multiple Type Parameters
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second]
}

console.log(pair("age", 25))

// Generic Class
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
console.log(stringBox.getContent())
const numberBox = new Box<number>(100)
console.log(numberBox.getContent())

// Generic Interface
interface Repository<T> {
  getAll(): T[]
  getById(id: number): T | undefined
  create(item: T): T
  update(id: number, item: T): T | undefined
  delete(id: number): boolean
}

// Generic Constraints
interface HasLength {
  length: number
}

function logLength<T extends HasLength>(arg: T): number {
  console.log(arg.length)
  return arg.length
}

logLength("hello") // string has length
logLength([1, 2, 3]) // array has length
// logLength(42) // ❌ Error - number has no length
