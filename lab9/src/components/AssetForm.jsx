import { useState } from 'react';
import {
  Box, Typography, Paper, Grid, Stack,
  TextField, Select, MenuItem, FormControl, InputLabel,
  Slider, InputAdornment, Button, Divider,
} from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PercentIcon     from '@mui/icons-material/Percent';
import SaveIcon        from '@mui/icons-material/Save';

const CATEGORIES = ['Electronics', 'Furniture', 'Software', 'Vehicle', 'Real Estate'];

// мітки для слайдера 1–10
const PRIORITY_MARKS = Array.from({ length: 10 }, (_, i) => ({
  value: i + 1,
  label: String(i + 1),
}));

export default function AssetForm() {
  const [form, setForm] = useState({
    name:        '',
    description: '',
    category:    '',
    price:       '',
    tax:         '',
    priority:    5,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = field => e => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    setSubmitted(false);
  };

  const handleSlider = (_, value) => {
    setForm(prev => ({ ...prev, priority: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log('Asset registered:', form);
    setSubmitted(true);
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Asset Registration
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={3}>

          {/* Task 3: Paper з elevation створює "card" ефект */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                General Information
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Stack spacing={2.5}>
                {/* Task 3: outlined variant */}
                <TextField
                  label="Asset Name"
                  variant="outlined"
                  value={form.name}
                  onChange={handleChange('name')}
                  fullWidth
                  required
                />
                <TextField
                  label="Description"
                  variant="outlined"
                  value={form.description}
                  onChange={handleChange('description')}
                  fullWidth
                  multiline
                  rows={3}
                />

                {/* Task 3: Select для категорії */}
                <FormControl fullWidth>
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={form.category}
                    label="Category"
                    onChange={handleChange('category')}
                  >
                    {CATEGORIES.map(cat => (
                      <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Financial Details
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Stack spacing={2.5}>
                {/* Task 3: filled variant + InputAdornment з іконкою $ */}
                <TextField
                  label="Asset Price"
                  variant="filled"
                  value={form.price}
                  onChange={handleChange('price')}
                  fullWidth
                  type="number"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AttachMoneyIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                />

                {/* Task 3: filled variant + InputAdornment з % в кінці */}
                <TextField
                  label="Tax Rate"
                  variant="filled"
                  value={form.tax}
                  onChange={handleChange('tax')}
                  fullWidth
                  type="number"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <PercentIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                />

                {/* Task 3: Slider з мітками і автоматичною підказкою */}
                <Box>
                  <Typography variant="body2" gutterBottom>
                    Priority Level:&nbsp;<strong>{form.priority}</strong>
                  </Typography>
                  <Slider
                    value={form.priority}
                    onChange={handleSlider}
                    min={1}
                    max={10}
                    step={1}
                    marks={PRIORITY_MARKS}
                    valueLabelDisplay="auto"
                  />
                </Box>
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<SaveIcon />}
              >
                Register Asset
              </Button>
              {submitted && (
                <Typography color="success.main" variant="body2">
                  ✓ Asset registered! (See console)
                </Typography>
              )}
            </Stack>
          </Grid>

        </Grid>
      </Box>
    </Box>
  );
}
