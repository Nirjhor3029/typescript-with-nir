// typeof narrowing
function printValue(value: string | number): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase())
  } else {
    console.log(value.toFixed(2))
  }
}

// instanceof narrowing
class Dog { bark(): void { console.log("Woof!") } }
class Cat { meow(): void { console.log("Meow!") } }

function makeSound(animal: Dog | Cat): void {
  if (animal instanceof Dog) {
    animal.bark()
  } else {
    animal.meow()
  }
}

// DISCRIMINATED UNION
type Circle = { kind: "circle"; radius: number }
type Rectangle = { kind: "rectangle"; width: number; height: number }
type Shape = Circle | Rectangle

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2
    case "rectangle":
      return shape.width * shape.height
  }
}

printValue("hello")
printValue(42)
makeSound(new Dog())
makeSound(new Cat())
console.log(area({ kind: "circle", radius: 5 }))
console.log(area({ kind: "rectangle", width: 10, height: 5 }))
