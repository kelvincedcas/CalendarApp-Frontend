import { Button } from "flowbite-react";
import { useCalendarStore, useUiStore } from "../../hooks"
import { TrashIcon } from "@heroicons/react/16/solid";
import FadeContent from "../../blocks/Animations/FadeContent/FadeContent";
import AnimatedContent from "../../blocks/Animations/AnimatedContent/AnimatedContent";
import { Loader } from "../../components";

export const PopUpModal = () => {

    const {popUpInfo, closePopUpModal, popUpModalFlag, openToastSucess} = useUiStore();
    const {isLoadingEvents, startDeletingEvent} = useCalendarStore();

    const onClickCloseModal = () => {
        closePopUpModal();
    };

    const onClickDeleteEvent = async() => {
        await startDeletingEvent();
        closePopUpModal();
        openToastSucess(popUpInfo, 'deleted');
    }

    if(!popUpModalFlag) return null;

  return (
    <FadeContent 
        blur={false} 
        duration={100} 
        easing="ease-out" 
        initialOpacity={0}
        className="fixed inset-0 z-50"
    >
        <div className="fixed bg-gray-700/60 inset-0 z-50 text-neutral-700 h-full">
            <div className="flex justify-center items-center h-full">
                <AnimatedContent
                    distance={100}
                    direction="horizontal"
                    reverse={false}
                    duration={0.5}
                    ease="elastic.out"
                    initialOpacity={1}
                    scale={1}
                    threshold={0.1}
                    delay={0.1}
                >
                        <div className="bg-white md:max-w-md p-8 rounded-2xl mx-4 md:mx-0">
                            <div className="flex justify-center">
                                <div className="bg-rose-600 p-3 rounded-lg">
                                    <TrashIcon
                                        className="size-7 text-white"
                                    />
                                </div>
                            </div>

                            <div className="text-center mt-5">
                                <h3 className="text-lg font-semibold">Delete event</h3>
                                <p className="mt-2">Yo're going to delete the <span className="font-semibold">"{popUpInfo}" </span> event. <span className="font-semibold">Are you sure?</span></p>
                                <p className="mt-1 text-sm text-neutral-500">This action cannot be undone.</p>
                            </div>  

                            <div className="flex gap-3 justify-center mt-5">
                                <Button
                                    color="light"
                                    onClick={onClickCloseModal}
                                    disabled={isLoadingEvents}
                                >
                                    No, keep it
                                </Button
                                
                                >
                                <Button
                                    color="red"
                                    onClick={onClickDeleteEvent}
                                    disabled={isLoadingEvents}
                                    className="min-w-30 transition-colors duration-200 bg-rose-600 hover:bg-rose-700"
                                >
                                    {isLoadingEvents 
                                        ? <Loader/> 
                                        : 'Yes, delete!'
                                    }
                                </Button>
                            </div>
                        </div>
                </AnimatedContent>
            </div>
        </div>
    </FadeContent>
  )
}
