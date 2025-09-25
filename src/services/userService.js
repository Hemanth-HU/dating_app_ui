// src/services/userService.js
import axios from 'axios'

const API_BASE = 'http://192.168.1.75:8080'

export const saveUserProfile = async (payload) => {
  const response = await axios.post(`${API_BASE}/users/create`, payload, {
    headers: {
      Authorization: `Bearer ${'eeyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhYmhpc2hla0BwcmFrYXQuaW4iLCJpYXQiOjE3NTg2ODg3MTcsImV4cCI6MTc1ODY5MjM0NH0.djTtAx-1uV9hei6MFMgDA5qHDT_sRz9XcrtbBmnZqj8'}`,
      'Content-Type': 'application/json',
    },
  })
  return response.data // should contain userId
}
