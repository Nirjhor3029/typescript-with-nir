// Basic Object Type
let user: { name: string; age: number } = {
  name: "Alice",
  age: 25
}

// Optional Properties
let config: { apiKey: string; timeout?: number } = {
  apiKey: "abc123"
}
config = { apiKey: "abc123", timeout: 5000 }

// Readonly Property
let employee: { readonly id: number; name: string } = {
  id: 101,
  name: "Bob"
}
// employee.id = 102 // ❌ Error

// Nested Objects
let company: {
  name: string
  address: {
    street: string
    city: string
    zip: string
  }
  employees: number
} = {
  name: "Tech Corp",
  address: {
    street: "123 Main St",
    city: "Dhaka",
    zip: "1205"
  },
  employees: 150
}

console.log(user, config, employee, company)
