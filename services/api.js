export const useApi = () => {
    const { $api } = useNuxtApp();
    return {
      
      getData: async (endpoint) => {
        try {
          const response = await $api.get(endpoint);
          return response.data;
        } catch (error) {
          console.error('Error en GET', error);
          throw error;
        }
      },
  
      postData: async (endpoint, data) => {
        try {
          const response = await $api.post(endpoint, data);
          return response.data;
        } catch (error) {
          console.error('Error en POST', error);
          throw error;
        }
      },
  
      updateData: async (endpoint, data) => {
        try {
          const response = await $api.put(endpoint, data);
          return response.data;
        } catch (error) {
          console.error('Error en PUT', error);
          throw error;
        }
      },
  
      deleteData: async (endpoint) => {
        try {
          const response = await $api.delete(endpoint);
          return response.data;
        } catch (error) {
          console.error('Error en DELETE', error);
          throw error;
        }
      },
    };
  };
  