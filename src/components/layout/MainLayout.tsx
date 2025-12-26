import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import AppBarComponent from './AppBar';
import SideDrawer from './SideDrawer';

const DRAWER_WIDTH = 240;

const MainLayout: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(!isMobile);

  const toggleDrawer = () => {
    setDrawerOpen((prev) => !prev);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBarComponent onMenuClick={toggleDrawer} />
      <SideDrawer open={drawerOpen} width={DRAWER_WIDTH} onClose={toggleDrawer} isMobile={isMobile} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          pr: { xs: 3, sm: 4 },
          mt: 8,
          ml: drawerOpen && !isMobile ? `${DRAWER_WIDTH}px` : 0,
          transition: 'margin-left 0.3s ease',
          backgroundColor: 'background.default',
          minHeight: '100vh',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
