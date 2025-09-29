import { Button, HelperText } from "flowbite-react";
import { useEffect, useRef, useState } from "react"
import AnimatedContent from "../../blocks/Animations/AnimatedContent/AnimatedContent";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../hooks";
import { Loader } from "../../components";
import { onDeleteErrorMessage } from "../../store";

export const OtpInput = ({length = 6, onOtpSubmit = () => {}, resetOtp}) => {

    const [otp, setOtp] = useState(new Array(length).fill(""));
    const [otpSubmited, setOtpSubmited] = useState(false);
    const [otpValid, setOtpValid] = useState(false);
    const inputRefs = useRef([]);

    const {errorMessage, loading, deleteErrorMessage, startLogout} = useAuthStore();

    const navigate = useNavigate();
    
    useEffect(() => {
      if(resetOtp){
        setOtp(new Array(length).fill(""));   // 🚀 limpia los inputs
        setOtpSubmited(false);
        setOtpValid(false);
      }
    
    }, [resetOtp])
    

    useEffect(() => {
      if(inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }
    }, [])
    

    const onOtpInputChange = (index, event) => {
      const value = event.target.value;
      if (isNaN(value)) return;

      const newOtp = [...otp];

      // Allow only one input
      newOtp[index] = value.substring(value.length - 1);
      setOtp(newOtp);

      const combinedOtp = newOtp.join("");

      if(combinedOtp.length !== length) {
        setOtpValid(false);
      }

      if(combinedOtp.length === length) {
        setOtpValid(true);
      }

      // Move to next input if current field is filled
      if (value && index < length - 1 && inputRefs.current[index + 1]) {
        inputRefs.current[index + 1].focus();
      };

      deleteErrorMessage();
    };

    const onOtpInputClick = (index) => {
      inputRefs.current[index].setSelectionRange(1, 1);
    };

    const onOtpInputKeyDown = (index, event) => {
      if(event.key === "Backspace" && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
        // Move focus to the previus input fiel on down backspace
        inputRefs.current[index - 1].focus();
      };
    };

    const onOtpPaste = (event) => {
      event.preventDefault();
      const pasteData = event.clipboardData.getData("text").trim();

      if (!/^\d+$/.test(pasteData)) return; // Solo números
      if (pasteData.length !== length) return; // Debe coincidir con la longitud

      const newOtp = pasteData.split("").slice(0, length);
      setOtp(newOtp);
      setOtpValid(true);

      // Enfocar el último input
      if (inputRefs.current[length - 1]) {
        inputRefs.current[length - 1].focus();
      }

      deleteErrorMessage();
    };
    
    const onSubmit = (event) => {
      event.preventDefault();
      deleteErrorMessage();
      setOtpSubmited(true);
      const combinedOtp = otp.join("");

      if(combinedOtp.length === length) {
        onOtpSubmit(combinedOtp);
      };
    };

    const onClickReturnLogin = () => {
      // hacer el logout
      startLogout();
      // redirigir al login
      navigate('/auth/login')
    };

  return (
    <form onSubmit={onSubmit}>
        <div className="flex items-center justify-between my-5">
            {
                otp.map((value, index) => {
                    return <input
                        key={index}
                        type="text"
                        ref={(input) => inputRefs.current[index] = input}
                        value={value}
                        onChange={(event) => onOtpInputChange(index, event)}
                        onClick={() => onOtpInputClick(index)}
                        onKeyDown={(event) => onOtpInputKeyDown(index, event)}
                        onPaste={onOtpPaste}
                        className={`${otpSubmited && !otpValid ? 'bg-red-100 border-red-400 focus:border-red-500 focus:ring-red-500 text-red-600' : 'bg-neutral-100  border-neutral-300 focus:border-primary-500 focus:ring-primary-500 text-neutral-800'} focus:border-2 size-12 rounded-lg text-center outline-0 border-1 transition-all duration-100`}
                    />
                })
            }
        </div>
        {
          ((otpSubmited && !otpValid) || !!errorMessage)
          ?
            <HelperText className="mb-4 animate__animated animate__bounceInLeft animate__faster" color={errorMessage === 'New OTP code sent to your email.' && !!errorMessage? 'success' : 'failure'}>
              {(otpSubmited && !otpValid) ? `The OTP code must have ${length} digits!` : (errorMessage !== 'OTP expired.') ? errorMessage : null}
            </HelperText>          
          :
          null
        }

        <div className="flex gap-2 mt-1">
            <Button 
              className="transition-colors duration-200 w-full"
              color='alternative'
              onClick={onClickReturnLogin}
              disabled={loading}
            >
              Go to Sign In
            </Button>
            <Button 
              className="transition-colors duration-200 w-full"
              type="submit"
              disabled={(!otpValid && otpSubmited) || loading}
              >
               {loading ? <Loader/> : 'Verify OTP' }
              </Button>
        </div>
    </form>
  )
}
