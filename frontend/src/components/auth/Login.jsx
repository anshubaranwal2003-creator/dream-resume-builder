import { useState } from 'react'

import {
  useNavigate,
  Link
} from 'react-router-dom'

import {
  Mail,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react'

export default function Login() {

  const navigate = useNavigate()

  const [showPassword, setShowPassword] =
    useState(false)

  const [isLoading, setIsLoading] =
    useState(false)

  const [formData, setFormData] =
    useState({
      email: '',
      password: ''
    })

  const [errors, setErrors] =
    useState({})

  // VALIDATION
  const validate = () => {

    const newErrors = {}

    if (!formData.email) {

      newErrors.email =
        'Email is required'

    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(formData.email)
    ) {

      newErrors.email =
        'Invalid email address'
    }

    if (!formData.password) {

      newErrors.password =
        'Password is required'
    }

    setErrors(newErrors)

    return (
      Object.keys(newErrors).length === 0
    )
  }

  // LOGIN
  const handleSubmit = async (e) => {

    e.preventDefault()

    if (!validate()) return

    setIsLoading(true)

    setTimeout(() => {

      alert('Login Successful ✅')

      setIsLoading(false)

      navigate('/')

    }, 1500)
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">

        {/* HEADING */}
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-900">
          ResumeForge
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Sign in to your account
        </p>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* EMAIL */}
          <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <div className="relative">

              <Mail
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />

              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email:
                      e.target.value
                  })
                }
                className={`input-field pl-10 ${
                  errors.email
                    ? 'border-red-500'
                    : ''
                }`}
                placeholder="you@example.com"
              />

            </div>

            {errors.email && (

              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>

            )}

          </div>

          {/* PASSWORD */}
          <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">

              <Lock
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />

              <input
                type={
                  showPassword
                    ? 'text'
                    : 'password'
                }
                value={formData.password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    password:
                      e.target.value
                  })
                }
                className={`input-field pl-10 pr-10 ${
                  errors.password
                    ? 'border-red-500'
                    : ''
                }`}
                placeholder="••••••••"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >

                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}

              </button>

            </div>

            {errors.password && (

              <p className="text-red-500 text-sm mt-1">
                {errors.password}
              </p>

            )}

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full flex justify-center items-center gap-2"
          >

            {isLoading ? (

              <>

                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>

                Signing in...

              </>

            ) : (

              'Sign In'

            )}

          </button>

        </form>

        {/* REGISTER LINK */}
        <p className="text-center text-gray-600 mt-6">

          Don't have an account?{' '}

          <Link
            to="/register"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Sign up
          </Link>

        </p>

      </div>

    </div>
  )
}