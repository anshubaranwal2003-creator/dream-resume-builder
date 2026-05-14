import { create } from 'zustand'
import { resumeApi } from '../services/api'

export const useResumeStore = create((set, get) => ({
  resumes: [],
  currentResume: null,
  isLoading: false,
  error: null,

  fetchResumes: async () => {
    set({ isLoading: true })
    try {
      const { data } = await resumeApi.getAll()
      set({ resumes: data.data || [], isLoading: false })
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch resumes', isLoading: false })
    }
  },

  fetchResumeById: async (id) => {
    set({ isLoading: true })
    try {
      const { data } = await resumeApi.getById(id)
      set({ currentResume: data.data, isLoading: false })
      return data.data
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch resume', isLoading: false })
      throw error
    }
  },

  createResume: async (resumeData) => {
    set({ isLoading: true })
    try {
      const { data } = await resumeApi.create(resumeData)
      set((state) => ({
        resumes: [...state.resumes, data.data],
        currentResume: data.data,
        isLoading: false,
      }))
      return data.data
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to create resume', isLoading: false })
      throw error
    }
  },

  updateResume: async (id, updates) => {
    set({ isLoading: true })
    try {
      const { data } = await resumeApi.update(id, updates)
      set((state) => ({
        resumes: state.resumes.map((r) => (r.id === id ? data.data : r)),
        currentResume: state.currentResume?.id === id ? data.data : state.currentResume,
        isLoading: false,
      }))
      return data.data
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to update resume', isLoading: false })
      throw error
    }
  },

  deleteResume: async (id) => {
    set({ isLoading: true })
    try {
      await resumeApi.delete(id)
      set((state) => ({
        resumes: state.resumes.filter((r) => r.id !== id),
        currentResume: state.currentResume?.id === id ? null : state.currentResume,
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to delete resume', isLoading: false })
      throw error
    }
  },

  setCurrentResume: (resume) => set({ currentResume: resume }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
}))
