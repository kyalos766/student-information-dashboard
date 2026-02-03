import { Card, CardContent, Typography, Grid } from "@mui/material";

export default function SummaryCards() {
  const cards = [
    { title: "Students", value: 120 },
    { title: "Classes", value: 8 },
    { title: "Announcements", value: 3 },
  ];

  return (
    <Grid container spacing={2} sx={{ mb: 2 }}>
      {cards.map((card, i) => (
        <Grid item xs={12} sm={6} md={4} key={i}>
          <Card
            sx={{
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              p: 2,
            }}
          >
            <CardContent>
              <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
                {card.value}
              </Typography>
              <Typography color="text.secondary" variant="subtitle1">
                {card.title}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}