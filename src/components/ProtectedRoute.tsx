import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux'; // או הדרך שלך למשוך את המשתמש
import { type RootState } from "../store/store"
interface Props {
  children: React.ReactNode;
  roles?: string[]; // אופציונלי: אילו תפקידים מורשים
}

const ProtectedRoute: React.FC<Props> = ({ children, roles }) => {
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  // 1. אם המשתמש לא מחובר בכלל
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. אם הוגדרו תפקידים ספציפיים והמשתמש לא מחזיק בהם
  if (roles && !roles.includes(user?.role || '')) {
    return <Navigate to="/dashboard" replace />;
  }
  
  // 3. הכל תקין - רנדר את הקומפוננטה
  return <>{children}</>;
};

export default ProtectedRoute;