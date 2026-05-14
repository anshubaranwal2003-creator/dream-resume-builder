// ModernTemplate.jsx

export default function ModernTemplate({
  data
}) {

  return (

    <div
      id="resume"
      className="
        w-[210mm]
        h-[297mm]
        bg-[#1f6f73]
        shadow-xl
        overflow-hidden
        text-[10px]
        leading-4
      "
    >

      {/* TOP SECTION */}
      <div className="
        px-6
        pt-5
        pb-8
        text-white
      ">

        <div className="
          flex
          items-center
          gap-4
        ">

          {/* PROFILE IMAGE */}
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
              border-yellow-300
            "
          />

          {/* NAME */}
          <div>

            <h1 className="
              text-3xl
              font-bold
              uppercase
            ">
              {data?.fullName}
            </h1>

            <p className="
              mt-1
              uppercase
              tracking-[3px]
              text-yellow-300
              text-[10px]
            ">
              Graphic Designer
            </p>

          </div>

        </div>

      </div>

      {/* WHITE SECTION */}
      <div className="
        bg-white
        rounded-t-[45px]
        px-6
        py-5
        text-black
        h-[235mm]
        overflow-hidden
      ">

        {/* ABOUT */}
        <section className="mb-2">

          <h2 className="
            text-base
            font-bold
            uppercase
            text-[#1f6f73]
            border-b
            border-[#1f6f73]
            pb-1
            mb-1
          ">
            About Me
          </h2>

          <p className="
            whitespace-pre-line
            text-gray-700
            leading-4
            text-[10px]
          ">
            {data?.summary}
          </p>

        </section>

        {/* CONTACT */}
        <section className="mb-2">

          <h2 className="
            text-base
            font-bold
            uppercase
            text-[#1f6f73]
            border-b
            border-[#1f6f73]
            pb-1
            mb-1
          ">
            Contact
          </h2>

          <div className="
            grid
            grid-cols-2
            gap-2
            text-[10px]
            text-gray-700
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

          </div>

        </section>

        {/* SKILLS */}
        <section className="mb-2">

          <h2 className="
            text-base
            font-bold
            uppercase
            text-[#1f6f73]
            border-b
            border-[#1f6f73]
            pb-1
            mb-1
          ">
            Skills
          </h2>

          <div className="
            grid
            grid-cols-2
            gap-1
            text-[10px]
            text-gray-700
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

        </section>

        {/* EXPERIENCE */}
        <section className="mb-2">

          <h2 className="
            text-base
            font-bold
            uppercase
            text-[#1f6f73]
            border-b
            border-[#1f6f73]
            pb-1
            mb-1
          ">
            Experience
          </h2>

          <p className="
            whitespace-pre-line
            text-gray-700
            leading-4
            text-[10px]
            max-h-[85px]
            overflow-hidden
          ">
            {data?.experience}
          </p>

        </section>

        {/* PROJECTS */}
        <section className="mb-2">

          <h2 className="
            text-base
            font-bold
            uppercase
            text-[#1f6f73]
            border-b
            border-[#1f6f73]
            pb-1
            mb-1
          ">
            Projects
          </h2>

          <p className="
            whitespace-pre-line
            text-gray-700
            leading-4
            text-[10px]
            max-h-[70px]
            overflow-hidden
          ">
            {data?.projects}
          </p>

        </section>

        {/* EDUCATION */}
        <section className="mb-2">

          <h2 className="
            text-base
            font-bold
            uppercase
            text-[#1f6f73]
            border-b
            border-[#1f6f73]
            pb-1
            mb-1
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
            text-gray-700
            text-[10px]
          ">
            {data?.university}
          </p>

        </section>

        {/* CERTIFICATIONS */}
        <section>

          <h2 className="
            text-base
            font-bold
            uppercase
            text-[#1f6f73]
            border-b
            border-[#1f6f73]
            pb-1
            mb-1
          ">
            Certifications
          </h2>

          <p className="
            whitespace-pre-line
            text-gray-700
            leading-4
            text-[10px]
            max-h-[60px]
            overflow-hidden
          ">
            {data?.certifications}
          </p>

        </section>

      </div>

    </div>

  )

}