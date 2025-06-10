
import { useSnackbarStore } from "~/store/snackbar";
export const useApi = () => {
    const { $api } = useNuxtApp();
    const snackbarStore = useSnackbarStore();
    const handleError = (error,endpoint) => {
      console.error("Error en API:", error);
      snackbarStore.show(error.response?.data?.mensaje || `Ocurrió un error en el servicio ${endpoint}`, "error");
      throw error;
    };
    const getData = async (endpoint,notsnack) => {
      try {
        const response = await $api.get(endpoint);
        return response.data;

      } catch (error) {
        handleError(error);
      }
    };
  
    const postData = async (endpoint, data) => {
      try {
        const response = await $api.post(endpoint, data);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    };
  
    const updateData = async (endpoint, data) => {
      try {
        const response = await $api.put(endpoint, data);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    };
  
    const deleteData = async (endpoint) => {
      try {
        const response = await $api.delete(endpoint);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    };
    return { getData, postData, updateData, deleteData };
  };
  