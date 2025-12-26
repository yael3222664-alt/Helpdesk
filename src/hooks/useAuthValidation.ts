import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { axiosInstance } from '../api/axiosInstance';
import { updateUser, logout } from '../store/authSlice';
import { type RootState, type AppDispatch } from '../store/store';
import { type User } from '../types/interfaces';

/**
 * Custom hook to validate authentication using GET /auth/me
 * Runs on app mount to verify token is still valid
 */
export const useAuthValidation = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { isAuthenticated, token } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const validateAuth = async () => {
      if (!isAuthenticated || !token) return;

      try {
        const response = await axiosInstance.get<User>('/auth/me');
        // Update user data in case it changed on server
        dispatch(updateUser(response.data));
      } catch (error) {
        // Token is invalid or expired
        dispatch(logout());
        navigate('/login');
      }
    };

    validateAuth();
  }, []);
};
