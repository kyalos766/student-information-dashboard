import { students } from "../data/students";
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
} from "@mui/material";

export default function StudentTable() {
  return (
    <div>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Students
      </Typography>
      <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Grade</TableCell>
              <TableCell>Contact</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((s) => (
              <TableRow key={s.id}>
                <TableCell>
                  <Link
                    to={`/students/${s.id}`}
                    style={{ textDecoration: "none", color: "#1976d2" }}
                  >
                    {s.name}
                  </Link>
                </TableCell>
                <TableCell>{s.grade}</TableCell>
                <TableCell>{s.contact}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}