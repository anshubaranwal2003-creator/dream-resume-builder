export default function ForgotPassword() {

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-3xl shadow-lg w-full max-w-md">

        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Forgot Password
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border p-4 rounded-xl mb-5"
        />

        <button
          className="w-full bg-blue-600 text-white py-4 rounded-xl"
        >
          Send Reset Link
        </button>

      </div>

    </div>

  )
}