// Without Parameter Properties (verbose)
class OldWay {
  public name: string
  public age: number
  private salary: number

  constructor(name: string, age: number, salary: number) {
    this.name = name
    this.age = age
    this.salary = salary
  }
}

// With Parameter Properties (clean - NestJS style)
class NewWay {
  constructor(
    public name: string,
    public age: number,
    private salary: number,
    readonly id: number
  ) {}

  getSalary(): number {
    return this.salary
  }
}

const emp = new NewWay("Rahim", 28, 50000, 101)
console.log(emp.name, emp.age, emp.id)
console.log(emp.getSalary())
