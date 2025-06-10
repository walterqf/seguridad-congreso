import { defineStore } from 'pinia';
import { login } from '~/services/auth';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: process.client ? sessionStorage.getItem('token') : null, // Almacenar el jwt
        refreshToken: process.client ? sessionStorage.getItem('refreshToken') : null, // Almacenar el jwt
        nickname: process.client ? sessionStorage.getItem('nickname') : null, // Almacenar el jwt
        fotografia: process.client ? sessionStorage.getItem('fotografia') : null, // Almacenar el jwt
    }),
    actions: {
        setToken(token,refreshToken,nickname,fotografia) {
            this.token = token;
            if (process.client) {
                //guardar el token en sessioStorage
                sessionStorage.setItem('token', token);
                sessionStorage.setItem('refreshToken', refreshToken);
                sessionStorage.setItem('nickname', nickname);
                sessionStorage.setItem('fotografia', fotografia);
            } 
        },
        clearToken() {
            this.token = null;
            if (process.client){ // Limpiamos el token del localStorage
                // sessionStorage.removeItem('token');
                sessionStorage.clear();
            }  
        },
        isAuthenticated() {
            if (process.client)return !!this.token; // devuelve true si hay un token 
        },
        restoreSession() {
            if (process.client) {
                const savedToken   = sessionStorage.getItem('token');
                const refreshToken = sessionStorage.getItem('refreshToken');
                const nickname     = sessionStorage.getItem('nickname');
                const fotografia     = sessionStorage.getItem('fotografia');
                if (savedToken) this.token = savedToken;
                if (refreshToken) this.refreshToken = refreshToken;
                if (nickname) this.nickname = nickname;
                if (fotografia) this.fotografia = fotografia;
            }
        },
        async loginUser(usuario, password) {
            try {
                const response = await login(usuario, password);// Llamada al servicio que esta en services/auth.js
                if (response.codigo != 200) throw response;
                this.setToken(response.data.accessToken,response.data.refreshToken,response.data.nickname,response.data.fotografia);
                return response;
            } catch (error) {
                return error;
            }
        },
    },
    getters: {
        getToken(state) {
            if (process.client) return state.token || sessionStorage.getItem('token');
            return state.token;
        },
        getRefreshToken(state){
            if (process.client) return state.refreshToken || sessionStorage.getItem('refreshToken');
            return state.refreshToken;
        },
        getNickname(state){
            if (process.client) return state.nickname || sessionStorage.getItem('nickname');
            return state.nickname;
        },
        getFotografia(state){
            if (process.client) return state.fotografia || sessionStorage.getItem('fotografia');
            return state.fotografia;
        },
    },
});
