import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface Location {
    address: string;
    latitude: number;
    longitude: number;
    district: string;
}

interface TimelineEntry {
    status: string;
    timestamp: string;
    description: string;
    assignedTo?: string;
    department?: string;
}

export interface Issue {
    _id: string;
    title: string;
    description: string;
    issueType: string;
    status: string;
    location: Location;
    reporter: { _id: string; fullName: string };
    media: string[];
    upvotes: number;
    upvotedBy: string[];
    timeline: TimelineEntry[];
    createdAt: string;
}

interface IssueState {
    issues: Issue[];
    loading: boolean;
    error: string | null;
}

const initialState: IssueState = {
    issues: [],
    loading: false,
    error: null,
};

const issueSlice = createSlice({
    name: 'issues',
    initialState,
    reducers: {
        setIssues: (state, action: PayloadAction<Issue[]>) => {
            state.issues = action.payload;
        },
        updateIssue: (state, action: PayloadAction<Issue>) => {
            const index = state.issues.findIndex((i) => i._id === action.payload._id);
            if (index !== -1) {
                state.issues[index] = action.payload;
            }
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
    },
});

export const { setIssues, updateIssue, setLoading, setError } = issueSlice.actions;
export default issueSlice.reducer;
