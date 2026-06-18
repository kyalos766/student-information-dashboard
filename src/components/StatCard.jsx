import { Card, CardContent, Typography, Box } from "@mui/material";

export default function StatCard({ title, value, subtitle, color = "#1976d2" }) {
  return (
    <Card sx={{ height: "100%", borderLeft: `5px solid ${color}` }}>
      <CardContent>
        <Typography color="text.secondary" variant="body2">
          {title}
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 800, my: 1 }}>
          {value}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
