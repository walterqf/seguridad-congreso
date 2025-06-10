import { useAuthStore } from '~/store/auth';
export default defineNuxtRouteMiddleware(async (to, from) => {
    // Usamos el store de Pinia para acceder al estado de autenticación
    const authStore = useAuthStore();
    //usamos el composittion de los permisos 
    const { permisos,cargarPermisos } = usePermisos(to, from);
    if (process.client) {
        const rutasPermitidas = ["/", "/dashboard", "/home", "/perfil"]; // <--rutas permitidas por defaut
        if (rutasPermitidas.includes(to.path)) {
            console.log('autirizado por chayane')
            return;   // Si la ruta está en las rutas permitidas, deja pasar sin validación de permisos
        }
        // Si los permisos aún no están cargados, espera a que se carguen
        if (permisos.value.length === 0) {
            await authStore.restoreSession(); 
            if (!authStore.isAuthenticated()) return navigateTo('/auth/login');  // Si no está autenticado, lo redirige
            // await permisos.value;  // Espera que los permisos se carguen
            await cargarPermisos();
        }
        // validamos los permisos y autorizamos 
        function tieneAcceso(modulo) {
            if (to.path.startsWith(modulo.path)) {
                console.log('autirizado por servicio')
                return true
            };
            return modulo.children?.some(hijo => tieneAcceso(hijo));
        }
        const autorizado = permisos.value.some(modulo => tieneAcceso(modulo));
        if (!autorizado) return navigateTo("/error");
        await authStore.restoreSession();
        if (!authStore.isAuthenticated()) {
            return navigateTo('/auth/login');  // O la ruta de login que tengas configurada
        }
    }





});
