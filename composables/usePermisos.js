export const usePermisos = (to = null, from = null) => {
  const permisos = useState("permisos", () => []);
  const shortCuts = useState("shortCuts", () => []);
  const api = useApi();

  const cargarPermisos = async () => {
    try {
      // console.log('entro a cargar permisos')
      const response= await api.getData('/api/Seguridad/permiso', );
      if(response.codigo==200) permisos.value=response.data;
      // permisos.value = [
       
      //   {
      //     "id": 2,
      //     "title": "Gestión de Roles",
      //     "icon": "mdi-shield-account",
      //     "path": "/roles",
      //     "shorcut": false,
      //     "permisos": [
      //       { "id": 201, "title": "Ver Roles", "clave": "ROLES_VER" },
      //       { "id": 202, "title": "Crear Roles", "clave": "ROLES_CREAR" }
      //     ]
      //   },
      //   {
      //     "id": 2,
      //     "title": "CRUD",
      //     "icon": "mdi-shield-account",
      //     "path": "/crudExample",
      //     "shorcut": false,
      //     "permisos": [
      //       { "id": 101, "title": "Crear", "clave": "CREAR", "icon": "mdi-plus", "color": "blue" },
      //       { "id": 101, "title": "Actualizar", "clave": "ACTUALIZAR", "icon": "mdi-pencil-outline", "color": "orange" },
            
      //       { "id": 101, "title": "Eliminar", "clave": "ELIMINAR", "icon": "mdi-delete-outline", "color": "error" }
      //     ]
      //   },

        
      //   {
      //     "id": 2,
      //     "title": "HR",
      //     "icon": "mdi-home-assistant",
      //     "path": "/roles",
      //     "shorcut": false,
      //     "children": [
      //       {
      //         "id": 11,
      //         "title": "Departamento de Reclutamiento, seleccio y Contratación",
      //         "icon": "mdi-chart-bar",
      //         "path": "/usuarios/activos",
      //         "shorcut": false,
      //         "children": [
      //           {
      //             "id": 1,
      //             "title": "Reclutamiento",
      //             "icon": "mdi-account",
      //             "path": "/",
      //             "children": [
      //               {
      //                 "id": 11,
      //                 "title": "recepcion de expedientes ",
      //                 "icon": "mdi-chart-bar",
      //                 "path": "/axiosExample",
      //                 "shorcut": true,
      //                 "permisos": [
      //                   { "id": 101, "title": "Crear", "clave": "CREAR", "icon": "mdi-pencil-outline", "color": "blue" },
      //                   { "id": 101, "title": "Actualizar", "clave": "ACTUALIZAR", "icon": "mdi-file-edit-outline", "color": "orange" }
      //                 ]
      //               },
                    
      //             ]
      //           },
      //           {
      //             "id": 1,
      //             "title": "Seleccion",
      //             "icon": "mdi-account",
      //             "path": "/",
      //             "children": [
      //               {
      //                 "id": 11,
      //                 "title": "recepcion de expedientes ",
      //                 "icon": "mdi-chart-bar",
      //                 "path": "/axiosExample",
      //                 "shorcut": true,
      //                 "permisos": [
      //                   { "id": 101, "title": "Crear", "clave": "CREAR", "icon": "mdi-pencil-outline", "color": "blue" },
      //                   { "id": 101, "title": "Actualizar", "clave": "ACTUALIZAR", "icon": "mdi-reload", "color": "orange" }
      //                 ]
      //               },
                    
      //             ]
      //           },
      //           {
      //             "id": 1,
      //             "title": "Contratacion",
      //             "icon": "mdi-account",
      //             "path": "/",
      //             "children": [
      //               {
      //                 "id": 11,
      //                 "title": "recepcion de expedientes ",
      //                 "icon": "mdi-chart-bar",
      //                 "path": "/axiosExample",
      //                 "shorcut": true,
      //                 "permisos": [
      //                   { "id": 101, "title": "Crear", "clave": "CREAR", "icon": "mdi-pencil-outline", "color": "blue" },
      //                   { "id": 101, "title": "Actualizar", "clave": "ACTUALIZAR", "icon": "mdi-file-edit-outline", "color": "orange" }
      //                 ]
      //               },
                    
      //             ]
      //           },
      //         ],
      //       },
      //       {
      //         "id": 12,
      //         "title": "Usuarios Inactivos",
      //         "icon": "mdi-chart-bar",
      //         "path": "/usuarios/inactivos",
      //         "shorcut": true,
      //         "permisos": [
      //           { "id": 102, "title": "Ver Usuarios Inactivos", "clave": "USUARIOS_INACTIVOS_VER" }
      //         ]
      //       }
      //     ]
      //   },


      //   {
      //     "id": 1,
      //     "title": "Gestión de Usuarios",
      //     "icon": "mdi-account",
      //     "path": "/",
      //     "shorcut": false,
      //     "children": [
      //       {
      //         "id": 11,
      //         "title": "Internationalization (i18n)",
      //         "icon": "mdi-chart-bar",
      //         "path": "/usuarios/activos",
      //         "shorcut": false,
      //         "children": [
      //           {
      //             "id": 1,
      //             "title": "crud usuarios",
      //             "icon": "mdi-account",
      //             "path": "/",
      //             "children": [
      //               {
      //                 "id": 11,
      //                 "title": "CRUD EXAMPLE",
      //                 "icon": "mdi-chart-bar",
      //                 "path": "/axiosExample",
      //                 "shorcut": true,
      //                 "permisos": [
      //                   { "id": 101, "title": "Crear", "clave": "CREAR", "icon": "mdi-pencil-outline", "color": "blue" },
      //                   { "id": 101, "title": "Actualizar", "clave": "ACTUALIZAR", "icon": "mdi-file-edit-outline", "color": "orange" }
      //                 ]
      //               },
      //               {
      //                 "id": 12,
      //                 "title": "eliminar",
      //                 "icon": "mdi-chart-bar",
      //                 "path": "/usuarios/inactivos",
      //                 "shorcut": true,
      //                 "permisos": [
      //                   { "id": 102, "title": "Ver Usuarios Inactivos", "clave": "USUARIOS_INACTIVOS_VER" }
      //                 ]
      //               }
      //             ]
      //           },
      //         ],
      //       },
      //       {
      //         "id": 12,
      //         "title": "Usuarios Inactivos",
      //         "icon": "mdi-chart-bar",
      //         "path": "/usuarios/inactivos",
      //         "shorcut": true,
      //         "permisos": [
      //           { "id": 102, "title": "Ver Usuarios Inactivos", "clave": "USUARIOS_INACTIVOS_VER" }
      //         ]
      //       }
      //     ]
      //   },

      // ];
      shortCuts.value = [
        {
          "id": 11,
          "title": "Registro de memorándum",
          "icon": "mdi-note-plus",
          "path": "/axiosExample",
          "shorcut": true,
          "permisos": [
            { "id": 101, "title": "Ver Usuarios Activos", "clave": "USUARIOS_ACTIVOS_VER" }
          ]
        },
        {
          "id": 12,
          "title": "Asignación de memorándum",
          "icon": "mdi-account-switch",
          "path": "/axiosExample",
          "shorcut": true,
          "permisos": [
            { "id": 102, "title": "Ver Usuarios Inactivos", "clave": "USUARIOS_INACTIVOS_VER" }
          ]
        },

      ]

    } catch (error) {
      console.error("Error cargando permisos:", error);
    }
  };
  const tienePermiso = (clavePermiso) => {
    // const path = to ? to.path : route.path;
    let path = [];
    if (to) {
      path = to;
    } else {
      const route = useRoute();
      path = route.path;
    }
    const moduloEncontrado = buscarModulo(permisos.value, path);
    if (!moduloEncontrado) return null;
    return moduloEncontrado.permisos?.find(permiso => permiso.clave === clavePermiso) || null;
  };
  const buscarModulo = (nodos, path) => {
    for (const nodo of nodos) {
      if (nodo.path === path) return nodo;
      if (nodo.children) {
        const encontrado = buscarModulo(nodo.children, path);
        if (encontrado) return encontrado;
      }
    }
    return null;
  };
  return { permisos, shortCuts, cargarPermisos, tienePermiso, buscarModulo };
};
