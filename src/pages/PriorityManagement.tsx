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
import { type PriorityRow } from '../types/interfaces';
import { useSnackbar } from '../context/SnackbarContext';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';

const PriorityManagement: React.FC = () => {
  const [priorities, setPriorities] = useState<PriorityRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPriorityName, setNewPriorityName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showSuccess, showError } = useSnackbar();

  const fetchPriorities = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get<PriorityRow[]>('/priorities');
      setPriorities(res.data);
    } catch (err) {
      showError('טעינת העדיפויות נכשלה');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPriorities();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPriorityName.trim()) return;

    setSubmitting(true);
    try {
      await axiosInstance.post('/priorities', { name: newPriorityName });
      showSuccess('העדיפות נוספה בהצלחה');
      setNewPriorityName('');
      setIsModalOpen(false);
      fetchPriorities();
    } catch (err) {
      showError('הוספת העדיפות נכשלה');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Box>
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          הוספת עדיפות חדשה
          <IconButton onClick={() => setIsModalOpen(false)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              fullWidth
              label="שם העדיפות"
              value={newPriorityName}
              onChange={(e) => setNewPriorityName(e.target.value)}
              required
              autoFocus
              placeholder="לדוגמה: נמוכה, בינונית, גבוהה"
            />
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setIsModalOpen(false)} disabled={submitting}>
              ביטול
            </Button>
            <Button type="submit" variant="contained" color="secondary" disabled={submitting}>
              {submitting ? 'מוסיף...' : 'הוסף עדיפות'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          ניהול עדיפויות
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => setIsModalOpen(true)}
        >
          עדיפות חדשה
        </Button>
      </Box>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          {priorities.length === 0 ? (
            <EmptyState
              title="אין עדיפויות"
              message="לא נמצאו עדיפויות במערכת"
            />
          ) : (
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>מזהה</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>שם העדיפות</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {priorities.map(priority => (
                    <TableRow key={priority.id} hover>
                      <TableCell>#{priority.id}</TableCell>
                      <TableCell>{priority.name}</TableCell>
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

export default PriorityManagement;
