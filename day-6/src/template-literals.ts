// Template Literal Types
type EventName = `on${string}`
// Matches: "onClick", "onChange", "onSubmit", etc.

type HorizontalAlignment = "left" | "center" | "right"
type VerticalAlignment = "top" | "middle" | "bottom"

type Alignment = `${VerticalAlignment}-${HorizontalAlignment}`
// "top-left" | "top-center" | "top-right" | "middle-left" | ...

type ColorShade = "light" | "dark"
type BaseColor = "red" | "green" | "blue"
type ThemeColor = `${ColorShade}-${BaseColor}`
// "light-red" | "light-green" | "light-blue" | "dark-red" | ...

// Practical: CSS Properties
type CssSize = `${number}px` | `${number}rem` | `${number}%` | auto

function setWidth(width: CssSize): string {
  return `Width set to ${width}`
}

console.log(setWidth("100px"))
console.log(setWidth("50%"))
console.log(setWidth("auto"))
// console.log(setWidth("abc")) // ❌ Error

// Practical: API Endpoints
type Resource = "users" | "products" | "orders"
type ApiVersion = "v1" | "v2"
type ApiEndpoint = `/${ApiVersion}/${Resource}`
// "/v1/users" | "/v1/products" | ...

const endpoint: ApiEndpoint = "/v1/users"
console.log(`API Endpoint: ${endpoint}`)
