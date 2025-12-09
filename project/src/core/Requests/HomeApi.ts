import api from '../Requests/axiosInstance'
import { ENDPOINTS } from "./endpoints";

export const getHome = () => api.get(ENDPOINTS.HOME)
export const sendHome = (data:any) => api.post(ENDPOINTS.HOME ,data)