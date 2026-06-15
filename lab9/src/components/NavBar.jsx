import { useState } from 'react';
import {
  AppBar, Toolbar, IconButton, Typography,
  Drawer, Box, Divider,
  List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Collapse,
} from '@mui/material';
import MenuIcon          from '@mui/icons-material/Menu';
import DashboardIcon     from '@mui/icons-material/Dashboard';
import AddBoxIcon        from '@mui/icons-material/AddBox';
import SettingsIcon      from '@mui/icons-material/Settings';
import PersonIcon        from '@mui/icons-material/Person';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ExpandLess        from '@mui/icons-material/ExpandLess';
import ExpandMore        from '@mui/icons-material/ExpandMore';

const DRAWER_WIDTH = 240;

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard',     icon: <DashboardIcon /> },
  { key: 'assets',    label: 'Asset Form',    icon: <AddBoxIcon />    },
];

export default function NavBar({ activePage, onNavigate }) {
  // mobileOpen — для тимчасового drawer на мобільному
  const [mobileOpen,   setMobileOpen]   = useState(false);
  // settingsOpen — для Collapse підменю
  const [settingsOpen, setSettingsOpen] = useState(false);

  const drawerContent = (
    <Box>
      <Toolbar>
        <Typography variant="h6" fontWeight={700} noWrap>
          Admin Panel
        </Typography>
      </Toolbar>
      <Divider />

      <List>
        {NAV_ITEMS.map(({ key, label, icon }) => (
          <ListItem key={key} disablePadding>
            <ListItemButton
              selected={activePage === key}
              onClick={() => {
                onNavigate(key);
                setMobileOpen(false); // закриваємо drawer на мобільному після переходу
              }}
            >
              <ListItemIcon>{icon}</ListItemIcon>
              <ListItemText primary={label} />
            </ListItemButton>
          </ListItem>
        ))}

        {/* Task 2: Nested list — Settings розгортається у підменю */}
        <ListItem disablePadding>
          <ListItemButton onClick={() => setSettingsOpen(prev => !prev)}>
            <ListItemIcon><SettingsIcon /></ListItemIcon>
            <ListItemText primary="Settings" />
            {settingsOpen ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
        </ListItem>

        <Collapse in={settingsOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton sx={{ pl: 4 }}>
              <ListItemIcon><PersonIcon /></ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
            <ListItemButton sx={{ pl: 4 }}>
              <ListItemIcon><AccountCircleIcon /></ListItemIcon>
              <ListItemText primary="Account" />
            </ListItemButton>
          </List>
        </Collapse>
      </List>
    </Box>
  );

  return (
    <>
      {/* Task 2: AppBar поверх drawer */}
      <AppBar
        position="fixed"
        sx={{ zIndex: theme => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          {/* кнопка гамбургера — видима тільки на мобільному (sm і нижче) */}
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(prev => !prev)}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>
            MUI Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Task 2: мобільний drawer — temporary, відкривається кнопкою */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }} // краща продуктивність на мобільному
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Task 2: десктопний drawer — permanent, завжди видимий */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}

export { DRAWER_WIDTH };
