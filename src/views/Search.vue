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

let activeRequestId = 0

watch(query, (value, _oldValue, onCleanup) => {
  const trimmedValue = value.trim()
  const requestId = ++activeRequestId
  const controller = new AbortController()

  if (!trimmedValue) {
    results.value = []
    loading.value = false
    return
  }

  const timeoutId = window.setTimeout(async () => {
    loading.value = true

    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(trimmedValue)}`,
        { signal: controller.signal }
      )
      const data = await response.json()

      if (requestId === activeRequestId) {
        results.value = Array.isArray(data.items) ? data.items : []
      }
    } catch (error) {
      if (error?.name !== 'AbortError' && requestId === activeRequestId) {
        results.value = []
      }
    } finally {
      if (requestId === activeRequestId) {
        loading.value = false
      }
    }
  }, 300)

  onCleanup(() => {
    clearTimeout(timeoutId)
    controller.abort()
  })
}, { immediate: true })
</script>
