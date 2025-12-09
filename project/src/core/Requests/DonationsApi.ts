import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getDonations = ()=> api.get(ENDPOINTS.DONATIONS)
export const sendDonations =(data:any)=>api.post(ENDPOINTS.DONATIONS ,data)