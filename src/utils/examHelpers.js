export function getExamGrade(score) {
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 50) return "D";
  return "E";
}

export function getExamRemark(score) {
  if (score >= 80) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 60) return "Average";
  if (score >= 50) return "Pass";
  return "Needs Improvement";
}

export function getAverageScore(marks) {
  if (!marks.length) return 0;
  return Math.round(marks.reduce((total, mark) => total + mark.score, 0) / marks.length);
}

export function getStudentPosition(student, classStudents) {
  const sorted = [...classStudents].sort((a, b) => b.averageScore - a.averageScore);
  return sorted.findIndex((item) => item.id === student.id) + 1;
}
