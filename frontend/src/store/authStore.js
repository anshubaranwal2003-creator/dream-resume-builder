import { create } from 'zustand'
import { authApi } from '../services/api'

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('accessToken'),
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await authApi.login({ email, password })
      localStorage.setItem('accessToken', data.data.accessToken)
      localStorage.setItem('refreshToken', data.data.refreshToken)
      set({ user: data.data.user, token: data.data.accessToken, isLoading: false })
      return data.data
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Login failed'
      set({ error: errorMsg, isLoading: false })
      throw error
    }
  },

  register: async (userData) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await authApi.register(userData)
      localStorage.setItem('accessToken', data.data.accessToken)
      localStorage.setItem('refreshToken', data.data.refreshToken)
      set({ user: data.data.user, token: data.data.accessToken, isLoading: false })
      return data.data
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Registration failed'
      set({ error: errorMsg, isLoading: false })
      throw error
    }
  },

  logout: () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    set({ user: null, token: null })
  },

  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  setError: (error) => set({ error }),
}))
