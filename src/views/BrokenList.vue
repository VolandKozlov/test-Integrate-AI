<template>
  <div>
    <div v-for="(task, index) in tasks" :key="index">
      <input type="checkbox" v-model="task.done" />
      <span>{{ task.title }}</span>
      <button @click="removeTask(index)">Delete</button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  tasks: {
    type: Array,
    required: true
  }
})

function removeTask(index) {
  props.tasks.splice(index, 1)
}
</script>