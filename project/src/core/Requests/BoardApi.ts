import api from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";

export const getBoard =()=> api.get(ENDPOINTS.BOARD)
export const sendBoard =(data:any)=>api.post(ENDPOINTS.BOARD, data)