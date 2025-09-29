import { useDispatch, useSelector } from "react-redux";
import {
  onChecking,
  onDeleteErrorMessage,
  onLoading,
  onLogin,
  onLogout,
  onOtpVerified,
  onSetErrorMessage,
} from "../store";
import calendarApi from "../api/calendarApi";
import { useNavigate } from "react-router-dom";

export const useAuthStore = () => {
  const { status, user, errorMessage, loading } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const startLogin = async (email, password) => {
    // TODO: poner la app en un estado de checking
    dispatch(onLoading());

    try {
      const { data } = await calendarApi.post("/auth/login", {
        email,
        password,
      });

      const { status, id, name } = data;
      dispatch(
        onLogin({
          status,
          user: { id, name, email },
        })
      );

      if (status === "pending_confirmation") {
        navigate("/verify-otp");
      } else if (status === "authenticated") {
        localStorage.setItem("token", data.token);
        localStorage.setItem("token-date-init", new Date().getTime());

        navigate("/");
      }
    } catch (error) {
      const msg = error.response?.data?.msg || "Ha ocurrido un error";
      // dispatch logout
      dispatch(onLogout(msg));
    }
  };

  const startRegister = async (name, email, password) => {
    dispatch(onLoading());
    try {
      const { data } = await calendarApi.post("/auth/register", {
        name,
        email,
        password,
      });
      console.log(data);
      dispatch(onSetErrorMessage(data.msg));
    } catch (error) {
      const msg = error.response?.data?.msg || "Ha ocurrido un error";
      // dispatch logout
      dispatch(onSetErrorMessage(msg));
    }
  };

  const startLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("token-date-init");
    dispatch(onLogout());
  };

  const deleteErrorMessage = () => {
    dispatch(onDeleteErrorMessage());
  };

  const startVerifyOTP = async (email, otp) => {
    dispatch(onLoading());

    try {
      const { data } = await calendarApi.post("/auth/verify-otp", {
        email,
        otp,
      });
      const { id, name } = data;
      localStorage.setItem("token", data.token);
      localStorage.setItem("token-date-init", new Date().getTime());
      dispatch(
        onOtpVerified({
          id,
          name,
          email,
        })
      );

      return true;
      // navigate("/"); // redirige al dashboard
    } catch (error) {
      console.log(error);
      const msg = error.response?.data?.msg || "OTP verification failed.";
      dispatch(onSetErrorMessage(msg));
      return false;
    }
  };

  const startResendOtp = async (email) => {
    dispatch(onLoading());
    try {
      const { data } = await calendarApi.post("/auth/resend-otp", { email });
      dispatch(onSetErrorMessage(data.msg));
    } catch (error) {
      const { msg } = error.response.data || "An error has ocurred";
      dispatch(onSetErrorMessage(msg));
      console.log(msg);
    }
  };

  const checkAuthToken = async () => {
    dispatch(onChecking());
    const token = localStorage.getItem("token");
    const tokenCreatedAt = localStorage.getItem("token-date-init");

    if (!token || !tokenCreatedAt) {
      return dispatch(onLogout());
    }

    const createdAt = new Date(tokenCreatedAt).getTime();
    const now = Date.now();

    const tokenLifeTime = 2 * 60 * 60 * 1000;

    const elapsedTime = now - createdAt;

    if (elapsedTime >= tokenLifeTime) {
      return dispatch(onLogout());
    }

    try {
      const { data } = await calendarApi.get("/auth/renew");
      const { status, id, name, email, token, renewed } = data;

      if (renewed) {
        localStorage.setItem("token", token);
        localStorage.setItem("token-date-init", new Date().getTime());
      }

      dispatch(
        onLogin({
          status,
          user: {
            id,
            name,
            email,
          },
        })
      );
    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("token-date-init");
      dispatch(onLogout());
    }
  };

  return {
    //* Properties
    status,
    user,
    errorMessage,
    loading,

    //* Methods
    startLogin,
    startRegister,
    startLogout,
    deleteErrorMessage,
    startVerifyOTP,
    startResendOtp,
    checkAuthToken,
  };
};
