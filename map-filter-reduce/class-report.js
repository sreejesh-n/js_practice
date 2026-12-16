function sum(a, e) {
  return a + e;
}

function average(marks) {
  return marks.reduce(sum, 0) / marks.length;
}

function getAverageMarks(student) {
  return { ...student, averageMarks: average(student.marks) };
}

function hasPassed(student) {
  return student.averageMarks >= 50;
}

function studentName(student) {
  return student.name;
}

const students = [
  { name: "Amit", marks: [75, 80, 90] },
  { name: "Priya", marks: [30, 35, 40] },
  { name: "Rahul", marks: [85, 90, 95] },
  { name: "Neha", marks: [45, 50, 55] },
];

const studentsWhoPassed = students
  .map(getAverageMarks)
  .filter(hasPassed)
  .map(studentName);

console.log(studentsWhoPassed);
