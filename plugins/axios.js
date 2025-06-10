import axios from 'axios';
import { useAuthStore } from '~/store/auth';
export default defineNuxtPlugin(() => {
  const api = axios.create({
    baseURL: 'http://192.168.0.112:5000/', 
    headers: {
      'Content-Type': 'application/json'
      
    }
  });
    // Interceptor para agregar el token automáticamente
    api.interceptors.request.use(
      (config) => {
        const authStore = useAuthStore();
        const token = authStore.getToken;
        console.log('ENCUENTRO',token)
        console.log('ur',config.url)
          // Si la solicitud es al endpoint de login, no agregamos el token en el header
      if (config.url && config.url.includes('api/Auth/login')) return config;
      
        if (token) {
          
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
    // Interceptor opcional para manejar errores globales
    api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          console.warn('No autorizado. Puedes redirigir al login si quieres.');
          // Aquí podrías limpiar el token o redirigir al login, etc.
          // Ej: useRouter().push('/login');
        }
        return Promise.reject(error);
      }
    );
  return {
    provide: {
      api
    }
  };
});
