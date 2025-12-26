import { useState, useRef, type FunctionComponent } from "react";
import { Box, TextField, Button, FormHelperText } from '@mui/material';
import { Send as SendIcon } from '@mui/icons-material';
import { axiosInstance } from "../api/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { setComments } from "../store/ticketSlice";
import { type RootState } from "../store/store";
import { type Comment } from "../types/interfaces";
import { useSnackbar } from '../context/SnackbarContext';

interface AddCommentProps {
  ticketId: number;
}

const AddComment: FunctionComponent<AddCommentProps> = ({ ticketId }) => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const dispatch = useDispatch();
  const { showSuccess, showError } = useSnackbar();

  const { user } = useSelector((state: RootState) => state.auth);
  const { comments } = useSelector((state: RootState) => state.ticket);

  const send = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!text.trim() || loading) return;
    
    setLoading(true);

    try {
      await axiosInstance.post(`/tickets/${ticketId}/comments`, {
        content: text
      });

      const manualNewComment: Comment = {
        id: Date.now(),
        ticket_id: ticketId,
        author_id: user?.id || 0,
        content: text,
        created_at: new Date().toISOString(),
        author_name: user?.name || "אני",
        author_email: user?.email || ""
      };

      dispatch(setComments([...comments, manualNewComment]));
      setText('');
      showSuccess('התגובה נשלחה בהצלחה');
      
      // Focus back to input after successful submission
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      
    } catch (error) {
      showError('שליחת התגובה נכשלה');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <Box component="form" onSubmit={send} sx={{ marginTop: '20px' }}>
      <TextField
        fullWidth
        multiline
        rows={3}
        placeholder="כתוב תגובה..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        inputRef={inputRef}
        disabled={loading}
      />
      <FormHelperText sx={{ mb: 2, fontSize: '0.75rem' }}>
        Enter לשליחה • Shift+Enter לשורה חדשה
      </FormHelperText>
      <Button
        type="submit"
        variant="contained"
        color="secondary"
        disabled={loading || !text.trim()}
        startIcon={<SendIcon />}
      >
        {loading ? 'שולח...' : 'שלח תגובה'}
      </Button>
    </Box>
  );
};

export default AddComment;