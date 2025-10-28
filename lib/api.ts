// import axios from "axios";

// const api = async (url: string, options: RequestInit = {}) => {
//   const baseUrl = process.env.NEXT_PUBLIC_API_URL;
//   const response = await fetch(`${baseUrl}${url}`, {
//     ...options,
//     credentials: "include",
//     headers: {
//       "Content-Type": "application/json",
//       ...(options.headers || {}),
//     },
//   });

//   if (response.status === 401) {
//     //refreshing
//     const refreshResponse = await fetch("https://yourapi.com/api/refresh/", {
//       method: "POST",
//       credentials: "include",
//     });

//     if (refreshResponse.ok) {
//       // Retry request after refresh
//       return fetch(url, {
//         ...options,
//         credentials: "include",
//       });
//     } else {
//       console.warn("Refresh token invalid. Logging out.");

//       return refreshResponse;
//     }
//   }

//   return response;
// };

// export default api;


import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, 
  withCredentials: true, 
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor
api.interceptors.response.use(
  (response) => response, // If request is successful, just return it
  async (error) => {
    const originalRequest = error.config;

    // Check if it's a 401 error and not retried already
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // prevent infinite loop

      try {
        // Attempt to refresh the access token
        await api.post("/api/refresh/");

        // Retry original request
        return api(originalRequest);
      } catch (refreshError) {
        console.warn("Refresh token expired or invalid. Logging out.");
        // You could redirect to login or clear user state here
      }
    }

    // If not handled, reject
    return Promise.reject(error);
  }
);

export default api;
