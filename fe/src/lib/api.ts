import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  withCredentials: true,
  headers:{
    'content-type': 'application/json'
  },
});

//added for error handeling
api.interceptors.response.use(
  (res) => res.data,
  (error) => Promise.reject(error.response?.data || error)
)