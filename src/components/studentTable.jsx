import { Link } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
} from "@mui/material";
import StatusChip from "./StatusChip";
import { getExamGrade, getExamRemark } from "../utils/examHelpers";

export default function StudentTable({ students }) {
  return (
    <Paper sx={{ overflow: "hidden" }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Admission No</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Class</TableCell>
              <TableCell>Guardian</TableCell>
              <TableCell>Exams</TableCell>
              <TableCell>Attendance</TableCell>
              <TableCell>Fees</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id} hover>
                <TableCell>{student.admissionNo}</TableCell>
                <TableCell>
                  <Link
                    to={`/students/${student.id}`}
                    style={{ textDecoration: "none", color: "#1976d2", fontWeight: 700 }}
                  >
                    {student.name}
                  </Link>
                </TableCell>
                <TableCell>{student.className}</TableCell>
                <TableCell>{student.guardian}</TableCell>
                <TableCell>
                  <Chip
                    label={`${student.averageScore}% ${getExamGrade(student.averageScore)} • ${getExamRemark(student.averageScore)}`}
                    color={student.averageScore >= 80 ? "success" : student.averageScore >= 70 ? "primary" : "warning"}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Chip label={`${student.attendance}%`} color={student.attendance >= 90 ? "success" : student.attendance >= 80 ? "warning" : "error"} size="small" />
                </TableCell>
                <TableCell>{student.feesBalance === 0 ? "Clear" : `KES ${student.feesBalance.toLocaleString()}`}</TableCell>
                <TableCell>
                  <StatusChip status={student.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {students.length === 0 && (
        <Typography align="center" sx={{ py: 4, color: "text.secondary" }}>
          No students found.
        </Typography>
      )}
    </Paper>
  );
}
