import axios from 'axios';

/**
 * פונקציה שמקבלת שגיאה מכל סוג ומחזירה מחרוזת טקסט קריאה
 * @param error - השגיאה שנתפסה בבלוק ה-catch
 * @returns string - הודעת השגיאה לחילוץ
 */
export const handleApiError = (error: unknown): string => {
  // 1. בדיקה האם זו שגיאה של Axios (שגיאת רשת/שרת)
  if (axios.isAxiosError(error)) {
    // ננסה להוציא את ההודעה שהשרת החזיר ב-Body, אם לא קיים ניקח את הודעת ה-Axios הכללית
    return error.response?.data?.message || error.message || 'שגיאת תקשורת עם השרת';
  }

  // 2. בדיקה האם זו שגיאת JavaScript סטנדרטית
  if (error instanceof Error) {
    return error.message;
  }

  // 3. מקרה קצה שבו נזרק משהו שאינו אובייקט שגיאה
  return 'קרתה שגיאה בלתי צפויה';
};