
// MinimalTemplate.jsx

export default function MinimalTemplate({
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
        text-gray-800
        flex
      "
    >

      {/* LEFT SIDEBAR */}
      <div className="
        w-[30%]
        bg-[#f7f7f7]
        border-r
        border-gray-200
        p-6
        flex
        flex-col
      ">

        {/* IMAGE */}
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
              w-28
              h-28
              rounded-full
              object-cover
              border-4
              border-white
              shadow-md
            "
          />

          {/* EDIT BUTTON */}
          <label
            className="
              mt-3
              bg-black
              text-white
              px-4
              py-1
              rounded-full
              cursor-pointer
              text-[10px]
              uppercase
              tracking-[2px]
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
        <div className="mb-6">

          <h2 className="
            text-xs
            uppercase
            tracking-[4px]
            font-bold
            text-gray-500
            mb-3
          ">
            Contact
          </h2>

          <div className="
            space-y-2
            text-[11px]
            text-gray-700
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
        <div className="mb-6">

          <h2 className="
            text-xs
            uppercase
            tracking-[4px]
            font-bold
            text-gray-500
            mb-3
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
                      bg-black
                      text-white
                      px-2
                      py-1
                      rounded-full
                      text-[9px]
                    "
                  >
                    {skill}
                  </span>

                ))
            }

          </div>

        </div>

        {/* EDUCATION */}
        <div className="mb-6">

          <h2 className="
            text-xs
            uppercase
            tracking-[4px]
            font-bold
            text-gray-500
            mb-3
          ">
            Education
          </h2>

          <p className="
            font-semibold
            text-[12px]
          ">
            {data?.degree}
          </p>

          <p className="
            mt-1
            text-[11px]
            text-gray-600
          ">
            {data?.university}
          </p>

        </div>

        {/* CERTIFICATIONS */}
        <div>

          <h2 className="
            text-xs
            uppercase
            tracking-[4px]
            font-bold
            text-gray-500
            mb-3
          ">
            Certifications
          </h2>

          <p className="
            whitespace-pre-line
            text-[10px]
            leading-5
            text-gray-700
          ">
            {data?.certifications}
          </p>

        </div>

      </div>

      {/* RIGHT CONTENT */}
      <div className="
        flex-1
        p-8
      ">

        {/* NAME */}
        <div className="mb-7">

          <p className="
            uppercase
            text-[10px]
            tracking-[5px]
            text-gray-500
            mb-2
          ">
            Frontend Developer
          </p>

          <h1 className="
            text-4xl
            font-light
            uppercase
            tracking-[5px]
            leading-tight
          ">
            {data?.fullName}
          </h1>

          <div className="
            w-16
            h-[3px]
            bg-black
            mt-3
          " />

        </div>

        {/* PROFILE */}
        <div className="mb-6">

          <h2 className="
            text-xl
            font-semibold
            mb-3
          ">
            Profile
          </h2>

          <p className="
            text-[12px]
            leading-6
            text-gray-700
          ">
            {data?.summary}
          </p>

        </div>

        {/* EXPERIENCE */}
        <div className="mb-6">

          <h2 className="
            text-xl
            font-semibold
            mb-3
          ">
            Experience
          </h2>

          <p className="
            whitespace-pre-line
            text-[12px]
            leading-6
            text-gray-700
          ">
            {data?.experience}
          </p>

        </div>

        {/* PROJECTS */}
        <div className="mb-6">

          <h2 className="
            text-xl
            font-semibold
            mb-3
          ">
            Projects
          </h2>

          <p className="
            whitespace-pre-line
            text-[12px]
            leading-6
            text-gray-700
          ">
            {data?.projects}
          </p>

        </div>

        {/* ACHIEVEMENTS */}
        <div>

          <h2 className="
            text-xl
            font-semibold
            mb-3
          ">
            Achievements
          </h2>

          <ul className="
            list-disc
            ml-5
            text-[12px]
            leading-6
            text-gray-700
          ">

            <li>
              Developed responsive web applications
            </li>

            <li>
              Built resume builder project
            </li>

            <li>
              Improved UI performance and design
            </li>

          </ul>

        </div>

      </div>

    </div>

  )

}