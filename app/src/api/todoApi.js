import apiClient from '@/api/axios'


export const fetchTodos = ({ page = 1, limit = 10, status = 'all' } = {}) => {
  const params = { page, limit }
  if (status !== 'all') params.status = status // completed | uncompleted
  return apiClient.get('/todos', { params })
}

export const createTodo = (payload) => apiClient.post('/todos', payload)

export const updateTodo = (id, payload) => apiClient.put(`/todos/${id}`, payload)

export const deleteTodo = (id) => apiClient.delete(`/todos/${id}`)

export const toggleTodo = (id) => apiClient.patch(`/todos/${id}/toggle`)

export const fetchStats = () => apiClient.get('/todos/stats')