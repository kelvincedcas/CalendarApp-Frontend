import { createSlice } from '@reduxjs/toolkit';

export const authSlice = createSlice({
    name: 'auth',
    initialState: {
        status: 'checking', // 'authenticated', 'checking', 'pending_confirmation'
        user: null,
        errorMessage: null,
        loading: false,
    },
    reducers: {
        onChecking: (state) => {
            state.status = 'checking';
            state.user = null;
            state.errorMessage = null;
            state.loading = true;
        },
        onLogin: (state, {payload}) => {
            state.status = payload.status;
            state.user = payload.user;
            state.errorMessage = null;
            state.loading = false;
        },
        onLogout: (state, {payload}) => {
            state.status = 'not_authenticated';
            state.user = null;
            state.errorMessage = payload || null;
            state.loading = false;
        },
        onDeleteErrorMessage: (state) => {
            state.errorMessage = null;
            state.loading = false;
        },
        onLoading: (state) => {
            state.loading = true;
        },
        onSetErrorMessage: (state, {payload}) => {
            state.errorMessage = payload;
            state.loading = false;
        },
        onOtpVerified: (state, {payload}) => {
            state.status = 'otp_verified';
            state.user = payload;
            state.loading = false;
        },
    }
});


// Action creators are generated for each case reducer function
export const { onChecking, onLogin, onLogout, onDeleteErrorMessage, onLoading, onSetErrorMessage, onOtpVerified } = authSlice.actions;