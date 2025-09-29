import { CalendarDateRangeIcon } from "@heroicons/react/16/solid"
import TextType from "../../blocks/TextAnimations/TextType/TextType"

export const AuthLayout = ({children}) => {
  return (
    <main className="min-h-screen bg-purple-50 p-4 flex justify-center items-center">
       <div className="md:min-h-160 lg:w-8/10 xl:w-7/10 flex justify-center items-center flex-col md:flex-row gap-4 md:p-4 bg-white rounded-4xl w-49/50 p-6 overflow-hidden">
        <div className="bg-[#6750a4] md:min-h-160 md:h-full md:flex-1 w-full md:w-0 md:grow-3 lg:grow-3 xl:grow-3 rounded-3xl p-7 text-white flex flex-col justify-center">
          <div>
            <img 
              src="/images/calendar.svg" 
              alt="calendar-img" 
              className="w-40 md:w-90"
            />
          </div>
          <div className="flex flex-col mt-2 md:mt-10">
            <div className="flex gap-2 items-center">
              <h4 className="font-bold text-2xl">With CalendarApp</h4>
              <CalendarDateRangeIcon className="size-6"/>
            </div>
            <div className="flex md:gap-2 md:items-center flex-col md:flex-row w-89">
              <h3 className="mt-2">Keep the control of your</h3>
              <TextType
                text={["Events!", "Activities!", "And more!"]}
                typingSpeed={75}
                pauseDuration={1500}
                showCursor={true}
                cursorCharacter="|"
                className="text-3xl font-bold"
              />
            </div>
          </div>
        </div>
        <div className="md:grow-2 lg:grow-2 xl:grow-2 bg-white h-full md:px-4 rounded-3xl flex flex-col justify-center w-full md:w-0 md:flex-1 md:h-full">
        {children}
        </div>
       </div>
    </main>
  )
}
