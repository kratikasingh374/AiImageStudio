import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000,
})

export async function generateImage({ prompt, style, size }) {
  try {
    const response = await apiClient.post('/images/generate', {
      prompt,
      style,
      size,
    })
    return response.data
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data
    }
    return {
      success: false,
      message: 'Unable to reach the server. Please check your connection and try again.',
    }
  }
}

export default apiClient
