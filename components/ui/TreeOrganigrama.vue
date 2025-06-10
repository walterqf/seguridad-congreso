<template>
    <v-expansion-panels   v-model="panel" v-if="permisos && permisos.length>0" multiple elevation="0">
        <v-expansion-panel v-for="(organigrama, index) in permisos" :key="index">
            <v-expansion-panel-title :color="!darkMode?'grey-lighten-4':''">
                <template v-slot:default="{ expanded }">
                    <v-row no-gutters>
                        <v-col class="d-flex justify-start" cols="7">
                            <!-- {{ organigrama }} -->
                            <!-- <v-chip color="primary" variant="tonal" size="x-small"
                            class="mr-2">{{ (index + 1) }}</v-chip> -->
                            <v-icon class="me-1 pb-1" color="blue" :icon="organigrama.icon" size="25"></v-icon> {{
                                organigrama.title }}
                        </v-col>
                        <v-col class="text-grey" cols="5">
                            <v-fade-transition leave-absolute>
                                <span v-if="expanded" key="0">
                                    {{ organigrama.path }}
                                </span>
                                <span v-else key="1">
                                    {{ organigrama.path }}
                                </span>
                            </v-fade-transition>
                        </v-col>
                    </v-row>
                </template>
            </v-expansion-panel-title>
            <v-expansion-panel-text v-if="!organigrama.children || organigrama.children.length === 0" >
                <v-banner :icon="organigrama.icon" color="purple">
                    <template v-slot:text>
                        Descripción del caso de uso y su funcionalidad principal.
                        <v-divider class=" mt-5"></v-divider>
                        <v-card-title class="text-grey">Acciones Permitidos</v-card-title>
                        <div class="px-4 mb-2" v-if="organigrama.permisos">
                            <v-card-actions class="justify-center px-6 py-3">
                                <template v-for="(permiso, p) in organigrama.permisos" :key="p">
                                    <v-btn variant="tonal" v-tooltip:top="permiso.tittle" :color="permiso.color">
                                        <v-icon>{{ permiso.icon }}</v-icon>
                                        {{ permiso.tittle }}
                                    </v-btn>
                                </template>
                            </v-card-actions>
                        </div>
                        <div v-else>
                            <v-card-title class="text-error">No definidio</v-card-title>
                        </div>
                    </template>
                    <template v-slot:actions>
                        <v-list-item class="w-100">
                            <v-col cols="auto" class="text-success">
                                <v-btn icon="mdi-file-link-outline" variant="tonal" size="small" color="success"></v-btn>
                                Ver documentación
                            </v-col>
                            <template v-slot:append>
                                <v-btn color="purple" variant="outlined" @click="navigateTo(organigrama.path,organigrama)"> Ir a la ruta <v-icon>mdi-arrow-right</v-icon></v-btn>
                            </template>
                        </v-list-item>
                    </template>
                </v-banner>
            </v-expansion-panel-text>
            <v-expansion-panel-text v-else>
                <TreeOrganigrama :permisos="organigrama.children"></TreeOrganigrama>
            </v-expansion-panel-text>
        </v-expansion-panel>
    </v-expansion-panels>
</template>
<script setup>
import TreeOrganigrama from '~/components/ui/TreeOrganigrama.vue';
defineProps([
    'permisos'
])



const darkMode    = inject("darkMode");
const router = useRouter();
// const navigateTo = (path) => { if (path) router.push(path)}
const navigateTo = (path,dataState) => { if (path){
    console.log(dataState,'DATASTARE')
    const state = useState('dataState')
    state.value = dataState
    router.push('vista')
} }
const panel = ref([])
</script>
