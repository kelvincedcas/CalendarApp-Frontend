import { Alert, Button, Datepicker, HelperText, Label, Modal, ModalBody, ModalFooter, ModalHeader, Textarea, TextInput } from "flowbite-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { addHours } from "date-fns";
import { ExclamationCircleIcon } from "@heroicons/react/16/solid";
import { useCalendarStore, useUiStore } from "../../hooks";
import { formatDateForScheduleX, getTimeString } from "../helpers";
import { Loader } from "../../components";

export const EventBigModal = () => {
    const {modalEventFlag, openToastSucess, closeModalEvent} = useUiStore();
    
    const {isLoadingEvents, activeEvent, startSavingEvent} = useCalendarStore();
    
    const [formValues, setFormValues] = useState({
        title: '',
        description: '',
        start: new Date(),
        end: addHours(new Date(), 1),
        // people: [] 
    });

    const [startTime, setStartTime] = useState(getTimeString(formValues.start));
    const [endTime, setEndTime] = useState(getTimeString(formValues.end));
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [alertFlag, setAlertFlag] = useState(false);

    useEffect(() => {
      if (modalEventFlag) {
        setTimeout(() => {
          const titleInput = document.querySelector('#title');
          if (titleInput) {
            titleInput.focus();
          }
        }, 0); // esperar que el componente cargue para poder tener la ref del input
      }
    }, [modalEventFlag]);
  
    useEffect(() => {
      setAlertFlag(false);
      setFormSubmitted(false);
      if (activeEvent) {
        const parsedStart = new Date(activeEvent.start);
        const parsedEnd = new Date(activeEvent.end);
        
        setFormValues({
          ...activeEvent,
          start: parsedStart,
          end: parsedEnd,
        });

        setStartTime(getTimeString(parsedStart));
        setEndTime(getTimeString(parsedEnd));
      }
    }, [activeEvent]);

    const onInputChange = ({target}) => {
      setFormValues({
        ...formValues,
        [target.name]: target.value,
      });
    };

    const onDateChange = (newDate, changing) => {
      // console.log(newDate);
      if (changing === 'start') {
        const newStart = newDate;
        const currentEnd = formValues.end;

        let newEnd = currentEnd;

        if (newStart >= currentEnd) {
          // Si la nueva fecha de inicio es igual o posterior a la de fin, actualiza la de fin
          newEnd = addHours(newStart, 2);
        }

        setFormValues({
          ...formValues,
          start: newStart,
          end: newEnd,
        });

      } else if (changing === 'end') {
        setFormValues({
          ...formValues,
          end: newDate,
        });
      }
    };


    const onTimeChange = ({target}, changing) => {
      (changing === 'start') ? setStartTime(target.value) : setEndTime(target.value);
      const [hours, minutes] = target.value.split(':');
      const newDate = new Date((changing === 'start') ? formValues.start : formValues.end);
      newDate.setHours(hours, minutes);
      setFormValues({
        ...formValues, 
        [changing]: newDate
      });
    }

    const onSubmit = async (event) => {
      event.preventDefault();
      setFormSubmitted(true);
      setAlertFlag(false);
      if (formValues.end <= formValues.start) {
        setAlertFlag(true);
        return;
      }
      if (formValues.title.length <= 0) return;
      setAlertFlag(false);
      const payload = {
        ...formValues,
        start: formatDateForScheduleX(formValues.start),
        end: formatDateForScheduleX(formValues.end)
      };
      await startSavingEvent(payload);
      closeModalEvent();

      if(payload.id) {            
        openToastSucess(payload.title, 'updated');
      } else {
        openToastSucess(payload.title, 'created');
      }
    };

    const titleClass = useMemo(() => {
      if (!formSubmitted) return 'gray';
      return (formValues.title.length <= 0) ? 'failure' : 'gray';
    }, [formValues.title, formSubmitted]);

    const onCloseModal = () => {
      closeModalEvent();
    }

  return (
    modalEventFlag ?    
     <Modal
        show={modalEventFlag}
        dismissible
        onClose={onCloseModal}
        popup
    >
      {/* <div className="p-2"> */}
        <ModalHeader className="p-8">
          {!!activeEvent.id ? 'Update event' : 'New event'}
        </ModalHeader>
        <ModalBody className="flex flex-col gap-1 px-8">
          <form 
            id="eventForm"
            className="flex w-full flex-col gap-2"
            onSubmit={onSubmit}
          >
            <div>
              <div className="mb-1 block">
                <Label htmlFor="title">Title</Label>
              </div>
              <TextInput 
                color={titleClass}
                id="title" 
                type="text" 
                placeholder="Enter the title of the event" 
                name="title"
                value={formValues.title}
                onChange={onInputChange}
              />
                {(formSubmitted && formValues.title.length <= 0) 
                ? <HelperText 
                    color="failure" 
                    className="flex items-center gap-1"
                    hidden={false}
                  >
                    <ExclamationCircleIcon className="size-4"/>
                    The title is required
                  </HelperText>
                : null}
            </div>
            <div className="flex flex-col md:flex-row gap-2 w-full">
                <div className="flex-1/2">
                    <div className="mb-1 block">
                        <Label htmlFor="start-date">Start date</Label>
                    </div>
                    <div className="flex gap-1">
                      <Datepicker 
                        id="start-date"
                        labelTodayButton="Today" 
                        showClearButton={false}
                        className="flex-1"
                        value={formValues.start}
                        onChange={(event) => onDateChange(event, 'start')}
                      />
                      <input 
                        type="time" 
                        className="bg-gray-50 border-1 border-gray-300 rounded-lg px-2.5 text-gray-900 text-sm min-w-30 leading-none focus:border-primary-600 focus:ring-primary-600"
                        value={startTime}
                        onChange={(event) => onTimeChange(event, 'start')}
                        />
                    </div>
                </div>
                <div className="flex-1/2">
                    <div className="mb-1 block">
                        <Label htmlFor="end-date">End date</Label>
                    </div>
                    <div className="flex gap-1">
                      <Datepicker 
                        key={formValues.end.toISOString()}
                        id="end-date"
                        labelTodayButton="Today" 
                        showClearButton={false}
                        className="flex-1"
                        name="end"
                        value={formValues.end}
                        minDate={formValues.start}
                        onChange={(event) => onDateChange(event, 'end')}
                      />
                      <input 
                        type="time" 
                        className="bg-gray-50 border-1 border-gray-300 rounded-lg px-2.5 text-gray-900 text-sm min-w-30 leading-none focus:border-primary-600 focus:ring-primary-600"
                        value={endTime}
                        onChange={(event) => onTimeChange(event, 'end')}
                        />
                    </div>
                </div>
            </div>
            <Alert 
              className="w-full mt-1"
              hidden={!alertFlag} 
              color="failure" 
              icon={ExclamationCircleIcon}
              onDismiss={() => setAlertFlag(false)}>
              <span className="font-medium">Incorrect dates!</span> The end date cannot be less than or equal to the start date.
            </Alert>
            <div>
              <div className="mb-1 block">
                <Label htmlFor="description">Description</Label>
              </div>
              <Textarea
                id="description" 
                placeholder="Leave a description..." 
                rows={3} 
                className="min-h-30"
                name="description"
                value={formValues.description}
                onChange={onInputChange}
              />
            </div>
            {/* <div>
              <div className="mb-1 block">
                <Label htmlFor="members">Members</Label>
              </div>
              <TextInput 
                id="members" 
                type="text" 
                placeholder="Search..." 
              />
              Insertar los miembros con un map desde el estado de redux
            </div> */}
          </form>
        </ModalBody>
        <ModalFooter className="px-8 pb-8">
            <Button 
              color={"alternative"} 
              className="min-w-22 transition-colors duration-200"
              onClick={onCloseModal}
              disabled={isLoadingEvents}
            >
              Cancel
            </Button>
            <Button
              form="eventForm"
              className="min-w-22 transition-colors duration-200"
              type="submit"
              disabled={isLoadingEvents}
            >{
              isLoadingEvents 
              ? <Loader/> 
              : !!activeEvent.id ? 'Update' : 'Save'
            }</Button>
        </ModalFooter>
      {/* </div> */}
    </Modal> 
    : 
    null
  )
}
