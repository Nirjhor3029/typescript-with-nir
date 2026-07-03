// ============ API RESPONSE HELPERS ============
class ApiResponse {
  static success<T>(data: T, message: string = "Success", statusCode: number = 200): IApiResponse<T> {
    return {
      statusCode,
      success: true,
      message,
      data,
      timestamp: new Date().toISOString()
    }
  }

  static created<T>(data: T, message: string = "Created successfully"): IApiResponse<T> {
    return ApiResponse.success(data, message, 201)
  }

  static error(
    message: string,
    statusCode: number = 500,
    errors?: string[]
  ): IApiErrorResponse {
    return {
      statusCode,
      success: false,
      message,
      errors,
      timestamp: new Date().toISOString()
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
        hasPrevPage: page > 1
      }
    })
  }
}

// Exception Types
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

// Usage
console.log(ApiResponse.success({ id: 1, name: "Rahim" }, "User found"))
console.log(ApiResponse.error("Something went wrong", 500, ["db_error"]))
console.log(ApiResponse.paginated([{ id: 1 }], 1, 1, 10))

try {
  throw new NotFoundException("User")
} catch (error) {
  if (error instanceof AppException) {
    console.log(`Error: ${error.message} (${error.statusCode})`)
  }
}
