// E-commerce Type System

// ============ ENUMS ============
enum ProductCategory {
  Electronics = "ELECTRONICS",
  Clothing = "CLOTHING",
  Food = "FOOD",
  Books = "BOOKS",
  Sports = "SPORTS"
}

enum OrderStatus {
  Pending = "PENDING",
  Confirmed = "CONFIRMED",
  Processing = "PROCESSING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
  Cancelled = "CANCELLED"
}

enum PaymentMethod {
  Cash = "CASH",
  Card = "CARD",
  Bkash = "BKASH",
  Nagad = "NAGAD"
}

enum UserRole {
  Admin = "ADMIN",
  Customer = "CUSTOMER",
  Seller = "SELLER"
}

// ============ INTERFACES ============
interface User {
  id: number
  name: string
  email: string
  role: UserRole
  createdAt: Date
  address?: Address
}

interface Address {
  street: string
  city: string
  state: string
  zip: string
  country: string
}

interface Product {
  id: number
  name: string
  description: string
  price: number
  category: ProductCategory
  stock: number
  images: string[]
  createdAt: Date
  updatedAt?: Date
}

interface CartItem {
  product: Product
  quantity: number
}

interface Cart {
  userId: number
  items: CartItem[]
  totalAmount: number
}

interface Order {
  id: number
  userId: number
  items: CartItem[]
  totalAmount: number
  status: OrderStatus
  paymentMethod: PaymentMethod
  shippingAddress: Address
  createdAt: Date
  updatedAt?: Date
}

// ============ TYPE GUARDS ============
function isProduct(obj: any): obj is Product {
  return obj && typeof obj.price === "number" && typeof obj.name === "string"
}

function isOrderDelivered(order: Order): boolean {
  return order.status === OrderStatus.Delivered
}

// ============ UTILITY ============
type ProductPreview = Pick<Product, "id" | "name" | "price" | "category">
type OrderSummary = Omit<Order, "items" | "shippingAddress">
type PartialOrder = Partial<Order>

// ============ SERVICE ============
class EcommerceService {
  private products: Product[] = []
  private orders: Order[] = []
  private currentOrderId = 1

  addProduct(product: Product): void {
    this.products.push(product)
  }

  getProducts(): Product[] {
    return this.products
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id)
  }

  placeOrder(userId: number, cart: Cart, paymentMethod: PaymentMethod): Order {
    const order: Order = {
      id: this.currentOrderId++,
      userId,
      items: cart.items,
      totalAmount: cart.totalAmount,
      status: OrderStatus.Pending,
      paymentMethod,
      shippingAddress: cart.items[0]?.product?.name ? { street: "", city: "", state: "", zip: "", country: "" } : { street: "N/A", city: "N/A", state: "N/A", zip: "N/A", country: "N/A" },
      createdAt: new Date()
    }

    this.orders.push(order)
    return order
  }

  updateOrderStatus(orderId: number, status: OrderStatus): string {
    const order = this.orders.find(o => o.id === orderId)
    if (!order) return "Order not found"

    order.status = status
    order.updatedAt = new Date()
    return `Order ${orderId} is now ${status}`
  }

  getOrdersByUser(userId: number): Order[] {
    return this.orders.filter(o => o.userId === userId)
  }

  getLowStockProducts(threshold: number = 10): Product[] {
    return this.products.filter(p => p.stock < threshold)
  }
}

// Usage
const service = new EcommerceService()

service.addProduct({ id: 1, name: "Laptop", description: "High performance laptop", price: 55000, category: ProductCategory.Electronics, stock: 15, images: ["laptop.jpg"], createdAt: new Date() })
service.addProduct({ id: 2, name: "T-Shirt", description: "Cotton T-Shirt", price: 800, category: ProductCategory.Clothing, stock: 5, images: ["tshirt.jpg"], createdAt: new Date() })

console.log("Products:", service.getProducts())
console.log("Low Stock:", service.getLowStockProducts(10))

const cart: Cart = { userId: 1, items: [{ product: service.getProductById(1)!, quantity: 1 }], totalAmount: 55000 }
const order = service.placeOrder(1, cart, PaymentMethod.Bkash)
console.log("Order:", order)
console.log(service.updateOrderStatus(order.id, OrderStatus.Confirmed))
console.log(service.updateOrderStatus(order.id, OrderStatus.Shipped))
