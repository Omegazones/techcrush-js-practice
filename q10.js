const studentObject = [
  { name: "faithful", score: 99, grade: "A" },
  { name: "faithful", score: 99, grade: "A" },
  { name: "faithful", score: 99, grade: "A" },
];

function summarizeStudent(students) {
  return students.map(
    (student) =>
      `${student.name} scored ${student.score} - Grade: ${student.grade},`,
  );
}

console.log(summarizeStudent(studentObject));
