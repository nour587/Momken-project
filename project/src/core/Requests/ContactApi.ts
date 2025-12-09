import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getContact = ()=> api.get(ENDPOINTS.CONTACT)
export const sendContact =(data:any)=>api.post(ENDPOINTS.CONTACT ,data)