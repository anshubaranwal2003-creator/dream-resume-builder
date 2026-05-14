// ClassicTemplate.jsx

export default function ClassicTemplate({ data }) {

  if (!data) {
    return (
      <div className="p-10 text-center">
        No Resume Data
      </div>
    )
  }

  return (

    <div
      id="resume"
      className="
        w-[210mm]
        min-h-[297mm]
        bg-white
        shadow-xl
        mx-auto
        grid
        grid-cols-[180px_1fr]
        overflow-hidden
        font-sans
      "
    >

      {/* LEFT SIDEBAR */}
      <div className="
        bg-[#0f2b46]
        text-white
        p-5
      ">

        {/* PROFILE IMAGE */}
        <div className="
          flex
          flex-col
          items-center
          mb-6
        ">

          <img
            src={
              localStorage.getItem(
                'profileImage'
              ) ||
              'https://i.pravatar.cc/300'
            }
            alt="profile"
            className="
              w-24
              h-24
              rounded-full
              border-4
              border-yellow-400
              object-cover
            "
          />

          {/* EDIT BUTTON */}
          <label
            className="
              mt-3
              bg-yellow-400
              text-black
              px-3
              py-1
              rounded
              cursor-pointer
              text-xs
              font-semibold
            "
          >

            Edit Photo

            <input
              type="file"
              accept="image/*"
              className="hidden"

              onChange={(e) => {

                const file =
                  e.target.files[0]

                if (file) {

                  const reader =
                    new FileReader()

                  reader.onloadend = () => {

                    localStorage.setItem(
                      'profileImage',
                      reader.result
                    )

                    window.location.reload()

                  }

                  reader.readAsDataURL(file)

                }

              }}

            />

          </label>

        </div>

        {/* CONTACT */}
        <div className="mb-5">

          <h2 className="
            text-sm
            font-bold
            border-b
            border-yellow-400
            pb-1
            mb-3
          ">
            CONTACT
          </h2>

          <div className="
            space-y-2
            text-xs
          ">

            <p>
              📧 {data?.email}
            </p>

            <p>
              📞 {data?.phone}
            </p>

            <p>
              📍 {data?.location}
            </p>

            <p className="break-words">
              💼 {data?.linkedin}
            </p>

            <p className="break-words">
              💻 {data?.github}
            </p>

          </div>

        </div>

        {/* EDUCATION */}
        <div className="mb-5">

          <h2 className="
            text-sm
            font-bold
            border-b
            border-yellow-400
            pb-1
            mb-3
          ">
            EDUCATION
          </h2>

          <p className="
            font-semibold
            text-xs
          ">
            {data?.degree}
          </p>

          <p className="
            mt-1
            text-xs
          ">
            {data?.university}
          </p>

        </div>

        {/* SKILLS */}
        <div className="mb-5">

          <h2 className="
            text-sm
            font-bold
            border-b
            border-yellow-400
            pb-1
            mb-3
          ">
            SKILLS
          </h2>

          <div className="
            flex
            flex-wrap
            gap-2
          ">

            {
              data?.skills
                ?.split(',')
                .map((skill, index) => (

                  <span
                    key={index}
                    className="
                      bg-yellow-400
                      text-black
                      px-2
                      py-1
                      rounded
                      text-[10px]
                      font-semibold
                    "
                  >
                    {skill}
                  </span>

                ))
            }

          </div>

        </div>

        {/* CERTIFICATIONS */}
        <div>

          <h2 className="
            text-sm
            font-bold
            border-b
            border-yellow-400
            pb-1
            mb-3
          ">
            CERTIFICATIONS
          </h2>

          <p className="
            whitespace-pre-line
            text-xs
            leading-5
          ">
            {data?.certifications}
          </p>

        </div>

      </div>

      {/* RIGHT SECTION */}
      <div className="
        p-6
        text-[11px]
        leading-6
        text-gray-800
      ">

        {/* NAME */}
        <div className="mb-6">

          <h1 className="
            text-4xl
            font-bold
            text-[#0f2b46]
          ">
            {data?.fullName}
          </h1>

          <p className="
            uppercase
            tracking-[4px]
            text-gray-500
            mt-2
            text-sm
          ">
            Frontend Developer
          </p>

        </div>

        {/* OBJECTIVE */}
        <div className="mb-5">

          <h2 className="
            text-lg
            font-bold
            text-[#0f2b46]
            border-b
            border-yellow-400
            pb-1
            mb-2
          ">
            OBJECTIVE
          </h2>

          <p className="
            whitespace-pre-line
          ">
            {data?.summary}
          </p>

        </div>

        {/* EXPERIENCE */}
        <div className="mb-5">

          <h2 className="
            text-lg
            font-bold
            text-[#0f2b46]
            border-b
            border-yellow-400
            pb-1
            mb-2
          ">
            WORK EXPERIENCE
          </h2>

          <p className="
            whitespace-pre-line
          ">
            {data?.experience}
          </p>

        </div>

        {/* PROJECTS */}
        <div className="mb-5">

          <h2 className="
            text-lg
            font-bold
            text-[#0f2b46]
            border-b
            border-yellow-400
            pb-1
            mb-2
          ">
            PROJECTS
          </h2>

          <p className="
            whitespace-pre-line
          ">
            {data?.projects}
          </p>

        </div>

        {/* ACHIEVEMENTS */}
        <div>

          <h2 className="
            text-lg
            font-bold
            text-[#0f2b46]
            border-b
            border-yellow-400
            pb-1
            mb-2
          ">
            ACHIEVEMENTS
          </h2>

          <ul className="
            list-disc
            ml-5
            space-y-1
          ">

            <li>
              Developed responsive UI
            </li>

            <li>
              Improved website performance
            </li>

            <li>
              Built ATS friendly resumes
            </li>

          </ul>

        </div>

      </div>

    </div>

  )

}