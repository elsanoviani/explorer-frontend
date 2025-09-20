<template>
  <ul class="ml-4">
    <li v-for="folder in folders" :key="folder.id" class="mb-1">
      <div 
        @click="$emit('select', folder.id)" 
        class="cursor-pointer flex items-center space-x-2 hover:bg-gray-200 rounded px-2 py-1"
      >
        <span>📁</span>
        <span>{{ folder.name }}</span>
      </div>
      <!-- Recursive untuk subfolders -->
      <FolderTree 
        v-if="folder.children && folder.children.length" 
        :folders="folder.children" 
        @select="$emit('select', $event)" 
      />
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{ folders: any[] }>()
</script>
