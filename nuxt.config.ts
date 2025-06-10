import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

// PWA Config
const title = "Sistema de RRHH";
const shortTitle = "RRHH";
const description = "Sistema para administracion y gestion de Recursos Humanos";
const author = "Congreso de la República de Guatemala";
const themeColor = "#4f46e5";

// https://v3.nuxtjs.org/api/configuration/nuxt.config
export default defineNuxtConfig({
  devServer: {
    host: '0.0.0.0', // Permite acceso desde cualquier IP de la red local
    port: 3000, // O el puerto que prefieras
    // watch: ["./"], 
  },


  // import styles
  css: ["@/assets/main.scss"],

  devtools: { enabled: true },
  plugins: ["@/plugins/global-components"],
  // enable takeover mode
  typescript: { shim: false },

  build: { transpile: ["vuetify"] },

  // Based on docs found here - https://vuetifyjs.com/en/getting-started/installation/#using-nuxt-3
  vite: {
    server: {
      watch: {
        usePolling: true, // 🔥 Activa el polling en Vite
      },
    },
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },

  modules: [
    "@pinia/nuxt",
    '@nuxtjs/google-fonts',
    async (options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        config.plugins ||= [];
        config.plugins.push(vuetify());
      });
    },
  ],
  googleFonts: {
    families: {
      Poppins: true, // Carga la fuente Poppins
    },
  },

  app: {
    head: {
      title: title,
      titleTemplate: shortTitle,
      link: [
        // { rel: "stylesheet", href: "https://rsms.me/inter/inter.css" },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap',
        },
        { rel: "preconnect", href: "https://rsms.me/" },
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      ],
      meta: [
        {
          hid: "description",
          name: "description",
          content: description,
        },
        { property: "og:site_name", content: title },
        { hid: "og:type", property: "og:type", content: "website" },
        
        
        {
          hid: "og:title",
          property: "og:title",
          content: title,
        },
        {
          hid: "og:description",
          property: "og:description",
          content: description,
        },
       
        {
          hid: "twitter:title",
          name: "twitter:title",
          content: title,
        },
        {
          hid: "twitter:description",
          name: "twitter:description",
          content: description,
        },
        
      ],
    },
  },

  // pwa: {
  //   includeAssets: ["favicon.ico", "robots.txt"],
  //   manifest: {
  //     name: shortTitle,
  //     short_name: shortTitle,
  //     description: description,
  //     theme_color: themeColor,
  //     lang: "en",
  //     background_color: "#ffffff",
  //     icons: [
  //       {
  //         src: "/icons/pwa-192x192.png",
  //         sizes: "192x192",
  //         type: "image/png",
  //         purpose: "any",
  //       },
  //       {
  //         src: "/icons/pwa-512x512.png",
  //         sizes: "512x512",
  //         type: "image/png",
  //         purpose: "any",
  //       },
  //       {
  //         src: "/icons/pwa-maskable-192x192.png",
  //         sizes: "192x192",
  //         type: "image/png",
  //         purpose: "maskable",
  //       },
  //       {
  //         src: "/icons/pwa-maskable-512x512.png",
  //         sizes: "512x512",
  //         type: "image/png",
  //         purpose: "maskable",
  //       },
  //     ],
  //   },
  // },

  compatibilityDate: "2024-07-15",
});