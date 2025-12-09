import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getCards = ()=> api.get(ENDPOINTS.CARDS)
export const sendCards =(data:any)=>api.post(ENDPOINTS.CARDS ,data)