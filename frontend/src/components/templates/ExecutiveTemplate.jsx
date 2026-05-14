// ExecutiveTemplate.jsx

export default function ExecutiveTemplate({
  data
}) {

  if (!data) {

    return (
      <div className="
        p-10
        text-center
      ">
        No Resume Data
      </div>
    )

  }

  return (

    <div
      id="resume"
      className="
        w-[210mm]
        h-[297mm]
        bg-[#f3f4f6]
        mx-auto
        shadow-2xl
        overflow-hidden
        font-sans
        grid
        grid-cols-[260px_1fr]
      "
    >

      {/* LEFT PANEL */}
      <div className="
        bg-[#111827]
        text-white
        p-8
        flex
        flex-col
      ">

        {/* PROFILE */}
        <div className="
          flex
          flex-col
          items-center
          mb-8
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
              w-32
              h-32
              rounded-2xl
              object-cover
              border-4
              border-yellow-400
              shadow-xl
            "
          />

          {/* EDIT PHOTO */}
          <label
            className="
              mt-4
              bg-yellow-400
              text-black
              px-4
              py-2
              rounded-xl
              cursor-pointer
              text-xs
              font-bold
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
        <div className="mb-8">

          <h2 className="
            text-xl
            font-bold
            uppercase
            text-yellow-400
            mb-4
          ">
            Contact
          </h2>

          <div className="
            space-y-4
            text-sm
            text-gray-300
            break-words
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

            <p>
              💼 {data?.linkedin}
            </p>

            <p>
              💻 {data?.github}
            </p>

          </div>

        </div>

        {/* SKILLS */}
        <div className="mb-8">

          <h2 className="
            text-xl
            font-bold
            uppercase
            text-yellow-400
            mb-4
          ">
            Skills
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
                      bg-[#1f2937]
                      border
                      border-yellow-400
                      px-3
                      py-1
                      rounded-full
                      text-xs
                    "
                  >
                    {skill}
                  </span>

                ))
            }

          </div>

        </div>

        {/* EDUCATION */}
        <div className="mb-8">

          <h2 className="
            text-xl
            font-bold
            uppercase
            text-yellow-400
            mb-4
          ">
            Education
          </h2>

          <p className="
            font-semibold
            text-sm
          ">
            {data?.degree}
          </p>

          <p className="
            text-gray-300
            mt-2
            text-sm
          ">
            {data?.university}
          </p>

        </div>

        {/* CERTIFICATIONS */}
        <div>

          <h2 className="
            text-xl
            font-bold
            uppercase
            text-yellow-400
            mb-4
          ">
            Certifications
          </h2>

          <p className="
            whitespace-pre-line
            text-sm
            leading-7
            text-gray-300
          ">
            {data?.certifications}
          </p>

        </div>

      </div>

      {/* RIGHT CONTENT */}
      <div className="
        p-10
        bg-white
      ">

        {/* NAME */}
        <div className="mb-10">

          <h1 className="
            text-6xl
            font-black
            uppercase
            text-[#111827]
            leading-tight
          ">
            {data?.fullName}
          </h1>

          <p className="
            mt-3
            inline-block
            bg-yellow-400
            text-black
            px-4
            py-2
            rounded-full
            text-sm
            uppercase
            tracking-[5px]
            font-bold
          ">
            Executive Manager
          </p>

        </div>

        {/* SUMMARY */}
        <div className="mb-10">

          <h2 className="
            text-3xl
            font-bold
            text-[#111827]
            mb-5
          ">
            Executive Summary
          </h2>

          <p className="
            text-[15px]
            leading-8
            text-gray-700
          ">
            {data?.summary}
          </p>

        </div>

        {/* EXPERIENCE */}
        <div className="mb-10">

          <h2 className="
            text-3xl
            font-bold
            text-[#111827]
            mb-5
          ">
            Experience
          </h2>

          <p className="
            whitespace-pre-line
            text-[15px]
            leading-8
            text-gray-700
          ">
            {data?.experience}
          </p>

        </div>

        {/* PROJECTS */}
        <div className="mb-10">

          <h2 className="
            text-3xl
            font-bold
            text-[#111827]
            mb-5
          ">
            Projects
          </h2>

          <p className="
            whitespace-pre-line
            text-[15px]
            leading-8
            text-gray-700
          ">
            {data?.projects}
          </p>

        </div>

        {/* ACHIEVEMENTS */}
        <div>

          <h2 className="
            text-3xl
            font-bold
            text-[#111827]
            mb-5
          ">
            Achievements
          </h2>

          <ul className="
            list-disc
            ml-6
            space-y-3
            text-[15px]
            text-gray-700
          ">

            <li>
              Successfully managed large teams
            </li>

            <li>
              Led multiple business projects
            </li>

            <li>
              Improved company productivity
            </li>

          </ul>

        </div>

      </div>

    </div>

  )

}