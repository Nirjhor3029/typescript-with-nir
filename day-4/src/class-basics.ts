// Basic Class
class Person {
  name: string
  age: number

  constructor(name: string, age: number) {
    this.name = name
    this.age = age
  }

  introduce(): string {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old.`
  }
}

const person1 = new Person("Alice", 25)
console.log(person1.introduce())

// Readonly Property
class Car {
  readonly brand: string
  readonly wheels: number = 4

  constructor(brand: string) {
    this.brand = brand
  }
}

const car = new Car("Toyota")
console.log(car.brand)
// car.brand = "Honda" // ❌ Error

// Static Members
class MathUtils {
  static PI: number = 3.1416

  static add(a: number, b: number): number {
    return a + b
  }
}

console.log(MathUtils.PI)
console.log(MathUtils.add(10, 20))
