// ============ BASE ENTITY ============
interface IEntity {
  id: number
  createdAt: Date
  updatedAt?: Date
  deletedAt?: Date
}

// ============ USER ============
interface UserEntity extends IEntity {
  name: string
  email: string
  password: string
  phone: string
  role: UserRole
  isActive: boolean
  lastLoginAt?: Date
  address?: AddressEntity
}

interface UserProfile {
  id: number
  name: string
  email: string
  phone: string
  role: UserRole
  isActive: boolean
}

// ============ ADDRESS ============
interface AddressEntity extends IEntity {
  userId: number
  street: string
  city: string
  state: string
  zip: string
  country: string
  isDefault: boolean
}

// ============ PRODUCT ============
interface ProductEntity extends IEntity {
  name: string
  description: string
  price: number
  comparePrice?: number
  categoryId: number
  category?: CategoryEntity
  stock: number
  sku: string
  images: string[]
  isActive: boolean
  ratings?: ReviewEntity[]
}

// ============ CATEGORY ============
interface CategoryEntity extends IEntity {
  name: string
  slug: string
  description?: string
  parentId?: number
  children?: CategoryEntity[]
  products?: ProductEntity[]
}

// ============ ORDER ============
interface OrderEntity extends IEntity {
  userId: number
  user?: UserEntity
  items: OrderItemEntity[]
  totalAmount: number
  discountAmount: number
  finalAmount: number
  status: OrderStatus
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  shippingAddress: string
  trackingNumber?: string
  notes?: string
}

interface OrderItemEntity extends IEntity {
  orderId: number
  order?: OrderEntity
  productId: number
  product?: ProductEntity
  quantity: number
  unitPrice: number
  totalPrice: number
}

// ============ REVIEW ============
interface ReviewEntity extends IEntity {
  userId: number
  user?: UserEntity
  productId: number
  product?: ProductEntity
  rating: number
  comment: string
  isApproved: boolean
}

// ============ PAYMENT ============
interface PaymentEntity extends IEntity {
  orderId: number
  order?: OrderEntity
  method: PaymentMethod
  amount: number
  status: PaymentStatus
  transactionId: string
  gatewayResponse?: string
}

// ============ CART ============
interface CartEntity extends IEntity {
  userId: number
  user?: UserEntity
  items: CartItemEntity[]
  totalAmount: number
}

interface CartItemEntity extends IEntity {
  cartId: number
  cart?: CartEntity
  productId: number
  product?: ProductEntity
  quantity: number
  unitPrice: number
  totalPrice: number
}

export type {
  IEntity,
  UserEntity,
  UserProfile,
  AddressEntity,
  ProductEntity,
  CategoryEntity,
  OrderEntity,
  OrderItemEntity,
  ReviewEntity,
  PaymentEntity,
  CartEntity,
  CartItemEntity,
}
