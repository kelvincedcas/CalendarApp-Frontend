import { BriefcaseIcon, ClockIcon, DocumentTextIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Avatar, AvatarGroup, CloseIcon } from "flowbite-react";
import { useUiStore } from "../../hooks";

export const EventModal = {
  eventModal: ({ calendarEvent }) => {

    const {openModalEvent, openPopUpModal} = useUiStore();

    const onClickUpdateEvent = () => {
        openModalEvent();
    }

    const onClickDeleteEvent = () => {
        openPopUpModal(calendarEvent.title);
    };

    return (
      <div
        className="bg-white border-1 border-neutral-300 rounded-lg p-6"
      >
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="size-5 bg-violet-200 rounded-md"></div>
                <p className="font-semibold text-neutral-700">{calendarEvent.title}</p>
            </div>
            <div className="flex items-center gap-2">
                <button 
                    className="hover:text-primary-700 transition-all duration-200 hover:scale-110 focus:scale-110 active:scale-110 focus:text-primary-700 active:text-primary-700"
                    onClick={onClickUpdateEvent}
                >
                    <PencilSquareIcon className="size-5"/>
                </button>
                
                <button 
                    className="hover:text-red-700 transition-all duration-200 hover:scale-110 focus:scale-110 active:scale-110 focus:text-primary-700 active:text-red-700"
                    onClick={onClickDeleteEvent}
                >
                    <TrashIcon className="size-5"/>
                </button>
            </div>
        </div>
        <div className="mt-3 text-sm">
            <p className="font-semibold text-sm text-neutral-700">Event details</p>
            <div className="border-b-1 border-b-neutral-300 mt-1"></div>
            <div className="flex items-center  gap-2 mt-2">
                <div>
                    <ClockIcon className="size-4"/>
                </div>
                <p className="text-neutral-500">{calendarEvent.start} - {calendarEvent.end}</p>
            </div>
            <div className="flex items-center  gap-2 mt-2">
                <div>
                    <DocumentTextIcon className="size-4"/>
                </div>
                <p className="text-neutral-500 wrap-anywhere">{calendarEvent.description}</p>
            </div>
            <div className="flex gap-2 mt-2">
                {/* <BriefcaseIcon className="size-4"/>
                <div className="flex gap-2 flex-wrap">
                    {['Kelvin Stuart', 'Alfred Olson', 'Kim Kardashan'].map(teamMember => (
                        <div 
                            key={teamMember}
                            className="bg-neutral-100 py-1 px-2 rounded-md flex items-center gap-2"
                        >
                            <p className="text-xs">{teamMember}</p>
                            <CloseIcon className="text-neutral-800 hover:text-[#58448C]"/>
                        </div>
                    ))}
                </div> */}
                {/* <div className="w-full mt-2">
                    <p className="font-semibold text-sm text-neutral-700">Members</p>
                    <div className="border-b-1 border-b-neutral-300 mt-1 mb-2"></div>
                    <div className="flex gap-2 flex-wrap">
                        {calendarEvent.people.map(member => (
                            <div 
                                key={member}
                                className="bg-neutral-100 py-1 px-2 rounded-md flex items-center gap-2"
                            >
                                <p className="text-xs">{member}</p>
                                <CloseIcon className="text-neutral-800 hover:text-[#58448C]"/>
                            </div>
                        ))}
                    </div>
                </div> */}
            </div>
        </div>
      </div>
    );
  },
}