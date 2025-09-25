// src/services/matchesService.js
import axios from 'axios'

const API_BASE = 'http://192.168.1.75:8080'

export const getMatches = async (userId) => {
  const response = await axios.get(`${API_BASE}/matches/${userId}`)
  return response.data // list of profiles
}
