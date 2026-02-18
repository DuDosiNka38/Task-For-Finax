<template>
  <div class="page">
    <header class="header">
      <h1>Todo</h1>

      <div class="actions">
        <button class="add-btn" @click="showForm = true">
          + Add
        </button>
        <button @click="logout">Logout</button>
      </div>
    </header>

    <!-- Form (popup) -->
    <TodoForm
      v-if="showForm"
      @created="onCreated"
      @cancel="showForm = false"
    />

    <TodoList />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import TodoList from '@/components/TodoList.vue'
import TodoForm from '@/components/TodoForm.vue'

const auth = useAuthStore()
const router = useRouter()

const showForm = ref(false)

const logout = () => {
  auth.logout()
  router.push('/login')
}

const onCreated = () => {
  showForm.value = false
}
</script>

<style scoped>
.page {
  max-width: 600px;
  margin: 40px auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.actions {
  display: flex;
  gap: 10px;
}

.add-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
}

.add-btn:hover {
  background: #2563eb;
}
</style>
