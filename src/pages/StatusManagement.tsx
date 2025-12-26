import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import {
  Add as AddIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { axiosInstance } from '../api/axiosInstance';
import { type Status } from '../types/interfaces';
import { useSnackbar } from '../context/SnackbarContext';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';

const StatusManagement: React.FC = () => {
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStatusName, setNewStatusName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showSuccess, showError } = useSnackbar();

  const fetchStatuses = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get<Status[]>('/statuses');
      setStatuses(res.data);
    } catch (err) {
      showError('טעינת הסטטוסים נכשלה');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatuses();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStatusName.trim()) return;

    setSubmitting(true);
    try {
      await axiosInstance.post('/statuses', { name: newStatusName });
      showSuccess('הסטטוס נוסף בהצלחה');
      setNewStatusName('');
      setIsModalOpen(false);
      fetchStatuses();
    } catch (err) {
      showError('הוספת הסטטוס נכשלה');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Box>
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          הוספת סטטוס חדש
          <IconButton onClick={() => setIsModalOpen(false)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              fullWidth
              label="שם הסטטוס"
              value={newStatusName}
              onChange={(e) => setNewStatusName(e.target.value)}
              required
              autoFocus
              placeholder="לדוגמה: בטיפול, הושלם"
            />
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setIsModalOpen(false)} disabled={submitting}>
              ביטול
            </Button>
            <Button type="submit" variant="contained" color="secondary" disabled={submitting}>
              {submitting ? 'מוסיף...' : 'הוסף סטטוס'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          ניהול סטטוסים
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => setIsModalOpen(true)}
        >
          סטטוס חדש
        </Button>
      </Box>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          {statuses.length === 0 ? (
            <EmptyState
              title="אין סטטוסים"
              message="לא נמצאו סטטוסים במערכת"
            />
          ) : (
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>מזהה</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>שם הסטטוס</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {statuses.map(status => (
                    <TableRow key={status.id} hover>
                      <TableCell>#{status.id}</TableCell>
                      <TableCell>{status.name}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default StatusManagement;
