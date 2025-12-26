import { useEffect, useState, type FunctionComponent } from "react";
import { FormControl, InputLabel, Select, MenuItem, CircularProgress, Box } from '@mui/material';
import { useDispatch, useSelector } from "react-redux";
import { axiosInstance } from "../api/axiosInstance";
import { setCurrentTicket } from "../store/ticketSlice";
import { type RootState } from "../store/store";
import { type User, type TicketResponse } from "../types/interfaces";
import { useSnackbar } from '../context/SnackbarContext';

interface AgentSelectorProps {
  currentTicketId: number;
  assignedAgentId: number | null; // מזהה הנציג המוקצה (יכול להיות null)
}

const AgentSelector: FunctionComponent<AgentSelectorProps> = ({ currentTicketId, assignedAgentId }) => {
  const [agents, setAgents] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  
  const dispatch = useDispatch();
  const { showSuccess, showError } = useSnackbar();
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const fetchAgents = async () => {
      // לפי ה-Backend: רק אדמין מורשה לגשת לנתיב /users
      if (user?.role !== 'admin') return;

      try {
        const res = await axiosInstance.get<User[]>('/users');
        
        // לפי ה-Backend: מותר להקצות רק משתמשים שהם agents (ולא אדמינים אחרים)
        const onlyAgents = res.data.filter(u => u.role === 'agent');
        setAgents(onlyAgents);
      } catch (error) {
        // Silent fail - component will show empty list
      }
    };

    fetchAgents();
  }, [user]);

  const handleChange = async (val: string) => {
    setLoading(true);
    const valToSend = val === "" ? null : Number(val);

    try {
      const res = await axiosInstance.patch<TicketResponse>(`/tickets/${currentTicketId}`, {
        assigned_to: valToSend
      });

      dispatch(setCurrentTicket(res.data));
      showSuccess(valToSend ? 'הנציג הוקצה בהצלחה' : 'ההקצאה בוטלה');
    } catch (error) {
      showError('הקצאת הנציג נכשלה');
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'admin') return null;

  return (
    <Box sx={{ minWidth: 200 }}>
      <FormControl fullWidth size="small">
        <InputLabel>הקצאה לנציג</InputLabel>
        <Select
          value={assignedAgentId ? String(assignedAgentId) : ""}
          label="הקצאה לנציג"
          onChange={(e) => handleChange(e.target.value as string)}
          disabled={loading}
          endAdornment={
            loading ? (
              <CircularProgress size={20} sx={{ mr: 2 }} />
            ) : null
          }
        >
          <MenuItem value="">
            <em>ללא הקצאה</em>
          </MenuItem>
          {agents.map((agent) => (
            <MenuItem key={agent.id} value={agent.id}>
              {agent.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

export default AgentSelector;