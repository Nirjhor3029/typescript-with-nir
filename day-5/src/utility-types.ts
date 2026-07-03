interface User {
  id: number
  name: string
  email: string
  age: number
  isActive: boolean
  createdAt: Date
}

// Partial - সব optional
const partialUser: Partial<User> = { name: "Rahim" }

// Required - সব required (optional থাকলে বাধ্যতামূলক)
// interface OptionalUser { name?: string }
// const req: Required<OptionalUser> = { name: "Rahim" }

// Readonly - সব readonly
const readonlyUser: Readonly<User> = {
  id: 1, name: "Rahim", email: "r@e.com",
  age: 25, isActive: true, createdAt: new Date()
}
// readonlyUser.name = "Karim" // ❌ Error

// Pick - নির্দিষ্ট properties নাও
type UserPreview = Pick<User, "id" | "name" | "email">
const preview: UserPreview = { id: 1, name: "Rahim", email: "r@e.com" }

// Omit - নির্দিষ্ট properties বাদ দাও
type UserWithoutSensitive = Omit<User, "email" | "isActive">
const safe: UserWithoutSensitive = { id: 1, name: "Rahim", age: 25, createdAt: new Date() }

// Record - key-value pair
type UserMap = Record<string, User>
const usersMap: UserMap = {
  "user-1": { id: 1, name: "Rahim", email: "r@e.com", age: 25, isActive: true, createdAt: new Date() }
}

// Exclude - union থেকে type বাদ দাও
type Status = "active" | "inactive" | "banned"
type ActiveStatus = Exclude<Status, "banned">
// "active" | "inactive"

// Extract - common type বের করো
type A = string | number | boolean
type B = number | boolean | symbol
type Common = Extract<A, B>
// number | boolean

// ReturnType - function এর return type
function createUser() {
  return { id: 1, name: "Rahim", age: 25 }
}
type CreateUserReturn = ReturnType<typeof createUser>
// { id: number; name: string; age: number }

// Parameters - function এর parameter types
function updateUser(id: number, data: Partial<User>): void {}
type UpdateUserParams = Parameters<typeof updateUser>
// [number, Partial<User>]

console.log(partialUser, preview, safe, usersMap)
