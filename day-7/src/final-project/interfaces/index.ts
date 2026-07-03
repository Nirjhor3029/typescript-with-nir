// ============ REPOSITORY INTERFACES ============
interface IBaseRepository<T extends IEntity> {
  findAll(filter?: any): Promise<T[]>
  findById(id: number): Promise<T | null>
  findOne(filter: Partial<T>): Promise<T | null>
  create(data: Partial<T>): Promise<T>
  update(id: number, data: Partial<T>): Promise<T | null>
  delete(id: number): Promise<boolean>
  count(filter?: any): Promise<number>
}

// ============ SERVICE INTERFACES ============
interface IBaseService<T extends IEntity> {
  getAll(page?: number, limit?: number): Promise<PaginatedResult<T>>
  getById(id: number): Promise<T | null>
  create(data: any): Promise<T>
  update(id: number, data: any): Promise<T | null>
  delete(id: number): Promise<boolean>
}

interface IUserService extends IBaseService<UserEntity> {
  findByEmail(email: string): Promise<UserEntity | null>
  login(dto: ILoginRequest): Promise<IAuthResponse>
  register(dto: IRegisterRequest): Promise<UserEntity>
  getProfile(userId: number): Promise<UserProfile>
  updateProfile(userId: number, dto: UpdateUserDto): Promise<UserProfile>
}

interface IProductService extends IBaseService<ProductEntity> {
  findByCategory(categoryId: number): Promise<ProductEntity[]>
  search(query: string): Promise<ProductEntity[]>
  updateStock(productId: number, quantity: number): Promise<void>
}

interface IOrderService extends IBaseService<OrderEntity> {
  getUserOrders(userId: number): Promise<OrderEntity[]>
  cancelOrder(orderId: number): Promise<OrderEntity>
  updateOrderStatus(orderId: number, status: OrderStatus): Promise<OrderEntity>
}

// ============ AUTH INTERFACES ============
interface IJwtPayload {
  sub: number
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

// ============ API INTERFACES ============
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
  stack?: string
  timestamp: string
  path?: string
}

// ============ PAGINATION ============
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

// ============ REQUEST TYPES ============
interface RequestUser {
  id: number
  email: string
  role: UserRole
}

interface AuthenticatedRequest {
  user: RequestUser
  headers: Record<string, string>
  body: any
  params: Record<string, string>
  query: Record<string, string>
}

// ============ CONFIG INTERFACES ============
interface IDatabaseConfig {
  host: string
  port: number
  username: string
  password: string
  database: string
  synchronize: boolean
}

interface IJwtConfig {
  secret: string
  expiresIn: string
  refreshSecret: string
  refreshExpiresIn: string
}

interface IAppConfig {
  port: number
  environment: "development" | "production" | "test"
  cors: boolean
}

export type {
  IBaseRepository,
  IBaseService,
  IUserService,
  IProductService,
  IOrderService,
  IJwtPayload,
  IAuthResponse,
  ILoginRequest,
  IRegisterRequest,
  IApiResponse,
  IApiErrorResponse,
  IPaginationOptions,
  IPaginationMeta,
  PaginatedResult,
  RequestUser,
  AuthenticatedRequest,
  IDatabaseConfig,
  IJwtConfig,
  IAppConfig,
}
