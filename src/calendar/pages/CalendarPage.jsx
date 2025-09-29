
import { Calendar, EventBigModal, NavBar, ToastSucess } from "../components"
import { useCalendarStore } from "../../hooks";
import { PopUpModal } from "../components/PopUpModal";
import { useEffect } from "react";

export const CalendarPage = () => {
  
  return (
    <>
      <NavBar/>
      <div className="mt-6 m-auto">
        <Calendar/>
      </div>
      {/* Modal detallado */}
        <EventBigModal/>
      {/* fin Modal detallado */}

      {/* Toast sucess */}
        <ToastSucess/>
      {/* fin Toast sucess */}

      {/* Modal para confirmar eliminacion */}
        <PopUpModal/>
      {/* Fin modal para confirmar eliminacion */}
    </>
  )
}
