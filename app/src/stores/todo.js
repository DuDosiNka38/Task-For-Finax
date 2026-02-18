import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as api from '@/api/todoApi'

export const useTodoStore = defineStore('todo', () => {
  const todos = ref([])
  const loading = ref(false)
  const error = ref(null)

  // query state
  const page = ref(1)
  const limit = ref(10)
  const status = ref('all') // all | completed | uncompleted


  const total = ref(null)
  const totalPages = ref(null)

  const busyIds = ref(new Set())
  const isBusy = (id) => busyIds.value.has(id)

  const resError = (e) => e?.response?.data?.message || e?.response?.data?.error || 'Request failed'

  const hasPrev = computed(() => page.value > 1)
  const hasNext = computed(() => {
    if (totalPages.value != null) return page.value < totalPages.value
    return todos.value.length === limit.value
  })

  const setStatus = async (newStatus) => {
    status.value = newStatus
    page.value = 1
    await loadTodos()
  }

  const setPage = async (newPage) => {
    page.value = newPage
    await loadTodos()
  }

  const setLimit = async (newLimit) => {
    limit.value = newLimit
    page.value = 1
    await loadTodos()
  }

  const loadTodos = async () => {
    loading.value = true
    error.value = null

    try {
      const res = await api.fetchTodos({
        page: page.value,
        limit: limit.value,
        status: status.value
      })

      const payload = res.data?.data

      todos.value = payload.items
      total.value = payload.pagination.total
      totalPages.value = payload?.pagination.total_pages
    } catch (e) {
      error.value = resError(e)
    } finally {
      loading.value = false
    }
  }


  const addTodo = async ({ title, description = null }) => {
    error.value = null
    try {
      await api.createTodo({ title, description })
      await loadTodos()
    } catch (e) {
      error.value = resError(e)
      throw e
    }
  }

  const updateTodo = async (id, patch) => {
    error.value = null
    busyIds.value.add(id)
    try {
      await api.updateTodo(id, patch)
      await loadTodos()
    } catch (e) {
      error.value = resError(e)
      throw e
    } finally {
      busyIds.value.delete(id)
    }
  }

  const toggleTodo = async (id) => {
    error.value = null
    busyIds.value.add(id)
    try {
      await api.toggleTodo(id)
      await loadTodos()
    } catch (e) {
      error.value = resError(e)
      throw e
    } finally {
      busyIds.value.delete(id)
    }
  }

  const removeTodo = async (id) => {
    error.value = null
    busyIds.value.add(id)
    try {
      await api.deleteTodo(id)
      await loadTodos()
      if (todos.value.length === 0 && page.value > 1) {
        page.value -= 1
        await loadTodos()
      }
    } catch (e) {
      error.value = resError(e)
      throw e
    } finally {
      busyIds.value.delete(id)
    }
  }

  return {
    todos, loading, error,
    page, limit, status, total, totalPages, hasPrev, hasNext,
    setStatus, setPage, setLimit,
    loadTodos,
    isBusy,
    addTodo, updateTodo, toggleTodo, removeTodo
  }
})