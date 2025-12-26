import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Container } from '@mui/material';
import { Home as HomeIcon, SearchOff as NotFoundIcon } from '@mui/icons-material';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center' }}>
          <NotFoundIcon sx={{ fontSize: 120, color: 'text.secondary', mb: 3, opacity: 0.5 }} />
          <Typography variant="h1" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
            404
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 500, mb: 1, color: 'text.primary' }}>
            הדף לא נמצא
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            הדף שחיפשת אינו קיים או הוסר
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            startIcon={<HomeIcon />}
            onClick={() => navigate('/')}
          >
            חזרה לדף הבית
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default NotFound;