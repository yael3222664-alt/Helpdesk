import { useState, type FunctionComponent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  Container,
} from '@mui/material';
import { PersonAdd as RegisterIcon, Visibility, VisibilityOff } from '@mui/icons-material';
import { axiosInstance } from "../api/axiosInstance";
import { setCredentials } from "../store/authSlice"; 
import { type AppDispatch } from "../store/store";
import { useSnackbar } from '../context/SnackbarContext';
import { validateEmail, validatePassword, validateName, validatePasswordMatch } from '../utils/validation';

const Register: FunctionComponent = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { showSuccess } = useSnackbar();
    
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [uiMessage, setUiMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [touched, setTouched] = useState({
        name: false,
        email: false,
        password: false,
        confirmPassword: false
    });

    const validateForm = (): boolean => {
        const newErrors = {
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        };

        const nameValidation = validateName(formData.name);
        if (!nameValidation.isValid) newErrors.name = nameValidation.error || "";

        const emailValidation = validateEmail(formData.email);
        if (!emailValidation.isValid) newErrors.email = emailValidation.error || "";

        const passwordValidation = validatePassword(formData.password);
        if (!passwordValidation.isValid) newErrors.password = passwordValidation.error || "";

        const passwordMatchValidation = validatePasswordMatch(formData.password, formData.confirmPassword);
        if (!passwordMatchValidation.isValid) newErrors.confirmPassword = passwordMatchValidation.error || "";

        setErrors(newErrors);
        return !Object.values(newErrors).some(error => error !== "");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setUiMessage("");

        try {
            // 1. שלב ההרשמה - POST לשרת (יוצר תמיד customer בשימוש ציבורי)
            await axiosInstance.post('/auth/register', {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });

            // 2. שלב לוגין אוטומטי - אם ההרשמה הצליחה, מבצעים כניסה מיד
            const loginRes = await axiosInstance.post('/auth/login', {
                email: formData.email,
                password: formData.password
            });

            // 3. שליפת הטוקן והמשתמש מהתגובה של הלוגין
            const { token, user } = loginRes.data;
            
            // 4. עדכון ה-Redux (הפונקציה setCredentials כבר שומרת ב-LocalStorage)
            dispatch(setCredentials({ user, token }));

            showSuccess('נרשמת והתחברת בהצלחה!');
            navigate('/dashboard');

        } catch (err: unknown) {
            // טיפול בשגיאות לפי קודים מהשרת
            if (typeof err === 'object' && err !== null && 'response' in err) {
                const axiosErr = err as { response?: { status?: number } };
                if (axiosErr.response?.status === 409) {
                    setUiMessage("האימייל כבר קיים במערכת. נסה להתחבר.");
                } else if (axiosErr.response?.status === 400) {
                    setUiMessage("שדות חובה חסרים או לא תקינים.");
                } else if (axiosErr.response?.status === 401) {
                    setUiMessage("החשבון נוצר, אך ההתחברות האוטומטית נכשלה. נא התחבר ידנית.");
                    navigate('/login');
                } else {
                    setUiMessage("חלה שגיאה לא צפויה בתהליך הרישום.");
                }
            } else {
                setUiMessage("חלה שגיאה לא צפויה בתהליך הרישום.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'background.default',
            }}
        >
            <Container maxWidth="sm">
                <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
                    <CardContent sx={{ p: 4 }}>
                        <Box sx={{ textAlign: 'center', mb: 3 }}>
                            <RegisterIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
                            <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                                הרשמה למערכת
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                צור חשבון חדש
                            </Typography>
                        </Box>

                        {uiMessage && (
                            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                                {uiMessage}
                            </Alert>
                        )}

                        <Box component="form" onSubmit={handleSubmit}>
                            <TextField
                                fullWidth
                                label="שם מלא"
                                type="text"
                                value={formData.name}
                                onChange={(e) => {
                                    setFormData({...formData, name: e.target.value});
                                    if (errors.name) setErrors({...errors, name: ""});
                                }}
                                onBlur={() => setTouched({...touched, name: true})}
                                error={touched.name && !!errors.name}
                                helperText={errors.name || (formData.name.length > 0 && formData.name.length < 2 ? "לפחות 2 תווים" : "")}
                                required
                                margin="normal"
                            />

                            <TextField
                                fullWidth
                                label="אימייל"
                                type="email"
                                value={formData.email}
                                onChange={(e) => {
                                    setFormData({...formData, email: e.target.value});
                                    if (errors.email) setErrors({...errors, email: ""});
                                }}
                                onBlur={() => setTouched({...touched, email: true})}
                                error={touched.email && !!errors.email}
                                helperText={errors.email || (formData.email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ? "כתובת אימייל לא תקינה" : "")}
                                required
                                margin="normal"
                            />

                            <TextField
                                fullWidth
                                label="סיסמה"
                                type={showPassword ? "text" : "password"}
                                value={formData.password}
                                onChange={(e) => {
                                    setFormData({...formData, password: e.target.value});
                                    if (errors.password) setErrors({...errors, password: ""});
                                }}
                                onBlur={() => setTouched({...touched, password: true})}
                                error={touched.password && !!errors.password}
                                helperText={errors.password || (formData.password.length > 0 && formData.password.length < 6 ? "מינימום 6 תווים" : "")}
                                required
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
                                label="אימות סיסמה"
                                type={showConfirmPassword ? "text" : "password"}
                                value={formData.confirmPassword}
                                onChange={(e) => {
                                    setFormData({...formData, confirmPassword: e.target.value});
                                    if (errors.confirmPassword) setErrors({...errors, confirmPassword: ""});
                                }}
                                onBlur={() => setTouched({...touched, confirmPassword: true})}
                                error={touched.confirmPassword && !!errors.confirmPassword}
                                helperText={errors.confirmPassword}
                                required
                                margin="normal"
                                InputProps={{
                                    endAdornment: (
                                        <Box
                                            component="span"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            role="button"
                                            aria-label={showConfirmPassword ? "הסתר אימות סיסמה" : "הצג אימות סיסמה"}
                                            tabIndex={0}
                                            sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                        >
                                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                        </Box>
                                    )
                                }}
                            />

                            <Button
                                fullWidth
                                type="submit"
                                variant="contained"
                                color="secondary"
                                size="large"
                                disabled={loading}
                                sx={{ mt: 3, mb: 2, py: 1.5 }}
                            >
                                {loading ? 'מבצע רישום...' : 'הרשם'}
                            </Button>

                            <Box sx={{ textAlign: 'center', mt: 2 }}>
                                <Typography variant="body2" color="text.secondary">
                                    כבר יש לך חשבון?{' '}
                                    <Link
                                        to="/login"
                                        style={{
                                            color: 'inherit',
                                            fontWeight: 600,
                                            textDecoration: 'none',
                                        }}
                                    >
                                        התחבר כאן
                                    </Link>
                                </Typography>
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            </Container>
        </Box>
    );
};

export default Register;