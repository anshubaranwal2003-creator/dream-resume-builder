import { useEffect } from 'react'
import { useAuthStore } from '../store/authStore'

export const useAuth = () => {

  const {
    user,
    token,
    login,
    register,
    logout,
    isLoading,
    error,
    setToken
  } = useAuthStore()

  useEffect(() => {

    const storedToken = localStorage.getItem('accessToken')

    if (storedToken && !token) {
      setToken(storedToken)
    }

  }, [token, setToken])

  return {
    user,
    token,
    isAuthenticated: !!token,
    login,
    register,
    logout,
    isLoading,
    error,
  }
}