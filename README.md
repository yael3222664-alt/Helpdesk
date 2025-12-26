# מערכת Helpdesk - ממשק React

מערכת ניהול פניות שירות (Helpdesk) מקצועית עם ממשק React מודרני, Material UI ותמיכה מלאה בעברית.

## 🚀 טכנולוגיות

- **React 18** + **TypeScript** - ספריית UI מודרנית עם type safety
- **Vite** - Build tool מהיר ויעיל
- **Material UI (MUI)** - ספריית קומפוננטות UI מקצועית
- **Redux Toolkit** - ניהול state גלובלי
- **React Router v6** - ניהול ניתוב ודפים
- **Axios** - תקשורת HTTP עם השרת

## 📦 התקנה והרצה

```bash
# התקנת dependencies
npm install

# הרצה במצב פיתוח (http://localhost:5173)
npm run dev

# בניית production
npm run build

# הרצת build
npm run preview
```

## 🏗️ מבנה הפרויקט

```
src/
├── api/                    # Axios instance וקונפיגורציית API
├── components/             # קומפוננטות React
│   ├── layout/            # AppBar, SideDrawer, MainLayout
│   ├── ui/                # קומפוננטות UI משותפות
│   ├── ErrorBoundary.tsx  # טיפול בשגיאות React
│   └── ProtectedRoute.tsx # הגנה על routes לפי תפקיד
├── constants/             # קבועים (roles, colors)
├── context/               # React Context (Snackbar, Theme)
├── hooks/                 # Custom hooks
├── pages/                 # דפים ראשיים
├── store/                 # Redux store
├── theme/                 # Material UI theme
├── types/                 # TypeScript interfaces
├── utils/                 # פונקציות עזר
│   ├── validation.ts     # פונקציות ולידציה
│   ├── errorHandler.ts   # טיפול בשגיאות
│   └── dateFormatter.ts  # פורמט תאריכים עבריים
└── App.tsx               # קומפוננטת שורש
```

## 👥 תפקידים במערכת

### Customer (לקוח) 👤
- יצירת פניות חדשות
- צפייה בפניות שלו בלבד
- הוספת תגובות לפניות שלו

### Agent (נציג) 🎧
- צפייה בכל הפניות במערכת
- שינוי סטטוס פניות
- שיוך פניות לעצמו
- הוספת תגובות לכל פנייה

### Admin (מנהל) 👨‍💼
- כל ההרשאות של Agent
- ניהול משתמשים (יצירה, צפייה, סינון)
- ניהול סטטוסים ועדיפויות
- מחיקת פניות

## ✨ פיצ'רים מרכזיים

### 🔐 אבטחה
- ✅ JWT Authentication עם LocalStorage
- ✅ Role-based access control (RBAC)
- ✅ Protected routes לפי תפקיד
- ✅ Token validation אוטומטי
- ✅ Axios interceptor להזרקת Token

### ✔️ ולידציה
- ✅ Client-side validation בזמן אמת
- ✅ Email format validation (regex מלא)
- ✅ Password minimum 6 characters
- ✅ Name minimum 2 characters
- ✅ Subject minimum 3 characters
- ✅ Description minimum 5 characters
- ✅ הצגת הודעות עזרה בזמן הקלדה
- ✅ הודעות שגיאה אדומות לאחר blur

### 🎨 UX/UI
- ✅ Material UI עם עיצוב מודרני
- ✅ Dark/Light mode עם שמירה ב-LocalStorage
- ✅ Responsive design מלא (Mobile + Tablet + Desktop)
- ✅ Snackbar notifications (success, error, warning, info)
- ✅ Loading states עם spinners
- ✅ Error boundaries לתפיסת שגיאות
- ✅ Empty states עם אייקונים
- ✅ Hebrew RTL support מלא
- ✅ Sidebar מתקפל במובייל
- ✅ טבלאות עם גלילה אופקית במובייל
- ✅ Chips צבעוניים לפי תפקיד/סטטוס/עדיפות
- ✅ Password visibility toggle
- ✅ Tooltips על כפתורים

### ♿ נגישות
- ✅ ARIA labels לכל הכפתורים
- ✅ role="button" לאלמנטים אינטראקטיביים
- ✅ tabIndex לניווט מקלדת
- ✅ Keyboard navigation מלא
- ✅ Screen reader support

### ⚡ ביצועים
- ✅ React.memo לקומפוננטות (StatusChip, PriorityChip)
- ✅ Code splitting עם React Router
- ✅ מניעת re-renders מיותרים

### 🔍 פיצ'רים נוספים
- ✅ חיפוש וסינון משתמשים (שם, אימייל, תפקיד, סטטוס)
- ✅ מיון טבלאות (שם, אימייל, תפקיד, תאריך)
- ✅ תאריכים בפורמט עברי (כ״ד טבת תשפ״ו)
- ✅ תגובות בסגנון צ'אט
- ✅ הדגשת תגובות של המשתמש המחובר

## 🔧 שיפורים שבוצעו

### ארגון קוד
- ✅ העברת `formatHebrewDate` ל-`utils/dateFormatter.ts`
- ✅ יצירת `constants/roles.ts` לקבועים
- ✅ הפרדה ברורה בין layers
- ✅ קוד נקי ללא כפילויות

### טיפול בשגיאות
- ✅ ErrorBoundary למערכת כולה
- ✅ הודעות שגיאה עקביות בכל מקום
- ✅ אין "silent fails"
- ✅ `handleApiError` utility function

### נגישות
- ✅ aria-labels לכל הכפתורים
- ✅ role="button" לאלמנטים אינטראקטיביים
- ✅ tabIndex לניווט מקלדת

### ביצועים
- ✅ React.memo ל-StatusChip ו-PriorityChip
- ✅ displayName לקומפוננטות memo
- ✅ מניעת re-renders מיותרים

## ⚠️ בעיות אבטחה ידועות (Backend)

### is_active לא נאכף בשרת

**חומרה:** 🔴 קריטית

**מיקום:** Backend - `src/services/authService.ts`, `src/middleware/auth.ts`

**תיאור:**  
משתמשים עם `is_active=0` יכולים להתחבר למערכת ולפעול בה כרגיל. השדה `is_active` מוצג בממשק אך אינו נאכף בשרת.

**השפעה:**  
- משתמש חסום יכול להתחבר
- אין אכיפה של חסימת משתמשים
- השדה הוא קוסמטי בלבד

**פתרון נדרש בשרת:**

1. **בדיקה ב-login** (`authService.ts` שורה 24):
```typescript
if (user.is_active === 0) {
  throw new Error('Account is disabled');
}
```

2. **בדיקה ב-middleware** (`auth.ts` שורה 9):
```typescript
const user = await usersRepo.findById(payload.id);
if (!user || user.is_active === 0) {
  return res.status(403).json({ message: 'Account is disabled' });
}
```

**סטטוס:** ⏳ ממתין לתיקון Backend (מחוץ לתחום אחריות Frontend)

## 📝 הערות חשובות

### אבטחה
- 🔒 הסיסמאות בשרת מאוחסנות בטקסט פשוט (לצרכי למידה בלבד!)
- 🔒 בפרודקשן אמיתי יש להשתמש ב-bcrypt לhashing
- 🔒 JWT Secret צריך להיות במשתנה סביבה

### הפרדה
- הפרויקט מתמקד ב-Frontend בלבד
- השרת (Backend) הוא נפרד ולא חלק מהפרויקט הזה
- תקשורת דרך REST API ב-`http://localhost:4000`

## 🎓 פרויקט לימודי

פרויקט זה נבנה כחלק מקורס פיתוח Full Stack.  
**מטרת הפרויקט:** הדגמת יכולות פיתוח Frontend מודרני עם React, TypeScript, Material UI ו-Redux.

### מה למדתי בפרויקט:
- ✅ React Hooks (useState, useEffect, useContext, custom hooks)
- ✅ TypeScript עם React
- ✅ Redux Toolkit לניהול state
- ✅ React Router v6 עם Protected Routes
- ✅ Material UI components ו-theming
- ✅ Form validation בזמן אמת
- ✅ JWT Authentication
- ✅ REST API integration עם Axios
- ✅ Error handling ו-Error Boundaries
- ✅ Responsive design
- ✅ Accessibility (a11y)
- ✅ Performance optimization
- ✅ Code organization ו-best practices

---

**נבנה עם ❤️ באמצעות React + TypeScript + Vite + Material UI**
