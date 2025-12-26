import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Tooltip,
} from '@mui/material';
import {
  Visibility as ViewIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  ConfirmationNumber as TicketIcon,
  HourglassEmpty as OpenIcon,
  Loop as InProgressIcon,
  PriorityHigh as UrgentIcon,
} from '@mui/icons-material';
import { type RootState, type AppDispatch } from '../store/store';
import {
  fetchTicketsStart,
  fetchTicketsSuccess,
  fetchTicketsFailure
} from '../store/ticketSlice';
import { axiosInstance } from '../api/axiosInstance';
import { handleApiError } from '../utils/errorHandler';
import { type TicketResponse } from '../types/interfaces';
import { useSnackbar } from '../context/SnackbarContext';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import StatCard from '../components/ui/StatCard';
import StatusChip from '../components/ui/StatusChip';
import PriorityChip from '../components/ui/PriorityChip';

const Dashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { tickets, loading, error } = useSelector((state: RootState) => state.ticket);
  const { user } = useSelector((state: RootState) => state.auth);
  const { showSuccess, showError } = useSnackbar();

  const [ticketToDelete, setTicketToDelete] = useState<number | null>(null);

  const fetchAllTickets = async () => {
    dispatch(fetchTicketsStart());
    try {
      const response = await axiosInstance.get<TicketResponse[]>('/tickets');
      dispatch(fetchTicketsSuccess(response.data));
    } catch (err: unknown) {
      dispatch(fetchTicketsFailure(handleApiError(err)));
      showError('שגיאה בטעינת הפניות');
    }
  };

  useEffect(() => {
    fetchAllTickets();
  }, []);

  // סינון טיקטים לפי תפקיד המשתמש
  const filteredTickets = useMemo(() => {
    if (!user) return [];
    
    switch (user.role) {
      case 'customer':
        // לקוח רואה רק את הטיקטים שהוא יצר
        return tickets.filter(t => t.created_by === user.id);
      case 'agent':
        // נציג רואה רק טיקטים שהוקצו אליו
        return tickets.filter(t => t.assigned_to === user.id);
      case 'admin':
        // מנהל רואה את כל הטיקטים
        return tickets;
      default:
        return [];
    }
  }, [tickets, user]);

  const confirmDelete = async () => {
    if (!ticketToDelete) return;
    try {
      await axiosInstance.delete(`/tickets/${ticketToDelete}`);
      setTicketToDelete(null);
      showSuccess('הפנייה נמחקה בהצלחה');
      fetchAllTickets();
    } catch (err) {
      showError('מחיקת הפנייה נכשלה');
      setTicketToDelete(null);
    }
  };

  const stats = useMemo(() => {
    return {
      total: filteredTickets.length,
      open: filteredTickets.filter(t => t.status_id === 1).length,
      inProgress: filteredTickets.filter(t => t.status_id === 2).length,
      urgent: filteredTickets.filter(t => t.priority_id === 3).length
    };
  }, [filteredTickets]);

  if (loading) return <LoadingSpinner />;
  if (error) return <EmptyState title="שגיאה" message={error} />;

  return (
    <Box>
      <ConfirmDialog
        open={ticketToDelete !== null}
        title="מחיקת פנייה"
        message={`האם אתה בטוח שברצונך למחוק את פנייה #${ticketToDelete}?`}
        onConfirm={confirmDelete}
        onCancel={() => setTicketToDelete(null)}
        confirmText="מחק"
      />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          דשבורד
        </Typography>
        {user?.role === 'customer' && (
          <Button
            variant="contained"
            color="secondary"
            startIcon={<AddIcon />}
            onClick={() => navigate('/tickets/new')}
          >
            פנייה חדשה
          </Button>
        )}
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 3, mb: 4 }}>
        <StatCard
          title="סה״כ פניות"
          value={stats.total}
          icon={<TicketIcon sx={{ fontSize: 32, color: 'text.secondary' }} />}
        />
        <StatCard
          title="בממתינה"
          value={stats.open}
          icon={<OpenIcon sx={{ fontSize: 32, color: 'text.secondary' }} />}
          color="text.secondary"
        />
        <StatCard
          title="בטיפול"
          value={stats.inProgress}
          icon={<InProgressIcon sx={{ fontSize: 32, color: 'warning.main' }} />}
          color="warning.main"
        />
        <StatCard
          title="דחוף"
          value={stats.urgent}
          icon={<UrgentIcon sx={{ fontSize: 32, color: 'error.main' }} />}
          color="error.main"
        />
      </Box>

      <Paper sx={{ borderRadius: 3 }}>
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            רשימת פניות
          </Typography>
        </Box>

        {filteredTickets.length === 0 ? (
          <EmptyState
            title="אין פניות"
            message="לא נמצאו פניות להצגה"
          />
        ) : (
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>מזהה</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>נושא</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>סטטוס</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>עדיפות</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>תאריך</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600 }}>פעולות</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredTickets.map((ticket) => (
                  <TableRow
                    key={ticket.id}
                    hover
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    <TableCell>#{ticket.id}</TableCell>
                    <TableCell>{ticket.subject}</TableCell>
                    <TableCell>
                      <StatusChip statusId={ticket.status_id!} statusName={ticket.status_name!} />
                    </TableCell>
                    <TableCell>
                      <PriorityChip priorityId={ticket.priority_id!} priorityName={ticket.priority_name!} />
                    </TableCell>
                    <TableCell>
                      {new Date(ticket.created_at!).toLocaleDateString('he-IL')}
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="צפה בפנייה">
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => navigate(`/tickets/${ticket.id}`)}
                        >
                          <ViewIcon />
                        </IconButton>
                      </Tooltip>
                      {user?.role === 'admin' && (
                        <Tooltip title="מחק פנייה">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => setTicketToDelete(ticket.id!)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
};

export default Dashboard;