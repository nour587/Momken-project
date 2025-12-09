import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getProtocols = ()=> api.get(ENDPOINTS.PROTOCOLS)
export const sendProtocols =(data:any)=>api.post(ENDPOINTS.PROTOCOLS ,data)