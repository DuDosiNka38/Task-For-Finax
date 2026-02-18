<template>
  <div class="list">
    <TodoFilters />

    <div v-if="store.loading" class="state">
      <span class="spinner" aria-label="Loading"></span>
      <span>Loading todos...</span>
    </div>

    <div v-else-if="store.error" class="state error">
      <div>{{ store.error }}</div>
      <button class="btn" @click="store.loadTodos">Retry</button>
    </div>

    <div v-else-if="!store.todos.length" class="state empty">
      <div class="empty-title">No todos</div>
      <div class="empty-sub">Try another filter or add a new todo.</div>
    </div>

    <TodoItem
      v-else
      v-for="todo in store.todos"
      :key="todo.id"
      :todo="todo"
    />

    <TodoPagination />
  </div>
</template>

<script setup>
import {onMounted} from 'vue'
import {useTodoStore} from '@/stores/todo'
import TodoItem from './TodoItem.vue'
import TodoFilters from './TodoFilters.vue'
import TodoPagination from './TodoPagination.vue'

const store = useTodoStore()

onMounted(() => {
  store.loadTodos()
})
</script>

<style scoped>
.list { margin-top: 14px; }

.state {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
  border: 1px solid #eee;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 6px 18px rgba(0,0,0,0.04);
  margin-top: 10px;
}

.state.error { border-color: rgba(239, 68, 68, 0.25); }
.state.empty { flex-direction: column; align-items: flex-start; gap: 4px; }

.empty-title { font-weight: 600; color: #111827; }
.empty-sub { color: #6b7280; font-size: 13px; }

.btn {
  margin-left: auto;
  border: none;
  background: #3b82f6;
  color: white;
  padding: 7px 10px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
}
.btn:hover { background: #2563eb; }

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(0,0,0,0.15);
  border-top-color: rgba(0,0,0,0.55);
  border-radius: 50%;
  display: inline-block;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
