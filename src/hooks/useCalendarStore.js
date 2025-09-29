import { useDispatch, useSelector } from "react-redux"
import { onAddNewEvent, onDeleteEvent, onLoadEvents, onLoading, onLoadingEvents, onSetActiveEvent, onUpdateEvent } from "../store";
import { useUiStore } from "./useUiStore";
import calendarApi from "../api/calendarApi";
import { useAuthStore } from "./useAuthStore";
import { formatDateForScheduleX } from "../calendar/helpers";

export const useCalendarStore = () => {

    const dispatch = useDispatch();
    const {isLoadingEvents, events, activeEvent} = useSelector(state => state.calendar);
    const {user} = useSelector(state => state.auth);

    const setActiveEvent = (calendarEvent) => {
        dispatch(onSetActiveEvent(calendarEvent));
    };

    const startSavingEvent = async(calendarEvent) => { 
        dispatch(onLoadingEvents());
        if (calendarEvent.id) {
            // Actualizando
            try {
                await calendarApi.put(`/events/${calendarEvent.id}`, calendarEvent);
                dispatch(onUpdateEvent({...calendarEvent}));
            } catch (error) {
                console.log(error);
            }
        } else {
            // Creando
            try {
                const {data} = await calendarApi.post('/events', calendarEvent);

                dispatch(onAddNewEvent({id: data.eventSaved.id, ...calendarEvent, user}));
            } catch (error) {
                console.log(error);
            }

        }
    };

    const startDeletingEvent = async () => {
        dispatch(onLoadingEvents());
        try {
            await calendarApi.delete(`/events/${activeEvent.id}`);

            //* todo ok: eliminar el evento del store
            dispatch(onDeleteEvent());
        } catch (error) {
            console.log(error);
        };
    };

    const startLoadingEvents = async () => {

        dispatch(onLoadingEvents());
        try {
            const {data} = await calendarApi('/events');
            
            const eventsFormated = data.events.map(event => {
                event.start = formatDateForScheduleX(new Date(event.start));
                event.end = formatDateForScheduleX(new Date(event.end));
                return event;
            });

            dispatch(onLoadEvents(eventsFormated));

        } catch (error) {
            console.log(error);
        };
    };

    return {
        // Properties
        events,
        activeEvent,
        isLoadingEvents,

        // Methods
        setActiveEvent,
        startSavingEvent,
        startDeletingEvent,
        startLoadingEvents,
    }
}