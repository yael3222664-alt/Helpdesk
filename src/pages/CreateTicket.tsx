import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  MenuItem,
  Alert,
} from '@mui/material';
import { Send as SendIcon, ArrowBack as BackIcon } from '@mui/icons-material';
import { axiosInstance } from '../api/axiosInstance';
import { handleApiError } from '../utils/errorHandler';
import { type PriorityRow } from '../types/interfaces';
import { useSnackbar } from '../context/SnackbarContext';
import { validateSubject, validateDescription } from '../utils/validation';

const CreateTicket: React.FC = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useSnackbar();
  
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    priority_id: 1
  });

  const [priorities, setPriorities] = useState<PriorityRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState({ subject: '', description: '' });
  const [touched, setTouched] = useState({ subject: false, description: false });

  // טעינת עדיפויות מהשרת
  useEffect(() => {
    const fetchPriorities = async () => {
      try {
        const res = await axiosInstance.get<PriorityRow[]>('/priorities');
        setPriorities(res.data);
      } catch (err) {
        showError('טעינת רמות דחיפות נכשלה - משתמש בברירת מחדל');
      }
    };
    fetchPriorities();
  }, [showError]);

  const validateForm = (): boolean => {
    const newErrors = { subject: '', description: '' };

    const subjectValidation = validateSubject(formData.subject);
    if (!subjectValidation.isValid) newErrors.subject = subjectValidation.error || '';

    const descriptionValidation = validateDescription(formData.description);
    if (!descriptionValidation.isValid) newErrors.description = descriptionValidation.error || '';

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
      await axiosInstance.post('/tickets', {
        subject: formData.subject,
        description: formData.description,
        priority_id: Number(formData.priority_id)
      });

      showSuccess('הפנייה נוצרה בהצלחה!');
      navigate('/dashboard');
    } catch (err: unknown) {
      const errorMessage = handleApiError(err);
      setError(errorMessage);
      showError('יצירת הפנייה נכשלה');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Button
          startIcon={<BackIcon />}
          onClick={() => navigate('/dashboard')}
          sx={{ mr: 2 }}
        >
          חזרה
        </Button>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          פנייה חדשה
        </Typography>
      </Box>

      <Card sx={{ borderRadius: 3, maxWidth: 800 }}>
        <CardContent sx={{ p: 3 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="נושא הפנייה"
              value={formData.subject}
              onChange={(e) => {
                setFormData({ ...formData, subject: e.target.value });
                if (errors.subject) setErrors({...errors, subject: ''});
              }}
              onBlur={() => setTouched({...touched, subject: true})}
              error={touched.subject && !!errors.subject}
              helperText={errors.subject || (formData.subject.length > 0 && formData.subject.length < 3 ? 'לפחות 3 תווים' : '')}
              required
              margin="normal"
              placeholder="למשל: תקלה בהתחברות"
            />

            <TextField
              fullWidth
              label="תיאור מפורט"
              value={formData.description}
              onChange={(e) => {
                setFormData({ ...formData, description: e.target.value });
                if (errors.description) setErrors({...errors, description: ''});
              }}
              onBlur={() => setTouched({...touched, description: true})}
              error={touched.description && !!errors.description}
              helperText={errors.description || (formData.description.length > 0 && formData.description.length < 5 ? 'לפחות 5 תווים' : '')}
              required
              margin="normal"
              multiline
              rows={6}
              placeholder="תאר את הבעיה או הבקשה בפירוט..."
            />

            <TextField
              fullWidth
              select
              label="דחיפות"
              value={formData.priority_id}
              onChange={(e) => setFormData({ ...formData, priority_id: Number(e.target.value) })}
              margin="normal"
            >
              {priorities.length > 0 ? (
                priorities.map(p => (
                  <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                ))
              ) : (
                [
                  <MenuItem key={1} value={1}>רגיל (Low)</MenuItem>,
                  <MenuItem key={2} value={2}>בינוני (Medium)</MenuItem>,
                  <MenuItem key={3} value={3}>דחוף (High)</MenuItem>
                ]
              )}
            </TextField>

            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                size="large"
                disabled={loading}
                startIcon={<SendIcon />}
                fullWidth
              >
                {loading ? 'שולח...' : 'שלח פנייה'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CreateTicket;