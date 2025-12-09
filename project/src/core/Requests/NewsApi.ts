import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getNews = ()=> api.get(ENDPOINTS.NEWS)
export const sendNews =(data:any)=>api.post(ENDPOINTS.NEWS ,data)