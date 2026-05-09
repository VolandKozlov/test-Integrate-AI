<template>
  <div>
    <input v-model="query" placeholder="Search..." />

    <div v-if="loading">Loading...</div>

    <ul v-else>
      <li v-for="item in results" :key="item.id">
        {{ item.name }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const query = ref('')
const results = ref([])
const loading = ref(false)

watch(query, async (value) => {
  loading.value = true

  const response = await fetch(`/api/search?q=${value}`)
  const data = await response.json()

  results.value = data.items
  loading.value = false
}, { immediate: true })
</script>