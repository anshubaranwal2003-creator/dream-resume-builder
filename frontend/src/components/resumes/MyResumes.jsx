// MyResumes.jsx

export default function MyResumes() {

  const data = JSON.parse(
    localStorage.getItem('resumeData')
  )

  // OPEN PREVIEW PAGE
  const downloadResume = () => {

    window.open(
      '/preview/1',
      '_blank'
    )

  }

  return (

    <div className="
      p-10
      bg-gray-100
      min-h-screen
    ">

      <div className="
        bg-white
        rounded-2xl
        shadow
        p-10
      ">

        {/* TITLE */}
        <h1 className="
          text-5xl
          font-bold
          text-blue-700
          mb-10
        ">
          My Resumes
        </h1>

        {/* RESUME CARD */}
        {data ? (

          <div className="
            border
            rounded-2xl
            p-6
            flex
            justify-between
            items-center
            bg-gray-50
          ">

            {/* LEFT */}
            <div>

              <h2 className="
                text-2xl
                font-bold
              ">
                {data?.fullName} Resume
              </h2>

              <p className="
                text-gray-500
                mt-2
              ">
                {data?.degree}
              </p>

            </div>

            {/* BUTTONS */}
            <div className="
              flex
              gap-4
            ">

              {/* PREVIEW */}
              <button
                onClick={downloadResume}
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-6
                  py-3
                  rounded-xl
                "
              >
                Open Resume
              </button>

            </div>

          </div>

        ) : (

          <p className="
            text-gray-500
            text-xl
          ">
            No Resume Found
          </p>

        )}

      </div>

    </div>

  )

}