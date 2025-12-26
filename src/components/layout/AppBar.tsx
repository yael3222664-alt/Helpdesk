import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Tooltip,
  Chip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  LightMode,
  DarkMode,
  Logout,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { type RootState } from '../../store/store';
import { logout } from '../../store/authSlice';
import { useThemeMode } from '../../theme/ThemeContext';
import { ROLE_LABELS, ROLE_COLORS } from '../../constants/roles';

interface AppBarComponentProps {
  onMenuClick: () => void;
}

const AppBarComponent: React.FC<AppBarComponentProps> = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { mode, toggleTheme } = useThemeMode();


  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: 'background.paper',
        color: 'text.primary',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      }}
    >
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={onMenuClick}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
          Helpdesk System
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Typography variant="body2">{user?.name}</Typography>
          <Chip 
            label={ROLE_LABELS[user?.role || 'customer']} 
            size="small"
            color={ROLE_COLORS[user?.role || 'customer']}
            sx={{ height: 20, fontSize: '0.75rem', fontWeight: 500 }}
          />

          <Tooltip title={mode === 'light' ? 'מצב כהה' : 'מצב בהיר'}>
            <IconButton 
              onClick={toggleTheme} 
              color="inherit"
              aria-label={mode === 'light' ? 'מעבר למצב כהה' : 'מעבר למצב בהיר'}
            >
              {mode === 'light' ? <DarkMode /> : <LightMode />}
            </IconButton>
          </Tooltip>

          <Tooltip title="התנתק">
            <IconButton 
              onClick={handleLogout} 
              color="inherit"
              aria-label="התנתק מהמערכת"
            >
              <Logout />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default AppBarComponent;
