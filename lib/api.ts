import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

/*
|--------------------------------------------------------------------------
| REQUEST INTERCEPTOR
|--------------------------------------------------------------------------
| Request မထွက်ခင် JWT token auto attach
|
| Authorization: Bearer token
|--------------------------------------------------------------------------
*/

api.interceptors.request.use(
  (config) => {
    //Browser only
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");

      //Token exists
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
/*
|--------------------------------------------------------------------------
| RESPONSE INTERCEPTOR
|--------------------------------------------------------------------------
| Token expire (401)
| → auto logout
|--------------------------------------------------------------------------
*/
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      
      if (typeof window !== "undefined") {
        const currentPath = window.location.pathname;

        if (currentPath !== "/login") {
          localStorage.removeItem("token");
          
          if (!window.location.search.includes("error=session_expired")) {
            window.location.href = "/login?error=session_expired";
          }
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
