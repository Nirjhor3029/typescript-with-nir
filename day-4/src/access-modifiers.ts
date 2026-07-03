class BankAccount {
  public accountName: string
  private balance: number
  protected accountNumber: string
  readonly bankName: string = "Sonali Bank"

  constructor(accountName: string, initialBalance: number, accountNumber: string) {
    this.accountName = accountName
    this.balance = initialBalance
    this.accountNumber = accountNumber
  }

  // Getter
  get getBalance(): number {
    return this.balance
  }

  // Setter
  set deposit(amount: number) {
    if (amount > 0) {
      this.balance += amount
    }
  }

  public withdraw(amount: number): boolean {
    if (amount <= this.balance) {
      this.balance -= amount
      return true
    }
    return false
  }
}

class SavingsAccount extends BankAccount {
  private interestRate: number = 0.05

  constructor(accountName: string, initialBalance: number, accountNumber: string) {
    super(accountName, initialBalance, accountNumber)
  }

  addInterest(): void {
    // Can access protected accountNumber
    console.log(`Adding interest to account: ${this.accountNumber}`)
    // Can't access private balance directly - use getter
    const interest = this.getBalance * this.interestRate
    this.deposit = interest  // using setter
  }
}

const account = new BankAccount("Rahim", 10000, "ACC-001")
console.log(account.getBalance)
account.deposit = 5000
console.log(account.getBalance)
account.withdraw(3000)
console.log(account.getBalance)

const savings = new SavingsAccount("Karim", 20000, "SAV-001")
savings.addInterest()
console.log(savings.getBalance)
