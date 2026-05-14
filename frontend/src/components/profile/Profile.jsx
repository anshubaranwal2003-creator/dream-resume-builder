export default function Profile() {

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <div className="bg-white rounded-3xl shadow-lg p-10 max-w-4xl">

        <h1 className="text-5xl font-bold text-blue-700 mb-10">
          My Profile
        </h1>

        <div className="space-y-6 text-xl">

          <div className="border p-5 rounded-2xl">
            Name: Anshika Baranwal
          </div>

          <div className="border p-5 rounded-2xl">
            Email: anshika@gmail.com
          </div>

          <div className="border p-5 rounded-2xl">
            Role: Frontend Developer
          </div>

          <div className="border p-5 rounded-2xl">
            Location: Prayagraj
          </div>

        </div>

      </div>

    </div>

  )
}