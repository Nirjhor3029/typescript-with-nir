// Repository Interface - Generic
interface IBaseRepository<T extends IEntity> {
  findAll(filter?: any): Promise<T[]>
  findById(id: number): Promise<T | null>
  findOne(filter: Partial<T>): Promise<T | null>
  create(data: Partial<T>): Promise<T>
  update(id: number, data: Partial<T>): Promise<T | null>
  delete(id: number): Promise<boolean>
  count(filter?: any): Promise<number>
}

// Service Interface - Generic
interface IBaseService<T extends IEntity> {
  getAll(page?: number, limit?: number): Promise<PaginatedResult<T>>
  getById(id: number): Promise<T | null>
  create(data: any): Promise<T>
  update(id: number, data: any): Promise<T | null>
  delete(id: number): Promise<boolean>
}

// Auth Interfaces
interface IJwtPayload {
  sub: number  // user id
  email: string
  role: UserRole
  iat?: number
  exp?: number
}

interface IAuthResponse {
  accessToken: string
  refreshToken?: string
  expiresIn: number
  user: UserProfile
}

interface ILoginRequest {
  email: string
  password: string
}

interface IRegisterRequest {
  name: string
  email: string
  password: string
  confirmPassword: string
}

// API Interfaces
interface IApiResponse<T> {
  statusCode: number
  success: boolean
  message: string
  data: T
  timestamp: string
  path?: string
}

interface IApiErrorResponse {
  statusCode: number
  success: false
  message: string
  errors?: string[]
  stack?: string  // only in development
  timestamp: string
  path?: string
}

// Pagination
interface IPaginationOptions {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

interface IPaginationMeta {
  total: number
  page: number
  limit: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

interface PaginatedResult<T> {
  items: T[]
  pagination: IPaginationMeta
}

// Middleware Types
interface RequestUser {
  id: number
  email: string
  role: UserRole
}

interface AuthenticatedRequest {
  user: RequestUser
  headers: any
  body: any
  params: any
  query: any
}

console.log("Interfaces defined")
