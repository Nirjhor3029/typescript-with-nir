// Interface defining contract
interface IEmployee {
  id: number
  name: string
  department: string
  calculateSalary(): number
  getDetails(): string
}

interface IManager extends IEmployee {
  teamSize: number
  manageTeam(): void
}

// Class implementing interface
class Developer implements IEmployee {
  constructor(
    public id: number,
    public name: string,
    public department: string,
    private hourlyRate: number,
    private hoursWorked: number
  ) {}

  calculateSalary(): number {
    return this.hourlyRate * this.hoursWorked
  }

  getDetails(): string {
    return `Developer: ${this.name} (ID: ${this.id}) - ${this.department}`
  }
}

class TeamManager implements IManager {
  constructor(
    public id: number,
    public name: string,
    public department: string,
    private monthlySalary: number,
    public teamSize: number
  ) {}

  calculateSalary(): number {
    return this.monthlySalary
  }

  getDetails(): string {
    return `Manager: ${this.name} (ID: ${this.id}) - ${this.department}`
  }

  manageTeam(): void {
    console.log(`${this.name} is managing ${this.teamSize} team members`)
  }
}

const dev = new Developer(1, "Rahim", "Engineering", 500, 160)
console.log(dev.getDetails())
console.log(`Salary: ${dev.calculateSalary()}`)

const mgr = new TeamManager(2, "Karim", "Engineering", 120000, 5)
console.log(mgr.getDetails())
mgr.manageTeam()
