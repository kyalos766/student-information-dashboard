import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Paper,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Typography,
} from "@mui/material";
import { feePayments, students, subjectMarks } from "../data/schoolData";
import PageHeader from "../components/PageHeader";
import StatusChip from "../components/StatusChip";

export default function StudentProfile() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState(0);
  const student = students.find((item) => item.id === parseInt(id));
  const marks = subjectMarks[student?.id] || [];
  const payment = feePayments.find((item) => item.studentId === student?.id);
  const feeProgress = payment ? Math.round((payment.paid / payment.amount) * 100) : 0;

  const performanceLabel = useMemo(() => {
    if (!student) return "";
    if (student.averageScore >= 85) return "Excellent";
    if (student.averageScore >= 75) return "Good";
    if (student.averageScore >= 65) return "Average";
    return "Needs Improvement";
  }, [student]);

  if (!student) {
    return (
      <PageHeader
        title="Student not found"
        subtitle="The requested student profile does not exist."
      />
    );
  }

  return (
    <>
      <PageHeader
        title={student.name}
        subtitle={`${student.admissionNo} • ${student.className} • ${student.guardian}`}
        action={<StatusChip status={student.status} />}
      />

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">Average Score</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>
                {student.averageScore}%
              </Typography>
              <LinearProgress variant="determinate" value={student.averageScore} sx={{ mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">Attendance</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>
                {student.attendance}%
              </Typography>
              <LinearProgress variant="determinate" value={student.attendance} sx={{ mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">Fees Balance</Typography>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                KES {student.feesBalance.toLocaleString()}
              </Typography>
              <LinearProgress variant="determinate" value={feeProgress} sx={{ mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">Performance</Typography>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                {performanceLabel}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Paper sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={(event, newValue) => setActiveTab(newValue)}>
          <Tab label="Personal Info" />
          <Tab label="Academic Info" />
          <Tab label="Attendance" />
          <Tab label="Fees" />
        </Tabs>
      </Paper>

      {activeTab === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                  Personal Details
                </Typography>
                <ProfileGrid student={student} />
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                  Guardian Details
                </Typography>
                <ProfileGrid student={student} guardian />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 1 && (
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
              Subject Performance
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Subject</TableCell>
                    <TableCell>Score</TableCell>
                    <TableCell>Grade</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {marks.map((mark) => (
                    <TableRow key={mark.subject}>
                      <TableCell>{mark.subject}</TableCell>
                      <TableCell>{mark.score}%</TableCell>
                      <TableCell>
                        <Chip label={getGrade(mark.score)} color={mark.score >= 80 ? "success" : mark.score >= 70 ? "primary" : "warning"} size="small" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}

      {activeTab === 2 && (
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
              Attendance Summary
            </Typography>
            <ProfileGrid student={student} attendance />
          </CardContent>
        </Card>
      )}

      {activeTab === 3 && (
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
              Fee Statement
            </Typography>
            <ProfileGrid student={student} fees payment={payment} />
          </CardContent>
        </Card>
      )}
    </>
  );
}

function ProfileGrid({ student, guardian, attendance, fees, payment }) {
  if (guardian) {
    return (
      <InfoList
        items={[
          ["Guardian Name", student.guardian],
          ["Relationship", "Parent/Guardian"],
          ["Email", student.contact],
          ["Phone", student.phone],
          ["Address", student.address],
        ]}
      />
    );
  }

  if (attendance) {
    return (
      <InfoList
        items={[
          ["Attendance Rate", `${student.attendance}%`],
          ["Absence Rate", `${100 - student.attendance}%`],
          ["Current Status", student.status],
          ["Teacher Note", student.notes],
        ]}
      />
    );
  }

  if (fees && payment) {
    return (
      <InfoList
        items={[
          ["Total Fees", `KES ${payment.amount.toLocaleString()}`],
          ["Amount Paid", `KES ${payment.paid.toLocaleString()}`],
          ["Balance", `KES ${student.feesBalance.toLocaleString()}`],
          ["Last Payment Date", payment.date],
        ]}
      />
    );
  }

  return (
    <InfoList
      items={[
        ["Admission Number", student.admissionNo],
        ["Full Name", student.name],
        ["Gender", student.gender],
        ["Date of Birth", student.dob],
        ["Grade", student.grade],
        ["Class", student.className],
        ["Current Status", student.status],
      ]}
    />
  );
}

function InfoList({ items }) {
  return (
    <Grid container spacing={2}>
      {items.map(([label, value]) => (
        <Grid item xs={12} sm={6} key={label}>
          <Paper variant="outlined" sx={{ p: 2, height: "100%" }}>
            <Typography variant="caption" color="text.secondary">
              {label}
            </Typography>
            <Typography sx={{ fontWeight: 700, mt: 0.5 }}>{value}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}

function getGrade(score) {
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 50) return "D";
  return "E";
}
