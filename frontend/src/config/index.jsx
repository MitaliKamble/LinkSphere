import axios from "axios";

export const BASE_URL = "https://linksphere-wer7.onrender.com"

export const clientServer = axios.create({
    baseURL: BASE_URL,
})