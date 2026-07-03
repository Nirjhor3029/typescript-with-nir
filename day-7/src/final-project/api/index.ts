// ============ API RESPONSE BUILDER ============
class ApiResponse {
  static success<T>(data: T, message: string = "Success", statusCode: number = 200): IApiResponse<T> {
    return {
      statusCode,
      success: true,
      message,
      data,
      timestamp: new Date().toISOString(),
    }
  }

  static created<T>(data: T, message: string = "Created successfully"): IApiResponse<T> {
    return ApiResponse.success(data, message, 201)
  }

  static error(message: string, statusCode: number = 500, errors?: string[]): IApiErrorResponse {
    return {
      statusCode,
      success: false,
      message,
      errors,
      timestamp: new Date().toISOString(),
    }
  }

  static paginated<T>(
    items: T[],
    total: number,
    page: number,
    limit: number
  ): IApiResponse<PaginatedResult<T>> {
    const totalPages = Math.ceil(total / limit)
    return ApiResponse.success({
      items,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  }

  static noContent(): IApiResponse<null> {
    return {
      statusCode: 204,
      success: true,
      message: "No content",
      data: null,
      timestamp: new Date().toISOString(),
    }
  }
}

// ============ CUSTOM EXCEPTIONS ============
class AppException extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message)
    this.name = "AppException"
  }
}

class NotFoundException extends AppException {
  constructor(resource: string = "Resource") {
    super(`${resource} not found`, 404, "NOT_FOUND")
    this.name = "NotFoundException"
  }
}

class ValidationException extends AppException {
  constructor(public errors: string[]) {
    super("Validation failed", 422, "VALIDATION_ERROR")
    this.name = "ValidationException"
  }
}

class UnauthorizedException extends AppException {
  constructor(message: string = "Unauthorized") {
    super(message, 401, "UNAUTHORIZED")
    this.name = "UnauthorizedException"
  }
}

class ForbiddenException extends AppException {
  constructor(message: string = "Forbidden") {
    super(message, 403, "FORBIDDEN")
    this.name = "ForbiddenException"
  }
}

class ConflictException extends AppException {
  constructor(message: string = "Resource already exists") {
    super(message, 409, "DUPLICATE_ENTRY")
    this.name = "ConflictException"
  }
}

// ============ GUARD TYPES ============
interface IAuthGuard {
  canActivate(context: any): boolean | Promise<boolean>
}

interface IRolesGuard extends IAuthGuard {
  requiredRoles: UserRole[]
}

// ============ INTERCEPTOR TYPES ============
interface IInterceptor {
  intercept(context: any, next: any): any
}

// ============ MIDDLEWARE TYPES ============
interface IMiddleware {
  use(req: any, res: any, next: (error?: any) => void): void
}

// ============ PIPE TYPES ============
interface IPipe<TInput, TOutput> {
  transform(value: TInput, metadata: any): TOutput
}

// ============ EXAMPLE USAGE ============
function runExample(): void {
  const user = { id: 1, name: "Rahim", email: "rahim@email.com" }

  console.log("\n=== API Response Examples ===\n")

  const successResponse = ApiResponse.success(user, "User found")
  console.log("Success:", JSON.stringify(successResponse, null, 2))

  const createdResponse = ApiResponse.created(user)
  console.log("\nCreated:", JSON.stringify(createdResponse, null, 2))

  const paginatedResponse = ApiResponse.paginated([user], 1, 1, 10)
  console.log("\nPaginated:", JSON.stringify(paginatedResponse, null, 2))

  const errorResponse = ApiResponse.error("User not found", 404, ["invalid_id"])
  console.log("\nError:", JSON.stringify(errorResponse, null, 2))

  console.log("\n=== Exception Examples ===\n")

  try {
    throw new NotFoundException("Product")
  } catch (error) {
    if (error instanceof AppException) {
      console.log(`Exception: [${error.statusCode}] ${error.message} (${error.code})`)
    }
  }

  try {
    throw new ValidationException(["name is required", "email must be valid"])
  } catch (error) {
    if (error instanceof ValidationException) {
      console.log(`Validation Errors: ${error.errors.join(", ")}`)
    }
  }

  try {
    throw new UnauthorizedException("Invalid or expired token")
  } catch (error) {
    if (error instanceof AppException) {
      console.log(`Auth Error: ${error.message}`)
    }
  }

  console.log("\n=== API Response Flow ===\n")

  const response = ApiResponse.success(
    {
      user: { id: 1, name: "Karim", role: "customer" },
      token: "jwt-token-here",
    },
    "Login successful"
  )
  console.log(`Status: ${response.statusCode} | ${response.message}`)
  console.log(`User: ${response.data.user.name} (${response.data.user.role})`)
  console.log(`Timestamp: ${response.timestamp}`)
}

runExample()

export {
  ApiResponse,
  AppException,
  NotFoundException,
  ValidationException,
  UnauthorizedException,
  ForbiddenException,
  ConflictException,
  IAuthGuard,
  IRolesGuard,
  IInterceptor,
  IMiddleware,
  IPipe,
}
