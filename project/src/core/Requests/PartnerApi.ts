import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getPartner = ()=> api.get(ENDPOINTS.PARTNERS)
export const sendPartner =(data:any)=>api.post(ENDPOINTS.PARTNERS ,data)