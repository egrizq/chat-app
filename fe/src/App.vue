<template>
  <h1>Hit a message</h1>

  <div>
    <input type="text" v-model="message" @keyup.enter="sendMessage" />
    <button @click="sendMessage">Send</button>
    <div v-for="msg in chat" :key="msg.id">
      <strong>{{ msg.user }}:</strong> {{ msg.text }}
    </div>
  </div>
</template>

<script setup>
import { io } from 'socket.io-client'
import { ref, onMounted, computed } from 'vue'

const socket = io('http://localhost:3000')
const message = ref('')
const chat = ref([])

onMounted(() => {
  socket.on('chat_history', (history) => {
    chat.value = history
  })

  socket.on('new_message', (msg) => {
    chat.value.push(msg)
  })
})

function sendMessage() {
  if (!message.value) return alert('Please enter a message')

  const msg = {
    user: 'me',
    text: message.value,
    timestamp: Date.now(),
  }

  socket.emit('send_message', msg)

  message.value = ''
}
</script>

<style scoped></style>
