/**
 * Utility functions for date formatting
 */

/**
 * Format date to Hebrew date with Hebrew numerals
 * @param date - ISO date string
 * @returns Formatted Hebrew date string
 */
export const formatHebrewDate = (date: string): string => {
  const hebrewDate = new Date(date).toLocaleDateString('he-IL-u-ca-hebrew', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  
  // המרה לפורמט עברי עם גרשיים: כ"ד טבת תשפ"ו
  return hebrewDate.replace(/(\d+)/, (match) => {
    const num = parseInt(match);
    const hebrewNumerals: { [key: number]: string } = {
      1: 'א׳', 2: 'ב׳', 3: 'ג׳', 4: 'ד׳', 5: 'ה׳', 6: 'ו׳', 7: 'ז׳', 8: 'ח׳', 9: 'ט׳',
      10: 'י׳', 11: 'י״א', 12: 'י״ב', 13: 'י״ג', 14: 'י״ד', 15: 'ט״ו', 16: 'ט״ז',
      17: 'י״ז', 18: 'י״ח', 19: 'י״ט', 20: 'כ׳', 21: 'כ״א', 22: 'כ״ב', 23: 'כ״ג',
      24: 'כ״ד', 25: 'כ״ה', 26: 'כ״ו', 27: 'כ״ז', 28: 'כ״ח', 29: 'כ״ט', 30: 'ל׳'
    };
    return hebrewNumerals[num] || match;
  }).replace(/(\d{4})/, (match) => {
    // המרת שנה לפורמט עברי
    const year = parseInt(match);
    const thousands = Math.floor(year / 1000);
    const remainder = year % 1000;
    const hundreds = Math.floor(remainder / 100);
    const tens = Math.floor((remainder % 100) / 10);
    const ones = remainder % 10;
    
    const hebrewDigits: { [key: number]: string } = {
      1: 'א', 2: 'ב', 3: 'ג', 4: 'ד', 5: 'ה', 6: 'ו', 7: 'ז', 8: 'ח', 9: 'ט',
      10: 'י', 20: 'כ', 30: 'ל', 40: 'מ', 50: 'ן', 60: 'ס', 70: 'ע', 80: 'פ', 90: 'צ',
      100: 'ק', 200: 'ר', 300: 'ש', 400: 'ת', 500: 'תק', 600: 'תר', 700: 'תש', 800: 'תת', 900: 'תתק'
    };
    
    let result = '';
    if (thousands > 0) result += hebrewDigits[thousands * 1000] || '';
    if (hundreds > 0) result += hebrewDigits[hundreds * 100] || '';
    if (tens > 0) result += hebrewDigits[tens * 10] || '';
    if (ones > 0) result += hebrewDigits[ones] || '';
    
    // הוספת גרשיים לפני האות האחרונה
    if (result.length > 1) {
      result = result.slice(0, -1) + '״' + result.slice(-1);
    } else if (result.length === 1) {
      result = result + '׳';
    }
    
    return result;
  });
};
