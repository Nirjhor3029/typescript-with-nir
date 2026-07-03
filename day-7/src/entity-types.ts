// Entities - Database Models (like TypeORM entities)

interface IEntity {
  id: number
  createdAt: Date
  updatedAt?: Date
  deletedAt?: Date
}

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

interface AddressEntity extends IEntity {
  userId: number
  street: string
  city: string
  state: string
  zip: string
  country: string
  isDefault: boolean
}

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

interface CategoryEntity extends IEntity {
  name: string
  slug: string
  description?: string
  parentId?: number
  children?: CategoryEntity[]
  products?: ProductEntity[]
}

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
  shippingAddress: string // JSON string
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

interface ReviewEntity extends IEntity {
  userId: number
  user?: UserEntity
  productId: number
  product?: ProductEntity
  rating: number
  comment: string
  isApproved: boolean
}

interface PaymentEntity extends IEntity {
  orderId: number
  order?: OrderEntity
  method: PaymentMethod
  amount: number
  status: PaymentStatus
  transactionId: string
  gatewayResponse?: string
}

console.log("Entities defined")
