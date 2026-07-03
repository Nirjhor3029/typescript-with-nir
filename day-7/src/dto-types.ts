// DTOs - Data Transfer Objects
// NestJS এ DTO গুলো class হয় (interface না) কারণ validation decorator লাগে

// Create DTOs
class CreateUserDto {
  name: string
  email: string
  password: string
  phone?: string
}

class CreateProductDto {
  name: string
  description: string
  price: number
  categoryId: number
  stock: number
  images?: string[]
}

class CreateOrderDto {
  userId: number
  items: { productId: number; quantity: number }[]
  paymentMethod: string
  shippingAddress: AddressDto
}

class AddressDto {
  street: string
  city: string
  state: string
  zip: string
  country: string
}

// Update DTOs (Partial)
class UpdateUserDto {
  name?: string
  email?: string
  phone?: string
}

class UpdateProductDto {
  name?: string
  price?: number
  stock?: number
}

// Query DTOs (for filtering/pagination)
class PaginationQueryDto {
  page: number = 1
  limit: number = 10
  sortBy?: string
  sortOrder: "asc" | "desc" = "asc"
}

class ProductFilterDto extends PaginationQueryDto {
  categoryId?: number
  minPrice?: number
  maxPrice?: number
  search?: string
}

console.log("DTOs defined successfully")
