<template>
  <div>
    <input v-model="search" placeholder="Search users" />

    <p>Found: {{ filteredUsers.length }}</p>

    <ul>
      <li v-for="user in filteredUsers" :key="user.id">
        {{ user.name }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const users = ref([
  { id: 1, name: 'Anna' },
  { id: 2, name: 'Denis' },
  { id: 3, name: 'Kate' },
  { id: 4, name: 'Anton' }
])

const search = ref('')
const filteredUsers = ref([])

const normalizedSearch = computed(() => {
  search.value = search.value.trim().toLowerCase()
  return search.value
})

watch(users, () => {
  filteredUsers.value = users.value.filter(user =>
    user.name.toLowerCase().includes(normalizedSearch.value)
  )
}, { immediate: true })
</script>