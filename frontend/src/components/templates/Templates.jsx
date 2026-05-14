import { useNavigate } from 'react-router-dom'

export default function Templates() {

  const navigate = useNavigate()

  // TEMPLATE SELECT
  const handleTemplate = (templateName) => {

    // SAVE TEMPLATE
    localStorage.setItem(
      'selectedTemplate',
      templateName
    )

    // OPEN PREVIEW
    navigate('/preview/1')

  }

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      {/* MAIN BOX */}
      <div className="bg-white rounded-2xl shadow p-10">

        {/* TITLE */}
        <h1 className="
          text-4xl
          font-bold
          text-blue-700
          mb-10
        ">
          Resume Templates
        </h1>

        {/* GRID */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-10
        ">

          {/* PROFESSIONAL */}
          <div className="
            bg-gray-50
            rounded-2xl
            shadow
            border
            overflow-hidden
          ">

            <img
              src="https://images.unsplash.com/photo-1517842645767-c639042777db"
              alt="Professional"
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h2 className="
                text-2xl
                font-bold
                mb-5
              ">
                Professional
              </h2>

              <button
                onClick={() =>
                  handleTemplate(
                    'professional'
                  )
                }
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-6
                  py-3
                  rounded-xl
                "
              >
                Use Template
              </button>

            </div>

          </div>

          {/* MODERN */}
          <div className="
            bg-gray-50
            rounded-2xl
            shadow
            border
            overflow-hidden
          ">

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="Modern"
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h2 className="
                text-2xl
                font-bold
                mb-5
              ">
                Modern
              </h2>

              <button
                onClick={() =>
                  handleTemplate(
                    'modern'
                  )
                }
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-6
                  py-3
                  rounded-xl
                "
              >
                Use Template
              </button>

            </div>

          </div>

          {/* CREATIVE */}
          <div className="
            bg-gray-50
            rounded-2xl
            shadow
            border
            overflow-hidden
          ">

            <img
              src="https://images.unsplash.com/photo-1455390582262-044cdead277a"
              alt="Creative"
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h2 className="
                text-2xl
                font-bold
                mb-5
              ">
                Creative
              </h2>

              <button
                onClick={() =>
                  handleTemplate(
                    'creative'
                  )
                }
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-6
                  py-3
                  rounded-xl
                "
              >
                Use Template
              </button>

            </div>

          </div>

          {/* MINIMAL */}
          <div className="
            bg-gray-50
            rounded-2xl
            shadow
            border
            overflow-hidden
          ">

            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
              alt="Minimal"
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h2 className="
                text-2xl
                font-bold
                mb-5
              ">
                Minimal
              </h2>

              <button
                onClick={() =>
                  handleTemplate(
                    'minimal'
                  )
                }
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-6
                  py-3
                  rounded-xl
                "
              >
                Use Template
              </button>

            </div>

          </div>

          {/* EXECUTIVE */}
          <div className="
            bg-gray-50
            rounded-2xl
            shadow
            border
            overflow-hidden
          ">

            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
              alt="Executive"
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h2 className="
                text-2xl
                font-bold
                mb-5
              ">
                Executive
              </h2>

              <button
                onClick={() =>
                  handleTemplate(
                    'executive'
                  )
                }
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-6
                  py-3
                  rounded-xl
                "
              >
                Use Template
              </button>

            </div>

          </div>

          {/* CLASSIC */}
          <div className="
            bg-gray-50
            rounded-2xl
            shadow
            border
            overflow-hidden
          ">

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
              alt="Classic"
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h2 className="
                text-2xl
                font-bold
                mb-5
              ">
                Classic
              </h2>

              <button
                onClick={() =>
                  handleTemplate(
                    'classic'
                  )
                }
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-6
                  py-3
                  rounded-xl
                "
              >
                Use Template
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}