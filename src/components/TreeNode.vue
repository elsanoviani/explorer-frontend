<template>
  <li>
    <div
      class="flex items-center gap-2 p-1 rounded hover:bg-gray-100 cursor-pointer"
      :class="{ 'bg-blue-100': isSelected }"
    >
      <!-- Arrow -->
      <button
        v-if="hasChildren"
        @click.stop="toggle"
        class="w-5 h-5 flex items-center justify-center rounded hover:bg-gray-200"
      >
        <svg
          :class="{ 'rotate-90': isOpen }"
          class="w-3 h-3 transition-transform"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path fill-rule="evenodd" d="M6 4l6 6-6 6V4z" clip-rule="evenodd"/>
        </svg>
      </button>

      <div v-else class="w-5 h-5"></div>

      <!-- Folder icon + name -->
      <div class="flex-1 flex items-center gap-2 truncate" @click="select">
        <div class="text-lg">📁</div>
        <div class="truncate">{{ node.name }}</div>
      </div>
    </div>

    <!-- Children -->
    <ul v-show="isOpen" class="ml-5 mt-1 border-l border-gray-200 pl-2">
      <TreeNode
        v-for="child in node.children"
        :key="child.id"
        :node="child"
        :selected="selected"
        @select="forwardSelect"
      />
    </ul>
  </li>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Folder } from '../App.vue'
import TreeNode from './TreeNode.vue' // recursive import

const props = defineProps<{ node: Folder; selected?: Folder }>()
const emit = defineEmits<{'select': (f: Folder) => void}>()

const isOpen = ref(true)
const hasChildren = computed(() => Array.isArray(props.node.children) && props.node.children.length > 0)
const isSelected = computed(() => props.selected?.id === props.node.id)

function toggle() { isOpen.value = !isOpen.value }
function select() { emit('select', props.node) }
function forwardSelect(f: Folder) { emit('select', f) }
</script>

<style scoped>
/* Optional: hover effect dan smooth transition */
ul {
  transition: all 0.2s ease;
}
</style>
