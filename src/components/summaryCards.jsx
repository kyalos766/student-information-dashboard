import { Grid } from "@mui/material";
import StatCard from "./StatCard";

export default function SummaryCards({ cards }) {
  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      {cards.map((card) => (
        <Grid item xs={12} sm={6} md={4} lg={2.4} key={card.title}>
          <StatCard {...card} />
        </Grid>
      ))}
    </Grid>
  );
}
