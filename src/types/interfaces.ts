
// -------------------- ENUMS & TYPES --------------------

export type UserRole = 'admin' | 'agent' | 'customer';

// -------------------- USER --------------------

export interface User {
  id: number;           // מזהה ייחודי
  name: string;         // שם המשתמש
  email: string;        // כתובת אימייל (חובה ב-POST וחוזר ב-GET)
  role: UserRole
  is_active: 0 | 1;     // סטטוס פעיל (1) או לא פעיל (0)
  created_at?: string;  // תאריך יצירה (אופציונלי כי הוא נוצר בשרת)
}

export interface TokenPayload {
  id: number;               // user id
  username?: string;
  name?: string;
  email?: string;
  role?: UserRole;
  iat?: number;             // issued at (JWT)
  exp?: number;             // expiration (JWT)
}

// -------------------- TICKET --------------------

export interface Ticket {
  id?: number;
  subject: string;
  description: string;
  status_id?: number | null;
  priority_id?: number | null;
  created_at?: string;
  updated_at?: string | null;
  created_by: number;
  assigned_to?: number | null;
}

export interface TicketResponse extends Ticket {
  created_by_name?: string | null;
  created_by_email?: string | null;
  assigned_to_name?: string | null;
  assigned_to_email?: string | null;
  status_name?: string | null;
  priority_name?: string | null;
  comments?: CommentResponse[];   // Included in GET /tickets/:id
}

export type CreateTicketDTO = Omit<Ticket, 'id' | 'created_at' | 'updated_at'>;
export type UpdateTicketDTO = Partial<CreateTicketDTO>;

// -------------------- COMMENT --------------------

export interface Comment {
  id: number;
  ticket_id: number;
  author_id: number;
  content: string;
  created_at: string;
  author_name?: string;  // קיים בזכות ה-JOIN
  author_email?: string; // קיים בזכות ה-JOIN
  // author_role לא קיים בשלב זה
}

export interface CommentResponse extends Comment {
  author_email?: string;
  author_name?: string;
}

export type CreateCommentDTO = Omit<Comment, 'id' | 'created_at'>;

// -------------------- STATUS & PRIORITY --------------------

export interface StatusRow {
  id: number;
  name: string;
}

export interface PriorityRow {
  id: number;
  name: string;
}

// -------------------- API RESPONSE TYPES --------------------

export interface ApiError {
  message: string;
  stack?: string;   // Only in non-production
  code?: string;    // Only in non-production
}

export interface LoginResponse {
  token: string;
  user: Omit<User, 'password'>;
}

export interface MeResponse {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface DeleteResponse {
  deleted: number;
}

export interface CreateUserResponse {
  id: number;
}
export interface Status {
  id: number;
  name: string;
}