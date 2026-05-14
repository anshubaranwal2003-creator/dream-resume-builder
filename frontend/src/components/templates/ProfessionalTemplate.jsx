// ProfessionalTemplate.jsx

export default function ProfessionalTemplate({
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
        shadow-xl
        overflow-hidden
        grid
        grid-cols-[160px_1fr]
        border-[4px]
        border-yellow-400
        font-sans
      "
    >

      {/* LEFT SIDEBAR */}
      <div className="
        bg-[#f5f5f5]
        p-4
        text-[#1f2937]
      ">

        {/* PROFILE */}
        <div className="
          flex
          flex-col
          items-center
          mb-5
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
              w-20
              h-20
              rounded-full
              object-cover
              border-2
              border-gray-300
            "
          />

          {/* EDIT BUTTON */}
          <label
            className="
              mt-2
              bg-yellow-400
              text-black
              px-2
              py-1
              rounded
              cursor-pointer
              text-[9px]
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
            text-[13px]
            font-bold
            uppercase
            border-b
            border-gray-400
            pb-1
            mb-2
          ">
            Contact
          </h2>

          <div className="
            space-y-2
            text-[10px]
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

        {/* EDUCATION */}
        <div className="mb-5">

          <h2 className="
            text-[13px]
            font-bold
            uppercase
            border-b
            border-gray-400
            pb-1
            mb-2
          ">
            Education
          </h2>

          <p className="
            font-semibold
            text-[10px]
          ">
            {data?.degree}
          </p>

          <p className="
            mt-1
            text-[10px]
          ">
            {data?.university}
          </p>

        </div>

        {/* CERTIFICATIONS */}
        <div>

          <h2 className="
            text-[13px]
            font-bold
            uppercase
            border-b
            border-gray-400
            pb-1
            mb-2
          ">
            Certifications
          </h2>

          <p className="
            whitespace-pre-line
            text-[9px]
            leading-5
          ">
            {data?.certifications}
          </p>

        </div>

      </div>

      {/* RIGHT SECTION */}
      <div className="
        p-5
        text-gray-700
      ">

        {/* NAME */}
        <div className="mb-5">

          <h1 className="
            text-3xl
            font-bold
            uppercase
            text-[#1f2937]
          ">
            {data?.fullName}
          </h1>

          <p className="
            uppercase
            tracking-[4px]
            text-gray-400
            text-[10px]
            mt-1
          ">
            Frontend Developer
          </p>

        </div>

        {/* OBJECTIVE */}
        <div className="mb-5">

          <h2 className="
            text-[18px]
            font-bold
            uppercase
            text-[#1f2937]
            border-b
            border-gray-300
            pb-1
            mb-2
          ">
            Objective
          </h2>

          <p className="
            text-[11px]
            leading-6
          ">
            {data?.summary}
          </p>

        </div>

        {/* SKILLS */}
        <div className="mb-5">

          <h2 className="
            text-[18px]
            font-bold
            uppercase
            text-[#1f2937]
            border-b
            border-gray-300
            pb-1
            mb-2
          ">
            Skills
          </h2>

          <div className="
            grid
            grid-cols-2
            gap-y-1
            text-[11px]
          ">

            {
              data?.skills
                ?.split(',')
                .map((skill, index) => (

                  <p key={index}>
                    • {skill}
                  </p>

                ))
            }

          </div>

        </div>

        {/* EXPERIENCE */}
        <div className="mb-5">

          <h2 className="
            text-[18px]
            font-bold
            uppercase
            text-[#1f2937]
            border-b
            border-gray-300
            pb-1
            mb-2
          ">
            Work Experience
          </h2>

          <p className="
            whitespace-pre-line
            text-[11px]
            leading-6
          ">
            {data?.experience}
          </p>

        </div>

        {/* PROJECTS */}
        <div className="mb-5">

          <h2 className="
            text-[18px]
            font-bold
            uppercase
            text-[#1f2937]
            border-b
            border-gray-300
            pb-1
            mb-2
          ">
            Projects
          </h2>

          <p className="
            whitespace-pre-line
            text-[11px]
            leading-6
          ">
            {data?.projects}
          </p>

        </div>

        {/* CERTIFICATIONS */}
        <div>

          <h2 className="
            text-[18px]
            font-bold
            uppercase
            text-[#1f2937]
            border-b
            border-gray-300
            pb-1
            mb-2
          ">
            Certifications
          </h2>

          <p className="
            whitespace-pre-line
            text-[11px]
            leading-6
          ">
            {data?.certifications}
          </p>

        </div>

      </div>

    </div>

  )

}