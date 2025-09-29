import { Button } from "flowbite-react"
import { useCalendarStore, useUiStore } from "../../hooks"
import { addHours } from "date-fns";
import { formatDateForScheduleX } from "../helpers";

export const ButtonNewEvent = () => {

    const {openModalEvent} = useUiStore();
    const {setActiveEvent} = useCalendarStore();

    const handleClickNewEvent = () => {
        setActiveEvent({
            title: '',
            start: formatDateForScheduleX(new Date()),
            end: formatDateForScheduleX(addHours(new Date(), 2)),
            description: '',
            people: []
        })
        openModalEvent();
    };

  return (
    <Button
        size="sm"
        color='default'
        onClick={handleClickNewEvent}
        className="transition-colors duration-200"
    >
        New Event
    </Button>
  )
}
