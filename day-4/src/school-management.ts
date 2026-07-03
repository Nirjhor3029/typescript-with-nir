// Abstract base class
abstract class Person {
  constructor(
    public id: number,
    public name: string,
    public email: string
  ) {}

  abstract getRole(): string

  getBasicInfo(): string {
    return `Name: ${this.name}, Email: ${this.email}`
  }
}

class Student extends Person {
  enrolledCourses: Course[] = []

  constructor(
    id: number,
    name: string,
    email: string,
    public grade: number,
    public rollNumber: string
  ) {
    super(id, name, email)
  }

  getRole(): string {
    return "Student"
  }

  enrollCourse(course: Course): void {
    this.enrolledCourses.push(course)
    course.addStudent(this)
  }

  getDetails(): string {
    return `${this.getBasicInfo()}, Roll: ${this.rollNumber}, Grade: ${this.grade}`
  }
}

class Teacher extends Person {
  constructor(
    id: number,
    name: string,
    email: string,
    public subject: string,
    public salary: number
  ) {
    super(id, name, email)
  }

  getRole(): string {
    return "Teacher"
  }

  getDetails(): string {
    return `${this.getBasicInfo()}, Subject: ${this.subject}`
  }
}

class Course {
  students: Student[] = []

  constructor(
    public id: number,
    public name: string,
    public teacher: Teacher,
    public creditHours: number
  ) {}

  addStudent(student: Student): void {
    this.students.push(student)
  }

  getDetails(): string {
    return `Course: ${this.name}, Teacher: ${this.teacher.name}, Students: ${this.students.length}`
  }
}

class School {
  private students: Student[] = []
  private teachers: Teacher[] = []
  private courses: Course[] = []

  addStudent(student: Student): void {
    this.students.push(student)
  }

  addTeacher(teacher: Teacher): void {
    this.teachers.push(teacher)
  }

  addCourse(course: Course): void {
    this.courses.push(course)
  }

  getSchoolSummary(): string {
    return `
=== School Summary ===
Students: ${this.students.length}
Teachers: ${this.teachers.length}
Courses: ${this.courses.length}
=====================`
  }
}

// Usage
const school = new School()

const teacher1 = new Teacher(1, "Mr. Hasan", "hasan@school.com", "Mathematics", 50000)
const teacher2 = new Teacher(2, "Ms. Fatima", "fatima@school.com", "Physics", 55000)

const student1 = new Student(1, "Rahim", "rahim@school.com", 10, "R-101")
const student2 = new Student(2, "Karim", "karim@school.com", 10, "R-102")
const student3 = new Student(3, "Jhuma", "jhuma@school.com", 12, "R-201")

const course1 = new Course(1, "Mathematics 101", teacher1, 3)
const course2 = new Course(2, "Physics 101", teacher2, 4)

school.addTeacher(teacher1)
school.addTeacher(teacher2)
school.addStudent(student1)
school.addStudent(student2)
school.addStudent(student3)
school.addCourse(course1)
school.addCourse(course2)

student1.enrollCourse(course1)
student2.enrollCourse(course1)
student3.enrollCourse(course2)

console.log(course1.getDetails())
console.log(course2.getDetails())
console.log(school.getSchoolSummary())

// Polymorphism
const people: Person[] = [student1, teacher1]
people.forEach(p => {
  console.log(`${p.getRole()}: ${p.getBasicInfo()}`)
})
