// TYPE ALIAS
type UserType = {
  name: string
  age: number
}

// INTERFACE
interface UserInterface {
  name: string
  age: number
}

// KEY DIFFERENCE 1: Declaration Merging (Interface only)
interface UserInterface {
  email?: string
}
// Now UserInterface has name, age, AND email

// KEY DIFFERENCE 2: Extending
interface AdminInterface extends UserInterface {
  role: string
}

type AdminType = UserType & { role: string }

// KEY DIFFERENCE 3: Type can do this, Interface cannot
type Status = "active" | "inactive"
type Container<T> = { value: T }

// Usage
const user1: UserType = { name: "Bob", age: 25 }
const user2: UserInterface = { name: "Charlie", age: 30, email: "c@c.com" }
const admin: AdminInterface = { name: "Admin", age: 35, role: "admin", email: "a@a.com" }

console.log(user1, user2, admin)
