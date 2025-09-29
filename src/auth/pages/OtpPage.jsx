import { CalendarDateRangeIcon } from "@heroicons/react/16/solid";
import AnimatedContent from "../../blocks/Animations/AnimatedContent/AnimatedContent";
import { OtpInput } from "../components"
import TextType from "../../blocks/TextAnimations/TextType/TextType";
import { useEffect, useState } from "react";
import { useAuthStore } from "../../hooks";
import { Button, HelperText } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { onLogin } from "../../store";

export const OtpPage = () => {

    const navigate = useNavigate();

    const [resendOTPFlag, setResendOTPFlag] = useState(false);
    const [resetOtp, setResetOtp] = useState(false);
    const [correctOtpFlag, setCorrectOtpFlag] = useState(false);
    const dispatch = useDispatch();

    const {errorMessage, loading, user, startVerifyOTP, startResendOtp} = useAuthStore();

    const {name, email} = user;

    const onOtpSubmit = async (otp) => {

        const ok = await startVerifyOTP(email, otp);

        if(ok) {
            setCorrectOtpFlag(true);
        }
        setResetOtp(true); 
        setTimeout(() => setResetOtp(false), 0);

    };

    // useEffect(() => {
    //   if(correctOtpFlag) {
        
    //     setTimeout(() => {
    //         dispatch(onLogin({
    //                     status: 'authenticated',
    //                     user
    //                 }));
    //     }, 4000);

    //   };
    
    // }, [correctOtpFlag]);
    

    useEffect(() => {
        if (errorMessage === 'OTP expired.') {
            setResendOTPFlag(true);
        } else {
            setResendOTPFlag(false);
        };
    }, [errorMessage])
    

    const onClickResendOTP = async () => {
        const ok = await startResendOtp(email);
        if (ok) setResendOTPFlag(false);
    };

    const onClickGoHome = () => {
        dispatch(onLogin({
                        status: 'authenticated',
                        user
                    }));
        navigate("/"); // redirige al dashboard
    }

  return (
    <main className="min-h-screen bg-purple-50 p-4 flex justify-center items-center transition-transform duration-100">
        <div className="bg-white flex flex-col md:flex-row p-6 md:p-4 rounded-4xl max-w-4xl min-h-120 gap-4 overflow-hidden">
            <div className="bg-primary-800 rounded-3xl p-7 text-white">
                <div className="flex flex-col mt-2 md:mt-10">
                    <div className="mb-6">
                        <img 
                        src="/images/otp.svg" 
                        alt="otp-img" 
                        className="w-40 md:w-60 aspect-square"
                        />
                    </div>
                    <div className="flex gap-2 items-center">
                        <h4 className="font-bold text-2xl">With CalendarApp</h4>
                        <CalendarDateRangeIcon className="size-6"/>
                    </div>
                    <div className="flex md:gap-2 md:items-center flex-col md:flex-row w-82">
                        <h3 className="mt-2">Keep the control of your</h3>
                        <TextType
                            text={["Events!", "Activities!", "And more!"]}
                            typingSpeed={75}
                            pauseDuration={1500}
                            showCursor={true}
                            cursorCharacter="|"
                            className="text-2xl font-bold"
                        />
                    </div>
                </div>
            </div>
            <AnimatedContent
                distance={100}
                direction="horizontal"
                reverse={false}
                duration={0.5}
                ease="power3.out"
                initialOpacity={0.2}
                animateOpacity
                scale={1}
                threshold={0.2}
                delay={0}
            >
                {
                    correctOtpFlag
                    ?
                    <div className="flex flex-col justify-center items-center h-full min-h-73">
                        <div className="min-w-93">
                            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                            <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
                            <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                            </svg>
                        </div>
                        <div className="flex flex-col items-center gap-5">
                            <HelperText color="success" className="text-md font-medium"><p>OTP confirmed!</p></HelperText>
                            <p className="text-sm ">Welcome! 🎉</p>
                            <AnimatedContent
                                distance={100}
                                direction="horizontal"
                                reverse={true}
                                duration={0.5}
                                ease="power3.out"
                                initialOpacity={0}
                                animateOpacity
                                scale={1}
                                threshold={0.2}
                                delay={0.5}
                            >
                                <Button
                                    color={"alternative"}
                                    className="transition-colors duration-200"
                                    onClick={onClickGoHome}
                                >Go home</Button>
                            </AnimatedContent>

                        </div>
                    </div>
                    :
                    <div className="flex flex-col justify-center h-full p-3 max-w-93 overflow-hidden">
                        <div className="text-neutral-700">
                            <h2 className="font-bold text-2xl md:text-xl lg:text-2xl  text-[#6750a4] mb-4"><span className="font-normal text-neutral-700">OTP </span>Verification! 🔎</h2>
                            <p>Hello <span className="font-semibold">{name}!</span></p>

                            <p className="text-sm mt-3">Thank you for registering with <span className="font-semibold text-primary-800">CalendarApp.</span></p>
                            <p className="text-sm mt-3">To confirm your account, enter the OTP code sent to your registered email: <span className="font-semibold text-primary-800">{email}</span></p>
                        </div>
                        <OtpInput
                            length={6}
                            onOtpSubmit={onOtpSubmit}
                            resetOtp={resetOtp}
                        />
                        {
                            resendOTPFlag 
                            ?
                            <div className="text-sm mt-5 text-neutral-700 text-center animate__animated animate__bounceInLeft animate__faster flex flex-col items-center">
                            <p className="text-red-600">The OTP code has already expired!</p>
                            <Button 
                                className="mt-2 transition-colors duration-200 px-6 w-35"
                                color="light"
                                pill
                                size="sm"
                                // className="text-neutral-700 font-semibold mt-2 cursor-pointer bg-neutral-100 py-2 px-4 rounded-full transition-colors duration-200 hover:text-primary-800 hover:bg-primary-200"
                                disabled={loading}
                                onClick={onClickResendOTP}
                            >
                                Resend OTP
                            </Button>
                        </div>
                            :
                            null
                        }
                    </div>
                }
            </AnimatedContent>
        </div>
    </main>
  )
}
