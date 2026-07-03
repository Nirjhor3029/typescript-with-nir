type CashPayment = {
  method: "cash"
  amount: number
  currency: string
}

type CardPayment = {
  method: "card"
  amount: number
  cardNumber: string
  expiry: string
  cvv: string
}

type BkashPayment = {
  method: "bkash"
  amount: number
  phoneNumber: string
  pin: string
}

type NagadPayment = {
  method: "nagad"
  amount: number
  phoneNumber: string
  pin: string
}

type Payment = CashPayment | CardPayment | BkashPayment | NagadPayment

function processPayment(payment: Payment): string {
  switch (payment.method) {
    case "cash":
      return `Cash payment: ${payment.amount} ${payment.currency}`
    case "card":
      return `Card payment: ${payment.amount} - ending in ${payment.cardNumber.slice(-4)}`
    case "bkash":
      return `Bkash payment: ${payment.amount} from ${payment.phoneNumber}`
    case "nagad":
      return `Nagad payment: ${payment.amount} from ${payment.phoneNumber}`
  }
}

console.log(processPayment({ method: "cash", amount: 500, currency: "BDT" }))
console.log(processPayment({ method: "card", amount: 2000, cardNumber: "1234567890123456", expiry: "12/25", cvv: "123" }))
console.log(processPayment({ method: "bkash", amount: 1500, phoneNumber: "01712345678", pin: "1234" }))
