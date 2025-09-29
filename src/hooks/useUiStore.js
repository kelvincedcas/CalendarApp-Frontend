import { useDispatch, useSelector } from "react-redux"
import { onCloseModalEvent, onClosePopUpModal, onCloseToastSucess, onOpenModalEvent, onOpenPopUpModal, onOpenToastSucess } from "../store";

export const useUiStore = () => {

    const dispatch = useDispatch();
    
    const {modalEventFlag, toastSucessFlag, toastInfo, toastActionType, popUpModalFlag, popUpInfo} = useSelector (state => state.ui);

    const openModalEvent = () => {
        dispatch(onOpenModalEvent());
    }; 

    const closeModalEvent = () => {
        dispatch(onCloseModalEvent());
    };

    const openToastSucess = (eventName, actionType) => {
        dispatch(onOpenToastSucess({eventName, actionType}));
    };

    const closeToastSucess = () => {
        dispatch(onCloseToastSucess());
    };

    const openPopUpModal = (eventName) => {
        dispatch(onOpenPopUpModal(eventName));
    };
    
    const closePopUpModal = () => {
        dispatch(onClosePopUpModal());
    };
    
    return {
        // Properties
        modalEventFlag,
        toastSucessFlag,
        toastInfo,
        toastActionType,
        popUpModalFlag,
        popUpInfo,

        // Methods
        openModalEvent,
        closeModalEvent,
        openToastSucess,
        closeToastSucess,
        openPopUpModal,
        closePopUpModal,
    }
}