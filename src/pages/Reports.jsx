import { useMemo, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Bar, Doughnut, Line, Pie } from "react-chartjs-2";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Card,
  CardContent,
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
import { classes, examResults, feePayments, students, subjectMarks } from "../data/schoolData";
import PageHeader from "../components/PageHeader";
import { getAverageScore, getExamGrade, getExamRemark, getStudentPosition } from "../utils/examHelpers";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement
);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: "bottom" },
  },
};

export default function Reports() {
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedStudentId, setSelectedStudentId] = useState("");

  const averageByGrade = useMemo(() => {
    return classes.map((item) => {
      const classStudents = students.filter((student) => student.className === item.name);
      const average = Math.round(
        classStudents.reduce((total, student) => total + student.averageScore, 0) / classStudents.length
      );
      return { label: item.name, average, students: classStudents.length };
    });
  }, []);

  const attendanceByGrade = useMemo(() => {
    return classes.map((item) => {
      const classStudents = students.filter((student) => student.className === item.name);
      const average = Math.round(
        classStudents.reduce((total, student) => total + student.attendance, 0) / classStudents.length
      );
      return { label: item.name, average };
    });
  }, []);

  const genderCounts = useMemo(() => {
    return students.reduce(
      (acc, student) => {
        acc[student.gender] = (acc[student.gender] || 0) + 1;
        return acc;
      },
      {}
    );
  }, []);

  const feeTotals = useMemo(() => {
    return feePayments.reduce(
      (acc, payment) => {
        acc.paid += payment.paid;
        acc.balance += payment.amount - payment.paid;
        return acc;
      },
      { paid: 0, balance: 0 }
    );
  }, []);

  const averageScores = useMemo(
    () => students.map((student) => student.averageScore),
    []
  );

  const classOptions = ["All", ...classes.map((item) => item.name)];

  const reportStudents = useMemo(() => {
    if (selectedClass === "All") return students;
    return students.filter((student) => student.className === selectedClass);
  }, [selectedClass]);

  const selectedStudent = students.find((student) => student.id === Number(selectedStudentId));
  const selectedMarks = selectedStudent ? subjectMarks[selectedStudent.id] || [] : [];
  const selectedAverage = selectedStudent ? getAverageScore(selectedMarks) : 0;
  const selectedExam = selectedStudent ? examResults[selectedStudent.id] : null;
  const selectedPosition = selectedStudent ? getStudentPosition(selectedStudent, reportStudents) : 0;

  const handlePrint = () => {
    window.print();
  };

  const downloadPdf = () => {
    if (!selectedStudent || !selectedExam) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Student Examination Report Form", pageWidth / 2, 16, { align: "center" });
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`${selectedExam.term} ${selectedExam.year} Academic Report`, pageWidth / 2, 24, { align: "center" });

    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text("Student Details", 14, 36);
    doc.setFont("helvetica", "normal");

    const details = [
      ["Student Name", selectedStudent.name],
      ["Admission Number", selectedStudent.admissionNo],
      ["Class", selectedStudent.className],
      ["Guardian", selectedStudent.guardian],
      ["Attendance", `${selectedStudent.attendance}%`],
      ["Class Position", `${selectedPosition}${getOrdinal(selectedPosition)}`],
      ["Average Score", `${selectedAverage}%`],
      ["Overall Grade", getExamGrade(selectedAverage)],
    ];

    let yPosition = 43;
    details.forEach(([label, value]) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${label}:`, 14, yPosition);
      doc.setFont("helvetica", "normal");
      doc.text(String(value), 55, yPosition, { maxWidth: 140 });
      yPosition += 7;
    });

    autoTable(doc, {
      startY: yPosition + 4,
      head: [["Subject", "Score", "Grade", "Remark"]],
      body: selectedMarks.map((mark) => [
        mark.subject,
        `${mark.score}%`,
        getExamGrade(mark.score),
        getExamRemark(mark.score),
      ]),
      theme: "grid",
      styles: { fontSize: 8 },
      headStyles: { fillColor: [25, 118, 210] },
    });

    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFont("helvetica", "bold");
    doc.text("Teacher Comment", 14, finalY);
    doc.setFont("helvetica", "normal");
    doc.text(selectedExam.teacherComment, 14, finalY + 7, { maxWidth: 180 });

    const signatureY = Math.max(finalY + 35, doc.internal.pageSize.height - 35);
    doc.line(14, signatureY, 80, signatureY);
    doc.line(128, signatureY, 194, signatureY);
    doc.setFontSize(8);
    doc.text("Class Teacher", 14, signatureY + 5);
    doc.text("Principal", 128, signatureY + 5);

    const filename = `${selectedStudent.name.replace(/[^a-z0-9]/gi, "_")}_${selectedExam.term}_${selectedExam.year}_Report.pdf`;
    doc.save(filename);
  };

  return (
    <>
      <PageHeader
        title="Reports"
        subtitle="Visual academic, attendance, demographic, and fee performance reports for school leadership."
      />

      <Paper
        sx={{
          p: 2,
          mb: 3,
          border: 2,
          borderColor: "primary.main",
          bgcolor: "#e3f2fd",
          boxShadow: 3,
          position: "sticky",
          top: 72,
          zIndex: 5,
        }}
        className="no-print"
      >
        <Alert severity="info" sx={{ mb: 2 }}>
          <AlertTitle>Report Generator</AlertTitle>
          Use these dropdowns to choose the exact student report. After selecting the student, click <strong>Download PDF</strong> below the report form.
        </Alert>
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
          1. Choose Class
        </Typography>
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
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
              2. Choose Student Name
            </Typography>
            <TextField
              select
              fullWidth
              label="Student Name"
              value={selectedStudentId}
              onChange={(event) => setSelectedStudentId(event.target.value)}
            >
              {reportStudents.map((student) => (
                <MenuItem key={student.id} value={student.id}>
                  {student.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {selectedStudent && selectedExam ? (
        <Paper id="printable-report" sx={{ p: 3, mb: 3 }}>
          <Box sx={{ textAlign: "center", borderBottom: 2, borderColor: "divider", pb: 2, mb: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 900 }}>
              Student Examination Report Form
            </Typography>
            <Typography color="text.secondary">
              {selectedExam.term} {selectedExam.year} Academic Report
            </Typography>
          </Box>

          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={6}>
              <ReportField label="Student Name" value={selectedStudent.name} />
              <ReportField label="Admission Number" value={selectedStudent.admissionNo} />
              <ReportField label="Class" value={selectedStudent.className} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <ReportField label="Guardian" value={selectedStudent.guardian} />
              <ReportField label="Attendance" value={`${selectedStudent.attendance}%`} />
              <ReportField label="Class Position" value={`${selectedPosition}${getOrdinal(selectedPosition)}`} />
            </Grid>
          </Grid>

          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Subject</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Grade</TableCell>
                  <TableCell>Remark</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {selectedMarks.map((mark) => (
                  <TableRow key={mark.subject}>
                    <TableCell>{mark.subject}</TableCell>
                    <TableCell>{mark.score}%</TableCell>
                    <TableCell>{getExamGrade(mark.score)}</TableCell>
                    <TableCell>{getExamRemark(mark.score)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} sm={4}>
              <ReportField label="Average Score" value={`${selectedAverage}%`} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ReportField label="Overall Grade" value={getExamGrade(selectedAverage)} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ReportField label="Teacher Comment" value={selectedExam.teacherComment} />
            </Grid>
          </Grid>

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 5, gap: 4 }}>
            <Box sx={{ borderTop: 1, borderColor: "text.primary", pt: 1, width: "45%" }}>
              <Typography align="center" variant="body2">
                Class Teacher
              </Typography>
            </Box>
            <Box sx={{ borderTop: 1, borderColor: "text.primary", pt: 1, width: "45%" }}>
              <Typography align="center" variant="body2">
                Principal
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3, gap: 2 }} className="no-print">
            <Button variant="outlined" onClick={handlePrint}>
              Print
            </Button>
            <Button variant="contained" onClick={downloadPdf}>
              Download PDF
            </Button>
          </Box>
        </Paper>
      ) : (
        <Paper sx={{ p: 3, mb: 3 }} className="no-print">
          <Typography color="text.secondary">
            Select a class and student name to generate a printable report form.
          </Typography>
        </Paper>
      )}

      <Grid container spacing={3} className="reports-charts">
        <Grid item xs={12} md={6}>
          <ChartCard title="Average Performance by Class">
            <Bar
              data={{
                labels: averageByGrade.map((item) => item.label),
                datasets: [
                  {
                    label: "Average Score",
                    data: averageByGrade.map((item) => item.average),
                    backgroundColor: "#1976d2",
                  },
                ],
              }}
              options={chartOptions}
            />
          </ChartCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <ChartCard title="Attendance by Class">
            <Line
              data={{
                labels: attendanceByGrade.map((item) => item.label),
                datasets: [
                  {
                    label: "Attendance %",
                    data: attendanceByGrade.map((item) => item.average),
                    borderColor: "#2e7d32",
                    backgroundColor: "rgba(46, 125, 50, 0.15)",
                    tension: 0.3,
                  },
                ],
              }}
              options={chartOptions}
            />
          </ChartCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <ChartCard title="Gender Distribution">
            <Pie
              data={{
                labels: Object.keys(genderCounts),
                datasets: [
                  {
                    data: Object.values(genderCounts),
                    backgroundColor: ["#1976d2", "#ec4899"],
                  },
                ],
              }}
              options={chartOptions}
            />
          </ChartCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <ChartCard title="Fee Collection">
            <Doughnut
              data={{
                labels: ["Collected", "Outstanding"],
                datasets: [
                  {
                    data: [feeTotals.paid, feeTotals.balance],
                    backgroundColor: ["#2e7d32", "#d32f2f"],
                  },
                ],
              }}
              options={chartOptions}
            />
          </ChartCard>
        </Grid>
        <Grid item xs={12}>
          <ChartCard title="Student Performance Distribution">
            <Line
              data={{
                labels: students.map((student) => student.name.split(" ")[0]),
                datasets: [
                  {
                    label: "Average Score",
                    data: averageScores,
                    borderColor: "#7c3aed",
                    backgroundColor: "rgba(124, 58, 237, 0.15)",
                    tension: 0.3,
                  },
                ],
              }}
              options={chartOptions}
            />
          </ChartCard>
        </Grid>
      </Grid>
    </>
  );
}

function ReportField({ label, value }) {
  return (
    <Box sx={{ mb: 1 }}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography sx={{ fontWeight: 700 }}>{value}</Typography>
    </Box>
  );
}

function ChartCard({ title, children }) {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
          {title}
        </Typography>
        <BoxHeight>{children}</BoxHeight>
      </CardContent>
    </Card>
  );
}

function BoxHeight({ children }) {
  return <div style={{ height: 320 }}>{children}</div>;
}

function getOrdinal(position) {
  const lastDigit = position % 10;
  const lastTwoDigits = position % 100;
  if (lastDigit === 1 && lastTwoDigits !== 11) return "st";
  if (lastDigit === 2 && lastTwoDigits !== 12) return "nd";
  if (lastDigit === 3 && lastTwoDigits !== 13) return "rd";
  return "th";
}
