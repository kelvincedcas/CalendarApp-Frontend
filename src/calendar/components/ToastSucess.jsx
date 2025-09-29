import { CheckIcon, XMarkIcon } from "@heroicons/react/16/solid";
import { CloseIcon } from "flowbite-react";
import { useUiStore } from "../../hooks";
import { useEffect, useState } from "react";

export const ToastSucess = () => {
  const [ animatedClass, setAnimatedClass ] = useState("");
  const { toastSucessFlag, toastInfo, toastActionType, closeToastSucess } = useUiStore();
  
  const bgClass = toastActionType === 'deleted'
  ? 'bg-rose-100 text-rose-500 dark:bg-rose-800 dark:text-rose-200'
  : 'bg-green-100 text-green-500 dark:bg-green-800 dark:text-green-200';

  // Cada vez que se abre el toast, reiniciamos la animación
  useEffect(() => {
    if (toastSucessFlag) {
      setAnimatedClass(""); // resetea
      setAnimatedClass("animate__bounceInLeft")// fuerza reanimación
    };
    
  }, [toastSucessFlag]);

  useEffect(() => {
     // Auto cierre después de 3 segundos
      const timer = setTimeout(() => {
        setAnimatedClass("animate__bounceOutLeft");
        // Esperar animación de salida antes de cerrar toast
        setTimeout(() => {
          closeToastSucess();
        }, 400); // duración animación salida
      }, 3000);

      // Limpiar timeout si el componente se desmonta o toast cambia
      return () => clearTimeout(timer);
  }, [toastSucessFlag])
  

  const onClickCloseToast = () => {
    setAnimatedClass("animate__bounceOutLeft");
    setTimeout(() => {
      closeToastSucess();
    }, 400); // duración animación salida
  };

  const iconType = () => toastActionType === 'deleted' ? <XMarkIcon className="size-5" /> : <CheckIcon className="size-5" />;

  const contentType = () => toastActionType === 'deleted' ?  <p><span className="font-semibold">"{toastInfo}"</span> Has been {toastActionType}!</p> : <p><span className="font-semibold">"{toastInfo}"</span> {toastActionType} successfully!</p>; 



  return (
    toastSucessFlag ? 
    <div className="absolute bottom-8 left-6 z-50">
      <div
        className={`flex items-center gap-2 bg-white border border-gray-200 p-4 rounded-xl shadow-md animate__animated ${animatedClass} animate__faster`}
      >
        <div className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${bgClass}`}>
          {iconType()}
        </div>
        <div className="text-sm font-normal">
          {contentType()}
        </div>
        <CloseIcon
          className="hover:bg-gray-200 p-1 size-6 transition-colors duration-200 rounded-md"
          onClick={onClickCloseToast}
        />
      </div>
    </div>
    :
    null
  );
};
