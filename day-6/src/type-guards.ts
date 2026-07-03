// typeof Type Guard
function processValue(value: string | number): void {
  if (typeof value === "string") {
    console.log(`String value: ${value.toUpperCase()}`)
  } else {
    console.log(`Number value: ${value.toFixed(2)}`)
  }
}

// instanceof Type Guard
class Admin {
  constructor(public name: string, public permissions: string[]) {}
}

class RegularUser {
  constructor(public name: string, public isVerified: boolean) {}
}

function getUserInfo(user: Admin | RegularUser): void {
  if (user instanceof Admin) {
    console.log(`Admin ${user.name} has permissions: ${user.permissions.join(", ")}`)
  } else {
    console.log(`User ${user.name} is verified: ${user.isVerified}`)
  }
}

// in Operator Type Guard
type Car = { type: "car"; doors: number; brand: string }
type Bike = { type: "bike"; hasGear: boolean; brand: string }

function printVehicleInfo(vehicle: Car | Bike): void {
  if ("doors" in vehicle) {
    console.log(`Car: ${vehicle.brand}, ${vehicle.doors} doors`)
  } else {
    console.log(`Bike: ${vehicle.brand}, Gear: ${vehicle.hasGear}`)
  }
}

// User Defined Type Guard
interface Fish { swim(): void }
interface Bird { fly(): void }

function isFish(animal: Fish | Bird): animal is Fish {
  return (animal as Fish).swim !== undefined
}

function move(animal: Fish | Bird): void {
  if (isFish(animal)) {
    animal.swim()
  } else {
    animal.fly()
  }
}

processValue("hello")
processValue(42)

const admin = new Admin("Rahim", ["read", "write", "delete"])
const user = new RegularUser("Karim", true)
getUserInfo(admin)
getUserInfo(user)

printVehicleInfo({ type: "car", doors: 4, brand: "Toyota" })
printVehicleInfo({ type: "bike", hasGear: true, brand: "Hero" })

move({ swim: () => console.log("Swimming...") })
