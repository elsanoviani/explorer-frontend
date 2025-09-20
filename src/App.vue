<template>
  <div class="h-screen flex bg-gray-50">
    <!-- LEFT PANEL -->
    <aside class="w-1/3 max-w-sm border-r bg-white p-4 flex flex-col">
      <div class="flex items-center justify-between mb-4 w-[93%]">
        <h1 class="text-lg font-semibold">Folder Structure</h1>
        <button @click="refresh" class="px-3 py-1 border rounded hover:bg-gray-50">Refresh</button>
      </div>
      <input v-model="q" @input="onSearch" type="text" placeholder="Search folder..." class="w-[93%] mb-3 px-3 py-2 border rounded" />
      <div class="flex-1 overflow-auto">
        <ul>
          <TreeNode v-for="node in filteredTree" :key="node.id" :node="node" :selected="selected" @select="selectFolder"/>
        </ul>
      </div>
    </aside>

    <!-- RIGHT PANEL -->
    <main class="flex-1 p-6 overflow-auto">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-semibold">Subfolders & Files</h2>
        <div>Selected: {{ selected?.name ?? '—' }}</div>
      </div>

      <nav class="mb-4 text-sm text-gray-600">
        <span v-for="(b,i) in breadcrumb" :key="b.id">
          <button class="hover:underline" @click="selectBreadcrumb(b)">{{ b.name }}</button>
          <span v-if="i<breadcrumb.length-1"> / </span>
        </span>
      </nav>

      <div v-if="!selected" class="text-gray-500">Pilih folder untuk menampilkan isi.</div>

      <div v-else>
        <div class="mb-4">
          <h3 class="font-medium mb-2">Subfolders:</h3>
          <div v-if="directChildren.length===0" class="text-gray-500">Tidak ada subfolder.</div>
          <div class="flex gap-4 flex-wrap">
            <div v-for="c in directChildren" :key="c.id" class="p-2 border rounded hover:bg-gray-100 cursor-pointer" @click="selectFolder(c)">
              📁 {{ c.name }}
            </div>
          </div>
        </div>

        <div>
          <h3 class="font-medium mb-2">Files:</h3>
          <div v-if="files.length===0" class="text-gray-500">Tidak ada file.</div>
          <div class="flex gap-4 flex-wrap">
            <div v-for="f in files" :key="f.id" class="p-2 border rounded">
              📄 {{ f.name }} ({{ f.type }})
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import TreeNode from './components/TreeNode.vue'

type Folder = {
  id: number
  name: string
  parent_id: number | null
  children?: Folder[]
  files?: {id:number,name:string,type:string}[]
}

const raw = ref<Folder[]>([])
const selected = ref<Folder | null>(null)
const q = ref('')

async function load() {
  const apiUrl = import.meta.env.VITE_API_BASE_URL
  const res = await fetch(`${apiUrl}/folders/nested`)
  raw.value = await res.json()
}

function selectFolder(f: Folder) { selected.value = f }
function refresh() { load(); selected.value=null }

const directChildren = computed(() => selected.value?.children??[])
const files = computed(() => selected.value?.files??[])

const breadcrumb = computed(() => {
  if(!selected.value) return []
  const crumbs: Folder[] = []
  function findParent(node: Folder|null, roots: Folder[]): Folder|null {
    if(!node) return null
    const queue = [...roots]
    while(queue.length){
      const cur = queue.shift()!
      if(cur.children?.some(c=>c.id===node.id)) return cur
      if(cur.children) queue.push(...cur.children)
    }
    return null
  }
  let cur: Folder|null = selected.value
  while(cur){ crumbs.unshift(cur); cur = findParent(cur, raw.value) || null }
  return crumbs
})

function selectBreadcrumb(f: Folder){ selectFolder(f) }

const filteredTree = computed(() => {
  if(!q.value) return raw.value
  const ql = q.value.toLowerCase()
  function filter(nodes: Folder[]): Folder[] {
    return nodes.filter(n=>{
      const children = n.children?filter(n.children):[]
      return n.name.toLowerCase().includes(ql)||children.length
    }).map(n=>({...n, children: n.children?filter(n.children):[]}))
  }
  return filter(raw.value)
})

onMounted(load)
</script>
