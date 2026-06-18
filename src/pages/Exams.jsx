import { useMemo, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { classes, examResults, students, subjectMarks } from "../data/schoolData";
import PageHeader from "../components/PageHeader";
import { getAverageScore, getExamGrade, getExamRemark, getStudentPosition } from "../utils/examHelpers";

export default function Exams() {
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedStudentId, setSelectedStudentId] = useState("");

  const classOptions = ["All", ...classes.map((item) => item.name)];

  const classStudents = useMemo(() => {
    if (selectedClass === "All") return students;
    return students.filter((student) => student.className === selectedClass);
  }, [selectedClass]);

  const studentOptions = classStudents;
  const selectedStudent = students.find((student) => student.id === Number(selectedStudentId));
  const marks = selectedStudent ? subjectMarks[selectedStudent.id] || [] : [];
  const average = selectedStudent ? getAverageScore(marks) : 0;
  const examResult = selectedStudent ? examResults[selectedStudent.id] : null;
  const position = selectedStudent ? getStudentPosition(selectedStudent, classStudents) : 0;

  return (
    <>
      <PageHeader
        title="Exams"
        subtitle="Select a class and student to view hardcoded examination results."
      />
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label="Class"
              value={selectedClass}
              onChange={(event) => {
                setSelectedClass(event.target.value);
                setSelectedStudentId("");
              }}
            >
              {classOptions.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label="Student Name"
              value={selectedStudentId}
              onChange={(event) => setSelectedStudentId(event.target.value)}
              disabled={!selectedClass}
            >
              {studentOptions.map((student) => (
                <MenuItem key={student.id} value={student.id}>
                  {student.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {!selectedStudent && (
        <Card>
          <CardContent>
            <Typography color="text.secondary">
              Choose a class and student name to view the examination report.
            </Typography>
          </CardContent>
        </Card>
      )}

      {selectedStudent && examResult && (
        <>
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={4}>
              <SummaryCard label="Average Score" value={`${average}%`} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <SummaryCard label="Class Position" value={position ? `${position}${getOrdinal(position)}` : "-"} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <SummaryCard label="Overall Grade" value={getExamGrade(average)} />
            </Grid>
          </Grid>

          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, alignItems: "center", flexWrap: "wrap", mb: 2 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {examResult.term} {examResult.year} Results
                  </Typography>
                  <Typography color="text.secondary">
                    {selectedStudent.name} • {selectedStudent.className} • {selectedStudent.admissionNo}
                  </Typography>
                </Box>
                <Chip label={getExamRemark(average)} color={average >= 70 ? "success" : "warning"} />
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Subject</TableCell>
                      <TableCell>Score</TableCell>
                      <TableCell>Grade</TableCell>
                      <TableCell>Remark</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {marks.map((mark) => (
                      <TableRow key={mark.subject}>
                        <TableCell>{mark.subject}</TableCell>
                        <TableCell>{mark.score}%</TableCell>
                        <TableCell>
                          <Chip label={getExamGrade(mark.score)} size="small" color={mark.score >= 80 ? "success" : mark.score >= 70 ? "primary" : "warning"} />
                        </TableCell>
                        <TableCell>{getExamRemark(mark.score)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                Teacher Comment
              </Typography>
              <Typography color="text.secondary">
                {examResult.teacherComment}
              </Typography>
            </CardContent>
          </Card>
        </>
      )}
    </>
  );
}

function SummaryCard({ label, value }) {
  return (
    <Card sx={{ borderLeft: "5px solid #1976d2" }}>
      <CardContent>
        <Typography color="text.secondary">{label}</Typography>
        <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

function getOrdinal(position) {
  const lastDigit = position % 10;
  const lastTwoDigits = position % 100;
  if (lastDigit === 1 && lastTwoDigits !== 11) return "st";
  if (lastDigit === 2 && lastTwoDigits !== 12) return "nd";
  if (lastDigit === 3 && lastTwoDigits !== 13) return "rd";
  return "th";
}
