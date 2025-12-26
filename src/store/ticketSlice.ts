/**
 * src/store/ticketSlice.ts
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
// ייבוא הממשקים המדויקים מ-Windsurf
import {
    type TicketResponse,
    type CommentResponse
} from '../types/interfaces';

interface TicketState {
    tickets: TicketResponse[];      // מערך של טיקטים מועשרים בנתונים
    currentTicket: TicketResponse | null;
    comments: CommentResponse[];    // תגובות מועשרות (כולל שם הכותב)
    loading: boolean;
    error: string | null;
}

const initialState: TicketState = {
    tickets: [],
    currentTicket: null,
    comments: [],
    loading: false,
    error: null,
};

const ticketSlice = createSlice({
    name: 'tickets',
    initialState,
    reducers: {
        fetchTicketsStart: (state) => {
            state.loading = true;
            state.error = null;
        },

        // [תיקון]: שימוש ב-TicketResponse כדי שנוכל להציג שמות בטבלה
        fetchTicketsSuccess: (state, action: PayloadAction<TicketResponse[]>) => {
            state.tickets = action.payload;
            state.loading = false;
        },

        fetchTicketsFailure: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },

        setCurrentTicket: (state, action: PayloadAction<TicketResponse | null>) => {
            state.currentTicket = action.payload;
            state.loading = false; // הכיבוי הקריטי שעבד לנו!
            state.error = null;
        },

        // [תיקון]: שימוש ב-CommentResponse כדי שנוכל להציג את שם המגיב
        setComments: (state, action: PayloadAction<CommentResponse[]>) => {
            state.comments = action.payload;
            state.loading = false; // ליתר ביטחון, אם טוענים תגובות בנפרד
        },
    },
});

export const {
    fetchTicketsStart,
    fetchTicketsSuccess,
    fetchTicketsFailure,
    setCurrentTicket,
    setComments
} = ticketSlice.actions;

export default ticketSlice.reducer;