interface Identifiable {
  id: number
}

interface User extends Identifiable {
  name: string
  email: string
}

interface Product extends Identifiable {
  title: string
  price: number
}

// Generic Repository - exactly like NestJS
class GenericRepository<T extends Identifiable> {
  private items: T[] = []

  getAll(): T[] {
    return this.items
  }

  getById(id: number): T | undefined {
    return this.items.find(item => item.id === id)
  }

  create(item: T): T {
    this.items.push(item)
    return item
  }

  update(id: number, updatedItem: Partial<T>): T | undefined {
    const index = this.items.findIndex(item => item.id === id)
    if (index !== -1) {
      this.items[index] = { ...this.items[index], ...updatedItem }
      return this.items[index]
    }
    return undefined
  }

  delete(id: number): boolean {
    const index = this.items.findIndex(item => item.id === id)
    if (index !== -1) {
      this.items.splice(index, 1)
      return true
    }
    return false
  }
}

// Usage
const userRepo = new GenericRepository<User>()
userRepo.create({ id: 1, name: "Rahim", email: "rahim@email.com" })
userRepo.create({ id: 2, name: "Karim", email: "karim@email.com" })
console.log("All Users:", userRepo.getAll())
console.log("User 1:", userRepo.getById(1))
userRepo.update(1, { name: "Rahim Uddin" })
console.log("Updated:", userRepo.getById(1))
userRepo.delete(2)
console.log("After Delete:", userRepo.getAll())

const productRepo = new GenericRepository<Product>()
productRepo.create({ id: 1, title: "Laptop", price: 50000 })
console.log("Products:", productRepo.getAll())
