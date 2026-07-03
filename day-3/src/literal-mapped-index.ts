// LITERAL TYPES
let direction: "up" | "down" | "left" | "right"
direction = "up"
// direction = "forward" // ❌ Error

type DiceValue = 1 | 2 | 3 | 4 | 5 | 6
let dice: DiceValue = 4

// MAPPED TYPES
type Features = { darkMode: boolean; fontSize: number }
type FeatureFlags = { [K in keyof Features]: boolean }
// Result: { darkMode: boolean; fontSize: boolean }

// INDEX SIGNATURE
type Dictionary = {
  [key: string]: string | number
  // Can have specific known properties too
  name: string
}
const dict: Dictionary = { name: "test", age: 25, city: "Dhaka" }

console.log(direction, dice, dict)
