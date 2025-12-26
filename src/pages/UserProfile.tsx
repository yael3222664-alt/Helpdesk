import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Divider,
} from '@mui/material';
import { ArrowBack as BackIcon, Person as PersonIcon } from '@mui/icons-material';
import { axiosInstance } from '../api/axiosInstance';
import { type User } from '../types/interfaces';
import { useSnackbar } from '../context/SnackbarContext';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';

const UserProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showError } = useSnackbar();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const response = await axiosInstance.get<User>(`/users/${id}`);
        setUser(response.data);
      } catch (error) {
        showError('טעינת פרטי המשתמש נכשלה');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!user) return <EmptyState title="משתמש לא נמצא" message="המשתמש המבוקש לא קיים במערכת" />;

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Button
          startIcon={<BackIcon />}
          onClick={() => navigate('/admin/users')}
          sx={{ mr: 2 }}
        >
          חזרה
        </Button>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          פרטי משתמש
        </Typography>
      </Box>

      <Card sx={{ borderRadius: 3, maxWidth: 600 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <PersonIcon sx={{ fontSize: 64, color: 'text.secondary', mr: 2 }} />
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                {user.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user.email}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                מזהה
              </Typography>
              <Typography variant="body1">#{user.id}</Typography>
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary">
                תפקיד
              </Typography>
              <Box sx={{ mt: 0.5 }}>
                <Chip
                  label={user.role}
                  size="small"
                  color={user.role === 'admin' ? 'error' : user.role === 'agent' ? 'warning' : 'default'}
                />
              </Box>
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary">
                סטטוס
              </Typography>
              <Box sx={{ mt: 0.5 }}>
                <Chip
                  label={user.is_active ? 'פעיל' : 'לא פעיל'}
                  size="small"
                  color={user.is_active ? 'success' : 'default'}
                  variant="outlined"
                />
              </Box>
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary">
                תאריך יצירה
              </Typography>
              <Typography variant="body1">
                {new Date(user.created_at || '').toLocaleDateString('he-IL', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default UserProfile;
