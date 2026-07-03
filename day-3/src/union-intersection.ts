// UNION TYPES
let id: string | number
id = "abc123"
id = 42
// id = true // ❌ Error

function printId(id: string | number): void {
  console.log(`ID: ${id}`)
}

// INTERSECTION TYPES
type Person = { name: string; age: number }
type Employee = { empId: number; department: string }
type Staff = Person & Employee

const staff: Staff = {
  name: "Alice",
  age: 30,
  empId: 101,
  department: "Engineering"
}

console.log(staff)
