import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getAchievements = ()=> api.get(ENDPOINTS.ACHIEVEMENTS)
export const sendAchievements =(data:any)=>api.post(ENDPOINTS.ACHIEVEMENTS ,data)