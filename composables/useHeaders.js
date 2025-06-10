// composables/useHeaders.js

const makeHeader = (key, options) => ({
    key,
    title: options.title, 
    align: options.align || 'start',
    sortable: options.sortable !== false,
    ...options,
  });
  // Header comunes para reutilizar
  const commonHeaders = {
    nombre:        makeHeader('nombre',        { title: 'Nombre' }),
    activo:        makeHeader('activo',        { title: 'Activo' }),
    observaciones: makeHeader('observaciones', { title: 'Observaciones' }),
    acciones:      makeHeader('actions',       { title: 'Acciones', align: 'end', sortable: false }),
  };

  // Headers específicos por cada data table que se necesita 
  export const useHeaders = () => {
    const getUsuariosHeaders = () => [
      makeHeader('id_usuario', { title: 'ID' }),
      commonHeaders.nombre,
      commonHeaders.observaciones,
      commonHeaders.activo,
      makeHeader('usuario_ing', { title: 'Usuario', align: 'end' }),
      commonHeaders.acciones,
    ];

    const getProductosHeaders = () => [
      makeHeader('codigo', { title: 'Código' }),
      commonHeaders.nombre,
      makeHeader('precio', { title: 'Precio', align: 'end' }),
      commonHeaders.activo,
      commonHeaders.acciones,
    ];
  
    return {
      getUsuariosHeaders,
      getProductosHeaders,
    };
  };
  