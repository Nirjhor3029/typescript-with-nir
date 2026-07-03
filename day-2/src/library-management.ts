// Types
type Book = {
  id: number
  title: string
  author: string
  isbn: string
  isAvailable: boolean
}

type Member = {
  id: number
  name: string
  email: string
  borrowedBooks: number[]
}

type Loan = {
  bookId: number
  memberId: number
  borrowDate: Date
  returnDate?: Date
}

// Library class-like module
const library = {
  books: [] as Book[],
  members: [] as Member[],
  loans: [] as Loan[],

  addBook(book: Book): void {
    this.books.push(book)
  },

  addMember(member: Member): void {
    this.members.push(member)
  },

  borrowBook(bookId: number, memberId: number): Loan | string {
    const book = this.books.find(b => b.id === bookId)
    if (!book) return "Book not found"
    if (!book.isAvailable) return "Book not available"

    book.isAvailable = false
    const loan: Loan = {
      bookId,
      memberId,
      borrowDate: new Date()
    }
    this.loans.push(loan)

    const member = this.members.find(m => m.id === memberId)
    if (member) {
      member.borrowedBooks.push(bookId)
    }

    return loan
  },

  returnBook(bookId: number, memberId: number): string {
    const loan = this.loans.find(
      l => l.bookId === bookId && l.memberId === memberId && !l.returnDate
    )
    if (!loan) return "Loan not found"

    loan.returnDate = new Date()
    const book = this.books.find(b => b.id === bookId)
    if (book) book.isAvailable = true

    const member = this.members.find(m => m.id === memberId)
    if (member) {
      member.borrowedBooks = member.borrowedBooks.filter(id => id !== bookId)
    }

    return "Book returned successfully"
  }
}

// Usage
library.addBook({ id: 1, title: "TypeScript Handbook", author: "Microsoft", isbn: "1234", isAvailable: true })
library.addMember({ id: 1, name: "Rahim", email: "rahim@email.com", borrowedBooks: [] })
console.log(library.borrowBook(1, 1))
console.log(library.returnBook(1, 1))
console.log(library.books, library.loans)
