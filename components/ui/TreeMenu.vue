<template>
 
  <v-list v-model:opened="open" density="compact" color="plSecundary">
    <template v-for="(item, index) in menuItems" :key="index">
      <!-- Si NO tiene hijos renderiza un solo item -->
      
      <v-list-item v-if="!item.children || item.children.length === 0" :prepend-icon="item.icon" rounded="xl"
        @click="navigateTo(item.path)" density="compact" class="text-sm">
        <template v-slot:prepend>
          <v-icon size="20" style="min-width: auto; margin-right: -12px;"></v-icon>
        </template>
        <v-tooltip :text=item.title    location="end">
          <template v-slot:activator="{ props }">
            <v-list-item-title v-bind="props" class="pl-0">{{ item.title }}</v-list-item-title>
          </template>
        </v-tooltip>
      </v-list-item>
      <!-- Si tiene hijos renderiza un grupo -->
      <v-list-group v-else :value="item.title">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props" :prepend-icon="item.icon" density="compact" class="text-sm">
            <template v-slot:prepend>
              <v-icon size="20" style="min-width: auto; margin-right: -12px;"></v-icon>
            </template>
            <v-tooltip :text=item.title     location="top">
              <template v-slot:activator="{ props }">
                <v-list-item-title  v-bind="props" class="pl-0">{{ item.title }}</v-list-item-title>
              </template>
              <template v-slot:default="{ props }">
                <div v-bind="props"> {{ item.title  }}</div>
              </template>


            </v-tooltip>
          </v-list-item>
        </template>
        <TreeMenu :menu-items="item.children" class="ml-3" />
      </v-list-group>
    </template>
  </v-list>
</template>
<script setup>
import TreeMenu from '~/components/ui/TreeMenu.vue';
const open   = ref([]);
const router = useRouter();
const props  = defineProps({
  menuItems: Array, //recibe menu de permisos 
});
const navigateTo = (path) => { if (path) router.push(path); }
</script>
