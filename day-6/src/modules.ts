// This file demonstrates module syntax
// In practice, each export would be in separate files

// Named exports
export interface User {
  id: number
  name: string
}

export function createUser(name: string): User {
  return { id: Date.now(), name }
}

// Default export
export default class Logger {
  log(message: string): void {
    console.log(`[LOG]: ${message}`)
  }
}

// Re-export
export type { User as UserType } from "./modules"
