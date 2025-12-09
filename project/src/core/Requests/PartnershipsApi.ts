import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getPartnerships = ()=> api.get(ENDPOINTS.PARTNERSHIPS)
export const sendPartnerships =(data:any)=>api.post(ENDPOINTS.PARTNERSHIPS ,data)