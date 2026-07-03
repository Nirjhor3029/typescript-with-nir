// Product type
type Product = {
  id: number
  name: string
  price: number
  quantity: number
}

// Cart type
type Cart = {
  items: Product[]
  totalPrice: number
}

// Functions
function addToCart(cart: Cart, product: Product): Cart {
  return {
    items: [...cart.items, product],
    totalPrice: cart.totalPrice + product.price * product.quantity
  }
}

function removeFromCart(cart: Cart, productId: number): Cart {
  const filtered = cart.items.filter(item => item.id !== productId)
  const total = filtered.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return { items: filtered, totalPrice: total }
}

function calculateTotal(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

// Usage
let myCart: Cart = { items: [], totalPrice: 0 }
const product1: Product = { id: 1, name: "Laptop", price: 50000, quantity: 1 }
const product2: Product = { id: 2, name: "Mouse", price: 1500, quantity: 2 }

myCart = addToCart(myCart, product1)
myCart = addToCart(myCart, product2)

console.log("Cart:", myCart)
console.log("Total:", calculateTotal(myCart))
