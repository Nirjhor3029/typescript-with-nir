// Abstract Class
abstract class Animal {
  constructor(public name: string) {}

  // Concrete method
  eat(): void {
    console.log(`${this.name} is eating`)
  }

  // Abstract method - must be implemented by child
  abstract makeSound(): void
}

class Dog extends Animal {
  constructor(name: string) {
    super(name)
  }

  makeSound(): void {
    console.log("Woof! Woof!")
  }
}

class Cat extends Animal {
  constructor(name: string) {
    super(name)
  }

  makeSound(): void {
    console.log("Meow! Meow!")
  }
}

const dog = new Dog("Buddy")
const cat = new Cat("Kitty")

dog.eat()
dog.makeSound()
cat.eat()
cat.makeSound()
