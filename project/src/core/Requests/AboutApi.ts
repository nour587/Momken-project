import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getAbout = ()=>api.get(ENDPOINTS.ABOUT)
export const sendAbout = (data:any)=>api.post(ENDPOINTS.ABOUT,data)