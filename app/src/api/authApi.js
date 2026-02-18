import axios from 'axios'

const API_URL = 'http://localhost:3000/api/auth'

export const loginUser = (data) => {
  return axios.post(`${API_URL}/login`, data)
}

export const registerUser = (data) => {
  return axios.post(`${API_URL}/registration`, data)
}
