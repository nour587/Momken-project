import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getLibrary =()=>api.get(ENDPOINTS.LIBRARY)
export const sendLibrary =(data:any)=>api.post(ENDPOINTS.LIBRARY ,data)