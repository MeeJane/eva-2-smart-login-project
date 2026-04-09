import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const loginUser = (data) => {
    return axios.post(`${API}/api/login/`, data);
};

export const getDashboard = (token) => {
    return axios.get(`${API}/api/dashboard/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};