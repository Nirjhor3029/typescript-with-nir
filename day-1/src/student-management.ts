// Student Management System
interface Student {
  name: string
  roll: number
  cgpa: number
  isPassed: boolean
}

const student1: Student = {
  name: "Rahim",
  roll: 101,
  cgpa: 3.75,
  isPassed: true
}

const student2: Student = {
  name: "Karim",
  roll: 102,
  cgpa: 2.50,
  isPassed: true
}

const students: Student[] = [student1, student2]

console.log("Student List:", students)
students.forEach(s => {
  console.log(`${s.name} - CGPA: ${s.cgpa} - ${s.isPassed ? "Passed ✅" : "Failed ❌"}`)
})
