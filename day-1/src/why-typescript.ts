// JAVASCRIPT PROBLEM
function addJS(a, b) {
  return a + b
}
console.log(addJS(10, "20")) // "1020" ❌

// TYPESCRIPT SOLUTION
function addTS(a: number, b: number): number {
  return a + b
}
// console.log(addTS(10, "20")) // ❌ Compile Error
console.log(addTS(10, 20)) // 30 ✅
