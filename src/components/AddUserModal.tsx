import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Alert,
  IconButton,
  Box,
  Typography,
} from '@mui/material';
import { Close as CloseIcon, Visibility, VisibilityOff } from '@mui/icons-material';
import { axiosInstance } from '../api/axiosInstance';
import { useSnackbar } from '../context/SnackbarContext';
import { validateEmail, validatePassword, validateName } from '../utils/validation';

interface AddUserModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

const AddUserModal: React.FC<AddUserModalProps> = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer'
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ name: '', email: '', password: '' });
  const [touched, setTouched] = useState({ name: false, email: false, password: false });
  const { showSuccess } = useSnackbar();

  const validateForm = (): boolean => {
    const newErrors = { name: '', email: '', password: '' };

    const nameValidation = validateName(formData.name);
    if (!nameValidation.isValid) newErrors.name = nameValidation.error || '';

    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.isValid) newErrors.email = emailValidation.error || '';

    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) newErrors.password = passwordValidation.error || '';

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setError(null);

    try {
      await axiosInstance.post('/users', formData);
      showSuccess('המשתמש נוצר בהצלחה');
      onSuccess();
    } catch (err: unknown) {
      let message = "שגיאה ביצירת משתמש";
      if (typeof err === 'object' && err !== null && 'response' in err) {
        const axiosErr = err as { response?: { data?: { message?: string } } };
        message = axiosErr.response?.data?.message || message;
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        הוספת משתמש חדש
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      
      <form onSubmit={handleSubmit}>
        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <TextField
            fullWidth
            label="שם מלא"
            type="text"
            required
            value={formData.name}
            onChange={(e) => {
              setFormData({...formData, name: e.target.value});
              if (errors.name) setErrors({...errors, name: ''});
            }}
            onBlur={() => setTouched({...touched, name: true})}
            error={touched.name && !!errors.name}
            helperText={errors.name || (formData.name.length > 0 && formData.name.length < 2 ? 'לפחות 2 תווים' : '')}
            margin="normal"
            placeholder="ישראל ישראלי"
          />

          <TextField
            fullWidth
            label="אימייל"
            type="email"
            required
            value={formData.email}
            onChange={(e) => {
              setFormData({...formData, email: e.target.value});
              if (errors.email) setErrors({...errors, email: ''});
            }}
            onBlur={() => setTouched({...touched, email: true})}
            error={touched.email && !!errors.email}
            helperText={errors.email || (formData.email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ? 'כתובת אימייל לא תקינה' : '')}
            margin="normal"
            placeholder="example@mail.com"
          />

          <TextField
            fullWidth
            label="סיסמה"
            type={showPassword ? "text" : "password"}
            required
            value={formData.password}
            onChange={(e) => {
              setFormData({...formData, password: e.target.value});
              if (errors.password) setErrors({...errors, password: ''});
            }}
            onBlur={() => setTouched({...touched, password: true})}
            error={touched.password && !!errors.password}
            helperText={errors.password || (formData.password.length > 0 && formData.password.length < 6 ? 'מינימום 6 תווים' : '')}
            margin="normal"
            InputProps={{
                endAdornment: (
                    <Box
                        component="span"
                        onClick={() => setShowPassword(!showPassword)}
                        role="button"
                        aria-label={showPassword ? "הסתר סיסמה" : "הצג סיסמה"}
                        tabIndex={0}
                        sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                    </Box>
                )
            }}
          />

          <TextField
            fullWidth
            select
            label="תפקיד מערכת"
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
            margin="normal"
          >
            <MenuItem value="customer">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                לקוח
                <Typography variant="caption" color="text.secondary">Customer</Typography>
              </Box>
            </MenuItem>
            <MenuItem value="agent">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                נציג
                <Typography variant="caption" color="text.secondary">Agent</Typography>
              </Box>
            </MenuItem>
            <MenuItem value="admin">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                מנהל
                <Typography variant="caption" color="text.secondary">Admin</Typography>
              </Box>
            </MenuItem>
          </TextField>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={loading}>
            ביטול
          </Button>
          <Button type="submit" variant="contained" color="secondary" disabled={loading}>
            {loading ? "יוצר..." : "צור משתמש"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default AddUserModal;