// Todo API Type System

// Entity
interface Todo {
  id: number
  title: string
  description: string
  completed: boolean
  priority: "low" | "medium" | "high"
  createdAt: Date
  updatedAt?: Date
}

// DTOs (Data Transfer Objects)
interface CreateTodoDTO {
  title: string
  description: string
  priority?: "low" | "medium" | "high"
}

interface UpdateTodoDTO extends Partial<CreateTodoDTO> {
  completed?: boolean
}

// Generic API Response
interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  timestamp: Date
}

// Generic Pagination
interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

// Generic Pagination Params
interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

// Generic Repository Interface
interface IRepository<T extends { id: number }> {
  getAll(): Promise<T[]>
  getById(id: number): Promise<T | null>
  create(data: Omit<T, "id" | "createdAt">): Promise<T>
  update(id: number, data: Partial<T>): Promise<T | null>
  delete(id: number): Promise<boolean>
}

// Todo Service
class TodoService {
  private todos: Todo[] = []
  private currentId = 1

  getAll(params?: PaginationParams): PaginatedResponse<Todo> {
    const page = params?.page || 1
    const limit = params?.limit || 10
    const start = (page - 1) * limit
    const end = start + limit

    return {
      items: this.todos.slice(start, end),
      total: this.todos.length,
      page,
      limit,
      totalPages: Math.ceil(this.todos.length / limit),
      hasNext: end < this.todos.length,
      hasPrev: page > 1
    }
  }

  create(data: CreateTodoDTO): ApiResponse<Todo> {
    const todo: Todo = {
      id: this.currentId++,
      title: data.title,
      description: data.description,
      completed: false,
      priority: data.priority || "medium",
      createdAt: new Date(),
      updatedAt: undefined
    }

    this.todos.push(todo)
    return {
      success: true,
      message: "Todo created successfully",
      data: todo,
      timestamp: new Date()
    }
  }

  update(id: number, data: UpdateTodoDTO): ApiResponse<Todo | null> {
    const index = this.todos.findIndex(t => t.id === id)
    if (index === -1) {
      return { success: false, message: "Todo not found", data: null, timestamp: new Date() }
    }

    this.todos[index] = { ...this.todos[index], ...data, updatedAt: new Date() }
    return { success: true, message: "Todo updated", data: this.todos[index], timestamp: new Date() }
  }

  delete(id: number): ApiResponse<boolean> {
    const index = this.todos.findIndex(t => t.id === id)
    if (index === -1) {
      return { success: false, message: "Todo not found", data: false, timestamp: new Date() }
    }

    this.todos.splice(index, 1)
    return { success: true, message: "Todo deleted", data: true, timestamp: new Date() }
  }
}

// Usage
const todoService = new TodoService()

const createRes = todoService.create({ title: "Learn TypeScript", description: "Complete 7-day bootcamp", priority: "high" })
console.log("Created:", createRes)

const createRes2 = todoService.create({ title: "Build a project", description: "Apply what I learned" })
console.log("Created 2:", createRes2)

const allTodos = todoService.getAll({ page: 1, limit: 10 })
console.log("All Todos:", allTodos)

const updateRes = todoService.update(1, { completed: true })
console.log("Updated:", updateRes)

const deleteRes = todoService.delete(2)
console.log("Deleted:", deleteRes)

console.log("Final List:", todoService.getAll())
