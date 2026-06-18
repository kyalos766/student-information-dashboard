import { useMemo, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import { feePayments, students } from "../data/schoolData";
import PageHeader from "../components/PageHeader";
import StatusChip from "../components/StatusChip";

export default function Fees() {
  const [search, setSearch] = useState("");

  const totals = useMemo(() => {
    return feePayments.reduce(
      (acc, payment) => {
        acc.amount += payment.amount;
        acc.paid += payment.paid;
        return acc;
      },
      { amount: 0, paid: 0 }
    );
  }, []);

  const rows = useMemo(() => {
    return feePayments.map((payment) => {
      const student = students.find((item) => item.id === payment.studentId);
      return { ...payment, student };
    });
  }, []);

  const filteredRows = rows.filter((row) => {
    const query = search.toLowerCase();
    return (
      row.student.name.toLowerCase().includes(query) ||
      row.student.admissionNo.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <PageHeader
        title="Fees Management"
        subtitle="Monitor fee obligations, payments, balances, and outstanding accounts."
      />
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <SummaryCard label="Total Fees" value={`KES ${totals.amount.toLocaleString()}`} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <SummaryCard label="Collected" value={`KES ${totals.paid.toLocaleString()}`} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <SummaryCard label="Outstanding" value={`KES ${(totals.amount - totals.paid).toLocaleString()}`} color="#d32f2f" />
        </Grid>
      </Grid>
      <Box sx={{ mb: 3 }}>
        <TextField
          label="Search fees"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          sx={{ minWidth: 280 }}
          size="small"
          placeholder="Student or admission number"
        />
      </Box>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
            Fee Statements
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Student</TableCell>
                  <TableCell>Class</TableCell>
                  <TableCell>Total</TableCell>
                  <TableCell>Paid</TableCell>
                  <TableCell>Balance</TableCell>
                  <TableCell>Progress</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredRows.map((row) => {
                  const progress = Math.round((row.paid / row.amount) * 100);
                  const balance = row.amount - row.paid;
                  return (
                    <TableRow key={row.id} hover>
                      <TableCell>
                        <Link to={`/students/${row.student.id}`} style={{ textDecoration: "none", color: "#1976d2", fontWeight: 700 }}>
                          {row.student.name}
                        </Link>
                        <Typography variant="caption" color="text.secondary" display="block">
                          {row.student.admissionNo}
                        </Typography>
                      </TableCell>
                      <TableCell>{row.student.className}</TableCell>
                      <TableCell>KES {row.amount.toLocaleString()}</TableCell>
                      <TableCell>KES {row.paid.toLocaleString()}</TableCell>
                      <TableCell>KES {balance.toLocaleString()}</TableCell>
                      <TableCell sx={{ minWidth: 160 }}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                          {progress}%
                        </Typography>
                        <LinearProgress variant="determinate" value={progress} />
                      </TableCell>
                      <TableCell>
                        <StatusChip status={balance === 0 ? "Paid" : "Outstanding"} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </>
  );
}

function SummaryCard({ label, value, color = "#1976d2" }) {
  return (
    <Card sx={{ borderLeft: `5px solid ${color}` }}>
      <CardContent>
        <Typography color="text.secondary">{label}</Typography>
        <Typography variant="h5" sx={{ fontWeight: 800, mt: 1 }}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
