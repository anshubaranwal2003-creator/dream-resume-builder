import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User
} from 'lucide-react'

export default function Register() {

  const navigate = useNavigate()

  const [showPassword, setShowPassword] =
    useState(false)

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const [errors, setErrors] = useState({})

  const validate = () => {

    const newErrors = {}

    if (!formData.firstName)
      newErrors.firstName = 'First name required'

    if (!formData.lastName)
      newErrors.lastName = 'Last name required'

    if (!formData.email)
      newErrors.email = 'Email required'

    if (!formData.password)
      newErrors.password = 'Password required'

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        'Passwords do not match'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {

    e.preventDefault()

    if (!validate()) return

    // SAVE USER
    localStorage.setItem(
      'user',
      JSON.stringify(formData)
    )

    alert('Account Created Successfully!')

    navigate('/login')
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8">

        <h1 className="text-5xl font-bold text-center text-blue-700 mb-2">
          ResumeForge
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Create your account
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Names */}
          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="block mb-2 font-medium">
                First Name
              </label>

              <div className="relative">

                <User
                  className="absolute left-3 top-3 text-gray-400"
                  size={20}
                />

                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      firstName: e.target.value
                    })
                  }
                  className="input-field pl-10"
                  placeholder="First Name"
                />

              </div>

              {errors.firstName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.firstName}
                </p>
              )}

            </div>

            <div>
              <label className="block mb-2 font-medium">
                Last Name
              </label>

              <div className="relative">

                <User
                  className="absolute left-3 top-3 text-gray-400"
                  size={20}
                />

                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      lastName: e.target.value
                    })
                  }
                  className="input-field pl-10"
                  placeholder="Last Name"
                />

              </div>

              {errors.lastName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.lastName}
                </p>
              )}

            </div>

          </div>

          {/* Email */}
          <div>

            <label className="block mb-2 font-medium">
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
                    email: e.target.value
                  })
                }
                className="input-field pl-10"
                placeholder="you@example.com"
              />

            </div>

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}

          </div>

          {/* Password */}
          <div>

            <label className="block mb-2 font-medium">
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
                    password: e.target.value
                  })
                }
                className="input-field pl-10 pr-10"
                placeholder="Password"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-3 top-3 text-gray-400"
              >
                {showPassword
                  ? <EyeOff size={20} />
                  : <Eye size={20} />}
              </button>

            </div>

          </div>

          {/* Confirm Password */}
          <div>

            <label className="block mb-2 font-medium">
              Confirm Password
            </label>

            <div className="relative">

              <Lock
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />

              <input
                type={
                  showConfirmPassword
                    ? 'text'
                    : 'password'
                }
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    confirmPassword: e.target.value
                  })
                }
                className="input-field pl-10 pr-10"
                placeholder="Confirm Password"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                className="absolute right-3 top-3 text-gray-400"
              >
                {showConfirmPassword
                  ? <EyeOff size={20} />
                  : <Eye size={20} />}
              </button>

            </div>

            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword}
              </p>
            )}

          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Create Account
          </button>

        </form>

        <p className="text-center mt-6 text-gray-600">

          Already have an account?{' '}

          <Link
            to="/login"
            className="text-blue-600 font-semibold"
          >
            Sign in
          </Link>

        </p>

      </div>

    </div>
  )
}