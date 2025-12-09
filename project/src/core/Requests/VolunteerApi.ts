import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getVolunteer = ()=> api.get(ENDPOINTS.VOLUNTEER)
export const sendVolunteer =(data:any)=>api.post(ENDPOINTS.VOLUNTEER ,data)