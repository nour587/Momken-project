import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getActivities= ()=> api.get(ENDPOINTS.ACTIVITIES)
export const sendActivities =(data:any)=>api.post(ENDPOINTS.ACTIVITIES ,data)