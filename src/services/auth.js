import axios from "axios"

export function loginUser(payload){
    return axios.post(import.meta.env.VITE_BASEURL + '/auth/login',{...payload})
}

export function registerUser(payload){
    return axios.post(import.meta.env.VITE_BASEURL + '/auth/register',{...payload})
}