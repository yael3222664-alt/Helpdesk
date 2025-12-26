import axios from 'axios';
import store from '../store/store'; 

export const axiosInstance = axios.create({
  baseURL: 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// הגדרת ה-Interceptor להזרקת ה-Token
axiosInstance.interceptors.request.use(
  (config) => {
    // שליפת המצב הנוכחי של ה-Redux
    const state = store.getState();
    const token = state.auth.token;

    // הזרקת ה-Token רק אם הוא קיים
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // טיפול בשגיאה שקרתה לפני שהבקשה יצאה
    return Promise.reject(error);
  }
);