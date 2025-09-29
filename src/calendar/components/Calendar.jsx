import { useEffect, useMemo, useState} from "react";
import { ScheduleXCalendar, useCalendarApp } from "@schedule-x/react"

import { createEventModalPlugin } from "@schedule-x/event-modal";
import { createEventsServicePlugin } from "@schedule-x/events-service"
import { createViewDay, createViewList, createViewMonthAgenda, createViewMonthGrid, createViewWeek } from "@schedule-x/calendar";

import { EventModal } from "./";

import '@schedule-x/theme-default/dist/index.css'
import { useCalendarStore } from "../../hooks";


export const Calendar = () => {

    const {isLoadingEvents, events, startLoadingEvents, setActiveEvent} = useCalendarStore();

    const [defaultView] = useState(() =>
        window.innerWidth < 768
            ? createViewMonthAgenda().name
            : createViewMonthGrid().name
    );

    const eventsService = useMemo(() => createEventsServicePlugin(), []);
    const eventModal = useMemo(() => createEventModalPlugin(), []);

    const calendar = useCalendarApp({
        defaultView,
        views: [
            createViewDay(), 
            createViewWeek(), 
            createViewMonthGrid(), 
            createViewMonthAgenda(), 
            createViewList()
        ],
        plugins: [eventsService, eventModal],
        callbacks: {
            onEventClick: (event, e) => {
                // Colocar el evento actual en el store
                const {id, title, start, end, description} = event;
                setActiveEvent({ id, title, start, end, description });
            }
        }
    });

    useEffect(() => {
        // Cargar eventos una sola vez al montar
        startLoadingEvents();
    }, []);

    useEffect(() => {
        if (!isLoadingEvents && events.length >= 0) {
            eventsService.set(events);
        };
    }, [events, isLoadingEvents]); 

  return (
    <ScheduleXCalendar 
        calendarApp={calendar}
        customComponents={EventModal}
    />
  )
}
