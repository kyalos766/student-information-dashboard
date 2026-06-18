import { useMemo } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  List,
  ListItem,
  ListItemText,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import {
  announcements,
  classes,
  feePayments,
  students,
  teachers,
} from "../data/schoolData";
import PageHeader from "../components/PageHeader";
import SummaryCards from "../components/summaryCards";
import StatusChip from "../components/StatusChip";

export default function Dashboard() {
  const totalFees = useMemo(
    () => feePayments.reduce((total, payment) => total + payment.amount, 0),
    []
  );
  const collectedFees = useMemo(
    () => feePayments.reduce((total, payment) => total + payment.paid, 0),
    []
  );
  const balance = totalFees - collectedFees;
  const averageAttendance = Math.round(
    students.reduce((total, student) => total + student.attendance, 0) / students.length
  );
  const averageScore = Math.round(
    students.reduce((total, student) => total + student.averageScore, 0) / students.length
  );

  const cards = [
    { title: "Students", value: students.length, subtitle: "Active enrolments", color: "#1976d2" },
    { title: "Teachers", value: teachers.length, subtitle: "Staff on record", color: "#2e7d32" },
    { title: "Classes", value: classes.length, subtitle: "Current streams", color: "#ed6c02" },
    { title: "Avg Attendance", value: `${averageAttendance}%`, subtitle: "This term", color: "#9c27b0" },
    { title: "Fees Balance", value: `KES ${balance.toLocaleString()}`, subtitle: "Outstanding", color: "#d32f2f" },
    { title: "Avg Score", value: `${averageScore}%`, subtitle: "Academic average", color: "#00897b" },
  ];

  const attentionStudents = [...students]
    .sort((a, b) => a.averageScore - b.averageScore)
    .slice(0, 5);

  return (
    <>
      <PageHeader
        title="School Dashboard"
        subtitle="Monitor enrolment, academics, attendance, fees, and school notices from one place."
      />
      <SummaryCards cards={cards} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Academic Attention List
              </Typography>
              <Chip label="Top 5 risk" color="warning" size="small" />
            </Box>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Student</TableCell>
                    <TableCell>Class</TableCell>
                    <TableCell>Average</TableCell>
                    <TableCell>Attendance</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {attentionStudents.map((student) => (
                    <TableRow key={student.id} hover>
                      <TableCell>
                        <Link to={`/students/${student.id}`} style={{ textDecoration: "none", color: "#1976d2", fontWeight: 700 }}>
                          {student.name}
                        </Link>
                      </TableCell>
                      <TableCell>{student.className}</TableCell>
                      <TableCell>{student.averageScore}%</TableCell>
                      <TableCell>{student.attendance}%</TableCell>
                      <TableCell>
                        <StatusChip status={student.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
              Announcements
            </Typography>
            <List disablePadding>
              {announcements.map((announcement) => (
                <ListItem key={announcement.id} sx={{ px: 0 }}>
                  <ListItemText
                    primary={announcement.title}
                    secondary={`${announcement.date} • ${announcement.detail}`}
                  />
                  <StatusChip status={announcement.priority} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                Quick School Snapshot
              </Typography>
              <Typography color="text.secondary">
                Collected fees: KES {collectedFees.toLocaleString()} of KES {totalFees.toLocaleString()}.
                Average class capacity utilization is {Math.round((students.length / classes.reduce((total, item) => total + item.capacity, 0)) * 100)}%.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}
