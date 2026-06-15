import { useState } from 'react';
import { Box, Toolbar } from '@mui/material';
import NavBar, { DRAWER_WIDTH } from './components/NavBar';
import Dashboard from './components/Dashboard';
import AssetForm from './components/AssetForm';

export default function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <Box sx={{ display: 'flex' }}>
      <NavBar activePage={page} onNavigate={setPage} />

      {/*
        ml зміщує контент праворуч від drawer на sm+
        на xs drawer перекриває контент (temporary), тому ml не потрібен
      */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          ml: { sm: `${DRAWER_WIDTH}px` },
          minHeight: '100vh',
          bgcolor: 'grey.100',
        }}
      >
        <Toolbar /> {/* spacer — щоб контент не ховався під AppBar */}
        {page === 'dashboard' ? <Dashboard /> : <AssetForm />}
      </Box>
    </Box>
  );
}
