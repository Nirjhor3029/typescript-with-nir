// ============ CREATE DTOS ============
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

class CreateCategoryDto {
  name: string
  slug: string
  description?: string
  parentId?: number
}

class CreateOrderDto {
  userId: number
  items: OrderItemInput[]
  paymentMethod: string
  shippingAddress: AddressDto
  notes?: string
}

class OrderItemInput {
  productId: number
  quantity: number
}

class CreateReviewDto {
  userId: number
  productId: number
  rating: number
  comment: string
}

class CreatePaymentDto {
  orderId: number
  method: PaymentMethod
  amount: number
}

class AddressDto {
  street: string
  city: string
  state: string
  zip: string
  country: string
}

// ============ UPDATE DTOS ============
class UpdateUserDto {
  name?: string
  email?: string
  phone?: string
}

class UpdateProductDto {
  name?: string
  description?: string
  price?: number
  stock?: number
  isActive?: boolean
}

class UpdateCategoryDto {
  name?: string
  slug?: string
  description?: string
  parentId?: number
}

class UpdateOrderDto {
  status?: OrderStatus
  trackingNumber?: string
  notes?: string
}

// ============ QUERY DTOS ============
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
  isActive?: boolean
}

class OrderFilterDto extends PaginationQueryDto {
  userId?: number
  status?: OrderStatus
  startDate?: Date
  endDate?: Date
  minAmount?: number
  maxAmount?: number
}

export {
  CreateUserDto,
  CreateProductDto,
  CreateCategoryDto,
  CreateOrderDto,
  OrderItemInput,
  CreateReviewDto,
  CreatePaymentDto,
  AddressDto,
  UpdateUserDto,
  UpdateProductDto,
  UpdateCategoryDto,
  UpdateOrderDto,
  PaginationQueryDto,
  ProductFilterDto,
  OrderFilterDto,
}
