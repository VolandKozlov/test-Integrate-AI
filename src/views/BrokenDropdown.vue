<template>
  <div ref="root" class="dropdown">
    <button @click="isOpen = !isOpen">Toggle</button>

    <div v-if="isOpen" class="menu">
      Dropdown content
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const root = ref(null)
const isOpen = ref(false)

function handleClick(event) {
  if (root.value && !root.value.contains(event.target)) {
    isOpen.value = false
  }
}

watch(isOpen, (value) => {
  if (value) {
    document.addEventListener('click', handleClick)
  }
})
</script>