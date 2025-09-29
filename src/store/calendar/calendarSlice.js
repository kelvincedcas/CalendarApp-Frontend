import { createSlice } from '@reduxjs/toolkit';

// const eventsData = [
//     {
//         id: 23498902,
//         title: 'My event',
//         start: '2025-08-06 14:00',
//         end: '2025-08-06 16:00',
//         description: 'My beautiful description',
//         user: {
//             id: '1223',
//             name: 'Kelvin'
//         }
//     },
//     {
//         id: 23232233,
//         title: 'My event 2',
//         start: '2025-08-06 18:00',
//         end: '2025-08-06 19:00',
//         description: 'Description for event 2',
//         user: {
//             id: '1223',
//             name: 'Kelvin'
//         }
//     },
// ]

export const calendarSlice = createSlice({
    name: 'calendar',
    initialState: {
        isLoadingEvents: false,
        events: [],
        activeEvent: null,
    },
    reducers: {
        onLoadingEvents: (state) => {
            state.isLoadingEvents = true;
        },
        onSetActiveEvent: (state, {payload}) => {
            state.activeEvent = payload;
        },
        onAddNewEvent: (state, {payload}) => {
            state.isLoadingEvents = false;
            state.events.push(payload);
        },
        onUpdateEvent: (state, {payload}) => {
            state.isLoadingEvents = false;
            state.events = state.events.map(event => {
                if(event.id === payload.id) {
                    return payload;
                }
                return event;
            });
            state.activeEvent = payload;
        },
        onDeleteEvent: (state) => {
            state.isLoadingEvents = false;
            state.events = state.events.filter(event => event.id !== state.activeEvent.id);
            state.activeEvent = null;
        },
        onLoadEvents: (state, {payload}) => {
            state.isLoadingEvents = false;
            // state.events = payload;
            payload.forEach(event => {
                const exists = state.events.some(dbEvent => dbEvent.id === event.id);
                if (!exists) {
                    state.events.push(event);
                };
            });
        },
    }
});


// Action creators are generated for each case reducer function
export const { onSetActiveEvent, onAddNewEvent, onUpdateEvent, onDeleteEvent, onLoadEvents, onLoadingEvents } = calendarSlice.actions;