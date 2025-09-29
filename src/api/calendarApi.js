import axios from "axios";
import { getEnv } from "../helpers";

const {VITE_BACKEND_URL} = getEnv();

const calendarApi = axios.create({
    baseURL: VITE_BACKEND_URL
});

// TODO: crear interceptores

calendarApi.interceptors.request.use(config => {
    config.headers = {
        ...config.headers,
        'x-token': localStorage.getItem('token'),
    };

    return config;
});

export default calendarApi;

