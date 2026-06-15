import { Grid, Card, CardContent, Typography, Stack, Box } from '@mui/material';
import PeopleIcon          from '@mui/icons-material/People';
import OnlinePredictionIcon from '@mui/icons-material/OnlinePrediction';
import ShoppingCartIcon    from '@mui/icons-material/ShoppingCart';
import TrendingUpIcon      from '@mui/icons-material/TrendingUp';

const METRICS = [
  { label: 'Total Users',     value: '12,849',  icon: <PeopleIcon fontSize="large" />,           color: '#1976d2' },
  { label: 'Active Sessions', value: '3,240',   icon: <OnlinePredictionIcon fontSize="large" />, color: '#388e3c' },
  { label: 'Orders Today',    value: '847',     icon: <ShoppingCartIcon fontSize="large" />,     color: '#f57c00' },
  { label: 'Revenue',         value: '$24,510', icon: <TrendingUpIcon fontSize="large" />,       color: '#7b1fa2' },
];

// Task 1: Stack вирівнює іконку і текст всередині картки
function MetricCard({ label, value, icon, color }) {
  return (
    <Card elevation={2} sx={{ height: '100%' }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack spacing={0.5}>
            <Typography variant="body2" color="text.secondary">
              {label}
            </Typography>
            <Typography variant="h5" fontWeight={700}>
              {value}
            </Typography>
          </Stack>
          <Box sx={{ color, opacity: 0.8 }}>
            {icon}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Dashboard
      </Typography>

      {/*
        Task 1: responsive Grid
        xs=12  → 1 колонка (мобільний)
        sm=6   → 2 колонки (планшет)
        md=3   → 4 колонки (десктоп)
        spacing=3 → рівномірні відступи без ручного padding
      */}
      <Grid container spacing={3}>
        {METRICS.map(metric => (
          <Grid item xs={12} sm={6} md={3} key={metric.label}>
            <MetricCard {...metric} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
