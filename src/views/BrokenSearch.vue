<template>
  <div>
    <input v-model="search" placeholder="Search users" />

    <p v-if="loading">Searching...</p>
    <p>Found: {{ filteredUsers.length }}</p>

    <ul>
      <li v-for="user in filteredUsers" :key="user.id">
        {{ user.name }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const search = ref('')
const filteredUsers = ref([])
const loading = ref(false)

let requestId = 0

watch(search, (value, _, onCleanup) => {
  const currentRequestId = ++requestId
  const controller = new AbortController()
  const timeoutId = window.setTimeout(async () => {
    loading.value = true

    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(value.trim())}`, {
        signal: controller.signal,
      })

      if (!response.ok) {
        throw new Error(`Search request failed with status ${response.status}`)
      }

      const data = await response.json()

      if (currentRequestId === requestId) {
        filteredUsers.value = data.items
      }
    } catch (error) {
      if (error?.name !== 'AbortError' && currentRequestId === requestId) {
        filteredUsers.value = []
      }
    } finally {
      if (currentRequestId === requestId) {
        loading.value = false
      }
    }
  }, 250)

  onCleanup(() => {
    window.clearTimeout(timeoutId)
    controller.abort()
  })
}, { immediate: true })
</script>
