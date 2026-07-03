// ============ ENUMS ============
enum UserRole {
  Admin = "admin",
  Customer = "customer",
  Seller = "seller",
  Moderator = "moderator",
}

enum OrderStatus {
  Pending = "pending",
  Confirmed = "confirmed",
  Processing = "processing",
  Shipped = "shipped",
  Delivered = "delivered",
  Cancelled = "cancelled",
  Refunded = "refunded",
}

enum PaymentMethod {
  Cash = "cash",
  Card = "card",
  Bkash = "bkash",
  Nagad = "nagad",
  Rocket = "rocket",
}

enum PaymentStatus {
  Pending = "pending",
  Completed = "completed",
  Failed = "failed",
  Refunded = "refunded",
}

enum ProductSortBy {
  PriceAsc = "price_asc",
  PriceDesc = "price_desc",
  Newest = "newest",
  Oldest = "oldest",
  Popular = "popular",
  Rating = "rating",
}

// ============ CONSTANTS ============
const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 10,
  MAX_LIMIT: 100,
} as const

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  VALIDATION_ERROR: 422,
  INTERNAL_SERVER_ERROR: 500,
} as const

const ERROR_CODES = {
  VALIDATION_ERROR: "VALIDATION_ERROR",
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",
  NOT_FOUND: "NOT_FOUND",
  DUPLICATE_ENTRY: "DUPLICATE_ENTRY",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const

const BUSINESS_RULES = {
  MAX_LOGIN_ATTEMPTS: 5,
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 64,
  TOKEN_EXPIRY: "1h",
  REFRESH_TOKEN_EXPIRY: "7d",
  MAX_CART_ITEMS: 50,
  MIN_ORDER_AMOUNT: 50,
  FREE_SHIPPING_THRESHOLD: 1000,
} as const

export {
  UserRole,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  ProductSortBy,
  PAGINATION_DEFAULTS,
  HTTP_STATUS,
  ERROR_CODES,
  BUSINESS_RULES,
}
