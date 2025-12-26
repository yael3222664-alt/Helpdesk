import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Divider,
  Paper,
  Chip,
  IconButton,
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { type RootState, type AppDispatch } from '../store/store';
import { type TicketResponse } from '../types/interfaces';
import {
  setCurrentTicket,
  setComments,
  fetchTicketsStart,
  fetchTicketsFailure
} from '../store/ticketSlice';
import { axiosInstance } from '../api/axiosInstance';
import { handleApiError } from '../utils/errorHandler';
import { useSnackbar } from '../context/SnackbarContext';
import AddComment from '../components/AddComment';
import StatusSelector from '../components/StatusSelector';
import AgentSelector from '../components/AgentSelector';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import StatusChip from '../components/ui/StatusChip';
import PriorityChip from '../components/ui/PriorityChip';

const TicketDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { showSuccess, showError } = useSnackbar();

  const { currentTicket, comments, loading, error } = useSelector((state: RootState) => state.ticket);
  const { user } = useSelector((state: RootState) => state.auth);
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const fetchFullData = async () => {
    if (!id) return;
    dispatch(fetchTicketsStart());
    try {
      const response = await axiosInstance.get<TicketResponse>(`/tickets/${id}`);
      dispatch(setCurrentTicket(response.data));
      if (response.data.comments) {
        dispatch(setComments(response.data.comments));
      }
    } catch (err: unknown) {
      dispatch(fetchTicketsFailure(handleApiError(err)));
    }
  };

  useEffect(() => {
    fetchFullData();
    return () => {
      dispatch(setCurrentTicket(null));
      dispatch(setComments([]));
    };
  }, [id, dispatch]);

  const handleConfirmDelete = async () => {
    try {
      await axiosInstance.delete(`/tickets/${id}`);
      setShowDeleteModal(false);
      showSuccess('הפנייה נמחקה בהצלחה');
      navigate('/dashboard');
    } catch (err) {
      showError('מחיקת הפנייה נכשלה');
      setShowDeleteModal(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <EmptyState title="שגיאה" message={error} />;
  if (!currentTicket) return <EmptyState title="לא נמצא" message="הפנייה לא נמצאה" />;

  return (
    <Box>
      <ConfirmDialog
        open={showDeleteModal}
        title={`מחיקת פנייה #${id}`}
        message="האם אתה בטוח? פעולה זו תמחק גם את כל התגובות."
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteModal(false)}
        confirmText="מחק"
      />

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Button
            startIcon={<BackIcon />}
            onClick={() => navigate('/dashboard')}
            sx={{ mr: 2 }}
          >
            חזרה
          </Button>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            {currentTicket.subject}
          </Typography>
        </Box>
        {user?.role === 'admin' && (
          <IconButton color="error" onClick={() => setShowDeleteModal(true)}>
            <DeleteIcon />
          </IconButton>
        )}
      </Box>

      <Card sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            <StatusChip statusId={currentTicket.status_id!} statusName={currentTicket.status_name!} />
            <PriorityChip priorityId={currentTicket.priority_id!} priorityName={currentTicket.priority_name!} />
            <Chip label={`#${currentTicket.id}`} size="small" variant="outlined" />
          </Box>

          <Divider sx={{ my: 2 }} />

          {(user?.role === 'admin' || user?.role === 'agent') ? (
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <StatusSelector currentTicketId={currentTicket.id!} currentStatusId={currentTicket.status_id!} />
              <AgentSelector currentTicketId={currentTicket.id!} assignedAgentId={currentTicket.assigned_to ?? null} />
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary">
              <strong>מטופל על ידי:</strong> {currentTicket.assigned_to_name || "טרם שויך"}
            </Typography>
          )}

          <Divider sx={{ my: 2 }} />

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            תיאור:
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {currentTicket.description}
          </Typography>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            תגובות ({comments.length})
          </Typography>

          {comments.length === 0 ? (
            <EmptyState title="אין תגובות" message="היה הראשון להגיב" />
          ) : (
            <Box sx={{ mb: 3 }}>
              {comments.map((comment) => (
                <Paper
                  key={comment.id}
                  sx={{
                    p: 2,
                    mb: 2,
                    backgroundColor: comment.author_id === user?.id ? 'action.hover' : 'background.paper',
                    borderLeft: comment.author_id === user?.id ? 3 : 0,
                    borderColor: 'secondary.main',
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {comment.author_name}
                    {comment.author_id === user?.id && (
                      <Chip label="אני" size="small" sx={{ ml: 1 }} />
                    )}
                  </Typography>
                  <Typography variant="body2" sx={{ my: 1 }}>
                    {comment.content}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(comment.created_at).toLocaleString('he-IL')}
                  </Typography>
                </Paper>
              ))}
            </Box>
          )}

          <Divider sx={{ my: 3 }} />

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            הוסף תגובה
          </Typography>
          <AddComment ticketId={Number(id)} />
        </CardContent>
      </Card>
    </Box>
  );
};

export default TicketDetails;