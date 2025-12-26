import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../types/interfaces';

// הגדרת המבנה של מצב האימות ב-Store
interface AuthState {
  user: User | null;          // פרטי המשתמש (שם, אימייל, תפקיד)
  token: string | null;       // ה-JWT לצורך שליחה ב-Headers לשרת
  isAuthenticated: boolean;   // האם המשתמש מחובר כרגע
}

// ניסיון לשלוף נתונים קיימים מה-LocalStorage כדי לשמור על חיבור ב-Refresh
const storedToken = localStorage.getItem('token');
const storedUser = localStorage.getItem('user');

const initialState: AuthState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken || null,
  isAuthenticated: !!storedToken, // אם יש Token, המשתמש נחשב מחובר
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // פעולה לביצוע לאחר התחברות מוצלחת (מקבלת את המשתמש והטוקן מהשרת)
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;

      // שמירה בזיכרון של הדפדפן
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    },
    
    // עדכון פרטי משתמש (לאחר GET /auth/me)
    updateUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    
    // פעולת התנתקות - מנקה את ה-Store ואת ה-LocalStorage
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;

      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
});

// ייצוא הפעולות לשימוש בקומפוננטות (למשל בדף ה-Login)
export const { setCredentials, updateUser, logout } = authSlice.actions;

// ייצוא ה-Reducer כדי לחבר אותו ל-Store המרכזי
export default authSlice.reducer;