<template> 
<!-- {{ display.name  }} -->
   

    <v-card-title class="d-flex align-center mx-16">
        <v-card-item title="Menú de accesos">
            <template v-slot:subtitle>
                <v-icon class="me-1 pb-1" color="blue" icon="mdi-family-tree" size="20"></v-icon>
                Recursos humanos
            </template>
        </v-card-item>

        <v-spacer></v-spacer>
        <div class="d-flex justify-center  ">
            <p class="mt-3  mr-4 text-h6" v-show ="!viewTree">Vista menú</p> 
            <p class="mt-3  mr-4 text-h6" v-show ="viewTree">Vista acciones</p> 
            <v-switch   
            v-model="viewTree" 
            color="primary" 
            hide-details></v-switch>
        </div>    
        
        
        <v-spacer></v-spacer>
        <v-text-field v-model="search" density="compact" label="Buscar" prepend-inner-icon="mdi-magnify"
            variant="solo-filled" flat hide-details single-line></v-text-field>
    </v-card-title>
   
    <v-card class="mx-auto elevation-0" v-show="viewTree" >
        <v-card-text class="py-0">
            <TreeOrganigrama :permisos="filteredPermisos"></TreeOrganigrama>
        </v-card-text>
        <v-card-actions>
        </v-card-actions>
    </v-card>     

    <cardOrganigrama   v-show="!viewTree" :permisos="buscar2" class="mt-5"></cardOrganigrama>  
</template> 

<style scoped>
.v-stepper-header {
  display: none !important;
}
</style>
<script setup>

import { useDisplay } from 'vuetify'

const display = useDisplay()
import TreeOrganigrama from '~/components/ui/TreeOrganigrama.vue'; 
import cardOrganigrama from '~/components/ui/cardOrganigrama.vue';
const { permisos } = usePermisos();
const search = shallowRef('');
const viewTree  = ref(false)  
 

const filterTree = (nodes, searchTerm) => {
    return nodes
        .map(node => {
            const children = node.children ? filterTree(node.children, searchTerm) : [];
            const matchesTitle = node.title?.toLowerCase().includes(searchTerm.toLowerCase());
            if (matchesTitle || children.length > 0) {
                return {
                    ...node,
                    children: children.length > 0 ? children : node.children,
                };
            }
            return null;
        })
        .filter(Boolean);
};
function filterTreeForMatchesOnly(nodes, searchTerm) {
    const result = [];
    for (const node of nodes) {
        const titleMatch = node.title?.toLowerCase().includes(searchTerm);
        const hasChildren = Array.isArray(node.children) && node.children.length > 0;
        // Si el nodo coincide, se queda con sus hijos (sin filtrarlos)
        if (titleMatch) {
            result.push({
                ...node,
                children: hasChildren ? node.children : []
            });
        } else if (hasChildren) {
            // Buscar coincidencias entre hijos
            const matchedChildren = filterTreeForMatchesOnly(node.children, searchTerm);
            // Si hay hijos que coinciden, los devolvemos sin el padre
            result.push(...matchedChildren);
        }
    }
    return result;
}
const filteredPermisos = computed(() => { 
    if (!search.value) return permisos.value;
    if (!Array.isArray(permisos.value)) return [];
    const term = search.value.trim().toLowerCase(); 
    return filterTreeForMatchesOnly(permisos.value, term);
});  
 
 
const buscar2 = computed (()=>{
    const resultadoFinal = [];
        const recorrer = (items,padres = [])=>{ 
            let resultado = [];
            for (const item of items) {
                const titulosActuales = [...padres, item.title] ;
                if (Array.isArray(item.children) && item.children.length > 0) {
                   
                  resultado = resultado.concat(recorrer(item.children,titulosActuales))
                } else {
                    if (titulosActuales.length > 1) {
                    titulosActuales.pop();
                    }
                    resultadoFinal.push({
                    ...item,
                    titulos: titulosActuales
                    })
                   
                }
            } 
    }
    
    recorrer(permisos.value)

 
    if (!search.value) return resultadoFinal;
    const term = search.value.trim().toLowerCase(); 
    return filterTreeForMatchesOnly(resultadoFinal, term); 
});

 
</script>

 