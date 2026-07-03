// Numeric Enum
enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right  // 3
}

console.log(Direction.Up)     // 0
console.log(Direction[0])     // "Up" (reverse mapping)

// String Enum
enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

console.log(Color.Red)        // "RED"

// Enum with Custom Values
enum StatusCode {
  Success = 200,
  NotFound = 404,
  ServerError = 500
}

console.log(StatusCode.NotFound)  // 404

// Const Enum - no runtime code generated
const enum HttpMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE"
}

const method = HttpMethod.GET
// After compilation: const method = "GET"

// Practical Example: Order Status
enum OrderStatus {
  Pending = "PENDING",
  Processing = "PROCESSING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
  Cancelled = "CANCELLED"
}

interface Order {
  id: number
  status: OrderStatus
  items: string[]
}

function updateOrderStatus(order: Order, newStatus: OrderStatus): string {
  order.status = newStatus
  return `Order ${order.id} is now ${newStatus}`
}

const order: Order = { id: 101, status: OrderStatus.Pending, items: ["Laptop", "Mouse"] }
console.log(updateOrderStatus(order, OrderStatus.Processing))
console.log(updateOrderStatus(order, OrderStatus.Shipped))

console.log(Direction, Color, StatusCode, method)
