import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as api from '@/api/authApi'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || null)
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = () => !!token.value

  // Login
  const login = async (email, password) => {
    loading.value = true
    error.value = null

    try {
      const res = await api.loginUser({ email, password })
      token.value = res.data.data.token

      localStorage.setItem('token', token.value)
    } catch (e) {
      error.value = 'Login failed'
    } finally {
      loading.value = false
    }
  }

  // Registration
  const register = async (name, email, password) => {
    loading.value = true
    error.value = null

    try {
      const res = await api.registerUser({ name, email, password })
      token.value = res.data.data.token

      localStorage.setItem('token', token.value)
    } catch (e) {
      error.value = 'Registration failed'
    } finally {
      loading.value = false
    }
  }

  // Logout
  const logout = () => {
    token.value = null
    localStorage.removeItem('token')
  }

  return {token, user, loading, error, isAuthenticated, login, register, logout}
})
