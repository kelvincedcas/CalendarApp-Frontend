import { Navigate, Route, Routes } from "react-router-dom"
import { LoginPage, OtpPage, RegisterPage } from "../auth"
import { CalendarPage } from "../calendar"
import { useAuthStore } from "../hooks"
import { useEffect } from "react"
import { CheckingSpinner } from "../components"

export const AppRouter = () => {

    // const authStatus = 'not-authenticated' //'authenticated';

    const {checkAuthToken, status} = useAuthStore();

    useEffect(() => {
      checkAuthToken()

    }, []);
    

    if (status === 'checking') {
      return <CheckingSpinner/>
    }

  return (

    <Routes>
        {
            (status === 'not_authenticated')
            ? <>
                <Route path="/auth/login" element={<LoginPage />} />
                <Route path="/auth/register" element={<RegisterPage />} />
                <Route path="/*" element={<Navigate to="/auth/login" />} />
              </>
            : (status === 'pending_confirmation')
              ?
              <>
                <Route path="/verify-otp" element={<OtpPage />} />
                <Route path="/*" element={<Navigate to="/verify-otp" />} />
              </>
              : (status === 'otp_verified')
                ?
                <>
                  <Route path="/verify-otp" element = {<OtpPage />} />
                  <Route path="/*" element={<Navigate to="/verify-otp" />} />
                </>
                :
                <>
                  <Route path="/" element={<CalendarPage />} />
                  <Route path="/*" element={<Navigate to="/" />} />
                </>
        }
    </Routes>
  )
}
