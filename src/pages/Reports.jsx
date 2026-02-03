import Sidebar from "../components/Sidebar";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import { Card, CardContent, Typography, Grid } from "@mui/material";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale
);

export default function Reports() {
  const barData = {
    labels: ["Grade 6", "Grade 7", "Grade 8"],
    datasets: [
      {
        label: "Number of Students",
        data: [10, 15, 20],
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  const pieData = {
    labels: ["Excellent", "Average", "Needs Improvement"],
    datasets: [
      {
        data: [12, 18, 5],
        backgroundColor: ["#36A2EB", "#FFCE56", "#FF6384"],
      },
    ],
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px" }}>
        <Typography variant="h4" sx={{ mb: 3 }}>
          Reports
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Students per Grade
                </Typography>
                <Bar data={barData} />
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Performance Distribution
                </Typography>
                <Pie data={pieData} />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </div>
    </div>
  );
}