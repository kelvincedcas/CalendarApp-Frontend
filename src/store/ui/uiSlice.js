import { createSlice } from '@reduxjs/toolkit';

export const uiSlice = createSlice({
    name: 'ui',
    initialState: {
        modalEventFlag: false,
        toastSucessFlag: false,
        toastInfo: null,
        toastActionType: null,
        popUpModalFlag: false,
        popUpInfo: null,
    },
    reducers: {
        onOpenModalEvent: (state) => {
            state.modalEventFlag = true;
        },
        onCloseModalEvent: (state) => {
            state.modalEventFlag = false;
        },
        onOpenToastSucess: (state, {payload}) => {
            state.toastSucessFlag = true;
            state.toastInfo = payload.eventName;
            state.toastActionType = payload.actionType;
        },
        onCloseToastSucess: (state) => {
            state.toastSucessFlag = false;
            state.toastInfo = null;
            state.toastActionType= null;
        },
        onOpenPopUpModal: (state, {payload}) => {
            state.popUpModalFlag = true;
            state.popUpInfo = payload;
        },
        onClosePopUpModal: (state) => {
            state.popUpModalFlag = false;
            state.popUpInfo = null;
        },
    }
});


// Action creators are generated for each case reducer function
export const 
    { 
        onOpenModalEvent, 
        onCloseModalEvent, 
        onOpenToastSucess, 
        onCloseToastSucess,
        onOpenPopUpModal,
        onClosePopUpModal,
    } = uiSlice.actions;