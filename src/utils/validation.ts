// Validation utilities based on server requirements

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validate email format
 * Server accepts standard email format
 */
export const validateEmail = (email: string): ValidationResult => {
  if (!email || !email.trim()) {
    return { isValid: false, error: 'אימייל הוא שדה חובה' };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'כתובת אימייל לא תקינה' };
  }
  
  return { isValid: true };
};

/**
 * Validate password
 * Server requirement: minimum 6 characters
 */
export const validatePassword = (password: string): ValidationResult => {
  if (!password || !password.trim()) {
    return { isValid: false, error: 'סיסמה היא שדה חובה' };
  }
  
  if (password.length < 6) {
    return { isValid: false, error: 'הסיסמה חייבת להכיל לפחות 6 תווים' };
  }
  
  return { isValid: true };
};

/**
 * Validate name field
 * Server requirement: non-empty string
 */
export const validateName = (name: string): ValidationResult => {
  if (!name || !name.trim()) {
    return { isValid: false, error: 'שם הוא שדה חובה' };
  }
  
  if (name.trim().length < 2) {
    return { isValid: false, error: 'השם חייב להכיל לפחות 2 תווים' };
  }
  
  return { isValid: true };
};

/**
 * Validate password confirmation
 */
export const validatePasswordMatch = (password: string, confirmPassword: string): ValidationResult => {
  if (password !== confirmPassword) {
    return { isValid: false, error: 'הסיסמאות אינן תואמות' };
  }
  
  return { isValid: true };
};

/**
 * Validate ticket subject
 * Server requirement: non-empty string
 */
export const validateSubject = (subject: string): ValidationResult => {
  if (!subject || !subject.trim()) {
    return { isValid: false, error: 'נושא הפנייה הוא שדה חובה' };
  }
  
  if (subject.trim().length < 3) {
    return { isValid: false, error: 'נושא הפנייה חייב להכיל לפחות 3 תווים' };
  }
  
  return { isValid: true };
};

/**
 * Validate ticket description
 * Server requirement: non-empty string, minimum 5 characters
 */
export const validateDescription = (description: string): ValidationResult => {
  if (!description || !description.trim()) {
    return { isValid: false, error: 'תיאור הפנייה הוא שדה חובה' };
  }
  
  if (description.trim().length < 5) {
    return { isValid: false, error: 'תיאור הפנייה חייב להכיל לפחות 5 תווים' };
  }
  
  return { isValid: true };
};

/**
 * Validate status/priority name
 * Server requirement: non-empty string
 */
export const validateStatusOrPriorityName = (name: string): ValidationResult => {
  if (!name || !name.trim()) {
    return { isValid: false, error: 'שם הוא שדה חובה' };
  }
  
  if (name.trim().length < 2) {
    return { isValid: false, error: 'השם חייב להכיל לפחות 2 תווים' };
  }
  
  return { isValid: true };
};
