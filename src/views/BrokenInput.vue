<template>
  <div class="container">
    <h2>Meeting Attendees</h2>
    
    <button class="add-btn" @click="addPersonTop">
      Add attendee to top
    </button>

    <ul class="attendee-list">
      <li v-for="(person, index) in attendees" :key="person.id" class="attendee-item">
        <strong class="attendee-name">{{ person.name }}</strong>
        <input type="text" placeholder="Notes..." class="note-input" />
        <button class="remove-btn" @click="removePerson(index)">Remove</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Attendee {
  id: number;
  name: string;
}

const attendees = ref<Attendee[]>([
  { id: 103, name: 'Input 1' }
])

const removePerson = (index: number) => {
  attendees.value.splice(index, 1)
}

const addPersonTop = () => {
  const newId = Date.now()
  attendees.value.unshift({ 
    id: newId, 
    name: `Input ${attendees.value.length + 1}`
  })
}
</script>

<style scoped>
.container {
  font-family: sans-serif;
  padding: 20px;
}

h2 {
  margin-top: 0;
  margin-bottom: 20px;
}

.add-btn {
  margin-bottom: 30px;
  padding: 4px 8px;
  background-color: #f8f9fa;
  border: 1px solid #767676;
  border-radius: 2px;
  cursor: pointer;
}

.attendee-list {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.attendee-item {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 250px;
}

.attendee-name {
  font-size: 1.1em;
}

.note-input {
  padding: 6px;
  border: 1px solid #ccc;
  border-radius: 2px;
}

.remove-btn {
  padding: 6px;
  background-color: #efefef;
  border: 1px solid #767676;
  border-radius: 2px;
  cursor: pointer;
}

.remove-btn:hover, .add-btn:hover {
  background-color: #e5e5e5;
}
</style>
