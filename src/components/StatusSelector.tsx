import { useEffect, useState, type FunctionComponent } from "react";
import { FormControl, InputLabel, Select, MenuItem, CircularProgress, Box } from '@mui/material';
import { type Status } from '../types/interfaces';
import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../store/store";
import { axiosInstance } from '../api/axiosInstance';
import { setCurrentTicket } from "../store/ticketSlice";
import { useSnackbar } from '../context/SnackbarContext';

interface StatusSelectorProps {
    currentTicketId: number;
    currentStatusId: number;
}

const StatusSelector: FunctionComponent<StatusSelectorProps> = ({ currentStatusId, currentTicketId }) => {
    const [statusList, setStatusList] = useState<Status[]>([]);
    const [loading, setLoading] = useState(false);
    
    const dispatch = useDispatch();
    const { showSuccess, showError } = useSnackbar();
    const { user } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        const fetchStatuses = async () => {
            try {
                const res = await axiosInstance.get('/statuses');
                setStatusList(res.data);
            } catch (e) {
                // Silent fail - component will not render if list is empty
            }
        };

        // רק אם המשתמש הוא אדמין או נציג, נטען את רשימת הסטטוסים
        if (user?.role === 'admin' || user?.role === 'agent') {
            fetchStatuses();
        }
    }, [user]);

    const handleChange = async (newStatusId: string) => {
        setLoading(true);
        try {
            const res = await axiosInstance.patch(`/tickets/${currentTicketId}`, { 
                status_id: Number(newStatusId) 
            });
            
            dispatch(setCurrentTicket(res.data));
            showSuccess('הסטטוס עודכן בהצלחה');
        } catch (e) {
            showError('עדכון הסטטוס נכשל');
        } finally {
            setLoading(false);
        }
    };

    // אם המשתמש הוא לקוח, הרכיב לא ירונדר כלל
    if (user?.role === 'customer') {
        return null;
    }

    return (
        <Box sx={{ minWidth: 200 }}>
            <FormControl fullWidth size="small">
                <InputLabel>סטטוס</InputLabel>
                <Select
                    value={String(currentStatusId)}
                    label="סטטוס"
                    onChange={(e) => handleChange(e.target.value as string)}
                    disabled={loading}
                    endAdornment={
                        loading ? (
                            <CircularProgress size={20} sx={{ mr: 2 }} />
                        ) : null
                    }
                >
                    {statusList.map((s) => (
                        <MenuItem key={s.id} value={s.id}>
                            {s.name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </Box>
    );
};

export default StatusSelector;