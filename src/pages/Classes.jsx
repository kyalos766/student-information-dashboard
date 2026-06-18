import {
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { classes, students } from "../data/schoolData";
import PageHeader from "../components/PageHeader";

export default function Classes() {
  const totalCapacity = classes.reduce((total, item) => total + item.capacity, 0);
  const totalStudents = students.length;
  const utilization = Math.round((totalStudents / totalCapacity) * 100);

  return (
    <>
      <PageHeader
        title="Classes"
        subtitle="Track class streams, class teachers, rooms, capacity, and current enrolment."
      />
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <SummaryCard label="Total Classes" value={classes.length} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <SummaryCard label="Total Students" value={totalStudents} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <SummaryCard label="Capacity Utilization" value={`${utilization}%`} />
        </Grid>
      </Grid>
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Class</TableCell>
                <TableCell>Grade</TableCell>
                <TableCell>Class Teacher</TableCell>
                <TableCell>Room</TableCell>
                <TableCell>Students</TableCell>
                <TableCell>Capacity</TableCell>
                <TableCell>Utilization</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {classes.map((item) => {
                const classUtilization = Math.round((item.students / item.capacity) * 100);
                return (
                  <TableRow key={item.id} hover>
                    <TableCell sx={{ fontWeight: 800 }}>{item.name}</TableCell>
                    <TableCell>{item.grade}</TableCell>
                    <TableCell>{item.teacher}</TableCell>
                    <TableCell>{item.room}</TableCell>
                    <TableCell>{item.students}</TableCell>
                    <TableCell>{item.capacity}</TableCell>
                    <TableCell sx={{ minWidth: 180 }}>
                      <Typography variant="body2" sx={{ mb: 0.5 }}>
                        {classUtilization}%
                      </Typography>
                      <LinearProgress variant="determinate" value={classUtilization} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </>
  );
}

function SummaryCard({ label, value }) {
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
