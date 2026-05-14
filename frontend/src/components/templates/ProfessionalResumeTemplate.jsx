// ProfessionalResumeTemplate.jsx

export default function ProfessionalResumeTemplate() {
  return (
    <div className="min-h-screen bg-gray-200 py-10 px-4">

      <div className="max-w-5xl mx-auto bg-white border border-gray-300 shadow-lg rounded-xl overflow-hidden">

        {/* Header */}
        <div className="flex justify-between items-start p-8 border-b border-gray-300">

          <div>
            <h1 className="text-4xl font-extrabold text-gray-900">
              Anshika Baranwal
            </h1>

            <p className="text-gray-600 mt-2 text-lg">
              Frontend Developer
            </p>
          </div>

          <div className="text-sm text-gray-700 space-y-1 text-right">
            <p>📞 +91 9876543210</p>
            <p>📧 anshika@gmail.com</p>
            <p>📍 Prayagraj, India</p>
            <p>🌐 github.com/anshika</p>
          </div>

        </div>

        {/* Body */}
        <div className="grid grid-cols-3">

          {/* Left Side */}
          <div className="col-span-1 border-r border-gray-300 p-8 space-y-10 bg-gray-50">

            {/* Skills */}
            <div>
              <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4">
                Skills
              </h2>

              <div className="space-y-2 text-gray-700">
                <p>React JS</p>
                <p>JavaScript</p>
                <p>Tailwind CSS</p>
                <p>Java</p>
                <p>Spring Boot</p>
                <p>HTML / CSS</p>
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4">
                Education
              </h2>

              <div className="space-y-5">

                <div>
                  <h3 className="font-semibold text-gray-800">
                    B.Tech CSE
                  </h3>

                  <p className="text-sm text-gray-600">
                    Lovely Professional University
                  </p>

                  <p className="text-sm text-gray-500">
                    2023 - 2027
                  </p>
                </div>

              </div>
            </div>

            {/* Certificates */}
            <div>
              <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4">
                Certificates
              </h2>

              <div className="space-y-3 text-gray-700">
                <p>Frontend Development</p>
                <p>React Certification</p>
                <p>Java Programming</p>
              </div>
            </div>

          </div>

          {/* Right Side */}
          <div className="col-span-2 p-8 space-y-10">

            {/* Profile */}
            <div>
              <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4">
                Professional Summary
              </h2>

              <p className="text-gray-700 leading-7">
                Passionate Frontend Developer skilled in creating
                responsive and modern web applications using React,
                JavaScript, and Tailwind CSS. Strong problem-solving
                abilities with interest in building clean and
                user-friendly interfaces.
              </p>
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-6">
                Experience
              </h2>

              <div className="space-y-8">

                <div>
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-800">
                      Frontend Developer Intern
                    </h3>

                    <span className="text-sm text-gray-500">
                      2025
                    </span>
                  </div>

                  <p className="text-gray-600 mb-3">
                    Self Projects & Practice
                  </p>

                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    <li>
                      Developed Resume Builder project using React and Tailwind CSS
                    </li>

                    <li>
                      Created responsive UI components and dashboards
                    </li>

                    <li>
                      Implemented ATS resume analyzer functionality
                    </li>

                    <li>
                      Built reusable frontend components
                    </li>
                  </ul>
                </div>

              </div>
            </div>

            {/* Projects */}
            <div>
              <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-6">
                Projects
              </h2>

              <div className="space-y-6">

                <div>
                  <h3 className="font-semibold text-gray-800">
                    Resume Builder Application
                  </h3>

                  <p className="text-gray-700 mt-2 leading-7">
                    Built a professional resume builder with multiple
                    templates, PDF export, dashboard, and ATS score analyzer.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    Portfolio Website
                  </h3>

                  <p className="text-gray-700 mt-2 leading-7">
                    Designed a responsive portfolio website using React
                    and Tailwind CSS.
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}