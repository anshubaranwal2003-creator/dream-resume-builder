// CreativeTemplate.jsx

export default function CreativeTemplate({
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
        bg-white
        mx-auto
        shadow-2xl
        overflow-hidden
        font-sans
        grid
        grid-cols-[220px_1fr]
      "
    >

      {/* LEFT SIDEBAR */}
      <div className="
        bg-gradient-to-b
        from-pink-500
        to-purple-700
        text-white
        p-6
      ">

        {/* IMAGE */}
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
              w-28
              h-28
              rounded-full
              object-cover
              border-4
              border-white
              shadow-xl
            "
          />

          {/* EDIT PHOTO */}
          <label
            className="
              mt-3
              bg-white
              text-purple-700
              px-3
              py-1
              rounded-full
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
        <div className="mb-7">

          <h2 className="
            text-lg
            font-bold
            uppercase
            mb-4
            border-b
            border-pink-200
            pb-2
          ">
            Contact
          </h2>

          <div className="
            space-y-3
            text-sm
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
        <div className="mb-7">

          <h2 className="
            text-lg
            font-bold
            uppercase
            mb-4
            border-b
            border-pink-200
            pb-2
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
                      bg-white/20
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
        <div className="mb-7">

          <h2 className="
            text-lg
            font-bold
            uppercase
            mb-4
            border-b
            border-pink-200
            pb-2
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
            text-sm
            mt-2
          ">
            {data?.university}
          </p>

        </div>

        {/* CERTIFICATIONS */}
        <div>

          <h2 className="
            text-lg
            font-bold
            uppercase
            mb-4
            border-b
            border-pink-200
            pb-2
          ">
            Certifications
          </h2>

          <p className="
            whitespace-pre-line
            text-sm
            leading-6
          ">
            {data?.certifications}
          </p>

        </div>

      </div>

      {/* RIGHT SECTION */}
      <div className="
        p-8
        bg-[#fafafa]
      ">

        {/* NAME */}
        <div className="mb-8">

          <h1 className="
            text-5xl
            font-extrabold
            uppercase
            text-gray-800
          ">
            {data?.fullName}
          </h1>

          <p className="
            text-pink-600
            uppercase
            tracking-[5px]
            mt-2
            text-sm
            font-semibold
          ">
            Creative Designer
          </p>

        </div>

        {/* SUMMARY */}
        <div className="mb-8">

          <h2 className="
            text-2xl
            font-bold
            text-pink-600
            mb-4
          ">
            About Me
          </h2>

          <p className="
            text-[14px]
            leading-8
            text-gray-700
          ">
            {data?.summary}
          </p>

        </div>

        {/* EXPERIENCE */}
        <div className="mb-8">

          <h2 className="
            text-2xl
            font-bold
            text-pink-600
            mb-4
          ">
            Experience
          </h2>

          <p className="
            whitespace-pre-line
            text-[14px]
            leading-8
            text-gray-700
          ">
            {data?.experience}
          </p>

        </div>

        {/* PROJECTS */}
        <div className="mb-8">

          <h2 className="
            text-2xl
            font-bold
            text-pink-600
            mb-4
          ">
            Projects
          </h2>

          <p className="
            whitespace-pre-line
            text-[14px]
            leading-8
            text-gray-700
          ">
            {data?.projects}
          </p>

        </div>

        {/* ACHIEVEMENTS */}
        <div>

          <h2 className="
            text-2xl
            font-bold
            text-pink-600
            mb-4
          ">
            Achievements
          </h2>

          <ul className="
            list-disc
            ml-5
            space-y-3
            text-[14px]
            text-gray-700
          ">

            <li>
              Designed responsive UI projects
            </li>

            <li>
              Built creative resume builder
            </li>

            <li>
              Improved frontend performance
            </li>

          </ul>

        </div>

      </div>

    </div>

  )

}