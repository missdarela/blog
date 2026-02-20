import axios from "axios";
import { useUserStore } from '@/stores/counter'



const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASEURL,
})

let request;

axiosInstance.Interceptors.request.use(config=>{
    request = config;
    const userStore = useUserStore();

    config.headers.Authorization = `Bearer ${userStore.auth.token}`;
    config.headers.Accept = 'application/json';
    return config;

});

axiosInstance.interceptors.response.use(
    function(response){
    return response;
    },
    async function (error){
        return Promise.reject(error);
    },
);
export const axiosHttp = axiosInstance
;


