
export const login = async (usuario, password) => {
  try {
    const { $api } = useNuxtApp();
    const response = await $api.post('api/Auth/login', { usuario, password });
    return response.data;
    // return {
    //     codigo:200,
    //     mensaje:'logeado exitosamente',
    //     data:{
    //         token:'asdfasdf'
    //     }
    // };
  } catch (error) {
    throw new Error('Error al autenticar: ' + error.message);
  }
};
