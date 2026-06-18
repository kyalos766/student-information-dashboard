import { useMemo, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { teachers } from "../data/schoolData";
import PageHeader from "../components/PageHeader";
import StatusChip from "../components/StatusChip";

export default function Teachers() {
  const [search, setSearch] = useState("");

  const filteredTeachers = useMemo(() => {
    return teachers.filter(
      (teacher) =>
        teacher.name.toLowerCase().includes(search.toLowerCase()) ||
        teacher.subject.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <>
      <PageHeader
        title="Teachers"
        subtitle="Manage teaching staff, assigned subjects, classes, and contact details."
      />
      <Box sx={{ mb: 3 }}>
        <TextField
          label="Search teachers"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          sx={{ minWidth: 280 }}
          size="small"
          placeholder="Teacher or subject"
        />
      </Box>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <Stat label="Total Teachers" value={teachers.length} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <Stat label="Active Staff" value={teachers.filter((teacher) => teacher.status === "Active").length} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <Stat label="Subjects Covered" value={new Set(teachers.map((teacher) => teacher.subject)).size} />
        </Grid>
      </Grid>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
            Staff Directory
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell>Classes</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredTeachers.map((teacher) => (
                  <TableRow key={teacher.id} hover>
                    <TableCell sx={{ fontWeight: 700 }}>{teacher.name}</TableCell>
                    <TableCell>
                      <Chip label={teacher.subject} color="primary" size="small" />
                    </TableCell>
                    <TableCell>{teacher.classes.join(", ")}</TableCell>
                    <TableCell>{teacher.email}</TableCell>
                    <TableCell>{teacher.phone}</TableCell>
                    <TableCell>
                      <StatusChip status={teacher.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </>
  );
}

function Stat({ label, value }) {
  return (
    <Card>
      <CardContent>
        <Typography color="text.secondary">{label}</Typography>
        <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
